/* Детальна сторінка та локальні відгуки конкретного закладу. */
document.addEventListener('DOMContentLoaded', () => {
    const { catalog, read, write } = FoodMap;
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    const back = params.get('back');
    if (back && /^search\.html\?[^\r\n]*$/.test(back)) document.querySelector('.back-link').href = back;
    if (!Object.hasOwn(catalog, id) || catalog[id].active===false) {
        const message = document.createElement('h1'); message.textContent = FMt("Оберіть заклад із результатів пошуку");
        document.getElementById('restaurant-details').replaceChildren(message);
        return;
    }
    const item = catalog[id];
    document.title = `${FMt(item.name)} — FoodMap`;
    document.getElementById('restaurant-name').textContent = FMt(item.name);
    const ratingDisplay = document.getElementById('restaurant-rating');
    document.getElementById('restaurant-address').textContent = FMt(item.address);
    document.getElementById('restaurant-description').textContent = `${item.description ? item.description+". " : ""}${FMt(item.cuisine)}. ${FMt('Меню, ціни та початковий рейтинг умовні. Фото ілюстративні.')}`;
    if(item.hours){const p=document.createElement('p');p.textContent=FMt('Години роботи')+': '+item.hours;document.getElementById('restaurant-address').parentElement.after(p);}
    const website = document.getElementById('restaurant-website');
    if (FoodMap.isOfficialLink(item.website)) { website.href=item.website; website.hidden=false; }
    const map = document.getElementById('restaurant-map');
    map.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(item.name+' '+item.address); map.hidden=false;
    const menu = document.getElementById('restaurant-menu');
    for (const [dish, price] of Object.entries(item.menu)) {
        const li = document.createElement('li');
        const label = document.createElement('span'); label.className='menu-dish-label';
        const photo = FoodMap.dishPhoto(dish, id);
        if (photo) { const img=document.createElement('img'); img.src=photo; img.alt=FMt('Ілюстрація: {name}',{name:FMt(dish)}); img.className='menu-dish-photo'; img.loading='lazy'; label.append(img); }
        const name=document.createElement('span');name.textContent=FMt(dish);label.append(name);
        const amount = document.createElement('span'); amount.className = 'price'; amount.textContent = FMt('{price} грн',{price});
        li.append(label, amount); menu.append(li);
    }
    if (!menu.children.length) { const li=document.createElement('li'); li.textContent=FMt("Меню поки не додано."); menu.append(li); }
    const key = `foodmap_reviews_${id}`;
    let reviews = FoodMap.getReviews(id);
    const list = document.getElementById('reviews-list');
    function renderReviews() {
        ratingDisplay.textContent = FoodMap.ratingLabel(FoodMap.getRating(id, item, reviews));
        list.replaceChildren();
        if (!reviews.length) { const p=document.createElement('p'); p.textContent=FMt("Відгуків поки немає. Будьте першими!"); list.append(p); }
        for (const review of reviews) {
            const div=document.createElement('div'); div.className='review-sample';
            const author=document.createElement('strong'); author.textContent=`${review.name} · ${review.rating}/5`;
            const body=document.createElement('p'); body.textContent=review.text;
            div.append(author, body); list.append(div);
        }
    }
    const form=document.getElementById('review-form');
    const name=document.getElementById('reviewer-name');
    const text=document.getElementById('review-text');
    const rating=document.getElementById('rating');
    const summary=form.querySelector('.form-summary');
    renderReviews();
    function refreshReviews() { reviews = FoodMap.getReviews(id); renderReviews(); }
    window.addEventListener('pageshow', event => { if (event.persisted) refreshReviews(); });
    window.addEventListener('storage', event => { if (event.key === null || event.key === key) refreshReviews(); });
    for (const [field,min] of [[name,2],[text,10]]) field.addEventListener('input',()=>field.setCustomValidity(field.value.trim().length<min ? FMt('Мінімум {min} символів.',{min}) : ''));
    form.addEventListener('submit', e => {
        e.preventDefault();
        if (name.value.trim().length<2 || text.value.trim().length<10 || !form.checkValidity() || !['1','2','3','4','5'].includes(rating.value)) { summary.textContent=FMt("Введіть ім’я (від 2 символів) та відгук (від 10 символів)."); return; }
        const review={name:name.value.trim(),text:text.value.trim(),rating:+rating.value};
        const next=[review,...FoodMap.getReviews(id)];
        if (!write(key,next)) { summary.textContent=FMt("Не вдалося зберегти відгук у браузері."); return; }
        reviews=next; renderReviews(); form.reset(); name.setCustomValidity(''); text.setCustomValidity(''); summary.textContent=FMt("Відгук додано!");
    });
});
