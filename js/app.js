// ===== MOVIE DATA =====
const moviesData = [
    {
        id: 1,
        title: "The Shawshank Redemption",
        year: 1994,
        genres: ["Drama", "Crime"],
        rating: 9.3,
        poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
        description: "Hai người bị giam cầm tạo nên tình bạn trong nhiều năm, tìm kiếm sự cứu chuộc và hy vọng cuối cùng thông qua những hành động tử tế thông thường.",
        director: "Frank Darabont",
        cast: "Tim Robbins, Morgan Freeman",
        duration: "142 phút"
    },
    {
        id: 2,
        title: "The Godfather",
        year: 1972,
        genres: ["Crime", "Drama"],
        rating: 9.2,
        poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
        description: "Trùm già của một triều đại tội phạm chuyển giao việc kiểm soát đế chế ngầm của mình cho con trai miễn cưỡng.",
        director: "Francis Ford Coppola",
        cast: "Marlon Brando, Al Pacino, James Caan",
        duration: "175 phút"
    },
    {
        id: 3,
        title: "The Dark Knight",
        year: 2008,
        genres: ["Action", "Crime", "Drama"],
        rating: 9.0,
        poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
        description: "Khi mối đe dọa được gọi là Joker tàn phá hỗn loạn và hỗn loạn trên người dân Gotham, Batman phải chấp nhận một trong những thử nghiệm tâm lý và thể chất vĩ đại nhất.",
        director: "Christopher Nolan",
        cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
        duration: "152 phút"
    },
    {
        id: 4,
        title: "Pulp Fiction",
        year: 1994,
        genres: ["Crime", "Drama"],
        rating: 8.9,
        poster: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&h=600&fit=crop",
        description: "Cuộc sống của hai sát thủ đám đông, một võ sĩ quyền anh, vợ của một mafia, và một cặp vợ chồng diner được đan xen trong bốn câu chuyện về bạo lực và cứu chuộc.",
        director: "Quentin Tarantino",
        cast: "John Travolta, Uma Thurman, Samuel L. Jackson",
        duration: "154 phút"
    },
    {
        id: 5,
        title: "The Lord of the Rings: The Return of the King",
        year: 2003,
        genres: ["Adventure", "Drama", "Fantasy"],
        rating: 9.0,
        poster: "https://images.unsplash.com/photo-1544918491-95e0c8ac26b7?w=400&h=600&fit=crop",
        description: "Gandalf và Aragorn dẫn dắt Thế giới của Con người chống lại đội quân của Sauron để thu hút sự chú ý của mình khỏi Frodo và Sam khi họ tiếp cận Mount Doom với One Ring.",
        director: "Peter Jackson",
        cast: "Elijah Wood, Viggo Mortensen, Ian McKellen",
        duration: "201 phút"
    },
    {
        id: 6,
        title: "Forrest Gump",
        year: 1994,
        genres: ["Drama", "Romance"],
        rating: 8.8,
        poster: "https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?w=400&h=600&fit=crop",
        description: "Phim kể về những thập kỷ trong cuộc đời của Forrest Gump, một người đàn ông Alabama có IQ là 75 và khao khát được đoàn tụ với tình yêu tuổi thơ của mình.",
        director: "Robert Zemeckis",
        cast: "Tom Hanks, Robin Wright, Gary Sinise",
        duration: "142 phút"
    },
    {
        id: 7,
        title: "Inception",
        year: 2010,
        genres: ["Action", "Sci-Fi", "Thriller"],
        rating: 8.8,
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
        description: "Một tên trộm ăn cắp bí mật công ty thông qua việc sử dụng công nghệ chia sẻ giấc mơ được trao nhiệm vụ ngược lại là trồng một ý tưởng vào tâm trí của một CEO.",
        director: "Christopher Nolan",
        cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page",
        duration: "148 phút"
    },
    {
        id: 8,
        title: "The Matrix",
        year: 1999,
        genres: ["Action", "Sci-Fi"],
        rating: 8.7,
        poster: "https://images.unsplash.com/photo-1574267432644-f610f5ef2950?w=400&h=600&fit=crop",
        description: "Một hacker máy tính học được từ những người nổi loạn bí ẩn về bản chất thực sự của thực tế của mình và vai trò của mình trong cuộc chiến chống lại những người kiểm soát nó.",
        director: "Lana Wachowski, Lilly Wachowski",
        cast: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
        duration: "136 phút"
    },
    {
        id: 9,
        title: "Goodfellas",
        year: 1990,
        genres: ["Crime", "Drama"],
        rating: 8.7,
        poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
        description: "Câu chuyện về Henry Hill và cuộc sống của anh ta trong đám đông, bao gồm cả những năm tháng của anh ta từ khi còn nhỏ đến khi trở thành người thông tin FBI.",
        director: "Martin Scorsese",
        cast: "Robert De Niro, Ray Liotta, Joe Pesci",
        duration: "145 phút"
    },
    {
        id: 10,
        title: "Interstellar",
        year: 2014,
        genres: ["Adventure", "Drama", "Sci-Fi"],
        rating: 8.6,
        poster: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=600&fit=crop",
        description: "Một nhóm các nhà thám hiểm sử dụng một hố giun mới được phát hiện để vượt qua các giới hạn về du hành không gian của con người và chinh phục khoảng cách rộng lớn.",
        director: "Christopher Nolan",
        cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        duration: "169 phút"
    },
    {
        id: 11,
        title: "The Lion King",
        year: 1994,
        genres: ["Animation", "Adventure", "Drama"],
        rating: 8.5,
        poster: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=600&fit=crop",
        description: "Hoàng tử sư tử Simba và cha của anh ta bị chú của anh ta nhắm đến, người muốn lên ngai vàng cho chính mình.",
        director: "Roger Allers, Rob Minkoff",
        cast: "Matthew Broderick, Jeremy Irons, James Earl Jones",
        duration: "88 phút"
    },
    {
        id: 12,
        title: "The Avengers",
        year: 2012,
        genres: ["Action", "Adventure", "Sci-Fi"],
        rating: 8.0,
        poster: "https://images.unsplash.com/photo-1608889825146-d5e7c8c40d48?w=400&h=600&fit=crop",
        description: "Nick Fury của Trái đất kéo một nhóm các siêu anh hùng lại với nhau để tạo thành Avengers để giúp ngăn chặn Loki và quân đội của anh ta từ việc nô dịch nhân loại.",
        director: "Joss Whedon",
        cast: "Robert Downey Jr., Chris Evans, Scarlett Johansson",
        duration: "143 phút"
    },
    {
        id: 13,
        title: "Titanic",
        year: 1997,
        genres: ["Drama", "Romance"],
        rating: 7.9,
        poster: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400&h=600&fit=crop",
        description: "Một quý tộc giai cấp thượng lưu của mười bảy tuổi yêu một nghệ sĩ tốt bụng nhưng nghèo khó trên boong tàu Titanic sang trọng nhưng khốn khổ.",
        director: "James Cameron",
        cast: "Leonardo DiCaprio, Kate Winslet, Billy Zane",
        duration: "194 phút"
    },
    {
        id: 14,
        title: "Parasite",
        year: 2019,
        genres: ["Comedy", "Drama", "Thriller"],
        rating: 8.5,
        poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
        description: "Tham vọng và lường gạt đan xen khi cả hai gia đình giàu có và nghèo khó đan xen lại với nhau.",
        director: "Bong Joon-ho",
        cast: "Kang-ho Song, Sun-kyun Lee, Yeo-jeong Jo",
        duration: "132 phút"
    },
    {
        id: 15,
        title: "Toy Story",
        year: 1995,
        genres: ["Animation", "Adventure", "Comedy"],
        rating: 8.3,
        poster: "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=400&h=600&fit=crop",
        description: "Một đồ chơi cao bồi yêu cầu bị đe dọa và trở nên ghen tị khi một nhân vật hành động Space Ranger mới chiếm vị trí hàng đầu như đồ chơi yêu thích trong phòng của một cậu bé.",
        director: "John Lasseter",
        cast: "Tom Hanks, Tim Allen, Don Rickles",
        duration: "81 phút"
    },
    {
        id: 16,
        title: "Gladiator",
        year: 2000,
        genres: ["Action", "Adventure", "Drama"],
        rating: 8.5,
        poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
        description: "Một cựu tướng La Mã đặt ra một con đường trả thù đối với hoàng đế tham nhũng đã giết gia đình anh ta và gửi anh ta vào nô lệ.",
        director: "Ridley Scott",
        cast: "Russell Crowe, Joaquin Phoenix, Connie Nielsen",
        duration: "155 phút"
    },
    {
        id: 17,
        title: "The Silence of the Lambs",
        year: 1991,
        genres: ["Crime", "Drama", "Thriller"],
        rating: 8.6,
        poster: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&h=600&fit=crop",
        description: "Một FBI cadet trẻ phải nhận sự giúp đỡ của một kẻ ăn thịt người bị giam giữ và thao túng để giúp bắt một kẻ giết người hàng loạt.",
        director: "Jonathan Demme",
        cast: "Jodie Foster, Anthony Hopkins, Lawrence A. Bonney",
        duration: "118 phút"
    },
    {
        id: 18,
        title: "Avatar",
        year: 2009,
        genres: ["Action", "Adventure", "Fantasy"],
        rating: 7.8,
        poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
        description: "Một lính thủy đánh dấu tê liệt được gửi đến mặt trăng Pandora trong một nhiệm vụ độc đáo, nhưng trở nên bị xé giữa việc làm theo lệnh của mình và bảo vệ thế giới mà anh ta cảm thấy là nhà của mình.",
        director: "James Cameron",
        cast: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
        duration: "162 phút"
    },
    {
        id: 19,
        title: "The Prestige",
        year: 2006,
        genres: ["Drama", "Mystery", "Thriller"],
        rating: 8.5,
        poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
        description: "Sau một bi kịch, hai ảo thuật gia tài năng tham gia vào một trận chiến để tạo ra ảo giác cuối cùng trong khi hy sinh mọi thứ họ có để vượt trội hơn nhau.",
        director: "Christopher Nolan",
        cast: "Christian Bale, Hugh Jackman, Scarlett Johansson",
        duration: "130 phút"
    },
    {
        id: 20,
        title: "Joker",
        year: 2019,
        genres: ["Crime", "Drama", "Thriller"],
        rating: 8.4,
        poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
        description: "Trong Gotham City, một người đàn ông bị bỏ rơi về mặt tinh thần được xã hội bỏ rơi và dẫn đến một cuộc sống tội phạm và hỗn loạn.",
        director: "Todd Phillips",
        cast: "Joaquin Phoenix, Robert De Niro, Zazie Beetz",
        duration: "122 phút"
    }
];

