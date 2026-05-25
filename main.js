const menuBtn = document.getElementById('menu_btn');
const navLinks = document.getElementById('nav-links');
const menuBtnIcon  = menuBtn.querySelector('i');

menuBtn.addEventListener('click',(e) =>{
    navLinks.classList.toggle('open');

    const isOpen = navLinks.classList.contains('open');
    menuBtnIcon.setAttribute('class', isOpen ? 'ri-close-line' : 'ri-menu-line');
});

navLinks.addEventListener('click' , (e) => {
    navLinks.classList.remove('open')
    menuBtnIcon.setAttribute('class' , 'ri-menu-line')
});

const scrollRvealOption = {
    distance: '50px',
    origin: 'bottom',
    duration: 2000,
};

// Home background poster for 5s, then play video
const bgVideo = document.querySelector('.bg-video__media');
if (bgVideo && document.body.classList.contains('home')) {
    try { bgVideo.pause(); } catch {}
    const startVideo = () => {
        document.body.classList.add('video-started');
        const p = bgVideo.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
    };
    setTimeout(startVideo, 1000);
}


const today = new Date().toISOString().split("T")[0];
const tommorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0];
document.getElementById("start_date").setAttribute("min", today);
document.getElementById("end_date").setAttribute("min", tommorrow);

// Deals tabs (dynamic cards)
const dealButtons = document.querySelectorAll('.deal_tab .btn');
const dealCardsContainer = document.getElementById('deal_cards');

