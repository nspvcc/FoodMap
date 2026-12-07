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

    const RESTAURANT_DATA = FoodMap.catalog;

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
    // Актуальні дані рекомендованих карток після змін в адмінпанелі.
    function renderDishCategories() {
        const grid = document.getElementById('dish-categories');
        if (!grid) return;
        for (const [id, category] of Object.entries(FoodMap.categories)) {
            const card = document.createElement('a'); card.className = 'category-card';
            card.href = id === 'all' ? 'search.html' : `search.html?category=${encodeURIComponent(id)}`;
            if (category.image) {
                const image = document.createElement('img'); image.className = 'category-thumb'; image.src = `images/${category.image}`; image.alt = ''; image.loading = 'lazy'; card.append(image);
            } else {
                const icon = document.createElement('span'); icon.className = 'category-thumb category-symbol'; icon.setAttribute('aria-hidden','true');
                icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h12v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM17 9h2a2 2 0 0 1 0 4h-2M3 21h17M9 3v3m4-3v3"/></svg>'; card.append(icon);
            }
            const prices=Object.values(RESTAURANT_DATA).filter(item=>item.active!==false).flatMap(item=>Object.entries(item.menu).filter(([name])=>FoodMap.categoryMatches(name,id)).map(([,price])=>+price));
            const text=document.createElement('div'), title=document.createElement('strong'), sub=document.createElement('small');
            title.textContent=FMt(category.label); sub.textContent=prices.length ? FMt('від {price} грн',{price:Math.min(...prices)}) : FMt('Поки немає страв');
            text.append(title,sub);card.append(text);grid.append(card);
        }
    }

    function syncFeaturedCards() {
        document.querySelectorAll('.featured-grid .restaurant-card').forEach(card => {
            const item = RESTAURANT_DATA[card.dataset.id];
            if (!item || item.active===false) { card.hidden = true; return; }
            const image=card.querySelector('img'); if(image) { image.src=item.img; image.alt=FMt('Ілюстративне фото страви — {name}',{name:FMt(item.name)}); }
            const badge=card.querySelector('.card-badge-tag'); if(badge) badge.textContent=FMt(item.cuisine);
            const rating=card.querySelector('.card-badge-rating');
            if(rating) { const current=FoodMap.getRating(card.dataset.id, item); rating.lastChild.textContent=` ${current.value.toFixed(1)}`; rating.title=FoodMap.ratingLabel(current); rating.setAttribute('aria-label',rating.title); }
            const link=card.querySelector('h3 a'); if(link) link.textContent=FMt(item.name);
            const address = card.querySelector('.card-address');
            if (address) address.lastChild.textContent = ` ${FMt(item.address)}`;
            const chips = card.querySelector('.dish-chips');
            if (!chips) return;
            chips.replaceChildren();
            for (const [dish, price] of Object.entries(item.menu).slice(0,3)) {
                const chip = document.createElement('span'); chip.className = 'dish-chip';
                const strong = document.createElement('strong'); strong.textContent = FMt('{price} грн',{price});
                chip.append(`${FMt(dish)} · `, strong); chips.append(chip);
            }
            if (!chips.children.length) chips.textContent = FMt("Меню поки не додано.");
        });
    }

    function initCardNavigation() {
        document.querySelectorAll('.restaurant-card').forEach(card => {
            const link=card.querySelector('h3 a');
            if (!link) return;
            card.classList.add('clickable-card');
            card.addEventListener('click', event => {
                if (event.defaultPrevented || event.target.closest('a, button, input, select, textarea, label') || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || window.getSelection()?.toString()) return;
                location.href=link.href;
            });
        });
    }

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
        if (!main || !document.getElementById('dish-input')) return;

        let note = document.getElementById('js-dynamic-note');
        if (!note) {
            note = document.createElement('p');
            note.id = 'js-dynamic-note';
            note.className = 'js-dynamic-note';
            main.append(note);
        }

        note.textContent = FMt('Не знайшли потрібну страву?') + ' ';
        const link = document.createElement('a');
        link.href = 'contacts.html';
        link.textContent = FMt("Напишіть нам.");
        note.append(link);
    }

    // =========================================================================
    // 2.2. Динамічний контент: дата у футері + акордеон + чіпси + фото закладу
    // =========================================================================
    function renderCurrentDateInFooter() {
        const footerBottom = document.querySelector('.footer-bottom') || document.querySelector('footer');
        if (!footerBottom) return;

        const now = new Date();
        const formattedDate = now.toLocaleDateString(FoodMapI18n.locale, {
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

        dateEl.textContent = FMt('Поточна дата: {date}',{date:formattedDate});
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
                button.textContent = isExpanded ? FMt("Показати більше") : FMt("Приховати");
            });
        });
    }

    function initQuickDishChips() {
        const dishInput = document.getElementById('dish-input');
        const chips = document.querySelectorAll('.chip-btn');
        if (!dishInput || !chips.length) return;

        chips.forEach((chip) => {
            chip.addEventListener('click', () => {
                dishInput.value = chip.textContent.trim();
                dishInput.focus();
            });
        });
    }

    function initRestaurantHeroPhoto() {
        const heroImg = document.getElementById('restaurant-hero-img');
        const id = new URLSearchParams(location.search).get('id');
        const item = Object.hasOwn(RESTAURANT_DATA, id) ? RESTAURANT_DATA[id] : null;
        if (!heroImg || !item || item.active===false) return;
        heroImg.src = item.img;
        heroImg.alt = FMt('Ілюстративне фото страви — {name}',{name:FMt(item.name)});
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
        backToTop.setAttribute('aria-label', FMt("Повернутися вгору"));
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
                    <img id="qv-img" src="images/background.webp" alt="">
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
                        <a id="qv-website" class="btn-secondary official-site-link" target="_blank" rel="noopener noreferrer" hidden>Офіційний сайт ↗</a>
                    </div>
                </div>
            </div>
        `;
        document.body.append(backdrop);
        FoodMapI18n.localize(backdrop);

        const imgEl = backdrop.querySelector('#qv-img');
        const titleEl = backdrop.querySelector('#qv-title');
        const ratingEl = backdrop.querySelector('#qv-rating');
        const cuisineEl = backdrop.querySelector('#qv-cuisine');
        const addressEl = backdrop.querySelector('#qv-address');
        const menuEl = backdrop.querySelector('#qv-menu');
        const linkEl = backdrop.querySelector('#qv-link');
        const officialEl = backdrop.querySelector('#qv-website');

        function closeModal() {
            backdrop.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        function openModal(id) {
            const item = Object.hasOwn(RESTAURANT_DATA, id) ? RESTAURANT_DATA[id] : null;
            if (!item || item.active===false) return;

            imgEl.src = item.img;
            imgEl.alt = FMt('Ілюстративне фото страви — {name}',{name:FMt(item.name)});
            titleEl.textContent = FMt(item.name);
            ratingEl.textContent = `★ ${FoodMap.ratingLabel(FoodMap.getRating(id, item))}`;
            cuisineEl.textContent = FMt(item.cuisine);
            addressEl.textContent = FMt(item.address);
            linkEl.href = `restaurant.html?id=${encodeURIComponent(id)}${window.foodmapSearchBack ? `&back=${encodeURIComponent(window.foodmapSearchBack)}` : ''}`;

            officialEl.hidden=!FoodMap.isOfficialLink(item.website);
            if(!officialEl.hidden) officialEl.href=item.website;
            menuEl.innerHTML = '';
            Object.entries(item.menu).forEach(([dish, price]) => {
                const li = document.createElement('li');
                const nameSpan = document.createElement('span');
                nameSpan.textContent = FMt(dish);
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
            return Array.isArray(parsed) ? parsed.filter(id => Object.hasOwn(RESTAURANT_DATA,id)) : [];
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
                btn.title = isFav ? FMt("Прибрати з обраного") : FMt("Додати в обране");
            });

            const favCounter = document.getElementById('fav-count');
            if (favCounter) {
                favCounter.textContent = favorites.length ? ` (${favorites.length})` : '';
            }
        }

        document.querySelectorAll('.fav-btn').forEach((btn) => {
            btn.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                const id = btn.dataset.favId;
                if (!id) return;

                const name = FMt((RESTAURANT_DATA[id] && RESTAURANT_DATA[id].name) || 'Заклад');
                if (favorites.includes(id)) {
                    favorites = favorites.filter((item) => item !== id);
                    showToast(FMt('{name} прибрано з обраного',{name}));
                } else {
                    favorites.push(id);
                    showToast(FMt('{name} додано в обране',{name}));
                }

                saveFavorites(favorites);
                syncFavButtons();
                document.dispatchEvent(new Event('foodmap:favorites-changed'));
            });
        });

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
                button.setAttribute('aria-label',FMt(isDark ? 'Світла тема' : 'Темна тема'));
                button.innerHTML = isDark
                    ? `${ICON_SUN}<span>${FMt('Світла тема')}</span>`
                    : `${ICON_MOON}<span>${FMt('Темна тема')}</span>`;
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
                showToast(nextTheme === 'dark' ? FMt("Увімкнено темну тему") : FMt("Увімкнено світлу тему"));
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
                showToast(FMt('Розмір шрифту: {size}px',{size:currentSize}));
            } else if (event.key === 'ArrowDown') {
                event.preventDefault();
                if (currentSize > MIN_SIZE) {
                    currentSize -= 1;
                    document.documentElement.style.fontSize = `${currentSize}px`;
                    localStorage.setItem(STORAGE_KEYS.fontSize, String(currentSize));
                }
                showToast(FMt('Розмір шрифту: {size}px',{size:currentSize}));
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
                setFieldError(nameInput, FMt("Ім'я має містити мінімум 3 символи."));
                isValid = false;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            if (!emailPattern.test(emailValue)) {
                setFieldError(emailInput, FMt("Введіть коректну електронну адресу."));
                isValid = false;
            }

            if (messageValue.length < 10) {
                setFieldError(messageInput, FMt("Повідомлення має містити щонайменше 10 символів."));
                isValid = false;
            }

            if (!isValid) {
                if (summaryBox) {
                    summaryBox.textContent = FMt("Перевірте правильність заповнення полів форми.");
                    summaryBox.classList.add('is-error');
                }
                return;
            }

            const formData = {
                name: nameValue,
                email: emailValue,
                message: messageValue,
                sentAt: new Date().toLocaleString(FoodMapI18n.locale)
            };
            console.log(FMt("Надіслані дані контактної форми FoodMap:"), formData);

            localStorage.setItem(STORAGE_KEYS.userName, nameValue);
            appendDynamicNote();

            form.reset();

            if (summaryBox) {
                summaryBox.textContent = FMt("Форма успішно надіслана!");
                summaryBox.classList.add('is-success');
            }

            if (resultBox) {
                resultBox.hidden = false;
                resultBox.innerHTML = '';

                const title = document.createElement('p');
                const strong = document.createElement('strong'); strong.textContent=FMt("Форма успішно надіслана!"); title.append(strong);

                const details = document.createElement('p');
                details.textContent = FMt('Відправник: {name} ({email}) — «{message}»',formData);

                resultBox.append(title, details);
            }
            showToast(FMt("Повідомлення успішно надіслано!"));
        });
    }

    // =========================================================================
    // Інтерактивне видалення рядків в адмін-панелі + Fallback бургер-меню
    // =========================================================================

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

    renderDishCategories();
    syncFeaturedCards();
    window.addEventListener('pageshow', event => { if (event.persisted) syncFeaturedCards(); });
    window.addEventListener('storage', event => { if (event.key === null || event.key.startsWith('foodmap_reviews_')) syncFeaturedCards(); });
    initCardNavigation();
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
    initBurgerFallback();
});
