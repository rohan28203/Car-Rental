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

const testimonials = [
    {
        name: 'Priya Sharma',
        role: 'Business Traveler',
        image: 'https://thumbs.dreamstime.com/b/like-happy-excited-indian-woman-looking-approvingly-camera-showing-thumbs-up-like-sign-positive-something-good-great-news-428048108.jpg',
        text: 'Amazing service and clean cars. Booking was easy and support was always available. Highly recommend!',
        stars: 5
    },
    {
        name: 'Rahul Verma',
        role: 'Family Trip',
        image: 'https://via.placeholder.com/50x50/2e2a40/ffffff?text=RV',
        text: 'The car arrived on time and the driver was very professional. Great value for money.',
        stars: 5
    },
    {
        name: 'Anjali Rao',
        role: 'Weekend Getaway',
        image: 'https://via.placeholder.com/50x50/f1f2ff/000000?text=AR',
        text: 'Fantastic fleet options and the booking process was very smooth. We will definitely use again.',
        stars: 5
    },
    {
        name: 'Karan Jhunjhunwala',
        role: 'Corporate Rental',
        image: 'https://via.placeholder.com/50x50/ffffff/8a79f0?text=KJ',
        text: 'Best customer support ever. They solved my issue quickly and arranged the pickup in minutes.',
        stars: 5
    },
    {
        name: 'Sakshi Gupta',
        role: 'Weekend Trip',
        image: 'https://via.placeholder.com/50x50/8a79f0/ffffff?text=SG',
        text: 'Super convenient pick-up and drop. Car condition was perfect and the whole process was smooth.',
        stars: 5
    },
    {
        name: 'Vikram Bose',
        role: 'City Travel',
        image: 'https://via.placeholder.com/50x50/2e2a40/ffffff?text=VB',
        text: 'Driver was polite, the app had real-time updates, and pricing transparency was excellent.',
        stars: 5
    },
    {
        name: 'Meera Singh',
        role: 'Family Trip',
        image: 'https://via.placeholder.com/50x50/f1f2ff/000000?text=MS',
        text: 'Worked great for our family vacation - spacious SUV and helpful staff.',
        stars: 5
    },
    {
        name: 'Aditya Khandelwal',
        role: 'Business',
        image: 'https://via.placeholder.com/50x50/ffffff/8a79f0?text=AK',
        text: 'Easy cancellations and quick support response. Definitely using next time as well.',
        stars: 5
    },
    {
        name: 'Neha Kapoor',
        role: 'Weekend Escape',
        image: 'https://via.placeholder.com/50x50/8a79f0/ffffff?text=NK',
        text: 'Superb cars and attractive deals. I could book a premium sedan at a great price.',
        stars: 5
    },
    {
        name: 'Harish Patel',
        role: 'Corporate Rental',
        image: 'https://via.placeholder.com/50x50/2e2a40/ffffff?text=HP',
        text: 'Smooth billing, friendly staff, and clean vehicles makes them my first choice.',
        stars: 5
    },
    {
        name: 'Ritu Menon',
        role: 'Long Drive',
        image: 'https://via.placeholder.com/50x50/f1f2ff/000000?text=RM',
        text: 'Great package for long drives. The car comfort was outstanding for our group.',
        stars: 5
    },
    {
        name: 'Shailesh Iyer',
        role: 'Quick Trip',
        image: 'https://via.placeholder.com/50x50/ffffff/8a79f0?text=SI',
        text: 'Quick booking in less than 2 minutes, and the return process was super convenient.',
        stars: 5
    },
    {
        name: 'Nikhil Dubey',
        role: 'Last-Minute Booking',
        image: 'https://via.placeholder.com/50x50/8a79f0/ffffff?text=ND',
        text: 'Great choice for last-minute rentals. The staff made everything seamless.',
        stars: 5
    },
    {
        name: 'Sonal Patil',
        role: 'Family Vacation',
        image: 'https://via.placeholder.com/50x50/2e2a40/ffffff?text=SP',
        text: 'Perfectly maintained car and complete transparency in pricing. Five stars!',
        stars: 5
    },
    {
        name: 'Vivek Singh',
        role: 'Flexible Travel',
        image: 'https://via.placeholder.com/50x50/f1f2ff/000000?text=VS',
        text: 'Very easy to change dates and they gave an upgrade without extra cost. Superb flexibility.',
        stars: 5
    },
    {
        name: 'Rhea Malhotra',
        role: 'Frequent Renter',
        image: 'https://via.placeholder.com/50x50/ffffff/8a79f0?text=RM',
        text: 'My go-to rental service whenever I need a reliable car on short notice.',
        stars: 5
    },
    {
        name: 'Seema Yadav',
        role: 'Express Booking',
        image: 'https://via.placeholder.com/50x50/8a79f0/ffffff?text=SY',
        text: 'Super swift pick-up, the car was clean, and the agent was extremely helpful.',
        stars: 5
    },
    {
        name: 'Arjun Mehta',
        role: 'Family Trip',
        image: 'https://via.placeholder.com/50x50/2e2a40/ffffff?text=AM',
        text: 'Great family cab, the baby seat was ready and the driver helped with luggage.',
        stars: 5
    },
    {
        name: 'Priyanka Arora',
        role: 'Travel Change',
        image: 'https://via.placeholder.com/50x50/f1f2ff/000000?text=PA',
        text: 'Amazing support and quick rebooking options given a flight delay.',
        stars: 5
    },
    {
        name: 'Amit Chaturvedi',
        role: 'City Tour',
        image: 'https://via.placeholder.com/50x50/ffffff/8a79f0?text=AC',
        text: 'Perfectly organized for a city tour, made our weekend unforgettable.',
        stars: 5
    }
];

