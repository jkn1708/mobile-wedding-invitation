import { hearts, heartShapes } from './hearts.mjs'
import { mkdir } from 'node:fs/promises'
import QRCode from 'qrcode'

const input = process.argv[2]
if (!URL.canParse(input)) throw new Error('npm run qr -- https://실제배포주소 형식으로 입력하세요.')
const url = new URL(input)
if (url.protocol !== 'https:' || url.username || url.password ||
    !url.hostname.includes('.') || /^(localhost|127\.|0\.0\.0\.0)/.test(url.hostname) ||
    /\..+\.pages\.dev$/.test(url.hostname)) {
  throw new Error('공개 HTTPS 운영 주소를 사용하세요. 로컬 주소와 Pages 미리보기 주소는 인쇄에 사용할 수 없습니다.')
}
const options = { errorCorrectionLevel: 'Q', margin: 4 }
await mkdir('print', { recursive: true })
await QRCode.toFile('print/invitation.svg', url.href, options)
await QRCode.toFile('print/invitation.png', url.href, { ...options, scale: 32 })
console.log('QR 생성 완료: print/invitation.svg, print/invitation.png')
console.log('인쇄 전 실제 크기로 출력해 다음 주소가 열리는지 확인하세요.', url.href)
await hearts(url.href)
await heartShapes(url.href)
