/**
 * 🎬 이번 주 영화 개봉작 - TMDB API 연동
 * TMDB API를 통한 실시간 영화 데이터 로딩
 * 
 * API 문서: https://developer.themoviedb.org/reference/getting-started
 */

// ============= TMDB API 설정 (js/config.js에서 로드됨) =============
if (typeof TMDB_CONFIG === 'undefined') {
    console.error('❌ TMDB_CONFIG가 정의되지 않았습니다. js/config.js 파일을 확인해주세요.');
}

/**
 * TMDB API 설정 업데이트 (다국어 지원)
 */
function updateTmdbConfig(lang) {
    if (lang === 'en') {
        TMDB_CONFIG.language = "en-US";
        TMDB_CONFIG.region = "US";
    } else {
        TMDB_CONFIG.language = "ko-KR";
        TMDB_CONFIG.region = "KR";
    }
}

// ============= TMDB 장르 ID 매핑 (한국어/영어) =============
const TMDB_GENRE_MAP = {
    ko: {
        28: "액션", 12: "모험", 16: "애니메이션", 35: "코미디", 80: "범죄",
        99: "다큐멘터리", 18: "드라마", 10751: "가족", 14: "판타지", 40: "역사",
        27: "공포", 10402: "음악", 9648: "미스터리", 10749: "로맨스",
        878: "SF", 10770: "TV 영화", 53: "스릴러", 10752: "전쟁", 37: "서부"
    },
    en: {
        28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
        99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 40: "History",
        27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance",
        878: "Science Fiction", 10770: "TV Movie", 53: "Thriller", 10752: "War", 37: "Western"
    }
};

// 필터용 장르 매핑 (영어 키 -> 현재 언어)
const GENRE_MAPS = {
    ko: {
        action: "액션", drama: "드라마", comedy: "코미디", horror: "공포",
        animation: "애니메이션", sf: "SF", thriller: "스릴러", fantasy: "판타지",
        musical: "음악", adventure: "모험", history: "역사", romance: "로맨스",
        mystery: "미스터리", crime: "범죄", family: "가족", war: "전쟁"
    },
    en: {
        action: "Action", drama: "Drama", comedy: "Comedy", horror: "Horror",
        animation: "Animation", sf: "SF", thriller: "Thriller", fantasy: "Fantasy",
        musical: "Musical", adventure: "Adventure", history: "History", romance: "Romance",
        mystery: "Mystery", crime: "Crime", family: "Family", war: "War"
    }
};

// 하위 호환성을 위한 현재 장르 맵
let GENRE_MAP = GENRE_MAPS.ko;

// ============= 전역 영화 데이터 =============
let MOVIES_DATA = [];

