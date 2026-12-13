LEON CITY | GitHub Pages 설치 및 관리 안내

1. ZIP 압축을 풉니다.
2. 기존 leoncllain/zeta 저장소에 blackcat 폴더를 만듭니다.
3. index.html, assets, css, data, js 폴더를 blackcat 안에 그대로 업로드하고 Commit changes 합니다.
4. 기존 GitHub Pages 배포가 완료되면 https://leoncllain.github.io/zeta/blackcat/ 에서 확인합니다. 실제 공개 여부는 저장소 설정에 따라 달라집니다.

주의: ZIP 자체를 업로드하지 마세요. 폴더 구조를 유지하세요. index.html을 더블클릭하면 JSON 접근이 차단될 수 있습니다. GitHub Pages 또는 로컬 웹 서버에서 실행하세요.

관리 방법
- data/config.json: 캐릭터, 작품 HL/BL URL(hl, bl), 입양 비용(fee), 등록일(registration), 임시값 표시(provisional), 음악 경로(music).
- data/assets.json: 이미지 ID별 경로 및 이름. 이미지를 바꿀 때 기존 파일명과 확장자를 유지하거나 src를 수정합니다.
- data/locations.json: 장소, 이동 및 클릭 영역. 이미지 변경 시 클릭 위치도 검토합니다.
- data/zones.json: 지도 구역.
- data/posts.json: 가상 커뮤니티 게시글과 댓글. 기존 항목의 형식에 맞춰 고유 ID로 추가합니다.
- data/events.json: 이벤트 대사와 이미지.
- data/notes.json: 비밀 메모 등.
- data/guide.json / species.json: 세계관 안내 및 종족 도감.
- assets/theme.mp3: 배경음악. 다른 음악으로 바꿀 때 파일명 유지 또는 config.json 수정.
- css/style.css: 색상, 레이아웃, 모바일 화면.
- js/app.js: 화면 전환 및 동작. 수정 전 백업 권장.

신규 캐릭터 추가 시 config.json에 기존 캐릭터 구조를 참고하여 항목을 추가하고 이미지 및 장소, 이벤트 데이터를 연결합니다. 기존 아르칸 전용 이벤트 일부는 JS 수정도 필요할 수 있습니다.

진행 기록, 추천, 스크랩 등은 현재 브라우저의 localStorage에 저장됩니다. 다른 기기와 공유되지 않으며 브라우저 데이터를 지우면 초기화됩니다. 실제 회원 가입이나 실시간 AI 채팅은 제공하지 않습니다. 미공개 제타 링크와 임시 설정은 공개 전 확인하세요.

© LEON. All rights reserved.
