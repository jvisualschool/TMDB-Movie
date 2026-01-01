/**
 * 🔐 TMDB API Configuration Example
 * 이 파일을 'config.js'로 복사한 후 실제 API 키를 입력하여 사용하세요.
 */
const TMDB_CONFIG = {
    // Bearer Token (읽기 액세스 토큰) - TMDB 프로필에서 발급 가능
    accessToken: "YOUR_TMDB_ACCESS_TOKEN_HERE",

    // API 키 (대체 인증 방식)
    apiKey: "YOUR_TMDB_API_KEY_HERE",

    // Base URLs
    baseUrl: "https://api.themoviedb.org/3",
    imageBaseUrl: "https://image.tmdb.org/t/p",

    // Image sizes
    posterSize: "w500",
    backdropSize: "original",

    // 기본 설정
    language: "ko-KR",
    region: "KR"
};