// ============= API 요청 헬퍼 =============
async function tmdbFetch(endpoint, params = {}) {
    const url = new URL(`${TMDB_CONFIG.baseUrl}${endpoint}`);

    // 기본 파라미터 추가
    url.searchParams.append('language', TMDB_CONFIG.language);

    // 추가 파라미터
    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
    });

    try {
        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${TMDB_CONFIG.accessToken}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`TMDB API Error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('TMDB API 호출 실패:', error);
        throw error;
    }
}

// ============= 영화 목록 API =============

/**
 * 현재 상영중인 영화 목록
 */
async function fetchNowPlayingMovies(page = 1) {
    const data = await tmdbFetch('/movie/now_playing', {
        region: TMDB_CONFIG.region,
        page: page
    });
    return data;
}

/**
 * 개봉 예정 영화 목록
 */
async function fetchUpcomingMovies(page = 1) {
    const data = await tmdbFetch('/movie/upcoming', {
        region: TMDB_CONFIG.region,
        page: page
    });
    return data;
}

/**
 * 인기 영화 목록
 */
async function fetchPopularMovies(page = 1) {
    const data = await tmdbFetch('/movie/popular', {
        region: TMDB_CONFIG.region,
        page: page
    });
    return data;
}

/**
 * 영화 상세 정보
 */
async function fetchMovieDetails(movieId) {
    const data = await tmdbFetch(`/movie/${movieId}`, {
        append_to_response: 'credits,videos,release_dates'
    });
    return data;
}

/**
 * 영화 크레딧 (출연진, 제작진)
 */
async function fetchMovieCredits(movieId) {
    const data = await tmdbFetch(`/movie/${movieId}/credits`);
    return data;
}

/**
 * 인물 상세 정보 (배우/감독)
 */
async function fetchPersonDetails(personId, lang = null) {
    const params = {
        append_to_response: 'combined_credits,images'
    };
    if (lang) params.language = lang;

    const data = await tmdbFetch(`/person/${personId}`, params);
    return data;
}

/**
 * 영화 비디오 (예고편, 티저 등)
 * TMDB는 한국어 예고편이 없을 수 있어 영어로도 조회
 */
async function fetchMovieVideos(movieId) {
    try {
        // 먼저 한국어 비디오 조회
        let data = await tmdbFetch(`/movie/${movieId}/videos`);

        // 한국어 예고편이 없으면 영어로 재조회
        if (!data.results || data.results.length === 0) {
            const url = new URL(`${TMDB_CONFIG.baseUrl}/movie/${movieId}/videos`);
            url.searchParams.append('language', 'en-US');

            const response = await fetch(url.toString(), {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${TMDB_CONFIG.accessToken}`,
                    'Content-Type': 'application/json'
                }
            });
            data = await response.json();
        }

        return data;
    } catch (error) {
        console.error('영화 비디오 정보 로딩 실패:', error);
        return { results: [] };
    }
}

/**
 * 예고편 필터링 (YouTube 트레일러 우선)
 */
function filterTrailers(videos) {
    if (!videos || !videos.results) return [];

    // YouTube 비디오만 필터링
    const youtubeVideos = videos.results.filter(v => v.site === 'YouTube');

    // 우선순위: Official Trailer > Trailer > Teaser > 기타
    const priority = ['Trailer', 'Teaser', 'Clip', 'Featurette', 'Behind the Scenes'];

    // Official 키워드가 포함된 트레일러 우선
    const officialTrailer = youtubeVideos.find(v =>
        v.type === 'Trailer' && (v.official === true || v.name.toLowerCase().includes('official'))
    );

    if (officialTrailer) {
        return [officialTrailer, ...youtubeVideos.filter(v => v.id !== officialTrailer.id)];
    }

    // 우선순위대로 정렬
    youtubeVideos.sort((a, b) => {
        const aIndex = priority.indexOf(a.type);
        const bIndex = priority.indexOf(b.type);
        return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
    });

    return youtubeVideos;
}

// ============= 데이터 변환 =============

/**
 * TMDB 영화 데이터를 앱 형식으로 변환
 */
