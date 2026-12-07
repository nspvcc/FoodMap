/* Навчальна локальна адмінпанель. Не є серверною автентифікацією. */
document.addEventListener('DOMContentLoaded', () => {
    const {catalog,districts,normalize,write}=FoodMap;
    const login=document.getElementById('admin-login');
    if (login) {
        login.addEventListener('submit',e=>{
            e.preventDefault();
            if (!login.checkValidity()) return;
            if (document.getElementById('username').value.trim()==='admin' && document.getElementById('password').value==='foodmap-demo') {
                sessionStorage.setItem('foodmap_demo_admin','1'); location.href='admin.html';
            } else login.querySelector('.form-summary').textContent=FMt("Неправильний логін або пароль.");
        }); return;
    }
    if (sessionStorage.getItem('foodmap_demo_admin')!=='1') { location.replace('login.html'); return; }
    document.getElementById('admin-logout').addEventListener('click',()=>sessionStorage.removeItem('foodmap_demo_admin'));
    const byId=id=>document.getElementById(id);
    const add=byId('add-restaurant'), dish=byId('add-dish'), select=byId('dish-restaurant'), table=byId('admin-menu');
    const notify=(form,text)=>form.querySelector('.form-summary').textContent=text;
    for (const [value,label] of Object.entries(districts)) if(value!=='any') byId('rest-district').add(new Option(FMt(label),value));
    function commit(next,form,message) {
        if (!write(FoodMap.catalogKey,next)) {notify(form,FMt("Не вдалося зберегти зміни.")); return false;}
        Object.assign(catalog,next); render(); return true;
    }
    function render(){
        const selected=select.value;
        const placeholder = new Option(FMt("Оберіть заклад"), '', true, true);
        placeholder.disabled = true;
        select.replaceChildren(placeholder, ...Object.entries(catalog).map(([id,item])=>new Option(FMt(item.name),id)));
        if (Object.hasOwn(catalog,selected)) select.value=selected;
        table.replaceChildren();
        for (const [id,item] of Object.entries(catalog)) for (const [name,price] of Object.entries(item.menu)) {
            const row=document.createElement('tr');
            for (const [label,value] of [['Заклад',FMt(item.name)],['Страва',FMt(name)],['Ціна',FMt('{price} грн',{price})]]) {const td=document.createElement('td');td.dataset.label=FMt(label);td.textContent=value;row.append(td);}
            const td=document.createElement('td');td.dataset.label=FMt('Дія');const btn=document.createElement('button');btn.type='button';btn.className='btn-danger';btn.textContent=FMt("Видалити");
            btn.addEventListener('click',()=>{const next=structuredClone(catalog);delete next[id].menu[name];if(commit(next,dish))notify(dish,FMt("Страву видалено."));});td.append(btn);row.append(td);table.append(row);
        }
    }
    add.addEventListener('submit',e=>{
        e.preventDefault();if(!add.checkValidity())return;
        const name=byId('rest-name').value.trim(), address=byId('rest-address').value.trim(), website=byId('rest-website').value.trim();
        if(!FoodMap.isOfficialLink(website)){notify(add,FMt("Вкажіть дійсне HTTPS-посилання на офіційний сайт або меню."));return;}
        if(!name||!address){notify(add,FMt("Заповніть назву й адресу."));return;}
        if(Object.values(catalog).some(item=>normalize(item.name)===normalize(name)&&normalize(item.address)===normalize(address))){notify(add,FMt("Такий заклад уже існує."));return;}
        const id=`local-${Date.now()}`;const next=structuredClone(catalog);next[id]={name,address,website,rating:byId('rest-rating').value,district:byId('rest-district').value,cuisine:byId('rest-cuisine').value,img:'images/hero-foodmap.webp',menu:{}};
        if(commit(next,add)){add.reset();select.value=id;notify(add,FMt("Заклад додано. Тепер додайте страви до меню."));}
    });
    dish.addEventListener('submit',e=>{
        e.preventDefault();if(!dish.checkValidity())return;
        const id=select.value,name=FoodMap.canonicalDish(byId('dish-name').value.trim()),price=+byId('dish-cost').value;
        if(!name||!Object.hasOwn(catalog,id)||['__proto__','constructor','prototype'].includes(name)){notify(dish,FMt("Вкажіть коректну назву страви."));return;}
        const next=structuredClone(catalog);const existing=Object.keys(next[id].menu).find(key=>normalize(key)===normalize(name));next[id].menu[existing||name]=price;
        if (id.startsWith('local-') && FoodMap.dishPhoto(name, id)) next[id].img=FoodMap.dishPhoto(name, id);
        if(commit(next,dish)){dish.reset();select.value=id;notify(dish,FMt("Меню оновлено."));}
    });render();
});
