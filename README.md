# 🎬 TMDB 영화 개봉 정보 플랫폼 (Movie Premiere Info)

TMDB(The Movie Database) API를 활용하여 전 세계와 국내의 최신 영화 개봉 정보를 실시간으로 제공하는 모던 웹 애플리케이션입니다.

## 🚀 주요 특징 (Features)

- **실시간 영화 데이터**: TMDB API 연동을 통해 현재 상영작 및 개봉 예정작 정보를 실시간으로 로드합니다.
- **다국어 지원 (i18n)**: 한국어와 영어 모드를 지원하며, 각 언어에 최적화된 콘텐츠(약력, 제목 등)를 제공합니다.
- **스마트 약력 폴백**: 인물 정보 조회 시 한국어 약력이 없는 경우 자동으로 영어 데이터를 가져와 정보 공백을 최소화합니다.
- **인라인 예고편 재생**: YouTube API를 연동하여 모달 창 내에서 즉시 영화 예고편을 감상할 수 있습니다.
- **다이나믹 테마**: 다크 모드와 라이트 모드를 지원하며, 사용자 환경에 맞춘 최적화된 시각적 경험을 제공합니다.
- **상세 인물 정보**: 배우 및 감독의 필모그래피, 연기 타임라인, 고화질 프로필 갤러리를 앱 내부에서 바로 확인할 수 있습니다.
- **스마트 필터링**: 이번 주 개봉작, 장르별 필터, 특정 기간 검색 등 다양한 필터 옵션을 제공합니다.

## 🌐 TMDB API 정보 (API Documentation)

본 프로젝트는 전 세계 영화 데이터베이스의 표준인 [The Movie Database (TMDB)](https://www.themoviedb.org/) API를 핵심 데이터 소스로 활용합니다.

- **방대한 데이터셋**: 수백만 개의 영화, 시리즈, 인물 데이터와 고화질 포스터 및 프로필 이미지를 제공합니다.
- **주요 활용 엔드포인트**:
  - `/movie/now_playing` & `/movie/upcoming`: 최신 및 예정 개봉작 로드
  - `/movie/{id}/credits`: 감독 및 출연진 상세 정보 조회
  - `/person/{id}`: 인물 바이오그래피 및 필모그래피 데이터 추출
  - `/movie/{id}/videos`: 영화별 공식 예고편 및 티저 영상 연동
- **이미지 최적화**: TMDB 이미지 서버(`image.tmdb.org`)를 통해 다양한 해상도(w500, h632 등)의 이미지를 동적으로 제공받습니다.
- **커뮤니티 기반**: 전 세계 사용자들이 직접 기여하는 오픈 데이터베이스로, 가장 빠르고 정확한 개봉 정보를 보장합니다.

## 🛠 기술 스택 (Tech Stack)

- **Frontend**: HTML5, Vanilla JavaScript (ES6+), Tailwind CSS
- **API**: TMDB API, YouTube Data API
- **Design**: Google Fonts (Noto Sans KR, Playfair Display), Font Awesome Icons
- **Deployment**: Apache Server on AWS (Bitnami)

## 🏗 구현 방법 (Implementation)

1. **모듈형 데이터 처리**: `movies-data.js`를 통해 API 호출, 데이터 정제, 장르 매핑 로직을 분리하여 관리합니다.
2. **반응형 UI**: Tailwind CSS를 사용하여 모바일, 태블릿, 데스크탑 전체에서 최적화된 레이아웃을 구현했습니다.
3. **상태 관리**: LocalStorage를 활용하여 사용자가 설정한 언어와 테마 정보를 브라우저에 저장하여 유지합니다.
4. **애니메이션**: CSS Keyframes와 Transition을 사용하여 모달 팝업, 호버 효과 등 부드러운 UX를 구현했습니다.
5. **데이터 가공**: API의 로우(Raw) 데이터를 앱 구조에 맞게 변환하는 Transform 로직을 거쳐 UI 일관성을 확보했습니다.

## 👤 개발자 (Developer)

- **Developer**: Jinho Jung
- **Project Year**: 2026
- **Contact**: jvisualschool@gmail.com
- **Platform**: [https://jvibeschool.org/MOVIE_TMDB/](https://jvibeschool.org/MOVIE_TMDB/)

---
*이 프로젝트는 학습 및 공유 목적으로 제작되었으며, 모든 영화 정보는 [TMDB](https://www.themoviedb.org/)에서 제공받습니다.*
