const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname,'../js/catalog.js'),'utf8');
const load = (storage={}) => {
    const ctx=vm.createContext({URL,localStorage:{getItem:key=>storage[key]??null}});
    vm.runInContext(source+'\nthis.api=FoodMap;',ctx);
    return ctx.api;
};
const api=load();
let count=0;
const equal=(actual,expected)=>{assert.deepEqual(actual,expected);count++;};
const ok=(actual,msg)=>{assert.ok(actual,msg);count++;};
const range=(min=0,max=500,ratingMin=1,ratingMax=5)=>({min,max,ratingMin,ratingMax});
function search(overrides={}) {
    const state={queries:['борщ'],applied:range(),district:'any',cuisine:'all',favorites:[],query:'',category:'all',...overrides};
    return Object.entries(api.catalog).filter(([id,item])=>api.matchesRestaurant(id,item,state).length).map(([id])=>id);
}
equal(search(),['puzata','barsuk','pervak']);
equal(search({applied:range(0,110)}),['puzata']);
equal(search({applied:range(0,170)}),['puzata','barsuk']);
equal(search({applied:range(0,180)}),['puzata','barsuk','pervak']);
equal(search({queries:['борщ','піца'],applied:range(0,130)}),[]);
equal(search({queries:['борщ','піца'],applied:range(0,150)}),['puzata']);
equal(search({cuisine:'seafood'}),[]);
equal(search({cuisine:'favorites',favorites:['chornomorka','pervak']}),['pervak']);
equal(search({query:'чорноморка'}),[]);
equal(search({district:'pecherskyi'}),['pervak']);
equal(search({applied:range(100,180,4.7)}),['pervak']);
equal(search({applied:range(0,500,1,1.2)}),[]);
equal(search({applied:range(0,500,1.2,5)}),['puzata','barsuk','pervak']);
equal(search({applied:range(0,500,4.5,4.6)}),['puzata','barsuk']);
equal(search({applied:range(0,500,4.8,4.8)}),['pervak']);
equal(search({queries:[],applied:range(0,500,1,1.2)}),[]);
equal(search({queries:[],applied:range(0,500,4.8,4.8)}),['pervak','milk-bar']);
equal(search({queries:['морепродукти']}),['chornomorka','good-girl']);
equal(search({queries:['неіснуюча страва']}),[]);
equal(search({queries:['суші']}),['eurasia']);
equal(search({queries:['філадельфія','рамен']}),['eurasia']);
equal(search({queries:['хінкалі','хачапурі']}),['mama-manana']);
equal(search({queries:['бургери']}),['barsuk','holy-burger']);
equal(search({queries:['карбонара'],cuisine:'italian'}),['mimosa','il-molino']);
equal(search({queries:['філадельфія'],applied:range(0,230)}),[]);
equal(search({queries:['філадельфія'],applied:range(0,235)}),['eurasia']);
equal(search({queries:['суші'],district:'pecherskyi'}),[]);
equal(search({queries:['борщ'],category:'sushi'}),[]);
equal(search({queries:[],category:'sushi'}),['eurasia']);
equal(search({queries:[],category:'desserts',cuisine:'cafe'}),['milk-bar','honey']);
equal(Object.keys(api.catalog).length,12);
equal(Object.values(api.catalog).reduce((n,item)=>n+Object.keys(item.menu).length,0),96);
equal(Object.keys(api.categories).length,12);
const fileExists = rel => fs.existsSync(path.join(__dirname,'..',rel));
for (const [id,item] of Object.entries(api.catalog)) {
    ok(!id.startsWith('demo-') && !item.name.includes('Демо'),id);
    ok(api.isOfficialLink(item.website),id);
    ok(fileExists(item.img)&&/\.jpe?g$/i.test(item.img),id);
    for(const dish of Object.keys(item.menu)) {
        const photo=api.dishPhoto(dish);
        ok(photo && /\.jpe?g$/i.test(photo) && fileExists(photo),`${id}: ${dish}`);
    }
}
for(const category of Object.keys(api.categories)) {
    ok(search({queries:[],category}).length>0, `Порожня категорія: ${category}`);
    ok(api.categories[category].image && fileExists('images/'+api.categories[category].image),category);
}
ok(!api.isOfficialLink('javascript:alert(1)'));
ok(!api.isOfficialLink('http://example.com'));
ok(!api.isOfficialLink('https://user:pass@example.com'));
equal(Object.keys(load({foodmap_catalog_v2:JSON.stringify({'demo-burger':{menu:{}}})}).catalog).length,12);
equal(Object.keys(load({foodmap_catalog_v3:JSON.stringify({'invalid':{menu:{},website:'javascript:alert(1)'},'puzata':api.catalog.puzata})}).catalog),['puzata']);
// Миттєвий пошук повертає саме відповідні страви та їхні ціни.
const state = {queries:[],applied:range(),district:'any',cuisine:'all',favorites:[],query:'',category:'all'};
const matched = (id, query, overrides={}) => JSON.parse(JSON.stringify(api.matchesRestaurant(id,api.catalog[id],{...state,query,...overrides})));
equal(matched('mama-manana','хінкалі'),[['Хінкалі',185]]);
equal(matched('mama-manana','ХІНК'),[['Хінкалі',185]]);
equal(matched('mama-manana','хінкалі',{applied:range(0,180)}),[]);
equal(matched('chornomorka','борщ'),[]);
equal(matched('puzata','борщ'),[['Борщ український',95]]);
equal(matched('puzata','борщ',{category:'sushi'}),[]);
equal(matched('puzata','піца',{queries:['борщ']}),[['Піца',145],['Борщ український',95]]);
equal(matched('puzata','чорноморка',{queries:['борщ']}),[]);
equal(matched('puzata','пузата',{queries:['борщ']}),[['Борщ український',95]]);
ok(matched('puzata','пузата').length>1);
// Рейтинг на основі відгуків, незалежний від початкового значення.
const storage={}; const reviewed=load(storage);
const setReviews=(id, ratings)=>{storage[`foodmap_reviews_${id}`]=JSON.stringify(ratings.map(rating=>({name:'Тест',text:'Тестовий відгук',rating})));};
equal(reviewed.getRating('puzata').value,4.5);
equal(reviewed.getRating('puzata').count,0);
setReviews('puzata',[1]);
equal(reviewed.getRating('puzata').value,1);
equal(reviewed.getRating('puzata').count,1);
ok(reviewed.matchesRestaurant('puzata',reviewed.catalog.puzata,{...state,applied:range(0,500,1,1.2)}).length>0);
equal(reviewed.matchesRestaurant('puzata',reviewed.catalog.puzata,{...state,applied:range(0,500,4,5)}).length,0);
setReviews('puzata',[1,5]); equal(reviewed.getRating('puzata').value,3);
setReviews('puzata',[1,5,5]); equal(reviewed.getRating('puzata').value,3.7);
equal(reviewed.getRating('pervak').value,4.8);
setReviews('puzata',[1,0,6,'bad']); equal(reviewed.getRating('puzata').value,1); equal(reviewed.getRating('puzata').count,1);
setReviews('puzata',[]); equal(reviewed.getRating('puzata').value,4.5);
ok(!Object.values(api.catalog).some(item=>api.cuisineKey(item)==='foodhall'));
for (const file of ['search.html','admin.html']) ok(!/фудхолл|foodhall/i.test(fs.readFileSync(path.join(__dirname,'..',file),'utf8')));
console.log(`Пройдено ${count} перевірок: пошук, відгуки й рейтинг, межі бюджету, категорії, фото, URL та старе сховище.`);