// ===== STATE MANAGEMENT =====
let selectedGenres = [];
let searchQuery = '';
let currentMovies = [...moviesData];

// ===== DOM ELEMENTS =====
const moviesGrid = document.getElementById('movies-grid');
const genreFiltersContainer = document.getElementById('genre-filters');
const searchInput = document.getElementById('search-input');
const resetButton = document.getElementById('reset-filters');
const resultsTitle = document.getElementById('results-title');
const resultsCount = document.getElementById('results-count');
const noResults = document.getElementById('no-results');
const modal = document.getElementById('movie-modal');
const themeSwitch = document.getElementById('theme-switch');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeGenreFilters();
    displayMovies(moviesData);
    initializeDarkMode();
    setupEventListeners();
});

// ===== GENRE FILTERS =====
function initializeGenreFilters() {
    // Extract unique genres from movie data
    const allGenres = moviesData.reduce((genres, movie) => {
        movie.genres.forEach(genre => {
            if (!genres.includes(genre)) {
                genres.push(genre);
            }
        });
        return genres;
    }, []);
    
    // Sort genres alphabetically
    allGenres.sort();
    
    // Create checkbox for each genre
    allGenres.forEach(genre => {
        const filterItem = document.createElement('div');
        filterItem.className = 'genre-filter-item';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `genre-${genre}`;
        checkbox.value = genre;
        
        const label = document.createElement('label');
        label.htmlFor = `genre-${genre}`;
        label.textContent = genre;
        
        filterItem.appendChild(checkbox);
        filterItem.appendChild(label);
        genreFiltersContainer.appendChild(filterItem);
        
        // Add event listener
        checkbox.addEventListener('change', handleGenreChange);
    });
}

