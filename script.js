// For dark mode button
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.nav-items');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

var content = document.getElementsByTagName('body')[0];
var darkMode = document.getElementById('dark-change');
darkMode.addEventListener('click', function () {
    darkMode.classList.toggle('active');
    content.classList.toggle('night');
});

//-----------------------------------------------------------Start-----------------------------------------------------------------------------//
// API configuration
const Movie_URL = 'https://imdb236.p.rapidapi.com/api/imdb/most-popular-movies';
const Series_URL = 'https://imdb236.p.rapidapi.com/api/imdb/most-popular-tv';
const Trending_URL = 'https://imdb236.p.rapidapi.com/api/imdb/top-rated-english-movies';
const API_HEADERS = {
    'x-rapidapi-key': 'e8edd7203amsh46a17aa961ce91bp10f343jsnbfa6e8633586',
    'x-rapidapi-host': 'imdb236.p.rapidapi.com'
};

let allMovies = [];
let allSeries = [];
let allHome = [];
let currentIndexM = 0;
let currentIndexS = 0;
let currentIndexH = 0;
const moviesPerPage = 9;
const seriesPerPage = 9;
const homePerPage = 9;

// Fetch and display popular movies and series on load
fetchMovies(Movie_URL);
fetchSeries(Series_URL);
fetchTrendingHome(Trending_URL);

function fetchTrendingHome(url) {
    fetch(url, { method: 'GET', headers: API_HEADERS })
        .then(response => response.json())
        .then(dati => {
            allHome = Array.isArray(dati) ? dati : (dati.results || dati.items || []);
            currentIndexH = 0;
            document.getElementById("card-containerH").innerHTML = "";
            document.getElementById("more-btn-containerH").innerHTML = "";
            addMoreButton('home');
            populateCards('home');
        });
}

function fetchMovies(url) {
    let state = 'movie';
    fetch(url, { method: 'GET', headers: API_HEADERS })
        .then(response => response.json())
        .then(dati => {
            allMovies = Array.isArray(dati) ? dati : (dati.results || dati.items || []);
            currentIndexM = 0;
            document.getElementById("card-containerM").innerHTML = "";
            document.getElementById("more-btn-containerM").innerHTML = "";
            addMoreButton(state);
            populateCards(state);
        });
}

function fetchSeries(url) {
    let state = 'series';
    fetch(url, { method: 'GET', headers: API_HEADERS })
        .then(response => response.json())
        .then(dati => {
            allSeries = Array.isArray(dati) ? dati : (dati.results || dati.items || []);
            currentIndexS = 0;
            document.getElementById("card-containerS").innerHTML = "";
            document.getElementById("more-btn-containerS").innerHTML = "";
            addMoreButton(state);
            populateCards(state);
        });
}