const grid = document.getElementById('testimonials_grid');
const prevBtn = document.getElementById('t_prev');
const nextBtn = document.getElementById('t_next');
const pager = document.getElementById('t_pager');
const resultCount = document.getElementById('t_result_count');
const pageInfo = document.getElementById('t_page_info');

const PER_PAGE = 12;
let page = 0;

const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const scrollToReviews = () => {
    const section = document.getElementById('testimonials');
    if (!section) return;
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const buildPagerModel = (totalPages, current) => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i);
    const windowSize = 2;
    const start = Math.max(1, current - windowSize);
    const end = Math.min(totalPages - 2, current + windowSize);
    const items = [0];
    if (start > 1) items.push('…');
    for (let p = start; p <= end; p++) items.push(p);
    if (end < totalPages - 2) items.push('…');
    items.push(totalPages - 1);
    return items;
};

const renderPager = (totalPages) => {
    if (!pager) return;
    pager.innerHTML = '';
    const model = buildPagerModel(totalPages, page);
    model.forEach(item => {
        if (item === '…') {
            const el = document.createElement('span');
            el.className = 't_page_ellipsis';
            el.textContent = '…';
            pager.appendChild(el);
            return;
        }

        const pageIndex = item;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `t_page_btn${pageIndex === page ? ' active' : ''}`;
        btn.textContent = String(pageIndex + 1);
        btn.setAttribute('aria-label', `Go to page ${pageIndex + 1}`);
        btn.addEventListener('click', () => {
            page = pageIndex;
            render();
            scrollToReviews();
        });
        pager.appendChild(btn);
    });
};

const renderStars = (count) => '&#9733;'.repeat(Math.max(0, Math.min(5, count)));

const render = () => {
    if (!grid) return;
    const total = testimonials.length;
    const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
    page = Math.min(page, totalPages - 1);

    const start = page * PER_PAGE;
    const slice = testimonials.slice(start, start + PER_PAGE);

    grid.innerHTML = slice.map(t => `
        <div class="testimonial_card">
            <img src="${escapeHtml(t.image)}" alt="${escapeHtml(t.name)} Avatar" class="testimonial-avatar">
            <p>"${escapeHtml(t.text)}"</p>
            <h4>${escapeHtml(t.name)}</h4>
            <div class="testimonial-stars">${renderStars(t.stars)}</div>
            <span>${escapeHtml(t.role)}</span>
        </div>
    `).join('');

    if (resultCount) resultCount.textContent = `${total} review${total === 1 ? '' : 's'}`;
    if (pageInfo) pageInfo.textContent = `Page ${page + 1} of ${totalPages}`;

    if (prevBtn) prevBtn.disabled = page === 0;
    if (nextBtn) nextBtn.disabled = page >= totalPages - 1;
    renderPager(totalPages);
};

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (page <= 0) return;
        page -= 1;
        render();
        scrollToReviews();
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        const totalPages = Math.max(1, Math.ceil(testimonials.length / PER_PAGE));
        if (page >= totalPages - 1) return;
        page += 1;
        render();
        scrollToReviews();
    });
}

render();