function transformMovieData(movie, details = null) {
    const currentLang = TMDB_CONFIG.language.split('-')[0]; // 'ko' or 'en'
    const isKo = currentLang === 'ko';

    // 한국 영화 판별 (제작 국가 또는 원어가 한국어인 경우)
    const isKorean = movie.original_language === 'ko' ||
        (details?.production_countries?.some(c => c.iso_3166_1 === 'KR'));

    // 국가 정보 변환
    let country = isKo ? '미국' : 'USA';
    if (isKorean) {
        country = isKo ? '한국' : 'South Korea';
    } else if (details?.production_countries?.length > 0) {
        const countryMapKo = {
            'US': '미국', 'GB': '영국', 'FR': '프랑스', 'JP': '일본',
            'CN': '중국', 'DE': '독일', 'IT': '이탈리아', 'ES': '스페인',
            'IN': '인도', 'AU': '호주', 'CA': '캐나다'
        };
        const countryMapEn = {
            'US': 'USA', 'GB': 'UK', 'FR': 'France', 'JP': 'Japan',
            'CN': 'China', 'DE': 'Germany', 'IT': 'Italy', 'ES': 'Spain',
            'IN': 'India', 'AU': 'Australia', 'CA': 'Canada'
        };
        const countryMap = isKo ? countryMapKo : countryMapEn;
        const mainCountry = details.production_countries[0].iso_3166_1;
        country = countryMap[mainCountry] || details.production_countries[0].name;
    }

    // 장르 변환
    const langGenres = TMDB_GENRE_MAP[currentLang] || TMDB_GENRE_MAP['en'];
    const genres = (movie.genre_ids || details?.genres?.map(g => g.id) || [])
        .map(id => langGenres[id])
        .filter(Boolean);

    // 감독 정보
    let director = isKo ? '정보 없음' : 'Unknown';
    if (details?.credits?.crew) {
        const directorInfo = details.credits.crew.find(c => c.job === 'Director');
        if (directorInfo) director = directorInfo.name;
    }

    // 출연진 정보 (상위 8명) - 이름만
    let cast = [];
    if (details?.credits?.cast) {
        cast = details.credits.cast.slice(0, 8).map(c => c.name);
    }

    // 출연진 상세 정보 (프로필 이미지 포함)
    let castDetails = [];
    if (details?.credits?.cast) {
        castDetails = details.credits.cast.slice(0, 8).map(c => ({
            id: c.id,
            name: c.name,
            character: c.character || '',
            profilePath: c.profile_path
                ? `${TMDB_CONFIG.imageBaseUrl}/w185${c.profile_path}`
                : null,
            order: c.order
        }));
    }

    // 감독 상세 정보 (프로필 이미지 포함)
    let directorDetails = null;
    if (details?.credits?.crew) {
        const directorInfo = details.credits.crew.find(c => c.job === 'Director');
        if (directorInfo) {
            directorDetails = {
                id: directorInfo.id,
                name: directorInfo.name,
                profilePath: directorInfo.profile_path
                    ? `${TMDB_CONFIG.imageBaseUrl}/w185${directorInfo.profile_path}`
                    : null
            };
        }
    }

    return {
        id: movie.id,
        title: movie.title || movie.name,
        originalTitle: movie.original_title || movie.original_name,
        releaseDate: movie.release_date,
        poster: movie.poster_path
            ? `${TMDB_CONFIG.imageBaseUrl}/${TMDB_CONFIG.posterSize}${movie.poster_path}`
            : 'https://via.placeholder.com/500x750?text=No+Poster',
        backdrop: movie.backdrop_path
            ? `${TMDB_CONFIG.imageBaseUrl}/${TMDB_CONFIG.backdropSize}${movie.backdrop_path}`
            : null,
        rating: movie.vote_average || 0,
        runtime: details?.runtime || 0,
        country: country,
        isKorean: isKorean,
        genres: genres,
        director: director,
        directorDetails: directorDetails,
        cast: cast,
        castDetails: castDetails,
        overview: movie.overview || (isKo ? '줄거리 정보가 없습니다.' : 'Overview not available.'),
        popularity: movie.popularity || 0,
        voteCount: movie.vote_count || 0,
        videos: details?.videos ? filterTrailers(details.videos) : [],
        featured: false
    };
}

/**
 * TMDB 인물 데이터를 앱 형식으로 변환
 */