function handleGenreChange(event) {
    const genre = event.target.value;
    
    if (event.target.checked) {
        selectedGenres.push(genre);
    } else {
        selectedGenres = selectedGenres.filter(g => g !== genre);
    }
    
    filterMovies();
}

// ===== SEARCH FUNCTIONALITY WITH DEBOUNCE =====
let debounceTimeout;

function debounce(func, delay) {
    return function(...args) {
        clearTimeout(debounceTimeout);
        debounceTimeout = setTimeout(() => func.apply(this, args), delay);
    };
}

const handleSearch = debounce((event) => {
    searchQuery = event.target.value.toLowerCase().trim();
    filterMovies();
}, 300);

// ===== FILTER MOVIES (INTEGRATED LOGIC) =====
function filterMovies() {
    let filtered = [...moviesData];
    
    // Filter by genres (if any selected)
    if (selectedGenres.length > 0) {
        filtered = filtered.filter(movie => 
            movie.genres.some(genre => selectedGenres.includes(genre))
        );
    }
    
    // Filter by search query
    if (searchQuery) {
        filtered = filtered.filter(movie => 
            movie.title.toLowerCase().includes(searchQuery)
        );
    }
    
    currentMovies = filtered;
    displayMovies(filtered);
    updateResultsInfo();
}

