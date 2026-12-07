// Спільні демонстраційні дані для пошуку, карток і сторінок закладів.
const FoodMap = (() => {
    const defaults = {
    "puzata": {
        "name": "Пузата Хата",
        "district": "darnytskyi",
        "rating": "4.5",
        "cuisine": "Домашня кухня",
        "address": "Київ, ТРЦ Piramida (Дарницький район)",
        "img": "images/puzata-cover.webp",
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
        "img": "images/chornomorka-cover.webp",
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
        "img": "images/barsuk-cover.webp",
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
        "img": "images/mimosa-cover.webp",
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
        "img": "images/pervak-cover.webp",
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
        "img": "images/mama-manana-cover.webp",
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
        "img": "images/il-molino-cover.webp",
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
        "img": "images/eurasia-cover.webp",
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
        "img": "images/milk-bar-cover.webp",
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
        "img": "images/holy-moly-cover.webp",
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
        "img": "images/good-girl-cover.webp",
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
        "img": "images/honey-cover.webp",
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
        "image": "mimosa-margherita.webp"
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
        "image": "mama-manana-khinkali.webp"
    },
    "soups": {
        "label": "Супи",
        "terms": [
            "борщ",
            "суп",
            "харчо",
            "рамен"
        ],
        "image": "puzata-borscht.webp"
    },
    "salads": {
        "label": "Салати",
        "terms": [
            "салат",
            "цезар",
            "поке"
        ],
        "image": "pervak-greek-salad.webp"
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
        "image": "milk-bar-cheesecake.webp"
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
        "image": "chornomorka-mussels.webp"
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
        "image": "barsuk-lemonade.webp"
    },
    "all": {
        "label": "Усі страви",
        "terms": [],
        "image": "hero-foodmap.webp"
    }
};
    const photos = {
    "puzata": {
        "Борщ український": "images/puzata-borscht.webp",
        "Вареники з картоплею": "images/puzata-varenyky.webp",
        "Піца": "images/puzata-pizza.webp",
        "Деруни": "images/puzata-deruny.webp",
        "Голубці": "images/puzata-holubtsi.webp",
        "Сирники": "images/puzata-syrnyky.webp",
        "Котлета по-київськи": "images/puzata-chicken-kyiv.webp",
        "Компот": "images/puzata-compote.webp"
    },
    "chornomorka": {
        "Салат зі свіжих овочів": "images/chornomorka-salad.webp",
        "Рибний суп": "images/chornomorka-fish-soup.webp",
        "Піца з морепродуктами": "images/chornomorka-seafood-pizza.webp",
        "Мідії": "images/chornomorka-mussels.webp",
        "Креветки": "images/chornomorka-shrimp.webp",
        "Лосось": "images/chornomorka-salmon.webp",
        "Устриці": "images/chornomorka-oysters.webp",
        "Лимонад": "images/chornomorka-lemonade.webp"
    },
    "barsuk": {
        "Борщ": "images/barsuk-borscht.webp",
        "Сирники": "images/barsuk-syrnyky.webp",
        "Голубці": "images/barsuk-holubtsi.webp",
        "Шашлик": "images/barsuk-shashlik.webp",
        "Бургер": "images/barsuk-burger.webp",
        "Картопля фрі": "images/barsuk-fries.webp",
        "Цезар": "images/barsuk-caesar.webp",
        "Лимонад": "images/barsuk-lemonade.webp"
    },
    "mimosa": {
        "Піца Маргарита": "images/mimosa-margherita.webp",
        "Піца Пепероні": "images/mimosa-pepperoni.webp",
        "Карбонара": "images/mimosa-carbonara.webp",
        "Різото": "images/mimosa-risotto.webp",
        "Тірамісу": "images/mimosa-tiramisu.webp",
        "Круасан": "images/mimosa-croissant.webp",
        "Чай бері панч": "images/mimosa-berry-punch-tea.webp"
    },
    "pervak": {
        "Вареники": "images/pervak-varenyky.webp",
        "Борщ": "images/pervak-borscht.webp",
        "Котлета по-київськи": "images/pervak-chicken-kyiv.webp",
        "Деруни": "images/pervak-deruny.webp",
        "Голубці": "images/pervak-holubtsi.webp",
        "Сирники": "images/pervak-syrnyky.webp",
        "Грецький салат": "images/pervak-greek-salad.webp",
        "Убе лате": "images/pervak-ube-latte.webp"
    },
    "mama-manana": {
        "Хінкалі": "images/mama-manana-khinkali.webp",
        "Хачапурі": "images/mama-manana-khachapuri.webp",
        "Овочевий салат": "images/mama-manana-salad.webp",
        "Узвар": "images/mama-manana-uzvar.webp"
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
        "Чизкейк": "images/milk-bar-cheesecake.webp",
        "Три молока": "images/milk-bar-tres-leches.webp",
        "Морозиво": "images/milk-bar-ice-cream.webp"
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
    // Migrate previously saved image paths after WebP optimization.
    const previousImagePaths = {"images/mimosa-carbonara.png": "images/mimosa-carbonara.webp", "images/mama-manana-khachapuri.png": "images/mama-manana-khachapuri.webp", "images/pervak-borscht.png": "images/pervak-borscht.webp", "images/puzata-chicken-kyiv.png": "images/puzata-chicken-kyiv.webp", "images/pervak-chicken-kyiv.png": "images/pervak-chicken-kyiv.webp", "images/chornomorka-salad.png": "images/chornomorka-salad.webp", "images/pervak-ube-latte.png": "images/pervak-ube-latte.webp", "images/mama-manana-uzvar.png": "images/mama-manana-uzvar.webp", "images/barsuk-cover.jpg": "images/barsuk-cover.webp", "images/pervak-deruny.png": "images/pervak-deruny.webp", "images/puzata-deruny.png": "images/puzata-deruny.webp", "images/mama-manana-khinkali.png": "images/mama-manana-khinkali.webp", "images/mimosa-croissant.png": "images/mimosa-croissant.webp", "images/barsuk-burger.png": "images/barsuk-burger.webp", "images/holy-moly-cover.png": "images/holy-moly-cover.webp", "images/chornomorka-fish-soup.png": "images/chornomorka-fish-soup.webp", "images/puzata-compote.png": "images/puzata-compote.webp", "images/chornomorka-mussels.png": "images/chornomorka-mussels.webp", "images/chornomorka-cover.jpg": "images/chornomorka-cover.webp", "images/il-molino-cover.png": "images/il-molino-cover.webp", "images/puzata-syrnyky.png": "images/puzata-syrnyky.webp", "images/background.jpg": "images/background.webp", "images/chornomorka-salmon.png": "images/chornomorka-salmon.webp", "images/milk-bar-cover.jpg": "images/milk-bar-cover.webp", "images/puzata-pizza.png": "images/puzata-pizza.webp", "images/eurasia-cover.jpg": "images/eurasia-cover.webp", "images/chornomorka-shrimp.png": "images/chornomorka-shrimp.webp", "images/mimosa-margherita.png": "images/mimosa-margherita.webp", "images/pervak-greek-salad.png": "images/pervak-greek-salad.webp", "images/honey-cover.png": "images/honey-cover.webp", "images/puzata-borscht.png": "images/puzata-borscht.webp", "images/barsuk-fries.png": "images/barsuk-fries.webp", "images/pervak-varenyky.png": "images/pervak-varenyky.webp", "images/barsuk-holubtsi.png": "images/barsuk-holubtsi.webp", "images/good-girl-cover.jpg": "images/good-girl-cover.webp", "images/puzata-cover.png": "images/puzata-cover.webp", "images/milk-bar-ice-cream.jpeg": "images/milk-bar-ice-cream.webp", "images/mimosa-risotto.png": "images/mimosa-risotto.webp", "images/barsuk-syrnyky.png": "images/barsuk-syrnyky.webp", "images/chornomorka-oysters.png": "images/chornomorka-oysters.webp", "images/puzata-holubtsi.png": "images/puzata-holubtsi.webp", "images/barsuk-shashlik.png": "images/barsuk-shashlik.webp", "images/hero-foodmap.jpg": "images/hero-foodmap.webp", "images/milk-bar-cheesecake.jpeg": "images/milk-bar-cheesecake.webp", "images/barsuk-lemonade.png": "images/barsuk-lemonade.webp", "images/pervak-cover.jpg": "images/pervak-cover.webp", "images/pervak-holubtsi.png": "images/pervak-holubtsi.webp", "images/chornomorka-lemonade.png": "images/chornomorka-lemonade.webp", "images/barsuk-borscht.png": "images/barsuk-borscht.webp", "images/mimosa-cover.jpg": "images/mimosa-cover.webp", "images/mimosa-pepperoni.png": "images/mimosa-pepperoni.webp", "images/pervak-syrnyky.png": "images/pervak-syrnyky.webp", "images/mimosa-berry-punch-tea.png": "images/mimosa-berry-punch-tea.webp", "images/puzata-varenyky.png": "images/puzata-varenyky.webp", "images/barsuk-caesar.png": "images/barsuk-caesar.webp", "images/mama-manana-cover.png": "images/mama-manana-cover.webp", "images/chornomorka-seafood-pizza.png": "images/chornomorka-seafood-pizza.webp", "images/milk-bar-tres-leches.jpeg": "images/milk-bar-tres-leches.webp", "images/mimosa-tiramisu.png": "images/mimosa-tiramisu.webp"};
    for (const item of Object.values(catalog)) {
        if (Object.hasOwn(previousImagePaths, item.img)) item.img = previousImagePaths[item.img];
    }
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
        if (item.active === false) return [];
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
