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
        for (const id of Object.keys(catalog)) if (!Object.hasOwn(next,id)) delete catalog[id];
        Object.assign(catalog,next); render(); return true;
    }
    let editing = null;
    function resetEditor() {
        editing = null; add.reset();
        byId('restaurant-form-title').textContent=FMt('Додати новий заклад');
        byId('rest-submit').textContent=FMt('Додати заклад');
        byId('rest-cancel').hidden=true;
    }
    byId('rest-cancel').addEventListener('click',()=>{resetEditor();notify(add,'');});
    function edit(id,item) {
        editing=id;
        for (const [field,key] of Object.entries({name:'name',address:'address',rating:'rating',website:'website',district:'district',cuisine:'cuisine',description:'description',hours:'hours',image:'img'})) byId('rest-'+field).value=item[key]??'';
        byId('restaurant-form-title').textContent=FMt('Редагувати заклад');
        byId('rest-submit').textContent=FMt('Зберегти зміни');
        byId('rest-cancel').hidden=false; notify(add,''); byId('rest-name').focus();
    }
    function renderRestaurants() {
        const body=byId('admin-restaurants'); body.replaceChildren();
        for (const [id,item] of Object.entries(catalog)) {
            const row=document.createElement('tr');
            for (const [label,value] of [['Заклад',FMt(item.name)],['Адреса',FMt(item.address)],['Статус',FMt(item.active===false?'Неактивний':'Активний')]]) {
                const td=document.createElement('td');td.dataset.label=FMt(label);td.textContent=value;row.append(td);
            }
            const td=document.createElement('td');td.dataset.label=FMt('Дія');td.className='admin-actions';
            const button=(label,action,danger=false)=>{const b=document.createElement('button');b.type='button';b.textContent=FMt(label);if(danger)b.className='btn-danger';b.addEventListener('click',action);td.append(b);};
            button('Редагувати',()=>edit(id,item));
            button(item.active===false?'Активувати':'Деактивувати',()=>{
                const next=structuredClone(catalog);next[id].active=item.active===false;
                if(commit(next,add))notify(add,FMt('Статус закладу оновлено.'));
            });
            button('Видалити',()=>{
                if(!confirm(FMt('Видалити заклад {name} разом із меню?',{name:item.name})))return;
                const next=structuredClone(catalog);delete next[id];
                if(commit(next,add)){if(editing===id)resetEditor();notify(add,FMt('Заклад видалено.'));}
            },true);
            row.append(td);body.append(row);
        }
    }
    function render(){
        renderRestaurants();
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
        if(Object.entries(catalog).some(([id,item])=>id!==editing&&normalize(item.name)===normalize(name)&&normalize(item.address)===normalize(address))){notify(add,FMt("Такий заклад уже існує."));return;}
        const img=byId('rest-image').value.trim()||'images/hero-foodmap.webp';
        if(!/^images\/[\p{L}\p{N} _.-]+\.(webp|png|jpe?g|svg)$/iu.test(img)){notify(add,FMt('Вкажіть шлях до зображення в папці images.'));return;}
        const wasEditing=editing!==null;
        const id=editing||`local-${Date.now()}`;const next=structuredClone(catalog);
        next[id]={...next[id],name,address,website,rating:byId('rest-rating').value,district:byId('rest-district').value,cuisine:byId('rest-cuisine').value,img,description:byId('rest-description').value.trim(),hours:byId('rest-hours').value.trim(),menu:next[id]?.menu||{}};
        if(commit(next,add)){resetEditor();select.value=id;notify(add,FMt(wasEditing?'Зміни закладу збережено.':'Заклад додано. Тепер додайте страви до меню.'));}
    });
    dish.addEventListener('submit',e=>{
        e.preventDefault();if(!dish.checkValidity())return;
        const id=select.value,name=FoodMap.canonicalDish(byId('dish-name').value.trim()),price=+byId('dish-cost').value;
        if(!name||!Object.hasOwn(catalog,id)||['__proto__','constructor','prototype'].includes(name)){notify(dish,FMt("Вкажіть коректну назву страви."));return;}
        const next=structuredClone(catalog);const existing=Object.keys(next[id].menu).find(key=>normalize(key)===normalize(name));next[id].menu[existing||name]=price;
        if(commit(next,dish)){dish.reset();select.value=id;notify(dish,FMt("Меню оновлено."));}
    });render();
});