function transformPersonData(person) {
    const isKo = TMDB_CONFIG.language.split('-')[0] === 'ko';

    // 출연작 처리
    const credits = person.combined_credits?.cast || [];
    const actingTimeline = credits
        .filter(m => m.release_date || m.first_air_date)
        .sort((a, b) => {
            const dateA = new Date(a.release_date || a.first_air_date);
            const dateB = new Date(b.release_date || b.first_air_date);
            return dateB - dateA;
        })
        .map(m => ({
            id: m.id,
            title: m.title || m.name,
            year: new Date(m.release_date || m.first_air_date).getFullYear(),
            character: m.character || '',
            mediaType: m.media_type
        }));

    // 주요 출연작 (인기순 상위 10개)
    const filmography = credits
        .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
        .slice(0, 10)
        .map(m => ({
            id: m.id,
            title: m.title || m.name,
            role: m.character || m.job || '',
            poster: m.poster_path
                ? `${TMDB_CONFIG.imageBaseUrl}/w342${m.poster_path}`
                : 'https://via.placeholder.com/342x513?text=No+Poster',
            rating: m.vote_average || 0,
            year: (m.release_date || m.first_air_date || '').split('-')[0]
        }));

    // 프로필 사진 갤러리 (최대 12장)
    const profiles = (person.images?.profiles || [])
        .slice(0, 12)
        .map(img => ({
            aspectRatio: img.aspect_ratio,
            path: `${TMDB_CONFIG.imageBaseUrl}/h632${img.file_path}`,
            thumb: `${TMDB_CONFIG.imageBaseUrl}/w185${img.file_path}`
        }));

    return {
        id: person.id,
        name: person.name,
        originalName: person.name,
        biography: person.biography || (isKo ? '등록된 약력이 없습니다.' : 'No biography available.'),
        profilePath: person.profile_path
            ? `${TMDB_CONFIG.imageBaseUrl}/h632${person.profile_path}`
            : null,
        birthday: person.birthday,
        placeOfBirth: person.place_of_birth,
        actingTimeline,
        filmography,
        profiles
    };
}

// ============= 이번 주 개봉작 필터링 =============

/**
 * 이번 주 개봉 영화 필터링
 */
function filterThisWeekMovies(movies) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 이번 주 시작 (일요일)
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());

    // 이번 주 끝 (토요일)
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    // 다음 주까지 포함 (더 많은 영화를 보여주기 위해)
    const extendedEnd = new Date(weekEnd);
    extendedEnd.setDate(weekEnd.getDate() + 7);

    return movies.filter(movie => {
        if (!movie.releaseDate) return false;
        const releaseDate = new Date(movie.releaseDate);
        // 이번 주 + 다음 주 개봉작, 또는 최근 2주 내 개봉작
        const twoWeeksAgo = new Date(today);
        twoWeeksAgo.setDate(today.getDate() - 14);

        return releaseDate >= twoWeeksAgo && releaseDate <= extendedEnd;
    });
}

// ============= 메인 데이터 로딩 함수 =============

/**
 * 모든 영화 데이터 로딩 (현재 상영작 + 개봉 예정작)
 */
async function loadAllMovies() {
    console.log('🎬 TMDB API에서 영화 데이터 로딩 중...');

    try {
        // 현재 상영작과 개봉 예정작 동시 호출
        const [nowPlayingData, upcomingData] = await Promise.all([
            fetchNowPlayingMovies(),
            fetchUpcomingMovies()
        ]);

        // 중복 제거를 위한 ID Set
        const movieIds = new Set();
        const allMovies = [];

        // 현재 상영작 추가
        for (const movie of nowPlayingData.results) {
            if (!movieIds.has(movie.id)) {
                movieIds.add(movie.id);
                allMovies.push(movie);
            }
        }

        // 개봉 예정작 추가
        for (const movie of upcomingData.results) {
            if (!movieIds.has(movie.id)) {
                movieIds.add(movie.id);
                allMovies.push(movie);
            }
        }

        console.log(`📊 총 ${allMovies.length}개 영화 로드됨`);

        // 기본 데이터 변환
        let transformedMovies = allMovies.map(movie => transformMovieData(movie));

        // 개봉일 기준 정렬
        transformedMovies.sort((a, b) => {
            const dateA = new Date(a.releaseDate || '1900-01-01');
            const dateB = new Date(b.releaseDate || '1900-01-01');
            return dateB - dateA;
        });

        // 이번 주 개봉작 필터링
        const thisWeekMovies = filterThisWeekMovies(transformedMovies);

        // 이번 주 영화가 있으면 해당 영화만, 없으면 전체 영화
        MOVIES_DATA = thisWeekMovies.length > 0 ? thisWeekMovies : transformedMovies.slice(0, 20);

        // 가장 인기있는 영화를 Featured로 설정
        if (MOVIES_DATA.length > 0) {
            const mostPopular = MOVIES_DATA.reduce((prev, current) =>
                (prev.popularity > current.popularity) ? prev : current
            );
            mostPopular.featured = true;
        }

        console.log(`✅ ${MOVIES_DATA.length}개 영화 데이터 준비 완료`);
        return MOVIES_DATA;

    } catch (error) {
        console.error('❌ 영화 데이터 로딩 실패:', error);
        throw error;
    }
}

