const menuBtn = document.getElementById('menu_btn');
const navLinks = document.getElementById('nav-links');
const menuBtnIcon = menuBtn ? menuBtn.querySelector('i') : null;

const toggleMenu = () => {
    if (!navLinks || !menuBtnIcon) return;
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    menuBtnIcon.setAttribute('class', isOpen ? 'ri-close-line' : 'ri-menu-line');
};

if (menuBtn) {
    menuBtn.addEventListener('click', toggleMenu);
    menuBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') toggleMenu();
    });
}

if (navLinks) {
    navLinks.addEventListener('click', () => {
        navLinks.classList.remove('open');
        if (menuBtnIcon) menuBtnIcon.setAttribute('class', 'ri-menu-line');
    });
}

const dealButtons = document.querySelectorAll('.deal_tab .btn');
const dealCardsContainer = document.getElementById('deal_cards');
const prevDealBtn = document.getElementById('prev_deal');
const nextDealBtn = document.getElementById('next_deal');
const pager = document.getElementById('deal_pager');

const searchInput = document.getElementById('deal_search');
const sortSelect = document.getElementById('deal_sort');
const resultCount = document.getElementById('deal_result_count');
const pageInfo = document.getElementById('deal_page_info');

const dealData = {
    honda: [
        { name: 'Amaze', image: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Honda_Amaze_%28front%29.png', rating: 4, reviews: 200, people: 4, gear: 'Manual', mileage: '18km/l', fuel: 'Petrol', price: 1000 },
        { name: 'Elevate', image: 'https://www.team-bhp.com/sites/default/files/styles/amp_high_res/public/20231014_181831.jpg', rating: 4.5, reviews: 350, people: 4, gear: 'Manual', mileage: '17km/l', fuel: 'Petrol', price: 1200 },
        { name: 'City', image: 'https://nextrift.com/wp-content/uploads/2024/08/honda-city-hatchback-drive-24-27.jpg', rating: 4.3, reviews: 300, people: 4, gear: 'Manual', mileage: '18km/l', fuel: 'Petrol', price: 1500 },
        { name: 'CR-V', image: 'https://www.team-bhp.com/sites/default/files/styles/check_extra_large_for_review/public/20240804_090408.jpg', rating: 4.2, reviews: 220, people: 5, gear: 'Automatic', mileage: '16km/l', fuel: 'Petrol', price: 1800 },
        { name: 'Verna', image: 'https://img.etimg.com/thumb/msid-31028190,width-640,height-480,imgsize-288595,resizemode-4/honda-city-diesel-vs-hyundai-verna-diesel.jpg', rating: 4.1, reviews: 190, people: 5, gear: 'Manual', mileage: '17km/l', fuel: 'Petrol', price: 1200 },
        { name: 'WR-V', image: 'https://cdn.pixabay.com/photo/2020/06/10/17/10/honda-5285595_1280.jpg', rating: 4.2, reviews: 150, people: 5, gear: 'Manual', mileage: '16.5km/l', fuel: 'Petrol', price: 1370 },
        { name: 'Astra', image: 'https://cdn.pixabay.com/photo/2018/05/06/18/50/car-3386494_1280.jpg', rating: 4.4, reviews: 180, people: 5, gear: 'Automatic', mileage: '18.5km/l', fuel: 'Petrol', price: 1650 },
        { name: 'Jazz', image: 'https://cdn.pixabay.com/photo/2016/08/01/05/52/honda-jazz-1569474_1280.jpg', rating: 4.0, reviews: 150, people: 4, gear: 'CVT', mileage: '16km/l', fuel: 'Petrol', price: 1400 }
    ],
    tata: [
        { name: 'Nexon', image: 'https://cdn.pixabay.com/photo/2017/09/27/21/39/cars-2797782_1280.jpg', rating: 4.2, reviews: 220, people: 7, gear: 'Automatic', mileage: '16km/l', fuel: 'Petrol', price: 1800 },
        { name: 'Punch', image: 'https://cdn.pixabay.com/photo/2020/09/01/18/49/car-5536627_1280.jpg', rating: 4.1, reviews: 190, people: 7, gear: 'Automatic', mileage: '13km/l', fuel: 'Petrol', price: 1700 },
        { name: 'Tiago', image: 'https://cdn.pixabay.com/photo/2016/11/23/14/43/car-1851168_1280.jpg', rating: 4.4, reviews: 260, people: 6, gear: 'Automatic', mileage: '14km/l', fuel: 'Diesel', price: 1500 }
    ],
    suzuki: [
        { name: 'Ciaz', image: 'https://cdn.pixabay.com/photo/2021/01/02/15/21/crossover-5884386_1280.jpg', rating: 4.3, reviews: 210, people: 6, gear: 'Automatic', mileage: '15km/l', fuel: 'Petrol', price: 1600 },
        { name: 'Swift', image: 'https://cdn.pixabay.com/photo/2018/10/29/15/16/mazda-3781646_1280.jpg', rating: 4.5, reviews: 280, people: 5, gear: 'Manual', mileage: '14.5km/l', fuel: 'Petrol', price: 1400 },
        { name: 'Dzire', image: 'https://cdn.pixabay.com/photo/2018/01/18/13/11/car-3092890_1280.jpg', rating: 4.4, reviews: 230, people: 6, gear: 'Automatic', mileage: '12km/l', fuel: 'Petrol', price: 2100 }
    ],
    toyota: [
        { name: 'Corolla', image: 'https://cdn.pixabay.com/photo/2020/06/13/11/25/toyota-5291288_1280.jpg', rating: 4.5, reviews: 320, people: 5, gear: 'Automatic', mileage: '19km/l', fuel: 'Petrol', price: 1300 },
        { name: 'Fortuner', image: 'https://cdn.pixabay.com/photo/2017/09/13/16/14/auto-2747608_1280.jpg', rating: 4.3, reviews: 270, people: 7, gear: 'Automatic', mileage: '12km/l', fuel: 'Diesel', price: 2600 },
        { name: 'Innova', image: 'https://cdn.pixabay.com/photo/2015/12/05/23/58/toyota-1071453_1280.jpg', rating: 4.6, reviews: 340, people: 5, gear: 'Automatic', mileage: '17km/l', fuel: 'Petrol', price: 2200 }
    ]
};

let currentBrand = 'all';
let currentDealPage = 0;
const DEALS_PER_PAGE = 12; // 3 x 4 cards per page

const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const renderStars = (rating) => {
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const fullStars = '&#9733;'.repeat(full);
    const half = hasHalf ? '&frac12;' : '';
    return `${fullStars}${half}`;
};

const buildAllDeals = () => {
    const brands = Object.keys(dealData);
    const all = [];
    let idx = 0;
    for (const brand of brands) {
        const list = dealData[brand] || [];
        for (const car of list) {
            all.push({ ...car, brand, __idx: idx++ });
        }
    }
    return all;
};

const getBrandDeals = () => {
    if (currentBrand === 'all') return buildAllDeals();
    return (dealData[currentBrand] || []).map((car, i) => ({ ...car, brand: currentBrand, __idx: i }));
};

const getFilteredDeals = () => {
    const list = getBrandDeals();
    const query = (searchInput?.value || '').trim().toLowerCase();
    const filtered = query
        ? list.filter(car => car.name.toLowerCase().includes(query))
        : list.slice();

    const sort = sortSelect?.value || 'recommended';
    if (sort === 'recommended') filtered.sort((a, b) => (a.__idx ?? 0) - (b.__idx ?? 0));
    if (sort === 'price_asc') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'rating_desc') filtered.sort((a, b) => b.rating - a.rating);

    return filtered;
};

