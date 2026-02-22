// Movie data
const movies = [
    {
        id: 1,
        title: "The Dark Knight",
        poster: "images/Dark Knight.png",
        duration: "152 min",
        rating: "9.0",
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        price: 12
    },
    {
        id: 2,
        title: "Inception",
        poster: "images/Inception.png",
        duration: "148 min",
        rating: "8.8",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        price: 12
    },
    {
        id: 3,
        title: "Interstellar",
        poster: "images/Interstellar.png",
        duration: "169 min",
        rating: "8.6",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        price: 14
    },
    {
        id: 4,
        title: "The Matrix",
        poster: "images/Matrix.png",
        duration: "136 min",
        rating: "8.7",
        description: "A computer programmer discovers that reality as he knows it is a simulation created by machines, and joins a rebellion to free humanity.",
        price: 10
    },
    {
        id: 5,
        title: "Pulp Fiction",
        poster: "images/Pulp Fiction.png",
        duration: "154 min",
        rating: "8.9",
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
        price: 11
    },
    {
        id: 6,
        title: "The Shawshank Redemption",
        poster: "images/Shawshank Redemption.png",
        duration: "142 min",
        rating: "9.3",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        price: 10
    }
];

// Showtimes data
const showtimes = ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"];

// Seat layout
const seatRows = ['A', 'B', 'C', 'D'];
const seatsPerRow = 5;

// Global variables
let selectedMovie = null;
let selectedShowtime = null;
let selectedSeats = [];
let ticketPrice = 10;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            loadMovies();
            break;
        case 'movie.html':
            loadMovieDetails();
            break;
        case 'showtime.html':
            loadShowtimes();
            break;
        case 'seats.html':
            loadSeatSelection();
            break;
        case 'checkout.html':
            loadCheckout();
            break;
        case 'success.html':
            loadSuccess();
            break;
    }
});

