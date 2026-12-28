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