const dealData = {
    honda: [
        {
            name: 'Amaze',
            image: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Honda_Amaze_%28front%29.png',
            rating: 4,
            reviews: 200,
            people: 4,
            gear: 'Manual',
            mileage: '18km/l',
            fuel: 'Petrol',
            price: 1000
        },
        {
            name: 'Elevate',
            image: 'https://www.team-bhp.com/sites/default/files/styles/amp_high_res/public/20231014_181831.jpg',
            rating: 4.5,
            reviews: 350,
            people: 4,
            gear: 'Manual',
            mileage: '17km/l',
            fuel: 'Petrol',
            price: 1200
        },
        {
            name: 'City',
            image: 'https://nextrift.com/wp-content/uploads/2024/08/honda-city-hatchback-drive-24-27.jpg',
            rating: 4.3,
            reviews: 300,
            people: 4,
            gear: 'Manual',
            mileage: '18km/l',
            fuel: 'Petrol',
            price: 1500
        },
        {
            name: 'CR-V',
            image: 'https://www.team-bhp.com/sites/default/files/styles/check_extra_large_for_review/public/20240804_090408.jpg',
            rating: 4.2,
            reviews: 220,
            people: 5,
            gear: 'Automatic',
            mileage: '16km/l',
            fuel: 'Petrol',
            price: 1800
        },
        {
            name: 'Verna',
            image: 'https://img.etimg.com/thumb/msid-31028190,width-640,height-480,imgsize-288595,resizemode-4/honda-city-diesel-vs-hyundai-verna-diesel.jpg',
            rating: 4.1,
            reviews: 190,
            people: 5,
            gear: 'Manual',
            mileage: '17km/l',
            fuel: 'Petrol',
            price: 1200
        },
        {
            name: 'WR-V',
            image: 'https://cdn.pixabay.com/photo/2020/06/10/17/10/honda-5285595_1280.jpg',
            rating: 4.2,
            reviews: 150,
            people: 5,
            gear: 'Manual',
            mileage: '16.5km/l',
            fuel: 'Petrol',
            price: 1370
        },
        {
            name: 'Astra',
            image: 'https://cdn.pixabay.com/photo/2018/05/06/18/50/car-3386494_1280.jpg',
            rating: 4.4,
            reviews: 180,
            people: 5,
            gear: 'Automatic',
            mileage: '18.5km/l',
            fuel: 'Petrol',
            price: 1650
        },
        {
            name: 'Jazz',
            image: 'https://cdn.pixabay.com/photo/2016/08/01/05/52/honda-jazz-1569474_1280.jpg',
            rating: 4.0,
            reviews: 150,
            people: 4,
            gear: 'CVT',
            mileage: '16km/l',
            fuel: 'Petrol',
            price: 1400
        }
    ],
    tata: [
        {
            name: 'Nexon',
            image: 'https://cdn.pixabay.com/photo/2017/09/27/21/39/cars-2797782_1280.jpg',
            rating: 4.2,
            reviews: 220,
            people: 7,
            gear: 'Automatic',
            mileage: '16km/l',
            fuel: 'Petrol',
            price: 1800
        },
        {
            name: 'Punch',
            image: 'https://cdn.pixabay.com/photo/2020/09/01/18/49/car-5536627_1280.jpg',
            rating: 4.1,
            reviews: 190,
            people: 7,
            gear: 'Automatic',
            mileage: '13km/l',
            fuel: 'Petrol',
            price: 1700
        },
        {
            name: 'Tiago',
            image: 'https://cdn.pixabay.com/photo/2016/11/23/14/43/car-1851168_1280.jpg',
            rating: 4.4,
            reviews: 260,
            people: 6,
            gear: 'Automatic',
            mileage: '14km/l',
            fuel: 'Diesel',
            price: 1500
        }
    ],
    suzuki: [
        {
            name: 'Ciaz',
            image: 'https://cdn.pixabay.com/photo/2021/01/02/15/21/crossover-5884386_1280.jpg',
            rating: 4.3,
            reviews: 210,
            people: 6,
            gear: 'Automatic',
            mileage: '15km/l',
            fuel: 'Petrol',
            price: 1600
        },
        {
            name: 'swift',
            image: 'https://cdn.pixabay.com/photo/2018/10/29/15/16/mazda-3781646_1280.jpg',
            rating: 4.5,
            reviews: 280,
            people: 5,
            gear: 'Manual',
            mileage: '14.5km/l',
            fuel: 'Petrol',
            price: 1400
        },
        {
            name: 'Dizre',
            image: 'https://cdn.pixabay.com/photo/2018/01/18/13/11/car-3092890_1280.jpg',
            rating: 4.4,
            reviews: 230,
            people: 6,
            gear: 'Automatic',
            mileage: '12km/l',
            fuel: 'Petrol',
            price: 2100
        }
    ],
    toyota: [
        {
            name: 'Corolla',
            image: 'https://cdn.pixabay.com/photo/2020/06/13/11/25/toyota-5291288_1280.jpg',
            rating: 4.5,
            reviews: 320,
            people: 5,
            gear: 'Automatic',
            mileage: '19km/l',
            fuel: 'Petrol',
            price: 1300
        },
        {
            name: 'Fortuner',
            image: 'https://cdn.pixabay.com/photo/2017/09/13/16/14/auto-2747608_1280.jpg',
            rating: 4.3,
            reviews: 270,
            people: 7,
            gear: 'Automatic',
            mileage: '12km/l',
            fuel: 'Diesel',
            price: 2600
        },
        {
            name: 'Innova',
            image: 'https://cdn.pixabay.com/photo/2015/12/05/23/58/toyota-1071453_1280.jpg',
            rating: 4.6,
            reviews: 340,
            people: 5,
            gear: 'Automatic',
            mileage: '17km/l',
            fuel: 'Petrol',
            price: 2200
        }
    ]
};

let currentDealPage = 0;
const DEALS_PER_PAGE = 3;

const renderDealCards = (brand, page = 0) => {
    const list = dealData[brand] || [];
    const start = page * DEALS_PER_PAGE;
    const pagedList = list.slice(start, start + DEALS_PER_PAGE);

    dealCardsContainer.innerHTML = pagedList.map(car => {
        const stars = '★'.repeat(Math.floor(car.rating)) + (car.rating % 1 >= 0.5 ? '½' : '');
        return `
            <article class="deal_card">
                <img src="${car.image}" alt="${car.name}">
                <div class="deal_card_body">
                    <p class="deal_rating">${stars} (${car.reviews})</p>
                    <h3>${car.name}</h3>
                    <div class="deal_details">
                        <span><i class="ri-user-fill"></i> ${car.people} People</span>
                        <span><i class="ri-steering-2-fill"></i> ${car.gear}</span>
                    </div>
                    <div class="deal_details">
                        <span><i class="ri-speed-fill"></i> ${car.mileage}</span>
                        <span><i class="ri-gas-station-fill"></i> ${car.fuel}</span>
                    </div>
                    <div class="deal_price">₹${car.price} <small>/Per Day</small></div>
                    <a class="btn rent-btn" href="Rental.html">Rent Now</a>
                </div>
            </article>
        `;
    }).join('');

    const totalPages = Math.ceil(list.length / DEALS_PER_PAGE);
    document.getElementById('prev_deal').disabled = page === 0;
    document.getElementById('next_deal').disabled = page >= totalPages - 1;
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
        currentDealPage = 0;
        setActiveDealTab(button);
        renderDealCards(button.getAttribute('data-id'), currentDealPage);
    });
});