// Load movies on home page
function loadMovies() {
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid) return;
    moviesGrid.innerHTML = movies.map(movie => `
        <div class="group relative rounded-2xl overflow-hidden bg-slate-900 aspect-[2/3] ring-1 ring-white/10">
            <div class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style="background-image: url('${movie.poster}');"></div>
            <div class="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                <div class="bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl">
                    <h4 class="text-white font-bold text-lg leading-tight truncate">${movie.title}</h4>
                    <div class="flex items-center gap-1 mt-1 mb-3">
                        <span class="text-slate-200 text-xs font-medium">${movie.duration}</span>
                        <span class="mx-1 text-slate-400 text-[10px]">•</span>
                        <span class="text-slate-300 text-xs">⭐ ${movie.rating}</span>
                    </div>
                    <button class="w-full h-9 bg-primary hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-colors" onclick="bookMovie(${movie.id})">
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationModal = document.getElementById('notificationModal');
    const notificationClose = document.getElementById('notificationClose');
    const notificationOverlay = document.getElementById('notificationOverlay');
    const bookingsList = document.getElementById('bookingsList');
    if (notificationBtn && notificationModal && notificationClose && bookingsList) {
        notificationBtn.addEventListener('click', () => {
            const history = JSON.parse(localStorage.getItem('bookingHistory')) || [];
            if (history.length === 0) {
                bookingsList.innerHTML = `<div class="text-slate-600 dark:text-slate-400 text-sm">No bookings yet</div>`;
            } else {
                bookingsList.innerHTML = history.map(b => `
                    <div class="flex items-center gap-4 p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                        <div class="relative w-16 h-24 rounded-lg overflow-hidden bg-slate-300 dark:bg-slate-700">
                            <img src="${b.movie.poster}" alt="${b.movie.title}" class="absolute inset-0 w-full h-full object-cover"/>
                        </div>
                        <div class="flex-1">
                            <div class="text-slate-900 dark:text-white font-bold">${b.movie.title}</div>
                            <div class="text-slate-600 dark:text-slate-400 text-sm">${b.showtime} • ${b.seats.join(', ')}</div>
                        </div>
                        <div class="text-primary font-bold">$${b.totalPrice}</div>
                    </div>
                `).join('');
            }
            notificationModal.classList.remove('hidden');
        });
        const close = () => notificationModal.classList.add('hidden');
        notificationClose.addEventListener('click', close);
        if (notificationOverlay) notificationOverlay.addEventListener('click', close);
    }
}

// Book movie from home page
function bookMovie(movieId) {
    window.location.href = `movie.html?id=${movieId}`;
}

// Load movie details
function loadMovieDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = parseInt(urlParams.get('id'));
    
    selectedMovie = movies.find(movie => movie.id === movieId);
    
    if (!selectedMovie) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('moviePoster').src = selectedMovie.poster;
    document.getElementById('movieTitle').textContent = selectedMovie.title;
    document.getElementById('movieDuration').textContent = selectedMovie.duration;
    document.getElementById('movieRating').textContent = `⭐ ${selectedMovie.rating}`;
    document.getElementById('movieDescription').textContent = selectedMovie.description;
    ticketPrice = selectedMovie.price;
}

// Select showtime from movie details
function selectShowtime() {
    if (!selectedMovie) return;
    window.location.href = `showtime.html?movie=${selectedMovie.id}`;
}

// Load showtimes
function loadShowtimes() {
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = parseInt(urlParams.get('movie'));
    
    selectedMovie = movies.find(movie => movie.id === movieId);
    
    if (!selectedMovie) {
        window.location.href = 'index.html';
        return;
    }
    
    const titleEl = document.getElementById('movieTitle');
    const infoEl = document.getElementById('movieInfo');
    if (titleEl) titleEl.textContent = selectedMovie.title;
    if (infoEl) infoEl.textContent = `${selectedMovie.duration} • ⭐ ${selectedMovie.rating}`;
    
    const showtimesGrid = document.getElementById('showtimesGrid');
    if (showtimesGrid) {
        showtimesGrid.innerHTML = showtimes.map(time => `
            <button class="py-2.5 px-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-medium hover:bg-primary hover:text-white transition-all" onclick="selectShowtime('${time}')">${time}</button>
        `).join('');
    }
}

// Select showtime
function selectShowtime(time) {
    selectedShowtime = time;
    window.location.href = `seats.html?movie=${selectedMovie.id}&time=${encodeURIComponent(time)}`;
}

// Load seat selection
function loadSeatSelection() {
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = parseInt(urlParams.get('movie'));
    const time = urlParams.get('time');
    
    selectedMovie = movies.find(movie => movie.id === movieId);
    selectedShowtime = decodeURIComponent(time);
    
    if (!selectedMovie || !selectedShowtime) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('movieTitle').textContent = selectedMovie.title;
    document.getElementById('showtimeInfo').textContent = `${selectedShowtime} • $${selectedMovie.price} per ticket`;
    
    generateSeats();
    updateBookingSummary();
}

// Generate seat grid
function generateSeats() {
    const seatsGrid = document.getElementById('seatsGrid');
    const occupiedSeats = ['A2', 'B3', 'C1'];
    if (!seatsGrid) return;
    let seatHTML = '';
    for (let row of seatRows) {
        let rowHTML = `<div class="flex gap-2 items-center"><span class="w-4 text-xs font-medium text-slate-500 text-right mr-1">${row}</span>`;
        for (let i = 1; i <= seatsPerRow; i++) {
            const seatId = `${row}${i}`;
            const isOccupied = occupiedSeats.includes(seatId);
            if (isOccupied) {
                rowHTML += `<button id="seat-${seatId}" class="size-9 rounded-full bg-slate-800 text-slate-500 cursor-not-allowed flex items-center justify-center text-xs opacity-50 font-bold" disabled>${i}</button>`;
            } else {
                rowHTML += `<button id="seat-${seatId}" class="size-9 rounded-full border border-slate-600 bg-transparent text-slate-300 hover:bg-slate-800 flex items-center justify-center text-xs transition-all" onclick="toggleSeat('${seatId}')">${i}</button>`;
            }
        }
        rowHTML += `</div>`;
        seatHTML += rowHTML;
    }
    seatsGrid.innerHTML = seatHTML;
}

// Toggle seat selection
function toggleSeat(seatId) {
    const seatElement = document.getElementById(`seat-${seatId}`);
    
    if (!seatElement || seatElement.disabled) return;
    
    if (selectedSeats.includes(seatId)) {
        selectedSeats = selectedSeats.filter(seat => seat !== seatId);
        seatElement.classList.remove('bg-primary', 'text-white');
        seatElement.classList.add('border', 'border-slate-600', 'bg-transparent', 'text-slate-300');
    } else {
        selectedSeats.push(seatId);
        seatElement.classList.remove('border', 'border-slate-600', 'bg-transparent', 'text-slate-300');
        seatElement.classList.add('bg-primary', 'text-white');
    }
    
    updateBookingSummary();
}

// Update booking summary
function updateBookingSummary() {
    const selectedSeatsElement = document.getElementById('selectedSeats');
    const totalPriceElement = document.getElementById('totalPrice');
    const proceedBtn = document.getElementById('proceedBtn');
    
    if (selectedSeats.length === 0) {
        selectedSeatsElement.textContent = 'None';
        totalPriceElement.textContent = '$0';
        proceedBtn.disabled = true;
    } else {
        selectedSeatsElement.textContent = selectedSeats.join(', ');
        const totalPrice = selectedSeats.length * selectedMovie.price;
        totalPriceElement.textContent = `$${totalPrice}`;
        proceedBtn.disabled = false;
    }
}

// Proceed to checkout
function proceedToCheckout() {
    if (selectedSeats.length === 0) return;
    
    // Save booking data to localStorage
    const bookingData = {
        movie: selectedMovie,
        showtime: selectedShowtime,
        seats: selectedSeats,
        totalPrice: selectedSeats.length * selectedMovie.price
    };
    
    localStorage.setItem('bookingData', JSON.stringify(bookingData));
    
    window.location.href = 'checkout.html';
}

// Load checkout page
function loadCheckout() {
    const bookingData = JSON.parse(localStorage.getItem('bookingData'));
    
    if (!bookingData) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('summaryMovie').textContent = bookingData.movie.title;
    document.getElementById('summarySeats').textContent = bookingData.seats.join(', ');
    document.getElementById('summaryShowtime').textContent = bookingData.showtime;
    document.getElementById('summaryPrice').textContent = `$${bookingData.totalPrice}`;
    
    const posterEl = document.getElementById('summaryPoster');
    if (posterEl) {
        posterEl.src = bookingData.movie.poster;
        posterEl.alt = bookingData.movie.title;
    }
    
    // Handle form submission
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
}

// Handle checkout form submission
function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const customerData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone')
    };
    
    const bookingData = JSON.parse(localStorage.getItem('bookingData'));
    
    // Generate booking ID
    const bookingId = 'BK' + Date.now().toString().slice(-8);
    
    // Save complete booking
    const completeBooking = {
        bookingId: bookingId,
        ...bookingData,
        customer: customerData,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('completeBooking', JSON.stringify(completeBooking));
    
     const history = JSON.parse(localStorage.getItem('bookingHistory')) || [];
     history.push(completeBooking);
     localStorage.setItem('bookingHistory', JSON.stringify(history));
    
    window.location.href = 'success.html';
}

// Load success page
function loadSuccess() {
    const bookingData = JSON.parse(localStorage.getItem('completeBooking'));
    
    if (!bookingData) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('bookingId').textContent = bookingData.bookingId;
    document.getElementById('movieName').textContent = bookingData.movie.title;
    document.getElementById('seatNumbers').textContent = bookingData.seats.join(', ');
    document.getElementById('showTime').textContent = bookingData.showtime;
    document.getElementById('totalAmount').textContent = `$${bookingData.totalPrice}`;
    
    const successPoster = document.getElementById('successPoster');
    if (successPoster) {
        successPoster.src = bookingData.movie.poster;
        successPoster.alt = bookingData.movie.title;
    }
    
    // Clear booking data after displaying
    localStorage.removeItem('bookingData');
    localStorage.removeItem('completeBooking');
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Utility function to generate random booking ID
function generateBookingId() {
    return 'BK' + Math.random().toString(36).substr(2, 9).toUpperCase();
}
