# AI Project Portfolio - mobile webprogramming lecture final term assignments

HTML, CSS, JavaScript로 만든 개인 AI 프로젝트 소개 페이지입니다. 프로젝트별 섹션, 다크 모드, 이미지 확대 기능을 포함합니다.

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| [index.html](index.html) | 소개, 기술, 프로젝트, 수상 내역 |
| [style.css](style.css) | 페이지 스타일 |
| [main.js](main.js) | 테마 저장, 이미지 확대, 스크롤에 따른 섹션 표시 |
| [images/](images/) | 프로젝트 화면 이미지 |

## 로컬에서 보기

별도 빌드나 npm 설치가 필요하지 않습니다. 저장소 루트에서 다음 명령으로 정적 서버를 실행합니다.

```sh
python -m http.server 8000
```

브라우저에서 [http://localhost:8000](http://localhost:8000)을 엽니다. 종료는 터미널에서 Ctrl+C를 누릅니다.

페이지 내용을 바꿀 때는 `index.html`, 디자인은 `style.css`, 상호작용은 `main.js`를 수정합니다. 이미지 경로와 프로젝트 링크도 함께 확인하세요.