const prevDealBtn = document.getElementById('prev_deal');
const nextDealBtn = document.getElementById('next_deal');

prevDealBtn.addEventListener('click', () => {
    if (currentDealPage > 0) {
        currentDealPage -= 1;
        const activeBrand = document.querySelector('.deal_tab .btn.active').getAttribute('data-id');
        renderDealCards(activeBrand, currentDealPage);
    }
});

nextDealBtn.addEventListener('click', () => {
    const activeBrand = document.querySelector('.deal_tab .btn.active').getAttribute('data-id');
    const totalPages = Math.ceil((dealData[activeBrand] || []).length / DEALS_PER_PAGE);
    if (currentDealPage < totalPages - 1) {
        currentDealPage += 1;
        renderDealCards(activeBrand, currentDealPage);
    }
});

// Testimonials arrow slider (4-by-4 grid style)
const testimonialGrid = document.getElementById('testimonials_grid');
const testimonialCards = Array.from(testimonialGrid.querySelectorAll('.testimonial_card'));
const prevTestimonialBtn = document.getElementById('prev_testimonial');
const nextTestimonialBtn = document.getElementById('next_testimonial');
let currentTestimonialPage = 0;
// show 8 cards at a time (4x2) in slide mode
const TESTIMONIALS_PER_PAGE = 8; 

const renderTestimonialPage = (page) => {
    const startIndex = page * TESTIMONIALS_PER_PAGE;
    testimonialCards.forEach((card, idx) => {
        card.style.display = (idx >= startIndex && idx < startIndex + TESTIMONIALS_PER_PAGE) ? 'block' : 'none';
    });
    const totalPages = Math.ceil(testimonialCards.length / TESTIMONIALS_PER_PAGE);
    prevTestimonialBtn.disabled = page === 0;
    nextTestimonialBtn.disabled = page >= totalPages - 1;
};

prevTestimonialBtn.addEventListener('click', () => {
    if (currentTestimonialPage > 0) {
        currentTestimonialPage -= 1;
        renderTestimonialPage(currentTestimonialPage);
    }
});

nextTestimonialBtn.addEventListener('click', () => {
    const totalPages = Math.ceil(testimonialCards.length / TESTIMONIALS_PER_PAGE);
    if (currentTestimonialPage < totalPages - 1) {
        currentTestimonialPage += 1;
        renderTestimonialPage(currentTestimonialPage);
    }
});

renderTestimonialPage(0);

// Auto-play testimonials (every 5 seconds)
let testimonialsAutoPlay = setInterval(() => {
    const totalPages = Math.ceil(testimonialCards.length / TESTIMONIALS_PER_PAGE);
    currentTestimonialPage = (currentTestimonialPage + 1) % totalPages;
    renderTestimonialPage(currentTestimonialPage);
}, 5000);

// Pause on hover for better control
testimonialGrid.addEventListener('mouseenter', () => clearInterval(testimonialsAutoPlay));
testimonialGrid.addEventListener('mouseleave', () => {
    testimonialsAutoPlay = setInterval(() => {
        const totalPages = Math.ceil(testimonialCards.length / TESTIMONIALS_PER_PAGE);
        currentTestimonialPage = (currentTestimonialPage + 1) % totalPages;
        renderTestimonialPage(currentTestimonialPage);
    }, 5000);
});

renderDealCards('honda', currentDealPage);

// Smooth scroll for testimonials link (home-only)
const testimonialsLink = document.querySelector('a[href="#testimonials"]');
if (testimonialsLink) {
    testimonialsLink.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth' });
    });
}

// scrollRveal().reveal(">header_image img",{
//     ...scrollRvealOption,
//     origin: 'left',
// });
