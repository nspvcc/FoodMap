/**
 * FoodMap — Лабораторна робота №4 (v4, 2026)
 * DOM-маніпуляції, події миші/клавіатури, клієнтська валідація форм, LocalStorage,
 * швидкий перегляд закладу (Modal), миттєвий пошук, плавні scroll-ефекти
 */

document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEYS = {
        theme: 'foodmap_theme',
        userName: 'foodmap_user_name',
        fontSize: 'foodmap_font_size',
        favorites: 'foodmap_favorites'
    };

    const RESTAURANT_DATA = {
        puzata: {
            name: 'Пузата Хата',
            rating: '4.5',
            cuisine: 'Домашня кухня',
            address: 'Київ, Дарницький район',
            img: 'images/dish-puzata.jpg',
            menu: { 'Борщ український': 95, 'Вареники з картоплею': 110, 'Піца': 145 }
        },
        chornomorka: {
            name: 'Чорноморка',
            rating: '4.7',
            cuisine: 'Морепродукти',
            address: 'Київ, Дарницький район',
            img: 'images/dish-chornomorka.jpg',
            menu: { 'Салат зі свіжих овочів': 165, 'Рибний суп': 190, 'Піца з морепродуктами': 245 }
        },
        gastrofamily: {
            name: 'GastroFamily Market',
            rating: '4.6',
            cuisine: 'Фудхолл',
            address: 'Київ, Дарницький район',
            img: 'images/dish-gastrofamily.jpg',
            menu: { 'Борщ': 120, 'Салат': 130, 'Піца Маргарита': 175, 'Паста': 185 }
        },
        nemarket: {
            name: 'Nemarket',
            rating: '4.3',
            cuisine: 'Італійська кухня',
            address: 'Київ, Дарницький район',
            img: 'images/dish-nemarket.jpg',
            menu: { 'Борщ': 130, 'Паста тальятеле': 195, 'Піца': 210 }
        },
        pervak: {
            name: 'Pervak',
            rating: '4.8',
            cuisine: 'Українська кухня',
            address: 'вул. Рогнідинська, 2, Київ',
            img: 'images/dish-pervak.jpg',
            menu: { 'Вареники з картоплею': 140, 'Борщ із салом та пампушками': 180, 'Котлета по-київськи': 220 }
        }
    };

    const ICON_MOON = '<svg class="icon icon-theme" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    const ICON_SUN = '<svg class="icon icon-theme" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';

    // =========================================================================
    // Єдиний плаваючий Toast для мікро-зворотного зв'язку
    // =========================================================================
    let toastTimer = null;
    function showToast(message) {
        let toast = document.getElementById('app-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'app-toast';
            toast.className = 'app-toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.append(toast);
        }
        toast.textContent = message;
        toast.classList.add('is-visible');

        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 1800);
    }

    // =========================================================================
    // 2.1. Маніпуляція елементами DOM
    // =========================================================================
    function styleTargetElements() {
        const infoPanels = document.querySelectorAll(
            '.card, .info-section, .admin-section, .about-card'
        );
        infoPanels.forEach((panel) => {
            panel.style.borderLeft = '3px solid #F97316';
        });

        const metaItems = document.querySelectorAll('.restaurant-card .meta');
        metaItems.forEach((meta) => {
            meta.style.color = '#EA580C';
            meta.style.fontWeight = '600';
        });

        const dishChips = document.querySelectorAll('.dish-chip');
        dishChips.forEach((chip) => {
            chip.style.borderColor = 'rgba(249, 115, 22, 0.24)';
        });
    }

    function appendDynamicNote() {
        const main = document.querySelector('main');
        if (!main) return;

        let note = document.getElementById('js-dynamic-note');
        if (!note) {
            note = document.createElement('p');
            note.id = 'js-dynamic-note';
            note.className = 'js-dynamic-note';
            main.append(note);
        }

        const savedName = localStorage.getItem(STORAGE_KEYS.userName);
        if (savedName) {
            note.textContent = `Вітаємо, ${savedName}! Інтерактивні функції FoodMap активні — натискайте ↑ / ↓ для зміни розміру шрифту.`;
        } else {
            note.textContent = 'Інтерактивні функції FoodMap активні — натискайте клавіші ↑ / ↓ для зміни розміру шрифту сторінки.';
        }
    }

    // =========================================================================
    // 2.2. Динамічний контент: дата у футері + акордеон + чіпси + фото закладу
    // =========================================================================
    function renderCurrentDateInFooter() {
        const footerBottom = document.querySelector('.footer-bottom') || document.querySelector('footer');
        if (!footerBottom) return;

        const now = new Date();
        const formattedDate = now.toLocaleDateString('uk-UA', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        let dateEl = footerBottom.querySelector('.footer-current-date');
        if (!dateEl) {
            dateEl = document.createElement('p');
            dateEl.className = 'footer-current-date';
            footerBottom.append(dateEl);
        }

        dateEl.textContent = `Поточна дата: ${formattedDate}`;
    }

    function initAccordions() {
        const toggleButtons = document.querySelectorAll('.accordion-toggle');

        toggleButtons.forEach((button) => {
            const targetId = button.getAttribute('aria-controls');
            const content = targetId
                ? document.getElementById(targetId)
                : button.nextElementSibling;

            if (!content) return;

            button.addEventListener('click', () => {
                const isExpanded = button.getAttribute('aria-expanded') === 'true';
                button.setAttribute('aria-expanded', String(!isExpanded));
                content.hidden = isExpanded;
                button.textContent = isExpanded ? 'Показати більше' : 'Приховати';
            });
        });
    }

    function initQuickDishChips() {
        const dishInput = document.getElementById('dish-input');
        const chips = document.querySelectorAll('.chip-btn');
        if (!dishInput || !chips.length) return;

        chips.forEach((chip) => {
            chip.addEventListener('click', () => {
                dishInput.value = chip.dataset.dish || chip.textContent.trim();
                dishInput.focus();
            });
        });
    }

    function initRestaurantHeroPhoto() {
        const heroImg = document.getElementById('restaurant-hero-img');
        if (!heroImg) return;

        const params = new URLSearchParams(window.location.search);
        const id = (params.get('id') || 'pervak').toLowerCase();
        const item = RESTAURANT_DATA[id] || RESTAURANT_DATA.pervak;

        heroImg.src = item.img;
        heroImg.alt = `${item.name} — фірмові страви`;
    }

    // =========================================================================
    // Scroll Progress Bar + Header Elevation + Back-to-Top + Scroll Reveal
    // =========================================================================
    function initScrollPolish() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.setAttribute('aria-hidden', 'true');
        document.body.prepend(progressBar);

        const backToTop = document.createElement('button');
        backToTop.type = 'button';
        backToTop.className = 'back-to-top';
        backToTop.setAttribute('aria-label', 'Повернутися вгору');
        backToTop.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
        document.body.append(backToTop);

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        const header = document.querySelector('header');
        function onScroll() {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

            progressBar.style.width = `${percent}%`;
            if (header) {
                header.classList.toggle('is-scrolled', scrollTop > 12);
            }
            backToTop.classList.toggle('is-visible', scrollTop > 320);
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // Scroll Reveal via IntersectionObserver
        const revealTargets = document.querySelectorAll(
            '.restaurant-card, .bento-tile, .category-card, .accordion-box, .about-card, .admin-section'
        );

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-revealed');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

            revealTargets.forEach((el, idx) => {
                el.classList.add('reveal-item');
                el.style.transitionDelay = `${Math.min(idx % 4, 3) * 55}ms`;
                observer.observe(el);
            });
        }
    }

    // =========================================================================
    // Quick View Modal («Швидкий перегляд» на картках закладів)
    // =========================================================================
    function initQuickViewModal() {
        const triggers = document.querySelectorAll('.quick-view-btn');
        if (!triggers.length) return;

        const backdrop = document.createElement('div');
        backdrop.className = 'qv-backdrop';
        backdrop.id = 'quick-view-modal';
        backdrop.setAttribute('role', 'dialog');
        backdrop.setAttribute('aria-modal', 'true');
        backdrop.setAttribute('aria-labelledby', 'qv-title');
        backdrop.innerHTML = `
            <div class="qv-modal">
                <div class="qv-media">
                    <img id="qv-img" src="" alt="">
                    <button type="button" class="qv-close" aria-label="Закрити вікно">&times;</button>
                </div>
                <div class="qv-body">
                    <h2 id="qv-title"></h2>
                    <div class="qv-meta-row">
                        <span class="qv-rating-pill" id="qv-rating"></span>
                        <span id="qv-cuisine"></span>
                        <span id="qv-address"></span>
                    </div>
                    <ul class="qv-menu-list" id="qv-menu"></ul>
                    <div class="qv-actions">
                        <button type="button" class="btn-secondary qv-close-secondary">Закрити</button>
                        <a id="qv-link" class="btn-primary" href="restaurant.html">Відкрити заклад</a>
                    </div>
                </div>
            </div>
        `;
        document.body.append(backdrop);

        const imgEl = backdrop.querySelector('#qv-img');
        const titleEl = backdrop.querySelector('#qv-title');
        const ratingEl = backdrop.querySelector('#qv-rating');
        const cuisineEl = backdrop.querySelector('#qv-cuisine');
        const addressEl = backdrop.querySelector('#qv-address');
        const menuEl = backdrop.querySelector('#qv-menu');
        const linkEl = backdrop.querySelector('#qv-link');

        function closeModal() {
            backdrop.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        function openModal(id) {
            const item = RESTAURANT_DATA[id];
            if (!item) return;

            imgEl.src = item.img;
            imgEl.alt = item.name;
            titleEl.textContent = item.name;
            ratingEl.textContent = `★ ${item.rating}`;
            cuisineEl.textContent = item.cuisine;
            addressEl.textContent = item.address;
            linkEl.href = `restaurant.html?id=${id}`;

            menuEl.innerHTML = '';
            Object.entries(item.menu).forEach(([dish, price]) => {
                const li = document.createElement('li');
                const nameSpan = document.createElement('span');
                nameSpan.textContent = dish;
                const priceStrong = document.createElement('strong');
                priceStrong.textContent = `${price} ₴`;
                li.append(nameSpan, priceStrong);
                menuEl.append(li);
            });

            backdrop.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }

        triggers.forEach((btn) => {
            btn.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                openModal(btn.dataset.qvId);
            });
        });

        backdrop.querySelector('.qv-close').addEventListener('click', closeModal);
        backdrop.querySelector('.qv-close-secondary').addEventListener('click', closeModal);
        backdrop.addEventListener('click', (event) => {
            if (event.target === backdrop) closeModal();
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && backdrop.classList.contains('is-open')) {
                closeModal();
            }
        });
    }

    // =========================================================================
    // Обране (LocalStorage) + Миттєвий пошук + Фільтр кухні + Сортування
    // =========================================================================
    function getFavorites() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.favorites);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function saveFavorites(list) {
        localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(list));
    }

    function initFavoritesAndToolbar() {
        let favorites = getFavorites();

        function syncFavButtons() {
            document.querySelectorAll('.fav-btn').forEach((btn) => {
                const id = btn.dataset.favId;
                const isFav = favorites.includes(id);
                btn.classList.toggle('is-favorite', isFav);
                btn.setAttribute('aria-pressed', String(isFav));
                btn.title = isFav ? 'Прибрати з обраного' : 'Додати в обране';
            });

            const favCounter = document.getElementById('fav-count');
            if (favCounter) {
                favCounter.textContent = favorites.length ? ` (${favorites.length})` : '';
            }
        }

        const resultsList = document.getElementById('results-list');
        const cuisinePills = document.querySelectorAll('.cuisine-pill');
        const sortSelect = document.getElementById('sort-select');
        const liveSearchInput = document.getElementById('live-search-input');

        let activeCuisine = 'all';
        const initialCards = resultsList
            ? Array.from(resultsList.querySelectorAll('.restaurant-card'))
            : [];

        function getCardMinPrice(card) {
            try {
                const menu = JSON.parse(card.dataset.menu || '{}');
                const prices = Object.values(menu).map(Number).filter((n) => !Number.isNaN(n));
                return prices.length ? Math.min(...prices) : Infinity;
            } catch {
                return Infinity;
            }
        }

        function applyToolbarView() {
            if (!resultsList || !initialCards.length) return;

            const query = liveSearchInput ? liveSearchInput.value.trim().toLowerCase() : '';
            const sortValue = sortSelect ? sortSelect.value : 'default';
            const ordered = [...initialCards];

            if (sortValue === 'rating-desc') {
                ordered.sort((a, b) => parseFloat(b.dataset.rating || 0) - parseFloat(a.dataset.rating || 0));
            } else if (sortValue === 'price-asc') {
                ordered.sort((a, b) => getCardMinPrice(a) - getCardMinPrice(b));
            } else if (sortValue === 'price-desc') {
                ordered.sort((a, b) => getCardMinPrice(b) - getCardMinPrice(a));
            }

            let visibleCount = 0;
            ordered.forEach((card) => {
                const cardId = card.dataset.id || '';
                const cardCuisine = card.dataset.cuisine || '';
                const cardText = `${card.textContent} ${card.dataset.menu || ''}`.toLowerCase();

                let matchesCuisine = true;
                if (activeCuisine === 'favorites') {
                    matchesCuisine = favorites.includes(cardId);
                } else if (activeCuisine !== 'all') {
                    matchesCuisine = cardCuisine === activeCuisine;
                }

                const matchesQuery = !query || cardText.includes(query);
                const visible = matchesCuisine && matchesQuery;

                card.style.display = visible ? '' : 'none';
                if (visible) visibleCount += 1;

                resultsList.append(card);
            });

            let emptyMsg = resultsList.querySelector('.empty-results-msg');
            if (visibleCount === 0) {
                if (!emptyMsg) {
                    emptyMsg = document.createElement('div');
                    emptyMsg.className = 'empty-results-msg';
                    resultsList.append(emptyMsg);
                }
                emptyMsg.textContent = activeCuisine === 'favorites'
                    ? 'Список обраних закладів порожній. Натисніть на сердечко на будь-якій картці.'
                    : 'За вашим запитом закладів не знайдено. Спробуйте змінити фільтри.';
                emptyMsg.hidden = false;
            } else if (emptyMsg) {
                emptyMsg.hidden = true;
            }
        }

        document.querySelectorAll('.fav-btn').forEach((btn) => {
            btn.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                const id = btn.dataset.favId;
                if (!id) return;

                const name = (RESTAURANT_DATA[id] && RESTAURANT_DATA[id].name) || 'Заклад';
                if (favorites.includes(id)) {
                    favorites = favorites.filter((item) => item !== id);
                    showToast(`${name} прибрано з обраного`);
                } else {
                    favorites.push(id);
                    showToast(`${name} додано в обране`);
                }

                saveFavorites(favorites);
                syncFavButtons();
                applyToolbarView();
            });
        });

        cuisinePills.forEach((pill) => {
            pill.addEventListener('click', () => {
                cuisinePills.forEach((p) => p.classList.remove('is-active'));
                pill.classList.add('is-active');
                activeCuisine = pill.dataset.filterCuisine || 'all';
                applyToolbarView();
            });
        });

        if (sortSelect) {
            sortSelect.addEventListener('change', applyToolbarView);
        }

        if (liveSearchInput) {
            liveSearchInput.addEventListener('input', applyToolbarView);
        }

        syncFavButtons();
    }

    // =========================================================================
    // 3.1. та 5. Перемикання теми (dark-theme) + LocalStorage
    // =========================================================================
    function initThemeToggle() {
        const button = document.getElementById('theme-toggle');

        function applyTheme(theme) {
            const isDark = theme === 'dark';
            document.body.classList.toggle('dark-theme', isDark);

            if (button) {
                button.setAttribute('aria-pressed', String(isDark));
                button.innerHTML = isDark
                    ? `${ICON_SUN}<span>Світла тема</span>`
                    : `${ICON_MOON}<span>Темна тема</span>`;
            }
        }

        const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
        applyTheme(savedTheme);

        if (button) {
            button.addEventListener('click', () => {
                const nextTheme = document.body.classList.contains('dark-theme')
                    ? 'light'
                    : 'dark';
                localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
                applyTheme(nextTheme);
                showToast(nextTheme === 'dark' ? 'Увімкнено темну тему' : 'Увімкнено світлу тему');
            });
        }
    }

    // =========================================================================
    // 3.2. Події миші (підсвітка меню JS-класами) та клавіатури (ArrowUp/Down)
    // =========================================================================
    function initNavHoverHighlight() {
        const navLinks = document.querySelectorAll('.site-nav a');

        navLinks.forEach((link) => {
            link.addEventListener('mouseenter', () => {
                link.classList.add('js-nav-hover');
            });

            link.addEventListener('mouseleave', () => {
                link.classList.remove('js-nav-hover');
            });
        });
    }

    function initFontSizeKeyboardControl() {
        const MIN_SIZE = 12;
        const MAX_SIZE = 22;
        const DEFAULT_SIZE = 16;

        let currentSize = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize), 10);
        if (Number.isNaN(currentSize) || currentSize < MIN_SIZE || currentSize > MAX_SIZE) {
            currentSize = DEFAULT_SIZE;
        }
        document.documentElement.style.fontSize = `${currentSize}px`;

        document.addEventListener('keydown', (event) => {
            const activeTag = document.activeElement ? document.activeElement.tagName : '';
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) {
                return;
            }

            if (event.key === 'ArrowUp') {
                event.preventDefault();
                if (currentSize < MAX_SIZE) {
                    currentSize += 1;
                    document.documentElement.style.fontSize = `${currentSize}px`;
                    localStorage.setItem(STORAGE_KEYS.fontSize, String(currentSize));
                }
                showToast(`Розмір шрифту: ${currentSize}px`);
            } else if (event.key === 'ArrowDown') {
                event.preventDefault();
                if (currentSize > MIN_SIZE) {
                    currentSize -= 1;
                    document.documentElement.style.fontSize = `${currentSize}px`;
                    localStorage.setItem(STORAGE_KEYS.fontSize, String(currentSize));
                }
                showToast(`Розмір шрифту: ${currentSize}px`);
            }
        });
    }

    // =========================================================================
    // 4. Клієнтська валідація контактної форми (contacts.html)
    // =========================================================================
    function initContactFormValidation() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const nameInput = document.getElementById('user-name');
        const emailInput = document.getElementById('user-email');
        const messageInput = document.getElementById('message');
        const summaryBox = form.querySelector('.form-summary');
        const resultBox = document.getElementById('form-result');

        const savedName = localStorage.getItem(STORAGE_KEYS.userName);
        if (savedName && nameInput && !nameInput.value) {
            nameInput.value = savedName;
        }

        function setFieldError(input, message) {
            input.classList.add('js-input-error');
            input.setAttribute('aria-invalid', 'true');

            let errorEl = input.parentElement.querySelector('.js-field-error');
            if (!errorEl) {
                errorEl = document.createElement('span');
                errorEl.className = 'js-field-error';
                input.parentElement.append(errorEl);
            }
            errorEl.textContent = message;
        }

        function clearFieldError(input) {
            input.classList.remove('js-input-error');
            input.removeAttribute('aria-invalid');
            const errorEl = input.parentElement.querySelector('.js-field-error');
            if (errorEl) {
                errorEl.remove();
            }
        }

        [nameInput, emailInput, messageInput].forEach((field) => {
            if (!field) return;
            field.addEventListener('input', () => {
                clearFieldError(field);
                if (summaryBox) {
                    summaryBox.textContent = '';
                    summaryBox.classList.remove('is-error', 'is-success');
                }
            });
        });

        form.addEventListener('submit', (event) => {
            event.preventDefault();

            [nameInput, emailInput, messageInput].forEach((field) => {
                if (field) clearFieldError(field);
            });

            if (summaryBox) {
                summaryBox.textContent = '';
                summaryBox.classList.remove('is-error', 'is-success');
            }
            if (resultBox) {
                resultBox.hidden = true;
                resultBox.textContent = '';
            }

            const nameValue = nameInput ? nameInput.value.trim() : '';
            const emailValue = emailInput ? emailInput.value.trim() : '';
            const messageValue = messageInput ? messageInput.value.trim() : '';

            let isValid = true;

            if (nameValue.length < 3) {
                setFieldError(nameInput, "Ім'я має містити мінімум 3 символи.");
                isValid = false;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            if (!emailPattern.test(emailValue)) {
                setFieldError(emailInput, 'Введіть коректний Email (наприклад: name@example.com).');
                isValid = false;
            }

            if (messageValue.length < 10) {
                setFieldError(messageInput, 'Повідомлення має містити щонайменше 10 символів.');
                isValid = false;
            }

            if (!isValid) {
                if (summaryBox) {
                    summaryBox.textContent = 'Перевірте правильність заповнення полів форми.';
                    summaryBox.classList.add('is-error');
                }
                return;
            }

            const formData = {
                name: nameValue,
                email: emailValue,
                message: messageValue,
                sentAt: new Date().toLocaleString('uk-UA')
            };
            console.log('Надіслані дані контактної форми FoodMap:', formData);

            localStorage.setItem(STORAGE_KEYS.userName, nameValue);
            appendDynamicNote();

            form.reset();

            if (summaryBox) {
                summaryBox.textContent = 'Форма успішно надіслана!';
                summaryBox.classList.add('is-success');
            }

            if (resultBox) {
                resultBox.hidden = false;
                resultBox.innerHTML = '';

                const title = document.createElement('p');
                title.innerHTML = '<strong>Форма успішно надіслана!</strong>';

                const details = document.createElement('p');
                details.textContent = `Відправник: ${formData.name} (${formData.email}) — «${formData.message}»`;

                resultBox.append(title, details);
            }
            showToast('Повідомлення успішно надіслано!');
        });
    }

    // =========================================================================
    // Інтерактивне видалення рядків в адмін-панелі + Fallback бургер-меню
    // =========================================================================
    function initAdminTableActions() {
        document.querySelectorAll('.table-wrapper .btn-danger').forEach((btn) => {
            btn.addEventListener('click', () => {
                const row = btn.closest('tr');
                if (!row) return;
                const dishCell = row.querySelector('td[data-label="Страва"]');
                const dishName = dishCell ? dishCell.textContent.trim() : 'Позицію';
                row.style.opacity = '0';
                setTimeout(() => {
                    row.remove();
                    showToast(`«${dishName}» видалено з меню`);
                }, 220);
            });
        });
    }

    function initBurgerFallback() {
        const toggle = document.querySelector('.nav-toggle');
        const nav = document.getElementById('main-nav');
        if (!toggle || !nav) return;

        toggle.addEventListener('click', () => {
            setTimeout(() => {
                const expanded = toggle.getAttribute('aria-expanded') === 'true';
                nav.classList.toggle('is-open', expanded);
            }, 0);
        });
    }

    styleTargetElements();
    appendDynamicNote();
    renderCurrentDateInFooter();
    initAccordions();
    initQuickDishChips();
    initRestaurantHeroPhoto();
    initScrollPolish();
    initQuickViewModal();
    initFavoritesAndToolbar();
    initThemeToggle();
    initNavHoverHighlight();
    initFontSizeKeyboardControl();
    initContactFormValidation();
    initAdminTableActions();
    initBurgerFallback();
});
