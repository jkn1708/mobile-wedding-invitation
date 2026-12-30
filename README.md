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

- 메인 사진은 `src/photos/main.jpg` 한 장을 넣습니다. 세로 4:5 비율을 권장합니다. 직사각형 틀 안에 사진 중앙이 보입니다.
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

JavaScript 키와 위치 정보는 브라우저에 공개됩니다. 키를 사용할 수 있는 도메인을 제한하세요. 키가 없으면 카카오맵을 숨기고 예식장 정보만 표시합니다.

## 사진 최적화

개발 서버는 원본을 보여 줍니다. 사진을 넣고 `npm run build`를 실행하면 원본은 유지하고 dist에 WebP만 생성합니다. main 파일은 확장자에 관계없이 한 장만 두세요.

| 용도 | 크기 | 처리 방식 |
| --- | --- | --- |
| 메인 | 최대 1200 × 1500 | 가운데를 기준으로 4:5로 자르기 |
| 갤러리 목록 | 최대 480 × 600 | 가운데를 기준으로 4:5로 자르기 |
| 갤러리 확대 | 긴 변 최대 1600px | 원본 비율 유지, 클릭 시 불러오기 |

작은 사진은 확대하지 않습니다. EXIF 방향을 반영하고 촬영 위치 등 메타데이터를 제거합니다. 결과 용량은 사진마다 다릅니다. `npm run preview`로 얼굴이 잘리지 않았는지 확인한 뒤 dist 폴더만 배포하세요. 테스트는 `node scripts/check-assets.mjs`로 실행합니다.

## 종이 청첩장에 넣을 QR 코드

1. Cloudflare Pages에 배포한 뒤 최종 운영 주소를 확정합니다. 직접 관리하는 도메인 또는 프로젝트의 기본 주소를 권장합니다. 카카오맵 JavaScript SDK 도메인에도 이 주소를 추가하세요.
2. 아래 예시 주소를 실제 주소로 교체하고 실행합니다.

```sh
npm run qr -- https://your-project.pages.dev/
```

3. print/invitation.svg를 인쇄소에 전달합니다. PNG가 필요하면 print/invitation.png를 사용하세요. 다시 실행하면 두 파일을 덮어씁니다.
4. QR 테두리의 흰 여백을 유지하고 실제 인쇄 크기로 시험 출력한 뒤 휴대폰 카메라로 확인하세요. 인쇄 후에는 같은 운영 주소로 다시 배포합니다. URL 변경 시 기존 주소에서 새 주소로 연결해 줘야 합니다.

QR 파일은 Git과 배포 폴더에 포함되지 않습니다. QR은 주소를 직접 담고 있어 제3자 QR 서비스가 필요 없습니다.

같은 명령으로 기본형과 함께 올리브 하트(invitation-olive), 로즈 하트(invitation-rose) SVG와 PNG가 생성됩니다. 하트형은 생성 시 여러 해상도에서 주소를 검사합니다. 실제 인쇄 품질에 따라 인식률이 달라지므로 반드시 시안으로 시험 출력하세요.

QR 전체가 하트 모양인 파일은 print/heart-rose.svg와 print/heart-olive.svg입니다. 같은 이름의 PNG도 생성합니다. 인쇄할 때 가장자리와 밝은 부분을 그대로 유지하고 실제 크기로 시험 출력해 휴대폰으로 확인하세요.
