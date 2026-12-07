// Спільні демонстраційні дані для пошуку, карток і сторінок закладів.
const FoodMap = (() => {
    const defaults = {
    "puzata": {
        "name": "Пузата Хата",
        "district": "darnytskyi",
        "rating": "4.5",
        "cuisine": "Домашня кухня",
        "address": "Київ, ТРЦ Piramida (Дарницький район)",
        "img": "images/puzata-cover.png",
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
        "img": "images/chornomorka-cover.jpg",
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
        "img": "images/barsuk-cover.jpg",
        "menu": {
            "Борщ": 219,
            "Сирники": 249,
            "Голубці": 249,
            "Шашлик": 498,
            "Бургер": 519,
            "Картопля фрі": 129,
            "Цезар": 319,
            "Лимонад": 109
        },
        "website": "https://gastrofamily.com.ua/restaurants/barsuk"
    },
    "mimosa": {
        "name": "Mimosa Brooklyn Pizza",
        "district": "pecherskyi",
        "rating": "4.3",
        "cuisine": "Італійська кухня",
        "address": "Київ, вул. Басейна, 1/2",
        "img": "images/mimosa-cover.jpg",
        "menu": {
            "Піца Маргарита": 350,
            "Піца Пепероні": 520,
            "Карбонара": 435,
            "Різото": 510,
            "Тірамісу": 270,
            "Круасан": 375,
            "Чай бері панч": 210
        },
        "website": "https://mimosa.menu/section-menyu/section-menyu"
    },
    "pervak": {
        "name": "Pervak",
        "district": "pecherskyi",
        "rating": "4.8",
        "cuisine": "Українська кухня",
        "address": "Київ, вул. Рогнідинська, 2",
        "img": "images/pervak-cover.jpg",
        "menu": {
            "Вареники": 368,
            "Борщ": 225,
            "Котлета по-київськи": 389,
            "Деруни": 268,
            "Голубці": 329,
            "Сирники": 258,
            "Грецький салат": 297,
            "Убе лате": 135
        },
        "website": "https://pervak.kiev.ua/"
    },
    "mama-manana": {
        "name": "Мама Манана",
        "district": "podilskyi",
        "rating": "4.7",
        "cuisine": "Грузинська кухня",
        "address": "Київ, вул. Нижній Вал, 23",
        "img": "images/mama-manana-cover.png",
        "menu": {
            "Хінкалі": 235,
            "Хачапурі": 295,
            "Овочевий салат": 285,
            "Узвар": 95
        },
        "website": "https://mamamanana.com.ua/"
    },
    "il-molino": {
        "name": "il Molino",
        "district": "obolonskyi",
        "rating": "4.6",
        "cuisine": "Італійська кухня",
        "address": "Київ, просп. Оболонський, 1Б",
        "img": "images/il-molino-cover.png",
        "menu": {
            "Піца Маргарита": 225,
            "Піца Пепероні": 389,
            "Карбонара": 305,
            "Лазанья": 385,
            "Цезар": 325,
            "Тірамісу": 235,
            "Лимонад": 89
        },
        "website": "https://ilmolino.ua/restaurants/"
    },
    "eurasia": {
        "name": "Євразія",
        "district": "dniprovskyi",
        "rating": "4.5",
        "cuisine": "Азійська кухня",
        "address": "Київ, Лівобережна (Дніпровський район)",
        "img": "images/eurasia-cover.jpg",
        "menu": {
            "Рол Філадельфія": 490,
            "Рол Каліфорнія": 395,
            "Рол Зелений дракон": 365,
            "Рамен": 285,
            "Місо-суп": 250,
            "Матча": 150
        },
        "website": "https://evrasia.in.ua/restaurants"
    },
    "milk-bar": {
        "name": "Milk Bar",
        "district": "pecherskyi",
        "rating": "4.8",
        "cuisine": "Сніданки та десерти",
        "address": "Київ, вул. Шота Руставелі, 16",
        "img": "images/milk-bar-cover.jpg",
        "menu": {
            "Чизкейк": 230,
            "Три молока": 230,
            "Морозиво": 410
        },
        "website": "https://milkbar.ua/"
    },
    "holy-burger": {
        "name": "Holy Moly",
        "district": "pecherskyi",
        "rating": "4.4",
        "cuisine": "Фастфуд",
        "address": "Київ, вул. Шота Руставелі, 16",
        "img": "images/holy-moly-cover.png",
        "menu": {
            "Бургер": 310,
            "Чизбургер": 480,
            "Смузі боул": 160,
            "Панкейки": 258
        },
        "website": "https://holy-moly.choiceqr.com/delivery/section:cnidanki-till-15-00/branch-418"
    },
    "good-girl": {
        "name": "Good Girl",
        "district": "pecherskyi",
        "rating": "4.6",
        "cuisine": "Здорова кухня",
        "address": "Київ, вул. Мечникова, 7",
        "img": "images/good-girl-cover.jpg",
        "menu": {
            "Канеле": 210,
            "Калита": 385,
            "Пряник": 199
        },
        "website": "https://goodgirl.choiceqr.com/online-menu"
    },
    "honey": {
        "name": "Honey",
        "district": "podilskyi",
        "rating": "4.5",
        "cuisine": "Сніданки та десерти",
        "address": "Київ, вул. Нижній Вал, 19/21",
        "img": "images/honey-cover.png",
        "menu": {
            "Панкейки": 505,
            "Омлет": 495,
            "Чизкейк": 425,
            "Круасан": 134,
            "Матча": 265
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
        "image": "mimosa-margherita.png"
    },
    "sushi": {
        "label": "Суші та роли",
        "terms": [
            "суші",
            "рол "
        ],
        "image": "eurasia-philadelphia.webp"
    },
    "burgers": {
        "label": "Бургери та фастфуд",
        "terms": [
            "бургер",
            "картопля фрі",
            "шаурма",
            "хот-дог"
        ],
        "image": "holy-moly-burger.webp"
    },
    "pasta": {
        "label": "Паста",
        "terms": [
            "паста",
            "карбонара",
            "лазанья",
            "різото"
        ],
        "image": "il-molino-carbonara.webp"
    },
    "dumplings": {
        "label": "Вареники та хінкалі",
        "terms": [
            "вареники",
            "хінкалі"
        ],
        "image": "mama-manana-khinkali.png"
    },
    "soups": {
        "label": "Супи",
        "terms": [
            "борщ",
            "суп",
            "харчо",
            "рамен"
        ],
        "image": "puzata-borscht.png"
    },
    "salads": {
        "label": "Салати",
        "terms": [
            "салат",
            "цезар",
            "поке"
        ],
        "image": "pervak-greek-salad.png"
    },
    "desserts": {
        "label": "Десерти",
        "terms": [
            "чизкейк",
            "тірамісу",
            "брауні",
            "круасан",
            "три молока",
            "морозиво",
            "канеле",
            "калита",
            "пряник"
        ],
        "image": "milk-bar-cheesecake.jpeg"
    },
    "breakfast": {
        "label": "Сніданки",
        "terms": [
            "сирники",
            "панкейки",
            "омлет",
            "авокадо-тост",
            "круасан",
            "смузі боул"
        ],
        "image": "honey-pancakes.webp"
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
        "image": "chornomorka-mussels.png"
    },
    "drinks": {
        "label": "Напої",
        "terms": [
            "кава",
            "матча",
            "лимонад",
            "смузі",
            "компот",
            "узвар",
            "лате",
            "чай"
        ],
        "image": "barsuk-lemonade.png"
    },
    "all": {
        "label": "Усі страви",
        "terms": [],
        "image": "hero-foodmap.jpg"
    }
};
    const photos = {
    "puzata": {
        "Борщ український": "images/puzata-borscht.png",
        "Вареники з картоплею": "images/puzata-varenyky.png",
        "Піца": "images/puzata-pizza.png",
        "Деруни": "images/puzata-deruny.png",
        "Голубці": "images/puzata-holubtsi.png",
        "Сирники": "images/puzata-syrnyky.png",
        "Котлета по-київськи": "images/puzata-chicken-kyiv.png",
        "Компот": "images/puzata-compote.png"
    },
    "chornomorka": {
        "Салат зі свіжих овочів": "images/chornomorka-salad.png",
        "Рибний суп": "images/chornomorka-fish-soup.png",
        "Піца з морепродуктами": "images/chornomorka-seafood-pizza.png",
        "Мідії": "images/chornomorka-mussels.png",
        "Креветки": "images/chornomorka-shrimp.png",
        "Лосось": "images/chornomorka-salmon.png",
        "Устриці": "images/chornomorka-oysters.png",
        "Лимонад": "images/chornomorka-lemonade.png"
    },
    "barsuk": {
        "Борщ": "images/barsuk-borscht.png",
        "Сирники": "images/barsuk-syrnyky.png",
        "Голубці": "images/barsuk-holubtsi.png",
        "Шашлик": "images/barsuk-shashlik.png",
        "Бургер": "images/barsuk-burger.png",
        "Картопля фрі": "images/barsuk-fries.png",
        "Цезар": "images/barsuk-caesar.png",
        "Лимонад": "images/barsuk-lemonade.png"
    },
    "mimosa": {
        "Піца Маргарита": "images/mimosa-margherita.png",
        "Піца Пепероні": "images/mimosa-pepperoni.png",
        "Карбонара": "images/mimosa-carbonara.png",
        "Різото": "images/mimosa-risotto.png",
        "Тірамісу": "images/mimosa-tiramisu.png",
        "Круасан": "images/mimosa-croissant.png",
        "Чай бері панч": "images/mimosa-berry-punch-tea.png"
    },
    "pervak": {
        "Вареники": "images/pervak-varenyky.png",
        "Борщ": "images/pervak-borscht.png",
        "Котлета по-київськи": "images/pervak-chicken-kyiv.png",
        "Деруни": "images/pervak-deruny.png",
        "Голубці": "images/pervak-holubtsi.png",
        "Сирники": "images/pervak-syrnyky.png",
        "Грецький салат": "images/pervak-greek-salad.png",
        "Убе лате": "images/pervak-ube-latte.png"
    },
    "mama-manana": {
        "Хінкалі": "images/mama-manana-khinkali.png",
        "Хачапурі": "images/mama-manana-khachapuri.png",
        "Овочевий салат": "images/mama-manana-salad.webp",
        "Узвар": "images/mama-manana-uzvar.png"
    },
    "il-molino": {
        "Піца Маргарита": "images/il-molino-margherita.webp",
        "Піца Пепероні": "images/il-molino-pepperoni.webp",
        "Карбонара": "images/il-molino-carbonara.webp",
        "Лазанья": "images/il-molino-lasagna.webp",
        "Цезар": "images/il-molino-caesar.webp",
        "Тірамісу": "images/il-molino-tiramisu.webp",
        "Лимонад": "images/il-molino-lemonade.webp"
    },
    "eurasia": {
        "Рол Філадельфія": "images/eurasia-philadelphia.webp",
        "Рол Каліфорнія": "images/eurasia-california.webp",
        "Рол Зелений дракон": "images/eurasia-green-dragon.webp",
        "Рамен": "images/eurasia-ramen.webp",
        "Місо-суп": "images/eurasia-miso-soup.webp",
        "Матча": "images/eurasia-matcha.webp"
    },
    "milk-bar": {
        "Чизкейк": "images/milk-bar-cheesecake.jpeg",
        "Три молока": "images/milk-bar-tres-leches.jpeg",
        "Морозиво": "images/milk-bar-ice-cream.jpeg"
    },
    "holy-burger": {
        "Бургер": "images/holy-moly-burger.webp",
        "Чизбургер": "images/holy-moly-cheeseburger.webp",
        "Смузі боул": "images/holy-moly-smoothie-bowl.webp",
        "Панкейки": "images/holy-moly-pancakes.webp"
    },
    "good-girl": {
        "Канеле": "images/good-girl-canele.webp",
        "Калита": "images/good-girl-kalyta.webp",
        "Пряник": "images/good-girl-gingerbread.webp"
    },
    "honey": {
        "Панкейки": "images/honey-pancakes.webp",
        "Омлет": "images/honey-omelette.webp",
        "Чизкейк": "images/honey-cheesecake.webp",
        "Круасан": "images/honey-croissant.webp",
        "Матча": "images/honey-matcha.webp"
    }
};
    const districts = { any: 'Усі райони', holosiivskyi: 'Голосіївський', darnytskyi: 'Дарницький', desnianskyi: 'Деснянський', dniprovskyi: 'Дніпровський', obolonskyi: 'Оболонський', pecherskyi: 'Печерський', podilskyi: 'Подільський', sviatoshynskyi: 'Святошинський', solomianskyi: 'Солом’янський', shevchenkivskyi: 'Шевченківський' };
    const normalize = value => String(value).toLocaleLowerCase('uk').replace(/[’'`]/g, '').replace(/\s+/g, ' ').trim();
    function read(key, fallback) {
        try { const raw = localStorage.getItem(key); return raw === null ? fallback : JSON.parse(raw); }
        catch { return fallback; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
    }
    const catalogKey = 'foodmap_catalog_v4';
    const isOfficialLink = value => { try { const url = new URL(value); return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password; } catch { return false; } };
    const stored = read(catalogKey, null);
    const catalog = stored && typeof stored === 'object' && !Array.isArray(stored) ? Object.fromEntries(Object.entries(stored).filter(([,item]) => item && isOfficialLink(item.website))) : defaults;
    const cuisineKey = item => ({'Домашня кухня':'ukrainian','Українська кухня':'ukrainian','Морепродукти':'seafood','Італійська кухня':'italian','Грузинська кухня':'georgian','Азійська кухня':'asian','Сніданки та десерти':'cafe','Фастфуд':'fastfood','Здорова кухня':'healthy'}[item.cuisine] || 'other');
    const categoryMatches = (name, category) => !category || category === 'all' || Boolean(categories[category]?.terms.some(term => normalize(name).includes(term)));
    const aliases = {'суші':'sushi','роли':'sushi','морепродукти':'seafood','паста':'pasta','суп':'soups','супи':'soups','салат':'salads','салати':'salads','десерти':'desserts','сніданки':'breakfast','напої':'drinks','фастфуд':'burgers','вареники та хінкалі':'dumplings'};
    const english = name => typeof FoodMapI18n !== 'undefined' ? FoodMapI18n.english(name) : name;
    const englishAliases = {sushi:'sushi', rolls:'sushi', seafood:'seafood', pasta:'pasta', soup:'soups', soups:'soups', salad:'salads', salads:'salads', desserts:'desserts', breakfast:'breakfast', drinks:'drinks', beverages:'drinks', 'fast food':'burgers', dumplings:'dumplings', 'varenyky & khinkali':'dumplings'};
    const nameMatches = (name, query) => normalize(name).includes(query) || normalize(english(name)).includes(query);
    const matchesDish = (name, query) => {
        if (Object.hasOwn(englishAliases, query)) return categoryMatches(name, englishAliases[query]);
        const enTerm = ({burgers:'burger', cheeseburgers:'cheeseburger', pizzas:'pizza', borsch:'borscht', borshch:'borscht', pierogi:'varenyky', vareniki:'varenyky', 'chicken kiev':'chicken kyiv', 'french fry':'french fries', 'syrniki':'syrnyky', 'fries':'french fries', 'omelet':'omelette'})[query] || query;
        if (Object.hasOwn(aliases, query)) return categoryMatches(name, aliases[query]);
        const term = ({'бургери':'бургер','чизбургери':'чизбургер','лазанья':'лазанья','лазання':'лазанья','хачапури':'хачапурі','роллы':'рол','ролли':'рол'})[query] || query;
        return normalize(name).includes(term) || normalize(english(name)).includes(enTerm);
    };
    const canonicalDish = name => Object.values(defaults).flatMap(item=>Object.keys(item.menu)).find(key=>normalize(english(key))===normalize(name) || normalize(key)===normalize(name)) || name;
    const dishPhoto = (name, id) => {
        const exact = photos[id]?.[name];
        if (exact) return exact;
        for (const menu of Object.values(photos)) {
            const match = Object.keys(menu).find(dish => normalize(dish) === normalize(name));
            if (match) return menu[match];
        }
        return null;
    };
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
        const t = typeof FMt === 'function' ? FMt : (text, vars={}) => text.replace(/\{(\w+)\}/g, (_,key)=>vars[key] ?? '');
        return `${rating.value.toFixed(1)}/5 · ${rating.count ? t('Оцінок FoodMap: {count}',{count:rating.count}) : t('Демонстраційний рейтинг')}`;
    }
    function matchesRestaurant(id, item, state) {
        const items = matchingItems(item, state.queries, state.applied, state.category);
        const cuisineMatches = state.cuisine === 'all' || (state.cuisine === 'favorites' ? state.favorites.includes(id) : cuisineKey(item) === state.cuisine);
        const rating = getRating(id, item).value;
        if (!items.length || (state.district !== 'any' && item.district !== state.district) || !cuisineMatches || rating < (state.applied.ratingMin ?? state.applied.rating ?? 1) || rating > (state.applied.ratingMax ?? 5)) return [];
        const query = normalize(state.query || '');
        if (!query || nameMatches(item.name, query)) return items;
        const liveItems = matchingItems(item, [], state.applied, state.category).filter(([name]) => matchesDish(name, query));
        if (!liveItems.length) return [];
        // Не показуємо ціни сторонніх страв. Якщо є основний запит,
        // зберігаємо всі його обов'язкові позиції та додаємо миттєві збіги.
        return state.queries.length ? [...new Map([...liveItems, ...items]).entries()] : liveItems;
    }
    return { catalog, catalogKey, isOfficialLink, districts, normalize, read, write, cuisineKey, matchingItems, matchesRestaurant, categories, categoryMatches, dishPhoto, matchesDish, getReviews, getRating, ratingLabel, nameMatches, canonicalDish };
})();
