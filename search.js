/* Єдина логіка пошуку: усі критерії застосовуються разом. */
(() => {
    const { catalog, districts, normalize, cuisineKey, read } = FoodMap;
    const params = new URLSearchParams(location.search);
    const queries = [...new Set((params.get('dish') || '').split(/[,;]+/).map(normalize).filter(Boolean))];
    const district = Object.hasOwn(districts,params.get('location')) ? params.get('location') : 'any';
    document.getElementById('catalog-dish').value=params.get('dish') || '';
    const districtSelect=document.getElementById('catalog-district');
    for(const [id,label] of Object.entries(districts)) districtSelect.add(new Option(FMt(label),id));
    districtSelect.value=district;
    let category = Object.hasOwn(FoodMap.categories, params.get('category')) ? params.get('category') : 'all';
    const categorySelect = document.getElementById('dish-category-filter');
    for (const [id,item] of Object.entries(FoodMap.categories)) categorySelect.add(new Option(FMt(item.label),id));
    categorySelect.value = category;
    const form = document.getElementById('filters-form');
    const min = document.getElementById('min-price-filter');
    const max = document.getElementById('max-price-filter');
    const ratingMin = document.getElementById('rating-min-filter');
    const ratingMax = document.getElementById('rating-max-filter');
    const list = document.getElementById('results-list');
    const live = document.getElementById('live-search-input');
    const sort = document.getElementById('sort-select');
    const availableCuisines = new Set(Object.values(catalog).filter(item => Object.keys(item.menu).length).map(cuisineKey));
    const pills = [...document.querySelectorAll('.cuisine-pill')].filter(pill => {
        const key = pill.dataset.filterCuisine;
        if (key === 'all' || key === 'favorites' || availableCuisines.has(key)) return true;
        pill.remove(); return false;
    });
    let cuisine = 'all';
    let applied = { min: 0, max: 1000, ratingMin: 1, ratingMax: 5 };
    // Картки використовують те саме меню, що й детальна сторінка.
    const template = document.getElementById('restaurant-card-template').content.querySelector('.restaurant-card');
    const cards = Object.entries(catalog).map(([id, item]) => {
        const card = template.cloneNode(true);
        card.dataset.id = id;
        card.dataset.cuisine = cuisineKey(item);
        card.dataset.rating = FoodMap.getRating(id, item).value;
        const image = card.querySelector('img');
        image.src = item.img; image.alt = FMt('Ілюстративне фото страви — {name}',{name:FMt(item.name)});
        card.querySelector('.card-badge-tag').textContent = FMt(item.cuisine);
        const badge = card.querySelector('.card-badge-rating');
        badge.lastChild.textContent = ` ${FoodMap.getRating(id, item).value.toFixed(1)}`;
        const link = card.querySelector('h3 a');
        link.textContent = FMt(item.name); link.href = `restaurant.html?id=${encodeURIComponent(id)}`;
        card.querySelector('.meta').textContent = FMt(item.cuisine);
        card.querySelector('.card-address').lastChild.textContent = ` ${FMt(item.address)}`;
        const fav = card.querySelector('.fav-btn');
        fav.dataset.favId = id; fav.setAttribute('aria-label', FMt('Обране: {name}',{name:FMt(item.name)}));
        card.querySelector('.quick-view-btn').dataset.qvId = id;
        return { id, item, card };
    });
    list.replaceChildren(...cards.map(entry => entry.card));
    const empty = document.createElement('p');
    empty.className = 'empty-results-msg'; empty.hidden = true;
    empty.textContent = FMt("За заданими умовами закладів не знайдено. Змініть запит або фільтри.");
    list.append(empty);

    function syncRange(changed) {
        if (+min.value > +max.value) {
            if (changed === min) max.value = min.value;
            else min.value = max.value;
        }
        document.getElementById('min-price-value').textContent = min.value;
        document.getElementById('max-price-value').textContent = max.value;
    }
    function render() {
        const storedFavorites = read('foodmap_favorites', []);
        const favorites = Array.isArray(storedFavorites) ? storedFavorites : [];
        const query = normalize(live.value);
        const visible = [];
        for (const entry of cards) {
            const { id, item, card } = entry;
            const rating = FoodMap.getRating(id, item);
            entry.rating = rating.value;
            card.dataset.rating = rating.value;
            const badge = card.querySelector('.card-badge-rating');
            badge.lastChild.textContent = ` ${rating.value.toFixed(1)}`;
            badge.title = FoodMap.ratingLabel(rating);
            badge.setAttribute('aria-label', badge.title);
            const matches = FoodMap.matchesRestaurant(id, item, { queries, applied, district, cuisine, favorites, query, category });
            const show = matches.length > 0;
            card.hidden = !show;
            if (!show) continue;
            entry.price = Math.min(...matches.map(([, price]) => +price));
            const priceLine = card.querySelector('.dish-price');
            priceLine.replaceChildren();
            const label = document.createElement('p');
            const liveDish = query && !FoodMap.nameMatches(item.name,query);
            const specific = queries.length > 0 || liveDish;
            label.textContent = specific ? FMt("Ціна шуканих страв:") : FMt("Страви в межах бюджету:");
            const chips = document.createElement('div'); chips.className = 'dish-chips';
            for (const [name, price] of (specific ? matches : matches.slice().sort((a,b)=>a[1]-b[1]).slice(0,3))) {
                const chip = document.createElement('span'); chip.className = 'dish-chip';
                const amount = document.createElement('strong'); amount.textContent = FMt('{price} грн',{price});
                chip.append(`${FMt(name)} · `, amount); chips.append(chip);
            }
            priceLine.append(label, chips);
            if (!specific && matches.length > 3) { const more=document.createElement("small"); more.textContent=FMt('Ще {count} позицій — у меню',{count:matches.length-3}); priceLine.append(more); }
            const photo = !specific && category === "all" ? null : FoodMap.dishPhoto(matches[0][0], id);
            card.querySelector("img").src=photo || item.img;
            card.querySelector("img").alt=photo ? FMt('Ілюстрація: {name}',{name:FMt(matches[0][0])}) : FMt('Ілюстрація страви — {name}',{name:FMt(item.name)});
            visible.push(entry);
        }
        if (sort.value === 'rating-desc') visible.sort((a,b) => b.rating-a.rating);
        if (sort.value === 'price-asc') visible.sort((a,b) => a.price-b.price);
        if (sort.value === 'price-desc') visible.sort((a,b) => b.price-a.price);
        for (const {card} of visible) list.append(card);
        empty.hidden = visible.length !== 0; list.append(empty);
        document.getElementById('search-summary').textContent = [
            queries.length ? FMt('Шукані страви: {query}.',{query:params.get('dish') || queries.join(', ')}) : FMt('Усі страви.'),
            query ? FMt('Миттєвий пошук: {query}.',{query:live.value.trim()}) : '',
            category !== 'all' ? FMt('Категорія: {category}.',{category:FMt(FoodMap.categories[category].label)}) : '',
            FMt(districts[district] || 'Невідомий район') + '.',
            FMt('Бюджет: {min}–{max} грн.',{min:applied.min,max:applied.max}),
            FMt('Рейтинг: {min}–{max}.',{min:applied.ratingMin,max:applied.ratingMax}),
            FMt('Знайдено закладів: {count}.',{count:visible.length})
        ].filter(Boolean).join(' ');
        // Повернення з детальної сторінки зберігає застосовані критерії.
        const state = new URLSearchParams(params);
        state.set('minPrice', applied.min); state.set('maxPrice', applied.max); state.delete('rating'); state.set('ratingMin', applied.ratingMin); state.set('ratingMax', applied.ratingMax);
        state.set('category', category); state.set('cuisine', cuisine); state.set('sort', sort.value); state.set('q', live.value);
        const back = `search.html?${state}`;
        for (const {card, id} of cards) card.querySelector('h3 a').href = `restaurant.html?id=${encodeURIComponent(id)}&back=${encodeURIComponent(back)}`;
        window.foodmapSearchBack = back;
    }
    function apply() { syncRange(); applied = { min: +min.value, max: +max.value, ratingMin: +ratingMin.value, ratingMax: +ratingMax.value }; render(); }
    for (const el of [min,max]) el.addEventListener('input', () => syncRange(el));
    function validateRatings() { ratingMax.setCustomValidity(+ratingMax.value < +ratingMin.value ? FMt("Максимальний рейтинг має бути не меншим за мінімальний.") : ''); }
    for (const el of [ratingMin,ratingMax]) el.addEventListener('input', validateRatings);
    form.addEventListener('submit', e => { e.preventDefault(); validateRatings(); if (form.reportValidity()) apply(); });
    form.addEventListener('reset', e => { e.preventDefault(); min.value=0; max.value=1000; ratingMin.value=1; ratingMax.value=5; validateRatings(); live.value=''; sort.value='default'; cuisine='all'; category='all'; categorySelect.value='all'; updatePills(); apply(); });
    function updatePills() { for (const pill of pills) { const active=pill.dataset.filterCuisine===cuisine; pill.classList.toggle('is-active',active); pill.setAttribute('aria-pressed',String(active)); } }
    for (const pill of pills) pill.addEventListener('click', () => { cuisine=pill.dataset.filterCuisine; updatePills(); render(); });
    categorySelect.addEventListener('change',()=>{category=categorySelect.value;render();});
    live.addEventListener('input', render); sort.addEventListener('change', render);
    document.addEventListener('foodmap:favorites-changed', render);
    window.addEventListener('pageshow', event => { if (event.persisted) render(); });
    window.addEventListener('storage', event => { if (event.key === null || event.key.startsWith('foodmap_reviews_')) render(); });
    if (params.has('minPrice')) min.value=params.get('minPrice');
    if (params.has('maxPrice')) max.value=params.get('maxPrice');
    if (params.has('ratingMin') || params.has('rating')) ratingMin.value=params.get('ratingMin') ?? params.get('rating');
    if (params.has('ratingMax')) ratingMax.value=params.get('ratingMax');
    if (!ratingMin.checkValidity()) ratingMin.value=1;
    if (!ratingMax.checkValidity()) ratingMax.value=5;
    if (+ratingMax.value < +ratingMin.value) { ratingMin.value=1; ratingMax.value=5; }
    validateRatings();
    if (pills.some(p => p.dataset.filterCuisine===params.get('cuisine'))) cuisine=params.get('cuisine');
    if ([...sort.options].some(o => o.value===params.get('sort'))) sort.value=params.get('sort');
    live.value=params.get('q') || ''; updatePills(); apply();
})();