/**
 * 인물 상세 정보 로딩
 */
async function loadPersonDetails(personId) {
    try {
        let data = await fetchPersonDetails(personId);

        // 한국어 모드인데 약력이 없는 경우 영어로 재시도
        const isKo = TMDB_CONFIG.language.split('-')[0] === 'ko';
        if (isKo && (!data.biography || data.biography.trim() === "")) {
            console.log(`ℹ️ ${data.name}의 한국어 약력이 없어 영어 데이터를 불러옵니다.`);
            const enData = await fetchPersonDetails(personId, 'en-US');
            if (enData.biography && enData.biography.trim() !== "") {
                data.biography = enData.biography;
            }
        }

        return transformPersonData(data);
    } catch (error) {
        console.error('인물 정보 로딩 실패:', error);
        throw error;
    }
}

/**
 * 영화 상세 정보 로딩 (모달용)
 */
async function loadMovieDetails(movieId) {
    try {
        const details = await fetchMovieDetails(movieId);

        // 기존 데이터에서 해당 영화 찾기
        const movieIndex = MOVIES_DATA.findIndex(m => m.id === movieId);

        if (movieIndex !== -1) {
            // 상세 정보로 업데이트
            const updatedMovie = transformMovieData(details, details);
            updatedMovie.featured = MOVIES_DATA[movieIndex].featured;
            MOVIES_DATA[movieIndex] = updatedMovie;
            return updatedMovie;
        }

        return transformMovieData(details, details);
    } catch (error) {
        console.error('영화 상세 정보 로딩 실패:', error);
        // 실패 시 기존 데이터 반환
        return MOVIES_DATA.find(m => m.id === movieId);
    }
}

// ============= 폴백 데이터 (API 실패 시) =============
const FALLBACK_MOVIES = [
    {
        id: 1,
        title: "크레이븐 더 헌터",
        originalTitle: "Kraven the Hunter",
        releaseDate: "2024-12-11",
        poster: "https://image.tmdb.org/t/p/w500/i47IUSsN126K11JUzqQIOi1Mg1M.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/v9Du2HC3hlknAvGlWhquRbeifwW.jpg",
        rating: 6.5,
        runtime: 127,
        country: "미국",
        isKorean: false,
        genres: ["액션", "SF", "스릴러"],
        director: "J.C. 챈더",
        cast: ["아론 테일러-존슨", "아리아나 드보즈", "프레드 헥킹거"],
        overview: "마블 스파이더맨 유니버스의 새로운 빌런 크레이븐이 스크린에 등장한다.",
        featured: true
    }
];

/**
 * 폴백 데이터 사용
 */
function useFallbackData() {
    console.log('⚠️ 폴백 데이터 사용');
    MOVIES_DATA = FALLBACK_MOVIES;
    return MOVIES_DATA;
}

/**
 * 영화 비디오 로딩 (별도 호출용)
 */
async function loadMovieVideos(movieId) {
    try {
        const videos = await fetchMovieVideos(movieId);
        const trailers = filterTrailers(videos);

        // 기존 데이터 업데이트
        const movieIndex = MOVIES_DATA.findIndex(m => m.id === movieId);
        if (movieIndex !== -1) {
            MOVIES_DATA[movieIndex].videos = trailers;
        }

        return trailers;
    } catch (error) {
        console.error('비디오 로딩 실패:', error);
        return [];
    }
}

// ============= 기간별 필터링 함수 =============

/**
 * 전체 영화 데이터 저장 (필터링 전)
 */
let ALL_MOVIES_DATA = [];

/**
 * 기간별 영화 필터링
 * @param {string} period - 'week', 'month', 'year', 'custom'
 * @param {Date} startDate - 시작일 (custom일 때 사용)
 * @param {Date} endDate - 종료일 (custom일 때 사용)
 */
