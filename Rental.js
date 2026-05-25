const pickupDate = document.getElementById('pickup-date');
const returnDate = document.getElementById('return-date');
const rentalForm = document.getElementById('rental-form');
const customerForm = document.getElementById('customer-form');
const backToRental = document.getElementById('back-to-rental');
const confirmation = document.getElementById('confirmation');
const customerDob = document.getElementById('customer-dob');
const idProofSelect = document.getElementById('id-proof');
const idProofNumberField = document.getElementById('id-proof-number-field');
const idProofNumberInput = document.getElementById('id-proof-number');
const idProofNumberLabel = document.getElementById('id-proof-number-label');

// Embedded mode (when opened inside user dashboard iframe)
try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('embed') === '1') document.body.classList.add('embedded');
} catch {}

const customerPhoneInput = document.getElementById('customer-phone');
const customerOtpField = document.getElementById('customer-otp-field');
const customerOtpInput = document.getElementById('customer-otp');
const customerOtpStatus = document.getElementById('customer-otp-status');
const customerOtpHelp = document.getElementById('customer-otp-help');
const customerSendOtpBtn = document.getElementById('customer-send-otp');
const customerResendOtpBtn = document.getElementById('customer-resend-otp');
const confirmBookingBtn = document.getElementById('confirm-booking-btn');

const carTypeSelect = document.getElementById('car-type');
const carResults = document.getElementById('car-results');
const carGrid = document.getElementById('car-grid');
const carResultsSubtitle = document.getElementById('car-results-subtitle');
const carResultsError = document.getElementById('car-results-error');
const selectedCarInput = document.getElementById('selected-car');
const selectedPriceInput = document.getElementById('selected-price');

const COMPANY = {
    name: 'AutoMobile',
    logoUrl: 'https://d1csarkz8obe9u.cloudfront.net/posterpreviews/rental-car-logo-design-template-9916b15d89a5d05cb6a0ec86c37bde2c_screen.jpg?ts=1737696197',
    phone: '+91 12345 67890',
    email: 'support@rentalcar.com',
    address: '123 Main Street, City, India',
};

const BOOKINGS_KEY = 'automobile_bookings_v1';