const updateMeta = (total, page, totalPages) => {
    if (resultCount) resultCount.textContent = `${total} deal${total === 1 ? '' : 's'}`;
    if (pageInfo) pageInfo.textContent = `Page ${Math.min(page + 1, Math.max(totalPages, 1))} of ${Math.max(totalPages, 1)}`;
};

const scrollToDeals = () => {
    const target = document.getElementById('deals');
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const buildPagerModel = (totalPages, current) => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i);

    const windowSize = 3; // pages around current
    const start = Math.max(1, current - windowSize);
    const end = Math.min(totalPages - 2, current + windowSize);
    const items = [0];
    if (start > 1) items.push('…');
    for (let p = start; p <= end; p++) items.push(p);
    if (end < totalPages - 2) items.push('…');
    items.push(totalPages - 1);
    return items;
};

const renderPager = (totalPages, currentPage) => {
    if (!pager) return;
    pager.innerHTML = '';
    const model = buildPagerModel(totalPages, currentPage);
    model.forEach(item => {
        if (item === '…') {
            const el = document.createElement('span');
            el.className = 'deal_page_ellipsis';
            el.textContent = '…';
            pager.appendChild(el);
            return;
        }

        const pageIndex = item;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `deal_page_btn${pageIndex === currentPage ? ' active' : ''}`;
        btn.textContent = String(pageIndex + 1);
        btn.setAttribute('aria-label', `Go to page ${pageIndex + 1}`);
        btn.addEventListener('click', () => {
            currentDealPage = pageIndex;
            renderDealCards();
            scrollToDeals();
        });
        pager.appendChild(btn);
    });
};

