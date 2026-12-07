const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root=path.join(__dirname,'..');
const load = lang => {
  const context=vm.createContext({URL,localStorage:{getItem:key=>key==='foodmap_language'?lang:null}});
  vm.runInContext(['i18n','catalog'].map(name=>fs.readFileSync(path.join(root,'js',name+'.js'),'utf8')).join('\n')+'\nthis.api=FoodMap;this.i18n=FoodMapI18n;',context);
  return context;
};
let count=0;
function equal(a,b){assert.deepEqual(a,b);count++;}
function ok(a){assert.ok(a);count++;}
const {api,i18n}=load('en');
const state={queries:[],applied:{min:0,max:1000,ratingMin:1,ratingMax:5},district:'any',cuisine:'all',favorites:[],query:'',category:'all'};
const search=(queries,more={})=>Object.entries(api.catalog).filter(([id,item])=>api.matchesRestaurant(id,item,{...state,queries,...more}).length).map(([id])=>id);
equal(i18n.language,'en');equal(i18n.locale,'en-GB');equal(i18n.t('Головна'),'Home');equal(i18n.t('{price} грн',{price:180}),'180 UAH');
equal(search(['borscht']),['puzata','barsuk','pervak']);equal(search(['борщ']),['puzata','barsuk','pervak']);equal(search(['borscht','піца']),['puzata']);equal(search(['borscht','pizza']),['puzata']);equal(search(['borscht'],{applied:{min:0,max:110,ratingMin:1,ratingMax:5}}),['puzata']);equal(search(['sushi']),['eurasia']);equal(search(['burgers']),['barsuk','holy-burger']);equal(search(['khinkali']),['mama-manana']);equal(search(['carbonara'],{cuisine:'italian'}),['mimosa','il-molino']);equal(search([],{query:'puzata'}),['puzata']);equal(search([],{query:'khinkali'}),['mama-manana']);equal(search([],{query:'nothing exists'}),[]);equal(api.canonicalDish('Chicken Kyiv'),'Котлета по-київськи');equal(api.canonicalDish('New dish'),'New dish');
for(const item of Object.values(api.catalog)){
 for(const dish of Object.keys(item.menu)){ok(!/[А-Яа-яІіЇїЄєҐґ]/.test(i18n.english(dish)));ok(api.matchesDish(dish,api.normalize(i18n.english(dish))));}
 ok(!/[А-Яа-яІіЇїЄєҐґ]/.test(i18n.english(item.address)));ok(!/[А-Яа-яІіЇїЄєҐґ]/.test(i18n.english(item.name)));ok(!/[А-Яа-яІіЇїЄєҐґ]/.test(i18n.english(item.cuisine)));
}
for(const category of Object.values(api.categories))ok(!/[А-Яа-яІіЇїЄєҐґ]/.test(i18n.t(category.label)));
for(const file of ['index','search','restaurant','about','contacts','login','admin']){const s=fs.readFileSync(path.join(root,file+'.html'),'utf8');ok(s.includes('js/i18n.js'));ok(s.includes('data-language="uk"')&&s.includes('data-language="en"'));}
const uk=load('uk');equal(uk.i18n.t('Головна'),'Головна');equal(uk.i18n.locale,'uk-UA');ok(uk.api.matchesDish('Борщ український','borscht'));equal(load('invalid').i18n.language,'uk');
console.log(`Пройдено ${count} перевірок локалізації та двомовного пошуку.`);