function filterMoviesByPeriod(period, startDate = null, endDate = null) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let filterStart, filterEnd;

    switch (period) {
        case 'week':
            // 이번 주 (일요일 ~ 토요일) + 다음 주
            filterStart = new Date(today);
            filterStart.setDate(today.getDate() - today.getDay() - 7); // 지난 주 일요일
            filterEnd = new Date(today);
            filterEnd.setDate(today.getDate() + (6 - today.getDay()) + 7); // 다음 주 토요일
            break;

        case 'month':
            // 이번 달
            filterStart = new Date(today.getFullYear(), today.getMonth(), 1);
            filterEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
            break;

        case 'year':
            // 올해
            filterStart = new Date(today.getFullYear(), 0, 1);
            filterEnd = new Date(today.getFullYear(), 11, 31);
            break;

        case 'custom':
            // 사용자 지정 기간
            filterStart = startDate ? new Date(startDate) : new Date(today.getFullYear(), 0, 1);
            filterEnd = endDate ? new Date(endDate) : today;
            break;

        default:
            filterStart = new Date(today);
            filterStart.setDate(today.getDate() - 14);
            filterEnd = new Date(today);
            filterEnd.setDate(today.getDate() + 14);
    }

    filterStart.setHours(0, 0, 0, 0);
    filterEnd.setHours(23, 59, 59, 999);

    const filtered = ALL_MOVIES_DATA.filter(movie => {
        if (!movie.releaseDate) return false;
        const releaseDate = new Date(movie.releaseDate);
        return releaseDate >= filterStart && releaseDate <= filterEnd;
    });

    // 개봉일 기준 정렬
    filtered.sort((a, b) => {
        const dateA = new Date(a.releaseDate || '1900-01-01');
        const dateB = new Date(b.releaseDate || '1900-01-01');
        return dateB - dateA;
    });

    // Featured 영화 설정
    if (filtered.length > 0) {
        filtered.forEach(m => m.featured = false);
        const mostPopular = filtered.reduce((prev, current) =>
            (prev.popularity > current.popularity) ? prev : current
        );
        mostPopular.featured = true;
    }

    MOVIES_DATA = filtered;

    console.log(`📅 ${period} 기간 필터: ${filtered.length}개 영화`);
    return filtered;
}

/**
 * 확장된 영화 데이터 로딩 (더 많은 페이지)
 */
async function loadExtendedMovies() {
    console.log('🎬 확장 영화 데이터 로딩 중...');

    try {
        // 여러 페이지 동시 호출로 더 많은 데이터 수집
        const [
            nowPlaying1, nowPlaying2,
            upcoming1, upcoming2,
            popular1,
            tmdbStats // 전체 통계도 같이 로딩
        ] = await Promise.all([
            fetchNowPlayingMovies(1),
            fetchNowPlayingMovies(2),
            fetchUpcomingMovies(1),
            fetchUpcomingMovies(2),
            fetchPopularMovies(1),
            fetchTMDBTotalStats()
        ]);

        // 중복 제거
        const movieIds = new Set();
        const allMovies = [];

        const addMovies = (results) => {
            for (const movie of results || []) {
                if (!movieIds.has(movie.id)) {
                    movieIds.add(movie.id);
                    allMovies.push(movie);
                }
            }
        };

        addMovies(nowPlaying1.results);
        addMovies(nowPlaying2.results);
        addMovies(upcoming1.results);
        addMovies(upcoming2.results);
        addMovies(popular1.results);

        console.log(`📊 총 ${allMovies.length}개 영화 로드됨`);

        // 데이터 변환
        ALL_MOVIES_DATA = allMovies.map(movie => transformMovieData(movie));

        // 개봉일 기준 정렬
        ALL_MOVIES_DATA.sort((a, b) => {
            const dateA = new Date(a.releaseDate || '1900-01-01');
            const dateB = new Date(b.releaseDate || '1900-01-01');
            return dateB - dateA;
        });

        // 기본값: 이번 주
        filterMoviesByPeriod('week');

        console.log(`✅ 전체 ${ALL_MOVIES_DATA.length}개 영화 데이터 준비 완료`);
        return MOVIES_DATA;

    } catch (error) {
        console.error('❌ 영화 데이터 로딩 실패:', error);
        throw error;
    }
}

