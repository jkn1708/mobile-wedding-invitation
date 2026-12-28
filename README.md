# 모바일 청첩장

React + TypeScript + Vite로 만든 모바일 청첩장입니다. 예시 데이터로 동작하며 서버와 환경 변수 없이 실행할 수 있습니다.

## 새 PC에서 시작하기

Git과 Node.js 24를 설치합니다. 이 프로젝트에서 사용한 버전은 Node.js 24.12.0입니다.

```sh
git clone https://github.com/jkn1708/mobile-wedding-invitation.git
cd mobile-wedding-invitation
npm ci
npm run dev
```

터미널에 표시된 로컬 주소를 엽니다. Windows PowerShell에서 npm 스크립트 실행이 제한되면 npm 대신 npm.cmd를 사용합니다.

## PC를 바꿔 가며 작업하기

작업을 시작할 때 변경 사항이 없는 상태에서 아래 명령을 실행합니다.

```sh
git pull --ff-only
npm ci
npm run dev
```

작업을 마치면 개발 서버를 Ctrl+C로 종료하고 다음 순서로 확인합니다.

```sh
npm run lint
npm run build
git status
git add src
git diff --cached
git commit -m "청첩장 문구 수정"
git push
```

예시는 src 폴더 변경만 포함합니다. 패키지를 추가했다면 package.json과 package-lock.json도 함께 커밋합니다. push하려면 해당 저장소에 쓰기 권한이 있는 GitHub 계정으로 인증해야 합니다.

## 수정할 파일

- [src/invitation.ts](src/invitation.ts)에서 이름, 한국 시간 기준 예식 일시, 장소, 초대 문구를 바꿉니다.
- [src/App.tsx](src/App.tsx)에서 화면 구성을, [src/index.css](src/index.css)에서 스타일을 수정합니다.
- 배포용 파일은 빌드 후 dist에 생성됩니다. npm run preview로 확인합니다.

저장소가 공개되어 있으므로 실제 연락처, 계좌번호, 하객 명단, 비밀 키는 커밋하지 마세요. 브라우저에 전달되는 VITE_ 환경 변수도 공개됩니다.

## 사진 넣기

- 메인 사진은 `src/photos/main.jpg` 한 장을 넣습니다. 세로 4:5 비율을 권장합니다. 아치형 틀 안에 사진 중앙이 보입니다.
- 갤러리 사진은 `src/photos/gallery/`에 `01.jpg`, `02.jpg`처럼 순서대로 넣습니다. 사진을 누르면 원본 비율로 볼 수 있습니다.
- JPG, JPEG, PNG, WebP, AVIF를 지원합니다. 사진이 없으면 빈 틀이 표시됩니다. 배포본에 반영하려면 다시 빌드하세요.
- 공개 저장소이므로 사진은 기본적으로 Git에서 제외합니다. 다른 PC에서는 별도로 사진을 옮겨 주세요. 배포된 화면에 표시되는 사진은 방문자가 볼 수 있습니다.

## 예식과 계좌 정보

`src/invitation.ts`의 families에 혼주 이름을, accounts에 양측 예금주와 은행, 계좌번호를 입력합니다. 같은 side로 여러 계좌를 추가할 수 있습니다. 계좌 복사는 HTTPS 또는 localhost에서 사용할 수 있습니다.

빌드 전 기존 dist 폴더를 자동으로 비우므로 원본 파일은 src에 보관하세요.

## 카카오맵 설정

1. 새 PC에서는 프로젝트 최상단의 .env.example을 .env.local로 복사합니다. 기존 .env.local이 있으면 해당 파일을 편집하세요.
2. VITE_VENUE_ADDRESS에 도로명 주소, VITE_VENUE_LAT에 위도, VITE_VENUE_LNG에 경도를 입력합니다. 예식장이 바뀌면 이 값도 함께 변경하세요.
3. [카카오디벨로퍼스](https://developers.kakao.com/)에서 앱을 선택하고 카카오맵 → 사용 설정을 ON으로 변경합니다. 첫 번째 활성화 앱에 무료 쿼터가 적용됩니다.
4. 앱 → 플랫폼 키 → JavaScript 키 → JavaScript SDK 도메인에 http://localhost:5173 및 실제 배포 주소를 등록합니다. 개발 서버의 포트가 다르면 실제 주소를 사용합니다.
5. VITE_KAKAO_MAP_KEY에 JavaScript 키를 넣고 개발 서버를 다시 시작합니다. 어드민 키와 REST API 키를 넣지 마세요. 배포 환경에서도 네 값을 설정하고 다시 빌드하세요.

JavaScript 키와 위치 정보는 브라우저에 공개됩니다. 키를 사용할 수 있는 도메인을 제한하세요. 키가 없으면 내장 지도 없이 지도 링크를 표시합니다. 티맵 링크는 앱이 설치된 휴대폰에서 사용합니다.