// Populate cards
function populateCards(state) {
    let container, arr, currentIndex, perPage;
    if (state === 'movie') {
        container = document.getElementById("card-containerM");
        arr = allMovies;
        currentIndex = currentIndexM;
        perPage = moviesPerPage;
    } else if (state === 'series') {
        container = document.getElementById("card-containerS");
        arr = allSeries;
        currentIndex = currentIndexS;
        perPage = seriesPerPage;
    }
    else if (state === 'home') {
        container = document.getElementById("card-containerH");
        arr = allHome;
        currentIndex = currentIndexH;
        perPage = homePerPage;
    }
    else {
        return;
    }
    let endIndex = currentIndex + perPage;
    if (endIndex > arr.length)
        {
            endIndex = arr.length;
        } 

    for (let i = currentIndex; i < endIndex; i++) {
        let item = arr[i];
        let imageUrl =item.primaryImage;
        let title = item.primaryTitle || item.title || '';
        let type = item.type || '';
        let year = item.year || '';
        let imdbID = item.id || '';

        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${imageUrl}" alt="">
            <div class="card-body">
                <h4>${title}</h4>
                <p>${type}</p> 
            </div>
        `;
//${year ? ' (' + year + ')' : ''}
            card.onclick = function() {
            showMovieDetails(imdbID);
            };

        container.appendChild(card);
    }
    if (state === 'movie') currentIndexM += perPage;
    if (state === 'series') currentIndexS += perPage;
    if (state === 'home') currentIndexH += perPage;

    toggleMoreButton(state);
}

// "More" button logic
function addMoreButton(state) {
    let btnContainer, moreBtnId;
    if (state === 'movie') {
        btnContainer = document.getElementById("more-btn-containerM");
        moreBtnId = "more-btn-movie";
    } else if (state === 'series') {
        btnContainer = document.getElementById("more-btn-containerS");
        moreBtnId = "more-btn-series";
    } else if (state === 'home') {
        btnContainer = document.getElementById("more-btn-containerH");
        moreBtnId = "more-btn-home";
    }
    else {
        return;
    }
    if (!btnContainer) return;
    let moreButton = document.getElementById(moreBtnId);
    if (moreButton) return;
    let moreBtn = document.createElement("button");
    moreBtn.id = moreBtnId;
    moreBtn.textContent = "More";
    moreBtn.className = "gradiant-btn";
    moreBtn.style.margin = "30px auto 0 auto";
    moreBtn.style.display = "block";
    moreBtn.onclick = function () {
        populateCards(state);
    };
    btnContainer.appendChild(moreBtn);
}

// Toggle "More" button visibility
function toggleMoreButton(state) {
    let moreBtnId, currentIndex, arrLength;
    if (state === 'movie') {
        moreBtnId = "more-btn-movie";
        currentIndex = currentIndexM;
        arrLength = allMovies.length;
    } else if (state === 'series') {
        moreBtnId = "more-btn-series";
        currentIndex = currentIndexS;
        arrLength = allSeries.length;
    }
    else if (state === 'home') {
        moreBtnId = "more-btn-home";
        currentIndex = currentIndexH;
        arrLength = allHome.length;
    }
    else {
        return;
    }
    let moreBtn = document.getElementById(moreBtnId);
    if (!moreBtn) return;
    if (currentIndex >= arrLength) {
        moreBtn.style.display = "none";
    } else {
        moreBtn.style.display = "block";
    }
}

// Search functionality using normal search endpoint
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query.length === 0) return;
        let url = `https://imdb236.p.rapidapi.com/api/imdb/search?type=movie&rows=25&sortOrder=ASC&sortField=id`;
        if (query) url += `&query=${encodeURIComponent(query)}`;
        fetch(url, { method: 'GET', headers: API_HEADERS })
            .then(response => response.json())
            .then(data => {
                allMovies = data.results || [];
                currentIndexM = 0;
                document.getElementById("card-containerH").innerHTML = "";
                document.getElementById("more-btn-containerH").innerHTML = "";
                addMoreButton('home');
                populateCards('home');
            })
            .catch(error => {
                console.error(error);
            });
    });
}

// Genre filter
const genreSelect = document.getElementById('genre-select');
if (genreSelect) {
    genreSelect.addEventListener('change', function() {
        const genre = genreSelect.value;
        let url = `https://imdb236.p.rapidapi.com/api/imdb/search?type=movie&rows=25&sortOrder=ASC&sortField=id`;
        if (genre) url += `&genre=${encodeURIComponent(genre)}`;
        fetch(url, { method: 'GET', headers: API_HEADERS })
            .then(response => response.json())
            .then(data => {
                allHome = data.results || [];
                currentIndexH = 0;
                document.getElementById("card-containerH").innerHTML = "";
                document.getElementById("more-btn-containerH").innerHTML = "";
                addMoreButton('home');
                populateCards('home');
            });
    });
}


// Movie details modal
function showMovieDetails(imdbID) {
    if (!imdbID) return;
    const url = `https://imdb236.p.rapidapi.com/api/imdb/${imdbID}`;
    fetch(url, { method: 'GET', headers: API_HEADERS })
        .then(response => response.json())
        .then(data => {
            let detail = document.createElement('div');
            detail.className = 'modal-bg';
            detail.innerHTML = `
                <div class="modal-card">
                    <span class="modal-close">&times;</span>
                    <img src="${ data.primaryImage || ''}" alt="" style="width:100%;max-width:300px;">
                    <h2>${data.primaryTitle || data.title || ''}</h2>
                    <p><b>Year:</b> ${data.year || ''}</p>
                    <p><b>Type:</b> ${data.type || ''}</p>
                    <p><b>Genres:</b> ${(data.genres || []).join(', ')}</p>
                    <p><b>Plot:</b> ${data.plot || 'No plot available.'}</p>
                </div>
            `;
            document.body.appendChild(detail);
            document.querySelector('.modal-close').onclick = () => detail.remove();
            modal.onclick = (e) => { if (e.target === detail) detail.remove(); };
        });
}

