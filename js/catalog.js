// Спільні демонстраційні дані для пошуку, карток і сторінок закладів.
const FoodMap = (() => {
    const defaults = {
    "puzata": {
        "name": "Пузата Хата",
        "district": "darnytskyi",
        "rating": "4.5",
        "cuisine": "Домашня кухня",
        "address": "Київ, ТРЦ Piramida (Дарницький район)",
        "img": "images/dish-puzata.jpg",
        "menu": {
            "Борщ український": 95,
            "Вареники з картоплею": 110,
            "Піца": 145,
            "Деруни": 105,
            "Голубці": 135,
            "Сирники": 125,
            "Котлета по-київськи": 150,
            "Компот": 45
        },
        "website": "https://puzatahata.ua/"
    },
    "chornomorka": {
        "name": "Чорноморка",
        "district": "darnytskyi",
        "rating": "4.7",
        "cuisine": "Морепродукти",
        "address": "Київ, вул. Княжий Затон, 16Д",
        "img": "images/mussels.jpg",
        "menu": {
            "Салат зі свіжих овочів": 165,
            "Рибний суп": 190,
            "Піца з морепродуктами": 245,
            "Мідії": 285,
            "Креветки": 320,
            "Лосось": 360,
            "Устриці": 140,
            "Лимонад": 85
        },
        "website": "https://www.chernomorka.ua/"
    },
    "barsuk": {
        "name": "Барсук",
        "district": "shevchenkivskyi",
        "rating": "4.6",
        "cuisine": "Домашня кухня",
        "address": "Київ, вул. Юрія Іллєнка, 6",
        "img": "images/dish-puzata.jpg",
        "menu": {
            "Борщ": 120,
            "Сирники": 195,
            "Голубці": 185,
            "Шашлик": 290,
            "Бургер": 195,
            "Картопля фрі": 85,
            "Цезар": 165,
            "Лимонад": 75
        },
        "website": "https://gastrofamily.com.ua/restaurants/barsuk"
    },
    "mimosa": {
        "name": "Mimosa Brooklyn Pizza",
        "district": "pecherskyi",
        "rating": "4.3",
        "cuisine": "Італійська кухня",
        "address": "Київ, вул. Басейна, 1/2",
        "img": "images/photo-pizza-margherita.jpg",
        "menu": {
            "Піца Маргарита": 285,
            "Піца Пепероні": 310,
            "Паста тальятеле": 245,
            "Карбонара": 265,
            "Різото": 255,
            "Тірамісу": 185,
            "Круасан": 95,
            "Кава": 75
        },
        "website": "https://mimosa.menu/section-menyu/section-menyu"
    },
    "pervak": {
        "name": "Pervak",
        "district": "pecherskyi",
        "rating": "4.8",
        "cuisine": "Українська кухня",
        "address": "Київ, вул. Рогнідинська, 2",
        "img": "images/dish-pervak.jpg",
        "menu": {
            "Вареники з картоплею": 140,
            "Борщ із салом та пампушками": 180,
            "Котлета по-київськи": 220,
            "Деруни": 160,
            "Голубці": 195,
            "Сирники": 175,
            "Грецький салат": 155,
            "Компот": 65
        },
        "website": "https://pervak.kiev.ua/"
    },
    "mama-manana": {
        "name": "Мама Манана",
        "district": "podilskyi",
        "rating": "4.7",
        "cuisine": "Грузинська кухня",
        "address": "Київ, вул. Нижній Вал, 23",
        "img": "images/khachapuri.jpg",
        "menu": {
            "Хінкалі": 185,
            "Хачапурі": 245,
            "Харчо": 190,
            "Лобіо": 155,
            "Шашлик": 310,
            "Овочевий салат": 145,
            "Лимонад": 90,
            "Чизкейк": 155
        },
        "website": "https://mamamanana.com.ua/"
    },
    "il-molino": {
        "name": "il Molino",
        "district": "obolonskyi",
        "rating": "4.6",
        "cuisine": "Італійська кухня",
        "address": "Київ, просп. Оболонський, 1Б",
        "img": "images/photo-pizza-margherita.jpg",
        "menu": {
            "Піца Маргарита": 215,
            "Піца Пепероні": 255,
            "Карбонара": 245,
            "Лазанья": 265,
            "Різото": 235,
            "Цезар": 185,
            "Тірамісу": 165,
            "Кава": 75
        },
        "website": "https://ilmolino.ua/restaurants/"
    },
    "eurasia": {
        "name": "Євразія",
        "district": "dniprovskyi",
        "rating": "4.5",
        "cuisine": "Азійська кухня",
        "address": "Київ, Лівобережна (Дніпровський район)",
        "img": "images/philadelphia.jpg",
        "menu": {
            "Рол Філадельфія": 235,
            "Рол Каліфорнія": 205,
            "Рол Зелений дракон": 285,
            "Рамен": 215,
            "Вок": 195,
            "Поке": 245,
            "Місо-суп": 115,
            "Матча": 95
        },
        "website": "https://evrasia.in.ua/restaurants"
    },
    "milk-bar": {
        "name": "Milk Bar",
        "district": "pecherskyi",
        "rating": "4.8",
        "cuisine": "Сніданки та десерти",
        "address": "Київ, вул. Шота Руставелі, 16",
        "img": "images/pancakes.jpg",
        "menu": {
            "Сирники": 235,
            "Панкейки": 245,
            "Омлет": 195,
            "Авокадо-тост": 255,
            "Чизкейк": 195,
            "Брауні": 145,
            "Кава": 95,
            "Смузі": 145
        },
        "website": "https://milkbar.ua/"
    },
    "holy-burger": {
        "name": "Holy Burger",
        "district": "pecherskyi",
        "rating": "4.4",
        "cuisine": "Фастфуд",
        "address": "Київ, вул. Шота Руставелі, 16",
        "img": "images/photo-burger.jpg",
        "menu": {
            "Бургер": 245,
            "Чизбургер": 265,
            "Картопля фрі": 110,
            "Цезар": 215,
            "Омлет": 215,
            "Лимонад": 95,
            "Брауні": 145,
            "Кава": 75
        },
        "website": "https://holy-moly.choiceqr.com/delivery/section:cnidanki-till-15-00/branch-418"
    },
    "good-girl": {
        "name": "Good Girl",
        "district": "pecherskyi",
        "rating": "4.6",
        "cuisine": "Здорова кухня",
        "address": "Київ, вул. Мечникова, 7",
        "img": "images/photo-poke.jpg",
        "menu": {
            "Овочевий салат": 220,
            "Поке": 295,
            "Авокадо-тост": 245,
            "Омлет": 220,
            "Лосось": 390,
            "Смузі": 165,
            "Лимонад": 115,
            "Матча": 125
        },
        "website": "https://goodgirl.choiceqr.com/online-menu"
    },
    "honey": {
        "name": "Honey",
        "district": "podilskyi",
        "rating": "4.5",
        "cuisine": "Сніданки та десерти",
        "address": "Київ, вул. Нижній Вал, 19/21",
        "img": "images/cheesecake.jpg",
        "menu": {
            "Сирники": 195,
            "Панкейки": 225,
            "Омлет": 195,
            "Авокадо-тост": 245,
            "Чизкейк": 185,
            "Круасан": 125,
            "Кава": 95,
            "Матча": 125
        },
        "website": "https://honeycafepodil.choiceqr.com/online-menu"
    }
};
    const categories = {
    "pizza": {
        "label": "Піца",
        "terms": [
            "піца"
        ],
        "image": "photo-pizza-margherita.jpg"
    },
    "sushi": {
        "label": "Суші та роли",
        "terms": [
            "суші",
            "рол "
        ],
        "image": "philadelphia.jpg"
    },
    "burgers": {
        "label": "Бургери та фастфуд",
        "terms": [
            "бургер",
            "картопля фрі",
            "шаурма",
            "хот-дог"
        ],
        "image": "photo-burger.jpg"
    },
    "pasta": {
        "label": "Паста",
        "terms": [
            "паста",
            "карбонара",
            "лазанья",
            "різото"
        ],
        "image": "carbonara.jpg"
    },
    "dumplings": {
        "label": "Вареники та хінкалі",
        "terms": [
            "вареники",
            "хінкалі"
        ],
        "image": "khinkali.jpg"
    },
    "soups": {
        "label": "Супи",
        "terms": [
            "борщ",
            "суп",
            "харчо",
            "рамен"
        ],
        "image": "ramen.jpg"
    },
    "salads": {
        "label": "Салати",
        "terms": [
            "салат",
            "цезар",
            "поке"
        ],
        "image": "photo-greek-salad.jpg"
    },
    "desserts": {
        "label": "Десерти",
        "terms": [
            "чизкейк",
            "тірамісу",
            "брауні",
            "круасан"
        ],
        "image": "cheesecake.jpg"
    },
    "breakfast": {
        "label": "Сніданки",
        "terms": [
            "сирники",
            "панкейки",
            "омлет",
            "авокадо-тост",
            "круасан"
        ],
        "image": "syrnyky.jpg"
    },
    "seafood": {
        "label": "Морепродукти",
        "terms": [
            "морепродукт",
            "мідії",
            "креветки",
            "лосось",
            "устриці",
            "рибний суп"
        ],
        "image": "mussels.jpg"
    },
    "drinks": {
        "label": "Напої",
        "terms": [
            "кава",
            "матча",
            "лимонад",
            "смузі",
            "компот"
        ],
        "image": "photo-coffee.jpg"
    },
    "all": {
        "label": "Усі страви",
        "terms": [],
        "image": "hero-foodmap.jpg"
    }
};
    const photos = [["рол філадельфія", "philadelphia.jpg"], ["рол каліфорнія", "california.jpg"], ["рол зелений дракон", "green_dragon.jpg"], ["карбонара", "carbonara.jpg"], ["лазанья", "lasagna.jpg"], ["чизкейк", "cheesecake.jpg"], ["деруни", "deruny.jpg"], ["мідії", "mussels.jpg"], ["панкейки", "pancakes.jpg"], ["сирники", "syrnyky.jpg"], ["хачапурі", "khachapuri.jpg"], ["хінкалі", "khinkali.jpg"], ["рамен", "ramen.jpg"], ["цезар", "caesar.jpg"], ["борщ", "dish-puzata.jpg"], ["піца з морепродуктами", "dish-chornomorka.jpg"], ["піца пепероні", "photo-pizza-pepperoni.jpg"], ["піца", "photo-pizza-margherita.jpg"], ["паста", "photo-tagliatelle.jpg"], ["чизбургер", "photo-cheeseburger.jpg"], ["бургер", "photo-burger.jpg"], ["картопля фрі", "photo-fries.jpg"], ["шаурма", "photo-shawarma.jpg"], ["хот-дог", "photo-hotdog.jpg"], ["брауні", "photo-brownie.jpg"], ["грецький салат", "photo-greek-salad.jpg"], ["овочевий салат", "photo-vegetable-salad.jpg"], ["салат зі свіжих овочів", "photo-vegetable-salad.jpg"], ["поке", "photo-poke.jpg"], ["авокадо-тост", "photo-avocado-toast.jpg"], ["омлет", "photo-omelette.jpg"], ["смузі", "photo-smoothie.jpg"], ["кава", "photo-coffee.jpg"], ["матча", "photo-matcha.jpg"], ["лимонад", "photo-lemonade.jpg"], ["компот", "photo-compote.jpg"], ["круасан", "photo-croissant.jpg"], ["тірамісу", "photo-tiramisu.jpg"], ["вареники", "photo-varenyky.jpg"], ["голубці", "photo-holubtsi.jpg"], ["котлета по-київськи", "photo-chicken-kyiv.jpg"], ["креветки", "photo-shrimp.jpg"], ["лосось", "photo-salmon.jpg"], ["устриці", "photo-oysters.jpg"], ["рибний суп", "photo-fish-soup.jpg"], ["харчо", "photo-kharcho.jpg"], ["лобіо", "photo-lobio.jpg"], ["шашлик", "photo-shashlik.jpg"], ["різото", "photo-risotto.jpg"], ["вок", "photo-wok.jpg"], ["місо-суп", "photo-miso-soup.jpg"], ["салат", "photo-salad.jpg"]];
    const districts = { any: 'Усі райони', holosiivskyi: 'Голосіївський', darnytskyi: 'Дарницький', desnianskyi: 'Деснянський', dniprovskyi: 'Дніпровський', obolonskyi: 'Оболонський', pecherskyi: 'Печерський', podilskyi: 'Подільський', sviatoshynskyi: 'Святошинський', solomianskyi: 'Солом’янський', shevchenkivskyi: 'Шевченківський' };
    const normalize = value => String(value).toLocaleLowerCase('uk').replace(/[’'`]/g, '').replace(/\s+/g, ' ').trim();
    function read(key, fallback) {
        try { const raw = localStorage.getItem(key); return raw === null ? fallback : JSON.parse(raw); }
        catch { return fallback; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
    }
    const catalogKey = 'foodmap_catalog_v3';
    const isOfficialLink = value => { try { const url = new URL(value); return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password; } catch { return false; } };
    const stored = read(catalogKey, null);
    const catalog = stored && typeof stored === 'object' && !Array.isArray(stored) ? Object.fromEntries(Object.entries(stored).filter(([,item]) => item && isOfficialLink(item.website))) : defaults;
    const cuisineKey = item => ({'Домашня кухня':'ukrainian','Українська кухня':'ukrainian','Морепродукти':'seafood','Італійська кухня':'italian','Грузинська кухня':'georgian','Азійська кухня':'asian','Сніданки та десерти':'cafe','Фастфуд':'fastfood','Здорова кухня':'healthy'}[item.cuisine] || 'other');
    const categoryMatches = (name, category) => !category || category === 'all' || Boolean(categories[category]?.terms.some(term => normalize(name).includes(term)));
    const aliases = {'суші':'sushi','роли':'sushi','морепродукти':'seafood','паста':'pasta','суп':'soups','супи':'soups','салат':'salads','салати':'salads','десерти':'desserts','сніданки':'breakfast','напої':'drinks','фастфуд':'burgers','вареники та хінкалі':'dumplings'};
    const matchesDish = (name, query) => {
        if (Object.hasOwn(aliases, query)) return categoryMatches(name, aliases[query]);
        const term = ({'бургери':'бургер','чизбургери':'чизбургер','лазанья':'лазанья','лазання':'лазанья','хачапури':'хачапурі','роллы':'рол','ролли':'рол'})[query] || query;
        return normalize(name).includes(term);
    };
    const dishPhoto = name => { const photo=photos.find(([term])=>normalize(name).includes(term)); return photo ? 'images/'+photo[1] : null; };
    function matchingItems(item, queries, applied, category='all') {
        const inBudget = Object.entries(item.menu).filter(([name, price]) => +price >= applied.min && +price <= applied.max && categoryMatches(name,category));
        if (!queries.length) return inBudget;
        const matches = queries.map(query => inBudget.filter(([name]) => matchesDish(name,query)).sort((a,b) => a[1]-b[1])[0]);
        return matches.every(Boolean) ? [...new Map(matches).entries()] : [];
    }
    function getReviews(id) {
        const reviews = read(`foodmap_reviews_${id}`, []);
        return Array.isArray(reviews) ? reviews.filter(review => review && typeof review.name === 'string' && typeof review.text === 'string' && Number.isInteger(+review.rating) && +review.rating >= 1 && +review.rating <= 5) : [];
    }
    // Початковий рейтинг — демонстраційний, без вигаданих голосів.
    // Після першого відгуку використовуємо тільки реальні локальні оцінки.
    function getRating(id, item = catalog[id], reviews = getReviews(id)) {
        const value = reviews.length ? reviews.reduce((sum, review) => sum + Number(review.rating), 0) / reviews.length : Number(item?.rating);
        return { value: Math.round(value * 10) / 10, count: reviews.length };
    }
    function ratingLabel(rating) {
        return `${rating.value.toFixed(1)}/5 · ${rating.count ? 'Оцінок FoodMap: ' + rating.count : 'Демонстраційний рейтинг'}`;
    }
    function matchesRestaurant(id, item, state) {
        const items = matchingItems(item, state.queries, state.applied, state.category);
        const cuisineMatches = state.cuisine === 'all' || (state.cuisine === 'favorites' ? state.favorites.includes(id) : cuisineKey(item) === state.cuisine);
        const rating = getRating(id, item).value;
        if (!items.length || (state.district !== 'any' && item.district !== state.district) || !cuisineMatches || rating < (state.applied.ratingMin ?? state.applied.rating ?? 1) || rating > (state.applied.ratingMax ?? 5)) return [];
        const query = normalize(state.query || '');
        if (!query || normalize(item.name).includes(query)) return items;
        const liveItems = matchingItems(item, [], state.applied, state.category).filter(([name]) => matchesDish(name, query));
        if (!liveItems.length) return [];
        // Не показуємо ціни сторонніх страв. Якщо є основний запит,
        // зберігаємо всі його обов'язкові позиції та додаємо миттєві збіги.
        return state.queries.length ? [...new Map([...liveItems, ...items]).entries()] : liveItems;
    }
    return { catalog, catalogKey, isOfficialLink, districts, normalize, read, write, cuisineKey, matchingItems, matchesRestaurant, categories, categoryMatches, dishPhoto, matchesDish, getReviews, getRating, ratingLabel };
})();
