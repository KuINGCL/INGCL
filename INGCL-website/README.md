# INGCL website

Intelligent Navigation Guidance Control Lab — 정적 홈페이지 초안

## 파일 구성
- index.html: 홈페이지 섹션과 메뉴
- css/style.css: 디자인, 색상, 모바일 대응
- js/main.js: 콘텐츠 표시, 논문 검색 및 필터, 모바일 메뉴
- data/content.js: 구성원/연구/논문/연락처 정보 (빈 자리표시자를 실제 정보로 교체)
- assets/: 로고 및 사진

## 로고 및 사진
첨부 로고 원본 파일의 전송 오류로 임시 텍스트 로고를 표시합니다.
원본 로고를 assets/logo.webp 경로에 저장하면 자동으로 이미지가 표시됩니다.
교수님 및 구성원 사진, 연구 이미지에는 데이터 파일에서 예를 들어 assets/faculty-01.jpg 경로를 지정합니다. 파일명은 실제 파일과 일치해야 합니다.

## 로컬 미리 보기
index.html을 브라우저에서 직접 열 수 있습니다.
선택적으로 프로젝트 폴더에서 python3 -m http.server 8000 실행 후 http://localhost:8000 접속.

## GitHub Pages 배포 (KuINGCL/INGCL)
1. 이 폴더 내부의 파일과 폴더 전체를 저장소 main 브랜치의 최상위에 올립니다. 폴더 자체를 통째로 중첩하여 올리지 마세요.
2. Settings > Pages에서 Source: Deploy from a branch, Branch: main, Folder: / (root), Save.
3. 배포를 기다린 뒤 Pages에서 표시되는 주소를 확인합니다.
   예상 주소: https://kuingcl.github.io/INGCL/
4. 학교 도메인 확정 후, Pages의 Custom domain과 학교 DNS를 설정합니다. 현재 CNAME 파일은 만들지 않았습니다.

## 유지보수
data/content.js의 배열에 항목을 추가하거나 수정합니다. 파일을 저장한 뒤 main에 커밋하면 배포 설정에 따라 홈페이지가 갱신됩니다.
논문 type: journal 또는 conference; year: 연도; title, authors, venue, url: 실제 정보 입력.
공개 승인되지 않은 개인 정보나 비공개 연구 자료를 저장소에 업로드하지 마세요.

색상: #0B1320 / #1C2541 / 청록색 포인트. 추가 라이브러리나 빌드 과정이 필요하지 않습니다.