const getBookings = () => {
    try {
        const raw = localStorage.getItem(BOOKINGS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const setBookings = (bookings) => {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
};

const CAR_INVENTORY = [
    { 
        id: 'sedan-city', 
        type: 'Sedan', 
        name: 'Honda City', 
        pricePerDay: 3200, 
        transmission: 'Automatic', 
        fuel: 'Petrol', 
        seats: 5,
        mileage: '18 km/l' 
    },
    { 
        id: 'sedan-verna', 
        type: 'Sedan', 
        name: 'Hyundai Verna', 
        pricePerDay: 3000, 
        transmission: 'Manual', 
        fuel: 'Petrol', 
        seats: 5, 
        mileage: '19 km/l' 
    },
    { 
        id: 'sedan-ciaz', 
        type: 'Sedan', 
        name: 'Maruti Ciaz', 
        pricePerDay: 2600, 
        transmission: 'Manual', 
        fuel: 'CNG', 
        seats: 5, 
        mileage: '24 km/kg' 
    },
    { 
        id: 'suv-creta', 
        type: 'SUV', 
        name: 'Hyundai Creta', 
        pricePerDay: 3800, 
        transmission: 'Automatic', 
        fuel: 'Diesel', 
        seats: 5, 
        mileage: '17 km/l' 
    },
    { 
        id: 'suv-seltos', 
        type: 'SUV', 
        name: 'Kia Seltos', 
        pricePerDay: 3900, 
        transmission: 'Automatic', 
        fuel: 'Petrol', 
        seats: 5, 
        mileage: '16 km/l' 
    },
    { 
        id: 'suv-harrier', 
        type: 'SUV', 
        name: 'Tata Harrier', 
        pricePerDay: 4500, 
        transmission: 'Manual', 
        fuel: 'Diesel', 
        seats: 5, 
        mileage: '15 km/l' 
    },
    { 
        id: 'hatch-swift', 
        type: 'Hatchback', 
        name: 'Maruti Swift', 
        pricePerDay: 2000, 
        transmission: 'Manual', 
        fuel: 'Petrol', 
        seats: 5, 
        mileage: '22 km/l' 
    },
    { 
        id: 'hatch-i10', 
        type: 'Hatchback', 
        name: 'Hyundai i10', 
        pricePerDay: 1900, 
        transmission: 'Automatic', 
        fuel: 'Petrol', 
        seats: 5, 
        mileage: '20 km/l' 
    },
    { 
        id: 'hatch-baleno', 
        type: 'Hatchback', 
        name: 'Maruti Baleno', 
        pricePerDay: 2200, 
        transmission: 'Manual', 
        fuel: 'Petrol', 
        seats: 5, 
        mileage: '21 km/l' 
    },
    { 
        id: 'lux-a4', 
        type: 'Luxury', 
        name: 'Audi A4', 
        pricePerDay: 9500, 
        transmission: 'Automatic', 
        fuel: 'Petrol', 
        seats: 5, 
        mileage: '13 km/l' 
    },
    { 
        id: 'lux-3series', 
        type: 'Luxury', 
        name: 'BMW 3 Series', 
        pricePerDay: 10500, 
        transmission: 'Automatic', 
        fuel: 'Petrol', 
        seats: 5, 
        mileage: '12 km/l' 
    },
];

const today = new Date().toISOString().split('T')[0];
pickupDate.min = today;
returnDate.min = today;
if (customerDob) customerDob.max = today;

let rentalDataCache = null;

let otpState = null; // { phone, code, expiresAt, verified }
let otpCooldownTimer = null;

function normalizePhone(value) {
    return String(value || '').replace(/[^\d+]/g, '').trim();
}

function setOtpUi({ showOtp, status, help, canResend, confirmLabel, enableConfirm } = {}) {
    if (customerOtpField) customerOtpField.classList.toggle('hidden', !showOtp);
    if (customerOtpStatus && typeof status === 'string') customerOtpStatus.textContent = status;
    if (customerOtpHelp && typeof help === 'string') customerOtpHelp.textContent = help;
    if (customerResendOtpBtn && typeof canResend === 'boolean') customerResendOtpBtn.disabled = !canResend;
    if (confirmBookingBtn && typeof confirmLabel === 'string') confirmBookingBtn.innerHTML = confirmLabel;
    if (confirmBookingBtn && typeof enableConfirm === 'boolean') confirmBookingBtn.disabled = !enableConfirm;
}

function startOtpCooldown(ms) {
    if (!customerResendOtpBtn || !customerOtpHelp) return;
    if (otpCooldownTimer) window.clearInterval(otpCooldownTimer);

    const end = Date.now() + ms;
    customerResendOtpBtn.disabled = true;
    otpCooldownTimer = window.setInterval(() => {
        const left = end - Date.now();
        if (left <= 0) {
            window.clearInterval(otpCooldownTimer);
            otpCooldownTimer = null;
            customerResendOtpBtn.disabled = false;
            customerOtpHelp.textContent = 'Didn’t get the code?';
            return;
        }
        customerOtpHelp.textContent = `Resend available in ${Math.ceil(left / 1000)}s`;
    }, 250);
}

function resetOtp() {
    otpState = null;
    if (customerOtpInput) customerOtpInput.value = '';
    if (otpCooldownTimer) {
        window.clearInterval(otpCooldownTimer);
        otpCooldownTimer = null;
    }
    setOtpUi({
        showOtp: false,
        status: '',
        help: 'We’ll send a code to your phone.',
        canResend: false,
        confirmLabel: 'Confirm Booking <i class="ri-check-line"></i>',
        enableConfirm: true,
    });
}

function sendOtp(isResend = false) {
    if (!customerPhoneInput) return;
    const phoneNorm = normalizePhone(customerPhoneInput.value);
    if (!phoneNorm || phoneNorm.replace(/\D/g, '').length < 10) {
        customerPhoneInput.focus();
        alert('Please enter a valid phone number.');
        return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    otpState = {
        phone: phoneNorm,
        code,
        expiresAt: Date.now() + 5 * 60 * 1000,
        verified: false,
    };

    if (customerOtpInput) customerOtpInput.value = '';
    setOtpUi({
        showOtp: true,
        status: isResend ? `OTP resent to ${phoneNorm}` : `OTP sent to ${phoneNorm}`,
        help: 'Enter the 6 digit code to verify your phone.',
        canResend: false,
        confirmLabel: 'Verify OTP & Confirm <i class="ri-check-line"></i>',
        enableConfirm: true,
    });
    startOtpCooldown(30 * 1000);

    // Demo-only: show OTP to user since there is no backend/SMS gateway.
    alert(`Your OTP is: ${code}`);
    customerOtpInput?.focus();
}

function setStep(step) {
    const isRental = step === 'rental';
    rentalForm.classList.toggle('hidden', !isRental);
    customerForm.classList.toggle('hidden', isRental);
}

function showConfirmation(textLines) {
    confirmation.replaceChildren();

    const brand = document.createElement('div');
    brand.className = 'confirmation__brand';

    const logo = document.createElement('img');
    logo.className = 'confirmation__logo';
    logo.src = COMPANY.logoUrl;
    logo.alt = `${COMPANY.name} Logo`;
    logo.loading = 'lazy';
    logo.decoding = 'async';

    const brandText = document.createElement('div');
    brandText.className = 'confirmation__brandText';

    const companyName = document.createElement('div');
    companyName.className = 'confirmation__company';
    companyName.textContent = COMPANY.name;

    const companyMeta = document.createElement('div');
    companyMeta.className = 'confirmation__meta';
    companyMeta.textContent = `${COMPANY.address} • ${COMPANY.phone} • ${COMPANY.email}`;

    brandText.appendChild(companyName);
    brandText.appendChild(companyMeta);
    brand.appendChild(logo);
    brand.appendChild(brandText);

    const title = document.createElement('div');
    title.className = 'confirmation__title';
    title.textContent = 'Booking Confirmed!';

    const details = document.createElement('div');
    details.className = 'confirmation__details';
    details.textContent = textLines.join('\n');

    const actions = document.createElement('div');
    actions.className = 'confirmation__actions';

    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'btn-secondary';
    printBtn.textContent = 'Print / Save PDF';
    printBtn.addEventListener('click', () => window.print());

    const newBookingBtn = document.createElement('button');
    newBookingBtn.type = 'button';
    newBookingBtn.className = 'btn-primary';
    newBookingBtn.textContent = 'Book Another Rental';
    newBookingBtn.addEventListener('click', resetAll);

    actions.appendChild(printBtn);
    actions.appendChild(newBookingBtn);
    confirmation.appendChild(brand);
    confirmation.appendChild(title);
    confirmation.appendChild(details);
    confirmation.appendChild(actions);
    confirmation.style.display = 'block';
}

function resetAll() {
    rentalDataCache = null;
    confirmation.style.display = 'none';
    confirmation.replaceChildren();
    rentalForm.reset();
    customerForm.reset();
    updateIdProofNumberUI();
    clearCarSelection();
    renderCarsByType();
    pickupDate.min = today;
    returnDate.min = today;
    setStep('rental');
}

function formatINR(amount) {
    try {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    } catch {
        return `₹${amount}`;
    }
}

function setCarError(message) {
    if (!carResultsError) return;
    if (!message) {
        carResultsError.classList.add('hidden');
        carResultsError.textContent = '';
        return;
    }
    carResultsError.textContent = message;
    carResultsError.classList.remove('hidden');
}

function clearCarSelection() {
    if (selectedCarInput) selectedCarInput.value = '';
    if (selectedPriceInput) selectedPriceInput.value = '';
    carGrid?.querySelectorAll('.car-card--selected').forEach((el) => el.classList.remove('car-card--selected'));
}

function renderCarsByType() {
    if (!carTypeSelect || !carResults || !carGrid || !carResultsSubtitle) return;

    setCarError('');
    const type = (carTypeSelect.value || '').trim();
    clearCarSelection();

    if (!type) {
        carResults.classList.add('hidden');
        carGrid.replaceChildren();
        carResultsSubtitle.textContent = '';
        return;
    }

    const cars = CAR_INVENTORY.filter((c) => c.type === type);
    carResults.classList.remove('hidden');
    carResultsSubtitle.textContent = cars.length ? `${cars.length} ${type}${cars.length > 1 ? 's' : ''} available` : `No ${type} available right now`;
    carGrid.replaceChildren();

    cars.forEach((car) => {
        const card = document.createElement('div');
        card.className = 'car-card';
        card.dataset.carId = car.id;

        const top = document.createElement('div');
        top.className = 'car-card__top';

        const left = document.createElement('div');
        const name = document.createElement('h3');
        name.className = 'car-card__name';
        name.textContent = car.name;

        const badge = document.createElement('div');
        badge.className = 'car-card__badge';
        badge.innerHTML = `<i class="ri-car-line"></i><span>${car.type}</span>`;

        left.appendChild(name);
        left.appendChild(badge);

        const price = document.createElement('div');
        price.className = 'car-card__price';
        price.textContent = `${formatINR(car.pricePerDay)}/day`;

        top.appendChild(left);
        top.appendChild(price);

        const meta = document.createElement('div');
        meta.className = 'car-card__meta';
        meta.innerHTML = `
            <span><i class="ri-user-3-line"></i>${car.seats} seats</span>
            <span><i class="ri-settings-3-line"></i>${car.transmission}</span>
            <span><i class="ri-gas-station-line"></i>${car.fuel}</span>
            <span><i class="ri-speed-up-line"></i>${car.mileage}</span>
        `;

        const actions = document.createElement('div');
        actions.className = 'car-card__actions';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-primary car-card__btn';
        btn.textContent = 'Choose This Car';
        btn.addEventListener('click', () => {
            setCarError('');
            clearCarSelection();
            card.classList.add('car-card--selected');
            if (selectedCarInput) selectedCarInput.value = car.name;
            if (selectedPriceInput) selectedPriceInput.value = String(car.pricePerDay);
        });

        actions.appendChild(btn);

        card.appendChild(top);
        card.appendChild(meta);
        card.appendChild(actions);

        carGrid.appendChild(card);
    });
}

function updateIdProofNumberUI() {
    if (!idProofSelect || !idProofNumberField || 
        !idProofNumberInput || !idProofNumberLabel) return;

    const selected = (idProofSelect.value || '').trim();
    const shouldShow = Boolean(selected);

    idProofNumberField.classList.toggle('hidden', !shouldShow);
    idProofNumberInput.required = shouldShow;

    if (!shouldShow) {
        idProofNumberLabel.textContent = 'ID Proof Number';
        idProofNumberInput.value = '';
        idProofNumberInput.placeholder = 'Enter ID number';
        return;
    }

    idProofNumberLabel.textContent = `${selected} Number`;
    idProofNumberInput.placeholder = `Enter ${selected} number`;
}

pickupDate.addEventListener('change', () => {
    const selected = new Date(pickupDate.value);
    if (!isNaN(selected.getTime())) {
        const nextDay = new Date(selected.getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        returnDate.min = nextDay;
        if (returnDate.value && returnDate.value <= pickupDate.value) {
            returnDate.value = '';
        }
    }
});

rentalForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!rentalForm.reportValidity()) return;

    if (carTypeSelect?.value && !selectedCarInput?.value) {
        setCarError('Please choose a car from the list before submitting.');
        carResults?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }

    confirmation.style.display = 'none';
    rentalDataCache = Object.fromEntries(new FormData(rentalForm).entries());
    setStep('customer');
    updateIdProofNumberUI();
    resetOtp();
    customerForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

backToRental?.addEventListener('click', () => {
    confirmation.style.display = 'none';
    resetOtp();
    setStep('rental');
    rentalForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

customerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!customerForm.reportValidity()) return;

    const phoneNorm = normalizePhone(customerPhoneInput?.value || '');
    if (!otpState || otpState.phone !== phoneNorm || !otpState.verified) {
        if (!otpState || otpState.phone !== phoneNorm) {
            sendOtp(false);
            return;
        }

        if (Date.now() > otpState.expiresAt) {
            alert('OTP expired. Please request a new OTP.');
            sendOtp(true);
            return;
        }

        const entered = (customerOtpInput?.value || '').trim().replace(/\s+/g, '');
        if (!entered) {
            customerOtpInput?.focus();
            return;
        }
        if (entered !== otpState.code) {
            customerOtpInput?.focus();
            alert('Incorrect OTP. Please try again.');
            return;
        }

        otpState.verified = true;
        setOtpUi({
            showOtp: true,
            status: 'Phone verified.',
            help: 'Verified.',
            canResend: false,
            confirmLabel: 'Confirm Booking <i class="ri-check-line"></i>',
            enableConfirm: true,
        });
    }

    const customerData = Object.fromEntries(new FormData(customerForm).entries());
    const rental = rentalDataCache || Object.fromEntries(new FormData(rentalForm).entries());

    setStep('rental');
    rentalForm.classList.add('hidden');
    customerForm.classList.add('hidden');

    const bookingId = `BK-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    const bookedOnISO = new Date().toISOString();
    const bookedOn = new Date(bookedOnISO).toLocaleString();

    const lines = [
        `Booking ID: ${bookingId}`,
        `Booked On: ${bookedOn}`,
        '',
        `Name: ${customerData.customer_name || ''}`,
        `Phone: ${customerData.customer_phone || ''}`,
        `Email: ${customerData.customer_email || ''}`,
        `Driving Licence: ${customerData.driving_licence || ''}`,
        `DOB: ${customerData.customer_dob || ''}`,
        `ID Proof: ${customerData.id_proof || ''}`,
        customerData.id_proof ? `ID Proof No.: ${customerData.id_proof_number || ''}` : null,
        `Address: ${customerData.customer_address || ''}`,
        customerData.customer_notes ? `Notes: ${customerData.customer_notes}` : null,
        '',
        `Car Type: ${rental.car_type || ''}`,
        rental.selected_car ? `Selected Car: ${rental.selected_car}` : null,
        rental.selected_price_per_day ? `Price/Day: ${formatINR(Number(rental.selected_price_per_day))}` : null,
        `Pick-up Location: ${rental.pickup_location || ''}`,
        `Pick-up: ${rental.pickup_date || ''} ${rental.pickup_time || ''}`,
        `Return: ${rental.return_date || ''}`,
        `Passengers: ${rental.passengers || ''}`,
    ].filter((v) => v !== null);

    showConfirmation(lines);
    confirmation.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Save booking for logged-in user home page (by phone)
    try {
        const phoneNorm = normalizePhone(customerData.customer_phone || '');
        const bookings = getBookings();
        bookings.push({
            bookingId,
            bookedOnISO,
            customerPhone: phoneNorm,
            customer: {
                name: customerData.customer_name || '',
                email: customerData.customer_email || '',
                phone: phoneNorm,
            },
            rental: {
                car_type: rental.car_type || '',
                selected_car: rental.selected_car || '',
                selected_price_per_day: rental.selected_price_per_day || '',
                pickup_location: rental.pickup_location || '',
                pickup_date: rental.pickup_date || '',
                pickup_time: rental.pickup_time || '',
                return_date: rental.return_date || '',
                passengers: rental.passengers || '',
            },
        });
        setBookings(bookings);
    } catch {}
    resetOtp();
});

idProofSelect?.addEventListener('change', updateIdProofNumberUI);
updateIdProofNumberUI();

carTypeSelect?.addEventListener('change', renderCarsByType);
renderCarsByType();

customerSendOtpBtn?.addEventListener('click', () => sendOtp(false));
customerResendOtpBtn?.addEventListener('click', () => sendOtp(true));
customerPhoneInput?.addEventListener('input', () => {
    if (!otpState) return;
    const phoneNorm = normalizePhone(customerPhoneInput.value);
    if (otpState.phone !== phoneNorm) resetOtp();
});

resetOtp();
