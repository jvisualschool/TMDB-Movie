/**
 * 🎬 영화 개봉 정보 앱
 * Main Application JavaScript
 * TMDB API + 기간별 필터 + 다크/라이트 모드
 * 
 * Author: jvisualschool
 * Version: 2.2.0
 */

// ============= Global State =============
let currentFilter = 'all';
let currentPeriod = 'week';
let filteredMovies = [];
let isLoading = false;
let currentTheme = 'dark';
let currentLanguage = 'ko';

const TRANSLATIONS = {
    ko: {
        'app-title': 'TMDB 영화 개봉 정보',
        'app-title-thin': '영화 개봉 정보',
        'app-subtitle': 'Movie Premiere Info',
        'filter': '필터',
        'genre': '장르',
        'genre-all': '전체',
        'genre-action': '액션',
        'genre-drama': '드라마',
        'genre-comedy': '코미디',
        'genre-horror': '공포',
        'genre-animation': '애니메이션',
        'genre-sf': 'SF',
        'genre-romance': '로맨스',
        'genre-thriller': '스릴러',
        'stat-movies': '개봉작',
        'stat-korean': '한국영화',
        'stat-foreign': '외국영화',
        'featured-badge': '주목할 영화',
        'featured-btn': '상세 정보',
        'trailer': '예고편',
        'cast': '주요 출연진',
        'director': '감독',
        'runtime': '러닝타임',
        'release-date': '개봉일',
        'country': '국가',
        'rating': '평점',
        'overview': '줄거리',
        'reserve': '예매하기',
        'share': '공유하기',
        'tmdb': 'TMDB',
        'no-trailer': '등록된 예고편이 없습니다',
        'search-youtube': 'YouTube에서 검색',
        'minutes': '분',
        'week': '이번 주 개봉하는 영화들을 한눈에 확인하세요',
        'month': '이번 달 개봉하는 영화들을 확인하세요',
        'year': '올해 개봉하는 모든 영화들을 확인하세요',
        'custom': '개봉작',
        'week-title': '이번 주 전체 개봉작',
        'month-title': '이번 달 전체 개봉작',
        'year-title': '올해 전체 개봉작',
        'custom-title': '검색 기간 개봉작',
        'loading-tmdb': 'TMDB API에서 영화 정보를 불러오는 중...',
        'searching-movies': '최신 개봉 영화를 검색하고 있습니다...',
        'no-movies': '해당 기간에 개봉 영화가 없습니다',
        'no-genre-movies': '해당 장르의 영화가 없습니다',
        'loading-details': '정보를 불러오는 중...',
        'no-cast': '출연진 정보가 없습니다',
        'no-overview': '줄거리 정보가 없습니다.',
        'copied': '클립보드에 복사되었습니다!',
        'ticket-search': ' 예매',
        'trailer-search-query': ' trailer',
        'hero-title-1': '극장에서 만나는',
        'hero-title-2': '새로운 이야기들',
        'stats-banner-1': '전세계 ',
        'stats-banner-2': '개 국가의 ',
        'stats-banner-3': '편의 영화정보를 제공합니다.',
        'featured-title': '주목할 영화',
        'period-week': '이번 주',
        'period-month': '이번 달',
        'period-year': '올해',
        'period-custom': '기간검색',
        'start-date': '시작일:',
        'end-date': '종료일:',
        'apply': '적용',
        'tmdb-info': '영화 정보는 TMDB API를 통해 제공됩니다.',
        'other-videos': '다른 영상',
        'no-info': '정보 없음',
        'view-on-youtube': 'YouTube에서 보기',
        'close': '닫기',
        'embed-restricted': '임베드가 제한된 영상입니다',
        'direct-youtube': 'YouTube에서 직접 보기',
        'search-placeholder': '영화 제목을 검색하세요...',
        'search-btn': '검색',
        'search-results': '검색 결과',
        'no-search-results': '검색 결과가 없습니다',
        'biography': '약력',
        'filmography': '주요 출연작',
        'timeline': '연기 타임라인',
        'person-tmdb': 'TMDB 인물 정보',
        'photos': '갤러리'
    },
    en: {
        'app-title': 'Movie Premiere Info',
        'app-title-thin': 'Movie Premiere Info',
        'app-subtitle': 'Global Movie Releases',
        'filter': 'Filter',
        'genre': 'Genre',
        'genre-all': 'All',
        'genre-action': 'Action',
        'genre-drama': 'Drama',
        'genre-comedy': 'Comedy',
        'genre-horror': 'Horror',
        'genre-animation': 'Animation',
        'genre-sf': 'Sci-Fi',
        'genre-romance': 'Romance',
        'genre-thriller': 'Thriller',
        'stat-movies': 'Releases',
        'stat-korean': 'Korean',
        'stat-foreign': 'Foreign',
        'featured-badge': 'Featured Movie',
        'featured-btn': 'Details',
        'trailer': 'Trailer',
        'cast': 'Main Cast',
        'director': 'Director',
        'runtime': 'Runtime',
        'release-date': 'Release Date',
        'country': 'Country',
        'rating': 'Rating',
        'overview': 'Overview',
        'reserve': 'Tickets',
        'share': 'Share',
        'tmdb': 'TMDB',
        'no-trailer': 'No trailers available',
        'search-youtube': 'Search on YouTube',
        'minutes': 'min',
        'week': 'Check out all new movies releasing this week at a glance',
        'month': 'Check out movies releasing this month',
        'year': 'Check out all movies releasing this year',
        'custom': 'Releases',
        'week-title': 'All This Week\'s Releases',
        'month-title': 'All This Month\'s Releases',
        'year-title': 'All This Year\'s Releases',
        'custom-title': 'Search Results',
        'loading-tmdb': 'Loading movie info from TMDB API...',
        'searching-movies': 'Searching for the latest releases...',
        'no-movies': 'No movies found for this period',
        'no-genre-movies': 'No movies found for this genre',
        'loading-details': 'Loading details...',
        'no-cast': 'No cast information available',
        'no-overview': 'Overview not available.',
        'copied': 'Copied to clipboard!',
        'ticket-search': ' Tickets',
        'trailer-search-query': ' trailer',
        'hero-title-1': 'Discover New Stories',
        'hero-title-2': 'At the Cinema',
        'stats-banner-1': 'Providing movie data for over ',
        'stats-banner-2': ' movies from ',
        'stats-banner-3': ' countries.',
        'featured-title': 'Featured Movie',
        'period-week': 'This Week',
        'period-month': 'This Month',
        'period-year': 'This Year',
        'period-custom': 'Custom Range',
        'start-date': 'Start Date:',
        'end-date': 'End Date:',
        'apply': 'Apply',
        'tmdb-info': 'Movie data provided by TMDB API.',
        'other-videos': 'Other Videos',
        'no-info': 'N/A',
        'view-on-youtube': 'View on YouTube',
        'close': 'Close',
        'embed-restricted': 'This video is restricted from embedding',
        'direct-youtube': 'Watch directly on YouTube',
        'search-placeholder': 'Search movie title...',
        'search-btn': 'Search',
        'search-results': 'Search Results',
        'searching': 'Searching...',
        'no-search-results': 'No search results found',
        'biography': 'Biography',
        'filmography': 'Featured Works',
        'timeline': 'Acting Timeline',
        'person-tmdb': 'TMDB Person Info',
        'photos': 'Gallery'
    }
};