const renderDealCards = () => {
    if (!dealCardsContainer) return;

    const list = getFilteredDeals();
    const totalPages = Math.ceil(list.length / DEALS_PER_PAGE);
    const safePage = Math.min(currentDealPage, Math.max(totalPages - 1, 0));
    currentDealPage = safePage;

    const start = safePage * DEALS_PER_PAGE;
    const pagedList = list.slice(start, start + DEALS_PER_PAGE);

    dealCardsContainer.innerHTML = pagedList.length
        ? pagedList.map(car => {
            const name = escapeHtml(car.name);
            const brandTag = currentBrand === 'all'
                ? `<span class="deal_brand">${escapeHtml(String(car.brand || '').toUpperCase())}</span>`
                : '';
            return `
                <article class="deal_card">
                    <img src="${escapeHtml(car.image)}" alt="${name}">
                    <div class="deal_card_body">
                        <p class="deal_rating">${renderStars(car.rating)} (${escapeHtml(car.reviews)})</p>
                        <h3>${name} ${brandTag}</h3>
                        <div class="deal_details">
                            <span><i class="ri-user-fill"></i> ${escapeHtml(car.people)} People</span>
                            <span><i class="ri-steering-2-fill"></i> ${escapeHtml(car.gear)}</span>
                        </div>
                        <div class="deal_details">
                            <span><i class="ri-speed-fill"></i> ${escapeHtml(car.mileage)}</span>
                            <span><i class="ri-gas-station-fill"></i> ${escapeHtml(car.fuel)}</span>
                        </div>
                        <div class="deal_price">&#8377;${escapeHtml(car.price)} <small>/Per Day</small></div>
                        <a class="btn rent-btn" href="Rental.html">Rent Now</a>
                    </div>
                </article>
            `;
        }).join('')
        : `<div class="deal-empty">No deals found. Try a different search.</div>`;

    if (prevDealBtn) prevDealBtn.disabled = safePage === 0;
    if (nextDealBtn) nextDealBtn.disabled = safePage >= totalPages - 1;
    updateMeta(list.length, safePage, totalPages);
    renderPager(Math.max(totalPages, 1), safePage);
};

const setActiveDealTab = (button) => {
    dealButtons.forEach(btn => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
};

dealButtons.forEach(button => {
    button.addEventListener('click', () => {
        currentBrand = button.getAttribute('data-id') || 'honda';
        currentDealPage = 0;
        setActiveDealTab(button);
        renderDealCards();
    });
});

if (prevDealBtn) {
    prevDealBtn.addEventListener('click', () => {
        if (currentDealPage > 0) {
            currentDealPage -= 1;
            renderDealCards();
            scrollToDeals();
        }
    });
}

if (nextDealBtn) {
    nextDealBtn.addEventListener('click', () => {
        const list = getFilteredDeals();
        const totalPages = Math.ceil(list.length / DEALS_PER_PAGE);
        if (currentDealPage < totalPages - 1) {
            currentDealPage += 1;
            renderDealCards();
            scrollToDeals();
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('input', () => {
        currentDealPage = 0;
        renderDealCards();
    });
}

if (sortSelect) {
    sortSelect.addEventListener('change', () => {
        currentDealPage = 0;
        renderDealCards();
    });
}

renderDealCards();