// ============= TMDB 전체 통계 (전광판용) =============
let TMDB_TOTAL_STATS = {
    totalMovies: 980000,     // 기본값 (약 98만편)
    totalCountries: 180      // 기본값 (약 180개국)
};

/**
 * TMDB 전체 데이터 규모 가져오기
 * 국가 수: /configuration/countries
 * 영화 수: /movie/latest (ID를 전체 수로 추정)
 */
async function fetchTMDBTotalStats() {
    try {
        // 병렬 호출
        const [countriesData, latestMovie] = await Promise.all([
            tmdbFetch('/configuration/countries'),
            tmdbFetch('/movie/latest')
        ]);

        if (countriesData && countriesData.length > 0) {
            TMDB_TOTAL_STATS.totalCountries = countriesData.length;
        }

        if (latestMovie && latestMovie.id) {
            TMDB_TOTAL_STATS.totalMovies = latestMovie.id;
        }

        console.log(`🌍 TMDB 전체 데이터: ${TMDB_TOTAL_STATS.totalCountries}개국, ${TMDB_TOTAL_STATS.totalMovies}편`);
        return TMDB_TOTAL_STATS;
    } catch (error) {
        console.warn('TMDB 전체 통계 로딩 실패 (기본값 사용):', error);
        return TMDB_TOTAL_STATS;
    }
}

/**
 * 전세계 통계 정보 가져오기 (수정됨: TMDB 전체 데이터 반환)
 */
function getGlobalStats() {
    return {
        totalMovies: TMDB_TOTAL_STATS.totalMovies,
        totalCountries: TMDB_TOTAL_STATS.totalCountries,
        countries: [] // UI에서 사용하지 않으므로 빈 배열
    };
}

/**
 * 🔍 영화 검색 (TMDB API)
 */
async function searchMovies(query) {
    if (!query) return [];

    try {
        const url = `${TMDB_CONFIG.baseUrl}/search/movie?api_key=${TMDB_CONFIG.apiKey}&language=${TMDB_CONFIG.language}&query=${encodeURIComponent(query)}&page=1&include_adult=false&region=${TMDB_CONFIG.region}`;
        const response = await fetch(url);
        const data = await response.json();

        if (!data.results) return [];

        const transformed = data.results.map(movie => transformMovieData(movie));

        // 검색 결과는 전역 데이터에 합치지 않고 독립적으로 반환 (상세정보 로딩 위해 ALL_MOVIES_DATA에는 추가)
        transformed.forEach(movie => {
            if (!ALL_MOVIES_DATA.some(m => m.id === movie.id)) {
                ALL_MOVIES_DATA.push(movie);
            }
        });

        return transformed;
    } catch (error) {
        console.error('Search error:', error);
        return [];
    }
}

/**
 * 현재 필터된 데이터 통계
 */
function getCurrentStats() {
    const korean = MOVIES_DATA.filter(m => m.isKorean).length;
    const foreign = MOVIES_DATA.length - korean;

    return {
        total: MOVIES_DATA.length,
        korean: korean,
        foreign: foreign
    };
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        MOVIES_DATA,
        ALL_MOVIES_DATA,
        GENRE_MAP,
        GENRE_MAPS,
        TMDB_CONFIG,
        updateTmdbConfig,
        loadAllMovies,
        loadExtendedMovies,
        loadMovieDetails,
        loadMovieVideos,
        searchMovies,
        filterMoviesByPeriod,
        getGlobalStats,
        getCurrentStats,
        fetchNowPlayingMovies,
        fetchUpcomingMovies,
        fetchPopularMovies,
        fetchMovieVideos,
        filterTrailers,
        useFallbackData
    };
}