// ============= DOM Elements =============
const elements = {
    movieGrid: null,
    featuredMovie: null,
    filterBtn: null,
    filterPanel: null,
    genreFilters: null,
    periodFilters: null,
    customDateRange: null,
    dateStart: null,
    dateEnd: null,
    applyDateRange: null,
    modal: null,
    modalBody: null,
    totalMovies: null,
    koreanMovies: null,
    foreignMovies: null,
    currentWeek: null,
    heroSection: null,
    themeToggle: null,
    themeIconDark: null,
    themeIconLight: null,
    totalCountries: null,
    totalAllMovies: null,
    footerCountries: null,
    footerMovies: null,
    periodDescription: null,
    movieSectionTitle: null,
    searchInput: null,
    searchBtn: null,
    personModal: null,
    personModalBody: null,
    splashModal: null
};

// ============= Initialization =============
document.addEventListener('DOMContentLoaded', () => {
    initElements();
    initTheme();
    initLanguage();
    initApp();
});

function initElements() {
    elements.movieGrid = document.getElementById('movie-grid');
    elements.featuredMovie = document.getElementById('featured-movie');
    elements.filterBtn = document.getElementById('filter-btn');
    elements.filterPanel = document.getElementById('filter-panel');
    elements.genreFilters = document.getElementById('genre-filters');
    elements.periodFilters = document.getElementById('period-filters');
    elements.customDateRange = document.getElementById('custom-date-range');
    elements.dateStart = document.getElementById('date-start');
    elements.dateEnd = document.getElementById('date-end');
    elements.applyDateRange = document.getElementById('apply-date-range');
    elements.modal = document.getElementById('movie-modal');
    elements.modalBody = document.getElementById('modal-body');
    elements.totalMovies = document.getElementById('total-movies');
    elements.koreanMovies = document.getElementById('korean-movies');
    elements.foreignMovies = document.getElementById('foreign-movies');
    elements.currentWeek = document.getElementById('current-week');
    elements.heroSection = document.getElementById('hero');
    elements.themeToggle = document.getElementById('theme-toggle');
    elements.themeIconDark = document.getElementById('theme-icon-dark');
    elements.themeIconLight = document.getElementById('theme-icon-light');
    elements.totalCountries = document.getElementById('total-countries');
    elements.totalAllMovies = document.getElementById('total-all-movies');
    elements.footerCountries = document.getElementById('footer-countries');
    elements.footerMovies = document.getElementById('footer-movies');
    elements.periodDescription = document.getElementById('period-description');
    elements.movieSectionTitle = document.getElementById('movie-section-title');
    elements.searchInput = document.getElementById('movie-search-input');
    elements.searchBtn = document.getElementById('search-btn');
    elements.personModal = document.getElementById('person-modal');
    elements.personModalBody = document.getElementById('person-modal-body');
    elements.splashModal = document.getElementById('splash-modal');
}

// ============= Theme Management =============
function initTheme() {
    // 저장된 테마 불러오기
    const savedTheme = localStorage.getItem('movie-app-theme') || 'dark';
    setTheme(savedTheme);
}

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.body.classList.remove('dark-mode', 'light-mode');
    document.body.classList.add(`${theme}-mode`);

    // 아이콘 토글
    if (elements.themeIconDark && elements.themeIconLight) {
        if (theme === 'dark') {
            elements.themeIconDark.classList.remove('hidden');
            elements.themeIconLight.classList.add('hidden');
        } else {
            elements.themeIconDark.classList.add('hidden');
            elements.themeIconLight.classList.remove('hidden');
        }
    }

    localStorage.setItem('movie-app-theme', theme);
    console.log(`🎨 테마 변경: ${theme}`);
}

function toggleTheme() {
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

// ============= Language Management =============
function toggleLanguage() {
    const nextLang = currentLanguage === 'ko' ? 'en' : 'ko';
    changeLanguage(nextLang);
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('movie-app-lang', lang);

    // Update button text
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.textContent = lang === 'ko' ? 'KO' : 'EN';
    }

    // Update TMDB config and global genre maps
    updateTmdbConfig(lang);
    GENRE_MAP = GENRE_MAPS[lang];

    // Re-initialize and translate
    translatePage();
    initApp();
}