// ===== DISPLAY MOVIES =====
function displayMovies(movies) {
    moviesGrid.innerHTML = '';
    
    if (movies.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    movies.forEach(movie => {
        const card = createMovieCard(movie);
        moviesGrid.appendChild(card);
    });
}

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.onclick = () => openModal(movie);
    
    card.innerHTML = `
        <div class="movie-poster">
            <img src="${movie.poster}" alt="${movie.title}" onerror="this.src='https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop'">
            <div class="movie-rating">⭐ ${movie.rating}</div>
        </div>
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-year">📅 ${movie.year}</p>
            <div class="movie-genres">
                ${movie.genres.map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
            </div>
        </div>
    `;
    
    return card;
}

// ===== UPDATE RESULTS INFO =====
function updateResultsInfo() {
    const count = currentMovies.length;
    
    if (selectedGenres.length > 0 || searchQuery) {
        resultsTitle.textContent = 'Kết quả tìm kiếm';
    } else {
        resultsTitle.textContent = 'Tất cả phim';
    }
    
    resultsCount.textContent = `${count} phim được tìm thấy`;
}

// ===== MODAL FUNCTIONALITY =====
function openModal(movie) {
    document.getElementById('modal-poster').src = movie.poster;
    document.getElementById('modal-title').textContent = movie.title;
    document.getElementById('modal-year').textContent = `📅 ${movie.year}`;
    document.getElementById('modal-rating').textContent = `⭐ ${movie.rating}/10`;
    document.getElementById('modal-description').textContent = movie.description;
    document.getElementById('modal-director').textContent = movie.director;
    document.getElementById('modal-cast').textContent = movie.cast;
    document.getElementById('modal-duration').textContent = movie.duration;
    
    // Display genres
    const modalGenres = document.getElementById('modal-genres');
    modalGenres.innerHTML = movie.genres.map(genre => 
        `<span class="genre-tag">${genre}</span>`
    ).join('');
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===== DARK MODE =====
function initializeDarkMode() {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeSwitch.checked = true;
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    // Save preference to localStorage
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}

// ===== RESET FILTERS =====
function resetFilters() {
    // Clear search input
    searchInput.value = '';
    searchQuery = '';
    
    // Uncheck all genre checkboxes
    const checkboxes = genreFiltersContainer.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    selectedGenres = [];
    
    // Reset display
    currentMovies = [...moviesData];
    displayMovies(moviesData);
    updateResultsInfo();
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', handleSearch);
    
    // Reset button
    resetButton.addEventListener('click', resetFilters);
    
    // Theme toggle
    themeSwitch.addEventListener('change', toggleDarkMode);
    
    // Modal close button
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Initialize results info on load
updateResultsInfo();