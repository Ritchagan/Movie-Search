const API_KEY = 'cfe422613b250f702980a3bbf9e90716';
const moviesGrid = document.getElementById('movies-grid');
const searchInput = document.getElementById('search-input');

// Initial state
let moviesData = [];

// App functional loop
function init() {
    getPopularMovies();
    
    // Add input event listener for search
    searchInput.addEventListener('input', (event) => {
        const query = event.target.value.trim();
        if (query) {
            searchMovie(query);
        } else {
            getPopularMovies();
        }
    });
}

// Fetch Popular Movies
function getPopularMovies() {
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
    fetchMovies(url);
}

// Search Movies from API
function searchMovie(query) {
    const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=${API_KEY}`;
    fetchMovies(url);
}

// Common Fetch Function
function fetchMovies(url) {
    fetch(url)
        .then(response => response.json())
        .then(data => {
            moviesData = data.results || [];
            renderMovies(moviesData);
        })
        .catch(error => console.error("Error fetching data: ", error));
}

// Render Movies inside DOM (Vanilla JS alternative to React Component)
function renderMovies(movies) {
    moviesGrid.innerHTML = ''; // Clear existing items

    if (movies.length === 0) {
        moviesGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #94a3b8;">No movies found. Try another search!</p>`;
        return;
    }

    movies.forEach(movie => {
        // Fallback image if poster doesn't exist
        const posterUrl = movie.poster_path 
            ? `https://image.tmdb.org/t/p/w300_and_h450_bestv2${movie.poster_path}`
            : 'https://via.placeholder.com/300x450?text=No+Poster';

        const movieLi = document.createElement('li');
        movieLi.innerHTML = `
            <div class="movie">
                <figure>
                    <img src="${posterUrl}" alt="${movie.title}" loading="lazy"/>
                    <figcaption>
                        <h2 class="movie__title" title="${movie.title}">${movie.title}</h2>
                    </figcaption>
                </figure>
            </div>
        `;
        moviesGrid.appendChild(movieLi);
    });
}

// Start the application
init();