function translatePage() {
    const t = TRANSLATIONS[currentLanguage];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.textContent = t[key];
        }
    });

    // Handle inputs with placeholder translation
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            el.placeholder = t[key];
        }
    });

    // Handle HTML5 lang attribute
    document.documentElement.lang = currentLanguage;
}

function initLanguage() {
    const savedLang = localStorage.getItem('movie-app-lang') || 'ko';
    currentLanguage = savedLang;

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.textContent = savedLang === 'ko' ? 'KO' : 'EN';
    }

    updateTmdbConfig(savedLang);
    GENRE_MAP = GENRE_MAPS[savedLang];
    translatePage();
}

// ============= App Initialization =============
async function initApp() {
    updateCurrentWeek();
    initEventListeners();
    setDefaultDates();

    showLoadingState();

    try {
        // 확장된 영화 데이터 로딩
        await loadExtendedMovies();

        // 전세계 통계 업데이트
        updateGlobalStats();

        // 히어로 배경 설정 (포스터 타일)
        setupHeroBackground();

        // UI 업데이트
        updateStats();
        renderFeaturedMovie();
        renderMovieGrid();
        animateCounters();

        console.log('🎬 앱 초기화 완료!');

    } catch (error) {
        console.error('❌ 앱 초기화 실패:', error);

        useFallbackData();
        updateStats();
        renderFeaturedMovie();
        renderMovieGrid();
        animateCounters();

        showErrorMessage('영화 정보를 불러오는데 실패했습니다. 샘플 데이터를 표시합니다.');
    }
}

// ============= Default Dates =============
function setDefaultDates() {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    if (elements.dateStart) {
        elements.dateStart.value = formatDateForInput(firstDayOfMonth);
    }
    if (elements.dateEnd) {
        elements.dateEnd.value = formatDateForInput(lastDayOfMonth);
    }
}

function formatDateForInput(date) {
    return date.toISOString().split('T')[0];
}

// ============= Global Stats =============
function updateGlobalStats() {
    const stats = getGlobalStats();
    const t = TRANSLATIONS[currentLanguage];

    // 전세계 통계 (더 현실적인 숫자)
    const displayCountries = Math.max(stats.totalCountries, 50);
    const displayMovies = Math.max(stats.totalMovies, 100);

    const bannerText = document.getElementById('stats-banner-text');
    if (bannerText) {
        if (currentLanguage === 'ko') {
            bannerText.innerHTML = `
                <i class="fas fa-globe-americas text-sky-400 mr-2"></i>
                전세계 <span id="total-countries" class="font-bold text-blue-400">${displayCountries.toLocaleString()}</span>개 국가의
                <span id="total-all-movies" class="font-bold text-indigo-400">${displayMovies.toLocaleString()}</span>편의 영화정보를 제공합니다.
            `;
        } else {
            bannerText.innerHTML = `
                <i class="fas fa-globe-americas text-sky-400 mr-2"></i>
                Providing movie data for <span id="total-all-movies" class="font-bold text-indigo-400">${displayMovies.toLocaleString()}</span> movies from 
                <span id="total-countries" class="font-bold text-blue-400">${displayCountries.toLocaleString()}</span> countries.
            `;
        }
    }
}

function animateNumber(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (target - start) * easeOut);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ============= Period Filter =============
function applyPeriodFilter(period, startDate = null, endDate = null) {
    currentPeriod = period;

    // 영화 필터링
    filterMoviesByPeriod(period, startDate, endDate);

    // UI 업데이트
    updatePeriodDescription(period, startDate, endDate);
    updateStats();
    renderFeaturedMovie();
    renderMovieGrid();
    animateCounters();

    // 섹션 제목 업데이트
    updateSectionTitle(period);
}

function updatePeriodDescription(period, startDate, endDate) {
    const t = TRANSLATIONS[currentLanguage];
    const descriptions = {
        'week': t['week'],
        'month': t['month'],
        'year': t['year'],
        'custom': `${formatDateShort(startDate)} ~ ${formatDateShort(endDate)} ${t['custom']}`
    };

    if (elements.periodDescription) {
        elements.periodDescription.textContent = descriptions[period] || descriptions['week'];
    }
}

function formatDateShort(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (currentLanguage === 'en') {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    return `${date.getMonth() + 1}월 ${date.getDate()}일`;
}

function updateSectionTitle(period, query = '') {
    const t = TRANSLATIONS[currentLanguage];
    if (period === 'search') {
        elements.movieSectionTitle.textContent = query ? `"${query}" ${t['search-results']}` : t['search-results'];
        return;
    }
    const titles = {
        'week': t['week-title'],
        'month': t['month-title'],
        'year': t['year-title'],
        'custom': t['custom-title']
    };

    if (elements.movieSectionTitle) {
        elements.movieSectionTitle.textContent = titles[period] || titles['week'];
    }
}

// ============= Search Action =============
async function handleSearch() {
    const query = elements.searchInput.value.trim();
    if (!query) return;

    console.log(`🔍 검색 시작: ${query}`);

    // UI 로딩 상태 표시
    elements.movieGrid.innerHTML = `
        <div class="col-span-full py-20 text-center">
            <div class="loading-spinner mx-auto mb-4"></div>
            <p class="text-gray-400">${TRANSLATIONS[currentLanguage]['searching']}</p>
        </div>
    `;

    try {
        const results = await searchMovies(query);
        MOVIES_DATA.length = 0; // 기존 목록 비우고 검색 결과로 채움
        MOVIES_DATA.push(...results);

        // 검색 결과 렌더링
        updateSectionTitle('search', query);
        elements.periodDescription.textContent = results.length > 0
            ? `"${query}" ${TRANSLATIONS[currentLanguage]['search-results']} (${results.length})`
            : TRANSLATIONS[currentLanguage]['no-search-results'];

        renderMovieGrid('all'); // 검색 결과는 장르 필터 없이 전체 표시
        animateCounters();

        // 부드러운 스크롤
        const movieSection = document.getElementById('movies');
        if (movieSection) {
            movieSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    } catch (error) {
        console.error('검색 중 오류:', error);
        showErrorMessage('검색 중 오류가 발생했습니다.');
    }
}



// ============= Loading State =============
function showLoadingState() {
    isLoading = true;
    const t = TRANSLATIONS[currentLanguage];

    elements.featuredMovie.innerHTML = `
        <div class="loading">
            <div class="loading-spinner"></div>
        </div>
        <p class="text-center text-gray-400 mt-4">${t['loading-tmdb']}</p>
    `;

    elements.movieGrid.innerHTML = `
        <div class="col-span-full">
            <div class="loading">
                <div class="loading-spinner"></div>
            </div>
            <p class="text-center text-gray-400 mt-4">${t['searching-movies']}</p>
        </div>
    `;
}

function showErrorMessage(message) {
    const errorHtml = `
        <div class="fixed bottom-4 right-4 bg-red-900/90 text-white px-6 py-4 rounded-lg shadow-lg z-50 max-w-md backdrop-blur-xl border border-red-700">
            <div class="flex items-center gap-3">
                <i class="fas fa-exclamation-triangle text-yellow-400"></i>
                <p class="text-sm">${message}</p>
                <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-gray-300 hover:text-white">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', errorHtml);

    setTimeout(() => {
        const errorEl = document.querySelector('.fixed.bottom-4.right-4');
        if (errorEl) errorEl.remove();
    }, 5000);
}

// ============= Current Week Display =============
function updateCurrentWeek() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const weekOfMonth = Math.ceil(now.getDate() / 7);
    if (currentLanguage === 'en') {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        elements.currentWeek.textContent = `${months[now.getMonth()]} Week ${weekOfMonth}, ${year}`;
    } else {
        elements.currentWeek.textContent = `${year}년 ${month}월 ${weekOfMonth}주차`;
    }
}

// ============= Hero Background =============
function setupHeroBackground() {
    const heroBg = document.getElementById('hero-background');
    if (!heroBg || MOVIES_DATA.length === 0) return;

    // 최대 20개의 포스터만 사용 (성능 고려)
    const posters = MOVIES_DATA
        .map(m => m.poster)
        .filter(p => !p.includes('placeholder'))
        .sort(() => 0.5 - Math.random()) // 랜덤 셔플
        .slice(0, 24);

    heroBg.innerHTML = posters.map((poster, index) => `
        <div class="hero-background-item" style="animation: fadeInPoster 0.8s ease forwards ${index * 0.1}s; opacity: 0;">
            <img src="${poster}" alt="Poster Background">
        </div>
    `).join('');
}

// ============= Statistics =============
function updateStats() {
    const stats = getCurrentStats();

    elements.totalMovies.dataset.target = stats.total;
    elements.koreanMovies.dataset.target = stats.korean;
    elements.foreignMovies.dataset.target = stats.foreign;
}

function animateCounters() {
    const counters = [elements.totalMovies, elements.koreanMovies, elements.foreignMovies];

    counters.forEach(counter => {
        if (!counter) return;
        const target = parseInt(counter.dataset.target) || 0;
        const duration = 1500;
        const start = 0;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);

            counter.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    });
}

// ============= D-Day Calculator =============
function calculateDDay(releaseDate) {
    if (!releaseDate) return { text: '미정', class: '' };

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const release = new Date(releaseDate);
    release.setHours(0, 0, 0, 0);

    const diffTime = release - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        return { text: 'TODAY', class: 'today' };
    } else if (diffDays > 0) {
        return { text: `D-${diffDays}`, class: '' };
    } else {
        return { text: currentLanguage === 'ko' ? '상영중' : 'Now Playing', class: '' };
    }
}

// ============= Date Formatter =============
function formatDate(dateString) {
    if (!dateString) return currentLanguage === 'ko' ? '개봉일 미정' : 'TBA';

    const date = new Date(dateString);
    if (currentLanguage === 'en') {
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', weekday: 'short' });
    }
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekday = weekdays[date.getDay()];

    return `${year}년 ${month}월 ${day}일 (${weekday})`;
}

// ============= Featured Movie Render =============
function renderFeaturedMovie() {
    const featured = MOVIES_DATA.find(m => m.featured) || MOVIES_DATA[0];
    const t = TRANSLATIONS[currentLanguage];

    if (!featured) {
        elements.featuredMovie.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-film"></i>
                <p>${t['no-movies']}</p>
            </div>
        `;
        return;
    }

    const dday = calculateDDay(featured.releaseDate);

    elements.featuredMovie.innerHTML = `
        <div class="featured-inner">
            <div class="featured-poster">
                <img src="${featured.poster}" alt="${featured.title}" loading="lazy" 
                     onerror="this.src='https://via.placeholder.com/500x750?text=No+Poster'">
                <div class="dday-badge ${dday.class}">${dday.text}</div>
            </div>
            <div class="featured-info">
                <div class="featured-badge">
                    <i class="fas fa-fire"></i>
                    ${t['featured-badge']}
                </div>
                <h2 class="featured-title">${featured.title}</h2>
                <p class="featured-original-title">${featured.originalTitle || ''}</p>
                <div class="featured-meta">
                    <span><i class="fas fa-calendar-alt text-amber-400"></i> ${formatDate(featured.releaseDate)}</span>
                    ${featured.runtime ? `<span><i class="fas fa-clock text-pink-400"></i> ${featured.runtime}${t['minutes']}</span>` : ''}
                    <span><i class="fas fa-globe text-purple-400"></i> ${featured.country}</span>
                    ${featured.rating > 0 ? `<span><i class="fas fa-star text-yellow-400"></i> ${featured.rating.toFixed(1)}</span>` : ''}
                </div>
                <div class="featured-genres">
                    ${featured.genres.map(g => `<span class="genre-tag">${g}</span>`).join('')}
                </div>
                <p class="featured-overview">${featured.overview}</p>
                <button class="featured-btn" onclick="openModal(${featured.id})">
                    <i class="fas fa-info-circle"></i>
                    ${t['featured-btn']}
                </button>
            </div>
        </div>
    `;
}

// ============= Movie Grid Render =============
function renderMovieGrid(filter = currentFilter) {
    const t = TRANSLATIONS[currentLanguage];
    if (MOVIES_DATA.length === 0) {
        elements.movieGrid.innerHTML = `
            <div class="empty-state col-span-full">
                <i class="fas fa-calendar-times"></i>
                <p>${t['no-movies']}</p>
                <p class="text-sm mt-2">${currentLanguage === 'ko' ? '다른 기간을 선택해 보세요' : 'Try selecting a different period'}</p>
            </div>
        `;
        return;
    }

    filteredMovies = filter === 'all'
        ? MOVIES_DATA
        : MOVIES_DATA.filter(movie => {
            const genreKorean = GENRE_MAP[filter];
            return movie.genres.some(g =>
                g.includes(genreKorean) ||
                g.toLowerCase().includes(filter) ||
                genreKorean?.includes(g)
            );
        });

    if (filteredMovies.length === 0) {
        elements.movieGrid.innerHTML = `
            <div class="empty-state col-span-full">
                <i class="fas fa-search"></i>
                <p>${t['no-genre-movies']}</p>
            </div>
        `;
        return;
    }

    elements.movieGrid.innerHTML = filteredMovies.map(movie => {
        const dday = calculateDDay(movie.releaseDate);
        const countryLabel = movie.isKorean
            ? (currentLanguage === 'ko' ? '🇰🇷 한국' : '🇰🇷 Korea')
            : (currentLanguage === 'ko' ? '🌍 외국' : '🌍 Foreign');

        return `
            <div class="movie-card" onclick="openModal(${movie.id})">
                <div class="movie-poster">
                    <img src="${movie.poster}" alt="${movie.title}" loading="lazy"
                         onerror="this.src='https://via.placeholder.com/500x750?text=No+Poster'">
                    <div class="movie-poster-overlay"></div>
                    
                    ${movie.rating > 0 ? `
                    <div class="movie-rating">
                        <i class="fas fa-star"></i>
                        ${movie.rating.toFixed(1)}
                    </div>
                    ` : ''}
                    
                    <div class="movie-country ${movie.isKorean ? 'korean' : 'foreign'}">
                        ${countryLabel}
                    </div>
                    
                    <div class="dday-badge ${dday.class}">${dday.text}</div>
                    
                    <div class="movie-play-btn">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <p class="movie-date">
                        <i class="fas fa-calendar-alt"></i>
                        ${formatDate(movie.releaseDate)}
                    </p>
                </div>
            </div>
        `;
    }).join('');

    // 입장 애니메이션
    const cards = elements.movieGrid.querySelectorAll('.movie-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// ============= Modal Functions =============
async function openModal(movieId) {
    let movie = MOVIES_DATA.find(m => m.id === movieId);
    if (!movie) {
        movie = ALL_MOVIES_DATA.find(m => m.id === movieId);
    }
    if (!movie) return;

    elements.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    const dday = calculateDDay(movie.releaseDate);
    renderModalContent(movie, dday, true);

    try {
        const [detailedMovie, videos] = await Promise.all([
            loadMovieDetails(movieId),
            loadMovieVideos(movieId)
        ]);

        if (detailedMovie) {
            movie = detailedMovie;
            movie.videos = videos || [];
        }

        renderModalContent(movie, dday, false);
    } catch (error) {
        console.log('상세 정보 로딩 실패, 기본 정보 사용');
        renderModalContent(movie, dday, false);
    }
}

function renderModalContent(movie, dday, isLoading = false) {
    const hasVideos = movie.videos && movie.videos.length > 0;
    const mainTrailer = hasVideos ? movie.videos[0] : null;
    const t = TRANSLATIONS[currentLanguage];

    elements.modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${movie.backdrop || movie.poster}" alt="${movie.title}"
                 onerror="this.src='${movie.poster}'">
            <div class="modal-header-overlay"></div>
            <div class="modal-poster">
                <img src="${movie.poster}" alt="${movie.title}"
                     onerror="this.src='https://via.placeholder.com/150x225?text=No+Poster'">
            </div>
        </div>
        <div class="modal-body">
            <h2 class="modal-title">${movie.title}</h2>
            <p class="modal-original-title">${movie.originalTitle || ''}</p>
            
            <!-- 예고편 섹션 -->
            <div class="trailer-section mb-6">
                <h4 class="text-sm font-bold mb-3 text-amber-400 flex items-center gap-2">
                    <i class="fab fa-youtube"></i>
                    ${t['trailer']}
                </h4>
                <div id="trailer-container" class="trailer-container">
                    ${isLoading ? `
                        <div class="trailer-loading">
                            <div class="loading-spinner"></div>
                            <p>${t['loading-details']}</p>
                        </div>
                    ` : hasVideos ? `
                        <div class="trailer-player" id="trailer-player">
                            <div class="trailer-thumbnail" onclick="playTrailer('${mainTrailer.key}', this)">
                                <img src="https://img.youtube.com/vi/${mainTrailer.key}/maxresdefault.jpg" 
                                     alt="${mainTrailer.name}"
                                     onerror="this.src='https://img.youtube.com/vi/${mainTrailer.key}/hqdefault.jpg'">
                                <div class="trailer-play-overlay">
                                    <div class="trailer-play-btn">
                                        <i class="fas fa-play"></i>
                                    </div>
                                    <p class="trailer-name">${mainTrailer.name}</p>
                                </div>
                            </div>
                        </div>
                        ${movie.videos.length > 1 ? `
                            <div class="trailer-list">
                                <p class="text-xs text-gray-500 mb-2">${t['other-videos']} (${movie.videos.length - 1}개)</p>
                                <div class="trailer-thumbnails">
                                    ${movie.videos.slice(1, 5).map(video => `
                                        <div class="trailer-thumb-item" onclick="playTrailer('${video.key}', document.getElementById('trailer-player'))">
                                            <img src="https://img.youtube.com/vi/${video.key}/mqdefault.jpg" alt="${video.name}">
                                            <div class="trailer-thumb-overlay">
                                                <i class="fas fa-play"></i>
                                            </div>
                                            <span class="trailer-thumb-type">${video.type}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                    ` : `
                        <div class="trailer-empty">
                            <i class="fas fa-video-slash"></i>
                            <p>${t['no-trailer']}</p>
                            <button class="trailer-search-btn" onclick="searchTrailer('${movie.title} ${movie.originalTitle || ''} ${t['trailer-search-query']}')">
                                <i class="fab fa-youtube"></i>
                                ${t['search-youtube']}
                            </button>
                        </div>
                    `}
                </div>
            </div>
            
            <div class="modal-meta">
                <div class="modal-meta-item">
                    <span class="modal-meta-label">${t['release-date']}</span>
                    <span class="modal-meta-value">
                        ${formatDate(movie.releaseDate)}
                        <span class="ml-2 px-2 py-1 text-xs rounded ${dday.class === 'today' ? 'bg-green-500' : 'bg-amber-500'}">${dday.text}</span>
                    </span>
                </div>
                ${movie.runtime ? `
                <div class="modal-meta-item">
                    <span class="modal-meta-label">${t['runtime']}</span>
                    <span class="modal-meta-value">${movie.runtime}${t['minutes']}</span>
                </div>
                ` : ''}
                <div class="modal-meta-item">
                    <span class="modal-meta-label">${t['country']}</span>
                    <span class="modal-meta-value">${movie.country}</span>
                </div>
                ${movie.rating > 0 ? `
                <div class="modal-meta-item">
                    <span class="modal-meta-label">${t['rating']}</span>
                    <span class="modal-meta-value">
                        <i class="fas fa-star text-yellow-400 mr-1"></i>
                        ${movie.rating.toFixed(1)}
                        ${movie.voteCount ? `<span class="text-gray-500 text-xs ml-1">(${movie.voteCount.toLocaleString()}명)</span>` : ''}
                    </span>
                </div>
                ` : ''}
                <div class="modal-meta-item">
                    <span class="modal-meta-label">${t['genre']}</span>
                    <span class="modal-meta-value">${movie.genres.join(', ') || (currentLanguage === 'ko' ? '정보 없음' : 'N/A')}</span>
                </div>
            </div>
            
            <!-- 감독 섹션 -->
            <div class="credits-section mb-6">
                <h4 class="text-sm font-bold mb-3 text-purple-400 flex items-center gap-2">
                    <i class="fas fa-video"></i>
                    ${t['director']}
                </h4>
                ${isLoading ? `
                    <div class="credits-loading">
                        <div class="loading-spinner small"></div>
                        <span>${t['loading-details']}</span>
                    </div>
                ` : movie.directorDetails ? `
                    <div onclick="openPersonModal(${movie.directorDetails.id})" class="director-card block no-underline cursor-pointer">
                        <div class="person-avatar">
                            ${movie.directorDetails.profilePath
                ? `<img src="${movie.directorDetails.profilePath}" alt="${movie.directorDetails.name}" onerror="this.parentElement.innerHTML='<i class=\\'fas fa-user\\'></i>'">`
                : `<i class="fas fa-user"></i>`
            }
                        </div>
                        <div class="person-info">
                            <span class="person-name">${movie.directorDetails.name}</span>
                            <span class="person-role">Director</span>
                        </div>
                    </div>
                ` : `<p class="text-gray-500">${currentLanguage === 'ko' ? '정보 없음' : 'N/A'}</p>`}
            </div>
            
            <!-- 출연진 섹션 -->
            <div class="credits-section mb-6">
                <h4 class="text-sm font-bold mb-3 text-pink-400 flex items-center gap-2">
                    <i class="fas fa-users"></i>
                    ${t['cast']}
                </h4>
                ${isLoading ? `
                    <div class="credits-loading">
                        <div class="loading-spinner small"></div>
                        <span>${t['loading-details']}</span>
                    </div>
                ` : movie.castDetails && movie.castDetails.length > 0 ? `
                    <div class="cast-grid">
                        ${movie.castDetails.map(person => `
                            <div onclick="openPersonModal(${person.id})" class="cast-card block no-underline hover:no-underline cursor-pointer">
                                <div class="cast-avatar">
                                    ${person.profilePath
                    ? `<img src="${person.profilePath}" alt="${person.name}" onerror="this.parentElement.innerHTML='<i class=\\'fas fa-user\\'></i>'">`
                    : `<i class="fas fa-user"></i>`
                }
                                </div>
                                <div class="cast-info">
                                    <span class="cast-name">${person.name}</span>
                                    ${person.character ? `<span class="cast-character">${person.character}</span>` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : `<p class="text-gray-500">${t['no-cast']}</p>`}
            </div>
            
            <div class="modal-overview">
                <h4>${t['overview']}</h4>
                <p>${movie.overview || t['no-overview']}</p>
            </div>
            
            <div class="modal-actions">
                <button class="modal-btn modal-btn-secondary" onclick="searchTicket('${movie.title}')">
                    <i class="fas fa-ticket-alt"></i>
                    ${t['reserve']}
                </button>
                <button class="modal-btn modal-btn-secondary" onclick="shareMovie('${movie.title}')">
                    <i class="fas fa-share-alt"></i>
                    ${t['share']}
                </button>
                <a href="https://www.themoviedb.org/movie/${movie.id}" target="_blank" class="modal-btn modal-btn-secondary">
                    <i class="fas fa-external-link-alt"></i>
                    ${t['tmdb']}
                </a>
            </div>
        </div>
    `;
}

// ============= Trailer Functions =============
function playTrailer(videoKey, containerElement) {
    const t = TRANSLATIONS[currentLanguage];
    currentVideoKey = videoKey;
    const container = containerElement.closest('.trailer-player') || containerElement;

    // YouTube 임베드 URL (origin 파라미터 추가로 일부 제한 우회)
    const embedUrl = `https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1&origin=${window.location.origin}`;

    container.innerHTML = `
        <div class="trailer-iframe-wrapper">
            <iframe 
                id="youtube-player-${videoKey}"
                src="${embedUrl}"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
            </iframe>
            <div class="trailer-controls">
                <button class="trailer-youtube-btn" onclick="openYouTube('${videoKey}')" title="${t['view-on-youtube']}">
                    <i class="fab fa-youtube"></i>
                    ${t['view-on-youtube']}
                </button>
                <button class="trailer-close-btn" onclick="closeTrailer('${videoKey}')" title="${t['close']}">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="trailer-error-fallback" id="trailer-error-${videoKey}">
                <i class="fas fa-exclamation-triangle"></i>
                <p>${t['embed-restricted']}</p>
                <button class="trailer-youtube-btn-large" onclick="openYouTube('${videoKey}')">
                    <i class="fab fa-youtube"></i>
                    ${t['direct-youtube']}
                </button>
            </div>
        </div>
    `;

    // iframe 로드 에러 감지
    const iframe = document.getElementById(`youtube-player-${videoKey}`);
    if (iframe) {
        iframe.onerror = () => showTrailerError(videoKey);

        // 3초 후에도 재생 안 되면 폴백 표시 (일부 브라우저용)
        setTimeout(() => {
            const errorDiv = document.getElementById(`trailer-error-${videoKey}`);
            if (errorDiv && !errorDiv.classList.contains('hidden')) {
                // 이미 에러 표시 중이면 무시
            }
        }, 3000);
    }
}

function showTrailerError(videoKey) {
    const errorDiv = document.getElementById(`trailer-error-${videoKey}`);
    if (errorDiv) {
        errorDiv.classList.add('show');
    }
}

function openYouTube(videoKey) {
    window.open(`https://www.youtube.com/watch?v=${videoKey}`, '_blank');
}

function closeTrailer(videoKey) {
    const container = document.getElementById('trailer-player');
    if (!container) return;

    container.innerHTML = `
        <div class="trailer-thumbnail" onclick="playTrailer('${videoKey}', this)">
            <img src="https://img.youtube.com/vi/${videoKey}/maxresdefault.jpg" 
                 alt="Trailer thumbnail"
                 onerror="this.src='https://img.youtube.com/vi/${videoKey}/hqdefault.jpg'">
            <div class="trailer-play-overlay">
                <div class="trailer-play-btn">
                    <i class="fas fa-play"></i>
                </div>
            </div>
        </div>
    `;

    currentVideoKey = null;
}

function closeModal() {
    elements.modal.classList.add('hidden');
    document.body.style.overflow = '';
    currentVideoKey = null;
}

// ============= Person Modal Functions =============
async function openPersonModal(personId) {
    elements.personModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // 로딩 상태 표시
    elements.personModalBody.innerHTML = `
        <div class="flex flex-col items-center justify-center py-20">
            <div class="loading-spinner"></div>
            <p class="text-gray-400 mt-4">${TRANSLATIONS[currentLanguage]['loading-details']}</p>
        </div>
    `;

    try {
        const person = await loadPersonDetails(personId);
        renderPersonModal(person);
    } catch (error) {
        console.error('인물 정보 로딩 실패:', error);
        elements.personModalBody.innerHTML = `
            <div class="text-center py-20">
                <i class="fas fa-exclamation-triangle text-4xl text-amber-500 mb-4"></i>
                <p class="text-gray-400">${TRANSLATIONS[currentLanguage]['no-info']}</p>
            </div>
        `;
    }
}

function renderPersonModal(person) {
    const t = TRANSLATIONS[currentLanguage];
    const isKo = currentLanguage === 'ko';

    // 나이 계산 (생일이 있을 경우)
    let ageInfo = '';
    if (person.birthday) {
        const birthDate = new Date(person.birthday);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        ageInfo = isKo ? `${age}세` : `${age} years old`;
    }

    elements.personModalBody.innerHTML = `
        <div class="person-detail-header">
            <div class="person-detail-main">
                <div class="person-detail-photo">
                    ${person.profilePath
            ? `<img src="${person.profilePath}" alt="${person.name}">`
            : `<i class="fas fa-user text-5xl text-gray-600"></i>`
        }
                </div>
                <div class="person-detail-info">
                    <h2 class="person-detail-name">${person.name}</h2>
                    <p class="person-detail-subname">${person.originalName || ''}</p>
                    <div class="person-basic-meta">
                        ${person.birthday ? `<span><i class="fas fa-birthday-cake mr-1"></i> ${person.birthday} ${ageInfo ? `(${ageInfo})` : ''}</span>` : ''}
                        ${person.placeOfBirth ? `<span><i class="fas fa-map-marker-alt mr-1"></i> ${person.placeOfBirth}</span>` : ''}
                    </div>
                </div>
            </div>
        </div>

        <div class="person-detail-content">
            <!-- 약력 -->
            <div class="person-section mb-8">
                <h3 class="person-section-title">
                    <i class="fas fa-book-open"></i>
                    ${t['biography']}
                </h3>
                <div class="person-bio-text ${person.biography.length > 300 ? 'expandable' : ''}">
                    ${person.biography}
                </div>
            </div>

            <!-- 주요 출연작 -->
            <div class="person-section mb-8">
                <h3 class="person-section-title">
                    <i class="fas fa-film"></i>
                    ${t['filmography']}
                </h3>
                <div class="person-filmography">
                    ${person.filmography.map(movie => `
                        <div class="film-item" onclick="closePersonModal(); openModal(${movie.id})">
                            <div class="film-poster">
                                <img src="${movie.poster}" alt="${movie.title}" onerror="this.src='https://via.placeholder.com/342x513?text=No+Poster'">
                                <div class="film-rating">
                                    <i class="fas fa-star"></i> ${movie.rating.toFixed(1)}
                                </div>
                            </div>
                            <div class="film-info">
                                <p class="film-title">${movie.title}</p>
                                <p class="film-role">${movie.role}</p>
                                <p class="film-year">${movie.year}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- 갤러리 -->
            ${person.profiles && person.profiles.length > 0 ? `
            <div class="person-section mb-8">
                <h3 class="person-section-title">
                    <i class="fas fa-images"></i>
                    ${t['photos']}
                </h3>
                <div class="person-photo-grid">
                    ${person.profiles.map(photo => `
                        <div class="photo-item" onclick="window.open('${photo.path}', '_blank')">
                            <img src="${photo.thumb}" alt="${person.name}">
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            <!-- 타임라인 -->
            <div class="person-section mb-8">
                <h3 class="person-section-title">
                    <i class="fas fa-history"></i>
                    ${t['timeline']}
                </h3>
                <div class="person-timeline">
                    ${person.actingTimeline.slice(0, 15).map(item => `
                        <div class="timeline-item">
                            <span class="timeline-year">${item.year}</span>
                            <div class="timeline-content">
                                <span class="timeline-title">${item.title}</span>
                                <span class="timeline-char">${item.character}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="person-actions mt-10">
                <a href="https://www.themoviedb.org/person/${person.id}" target="_blank" class="person-tmdb-link">
                    <i class="fas fa-external-link-alt"></i>
                    ${t['person-tmdb']}
                </a>
            </div>
        </div>
    `;
}

function closePersonModal() {
    elements.personModal.classList.add('hidden');
    if (elements.modal.classList.contains('hidden') && elements.splashModal.classList.contains('hidden')) {
        document.body.style.overflow = '';
    }
}

// ============= Splash Modal Functions =============
function openSplashModal() {
    elements.splashModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeSplashModal() {
    elements.splashModal.classList.add('hidden');
    if (elements.modal.classList.contains('hidden') && elements.personModal.classList.contains('hidden')) {
        document.body.style.overflow = '';
    }
}

// ============= External Actions =============
function searchTrailer(query) {
    const searchQuery = encodeURIComponent(query);
    window.open(`https://www.youtube.com/results?search_query=${searchQuery}`, '_blank');
}

function searchTicket(movieTitle) {
    const t = TRANSLATIONS[currentLanguage];
    const searchQuery = encodeURIComponent(movieTitle + t['ticket-search']);
    window.open(`https://www.google.com/search?q=${searchQuery}`, '_blank');
}

function shareMovie(movieTitle) {
    const t = TRANSLATIONS[currentLanguage];
    if (navigator.share) {
        navigator.share({
            title: `🎬 ${movieTitle}`,
            text: `${t['app-title']}: ${movieTitle}`,
            url: window.location.href
        });
    } else {
        const text = `🎬 ${movieTitle} - ${t['app-title']}! ${window.location.href}`;
        navigator.clipboard.writeText(text).then(() => {
            alert(t['copied']);
        });
    }
}

// ============= Event Listeners =============
function initEventListeners() {
    // 테마 토글
    elements.themeToggle?.addEventListener('click', toggleTheme);

    // 필터 패널 토글
    elements.filterBtn?.addEventListener('click', () => {
        elements.filterPanel?.classList.toggle('hidden');
    });

    // 기간 필터 버튼
    elements.periodFilters?.addEventListener('click', (e) => {
        if (e.target.classList.contains('period-btn')) {
            document.querySelectorAll('.period-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            const period = e.target.dataset.period;

            // 기간검색 날짜 선택 표시/숨김
            if (period === 'custom') {
                elements.customDateRange?.classList.remove('hidden');
            } else {
                elements.customDateRange?.classList.add('hidden');
                applyPeriodFilter(period);
            }
        }
    });

    // 기간검색 적용 버튼
    elements.applyDateRange?.addEventListener('click', () => {
        const startDate = elements.dateStart?.value;
        const endDate = elements.dateEnd?.value;

        if (startDate && endDate) {
            applyPeriodFilter('custom', startDate, endDate);
        } else {
            alert('시작일과 종료일을 모두 선택해주세요.');
        }
    });

    // 장르 필터 버튼
    elements.genreFilters?.addEventListener('click', (e) => {
        if (e.target.classList.contains('genre-btn')) {
            document.querySelectorAll('.genre-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            const genre = e.target.dataset.genre;
            currentFilter = genre;
            renderMovieGrid(genre);
        }
    });

    // 모달 닫기 (ESC)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closePersonModal();
            closeSplashModal();
        }
    });

    // 부드러운 스크롤
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 검색 엔터키 감지
    elements.searchInput?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // 검색 버튼 클릭
    elements.searchBtn?.addEventListener('click', handleSearch);
}

// ============= Console Welcome =============
console.log('🎬 영화 개봉 정보 앱 v2.2 (기간 필터 + 다크/라이트 모드)');
console.log('📡 TMDB API: https://developer.themoviedb.org/');
console.log('🎥 YouTube 예고편 인라인 재생 지원');
console.log('🌓 다크/라이트 모드 지원');
