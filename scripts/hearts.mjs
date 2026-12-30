import sharp from 'sharp'
import jsQR from 'jsqr'
import QRCode from 'qrcode'
import { writeFile } from 'node:fs/promises'

export async function readCode(image, width) {
  const { data, info } = await sharp(image).resize(width).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  return jsQR(new Uint8ClampedArray(data), info.width, info.height)?.data
}

function draw(modules, dotted) {
  const n = modules.size
  const side = n + 8
  const ink = dotted ? '#422e33' : '#344536'
  const accent = dotted ? '#bf5064' : '#71845f'
  const center = (n - 1) / 2
  // Reserve a small central space only when it avoids alignment patterns.
  const radius = Math.min(4, Math.floor(n / 9))
  let hole = true
  for (let y = center - radius; y <= center + radius; y++) {
    for (let x = center - radius; x <= center + radius; x++) {
      if (modules.isReserved(y, x)) hole = false
    }
  }
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}" width="${side*32}" height="${side*32}">`,
    `<rect width="${side}" height="${side}" fill="white"/><g transform="translate(4 4)" fill="${ink}">`,
  ]
  const eyes = [[0,0], [n-7,0], [0,n-7]]
  for (const [x,y] of eyes) {
    svg.push(`<g transform="translate(${x} ${y})"><rect width="7" height="7" rx="1.9"/><rect x="1" y="1" width="5" height="5" rx="1.05" fill="white"/><rect x="2" y="2" width="3" height="3" rx=".75"/></g>`)
  }
  const dark = (x,y) => x >= 0 && y >= 0 && x < n && y < n && modules.get(y,x)
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!dark(x,y) || eyes.some(([a,b]) => x >= a && x < a+7 && y >= b && y < b+7)) continue
      if (hole && Math.max(Math.abs(x-center),Math.abs(y-center)) <= radius) continue
      if (modules.isReserved(y,x)) {
        svg.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`)
      } else if (dotted) {
        svg.push(`<circle cx="${x+.5}" cy="${y+.5}" r=".48"/>`)
      } else {
        const a = dark(x-1,y) || dark(x,y-1) ? 0 : .44
        const b = dark(x+1,y) || dark(x,y-1) ? 0 : .44
        const c = dark(x+1,y) || dark(x,y+1) ? 0 : .44
        const d = dark(x-1,y) || dark(x,y+1) ? 0 : .44
        svg.push(`<path d="M${x+a} ${y}H${x+1-b}Q${x+1} ${y} ${x+1} ${y+b}V${y+1-c}Q${x+1} ${y+1} ${x+1-c} ${y+1}H${x+d}Q${x} ${y+1} ${x} ${y+1-d}V${y+a}Q${x} ${y} ${x+a} ${y}Z"/>`)
      }
    }
  }
  // Larger QR versions can contain a functional alignment marker at the center.
  if (hole) {
    svg.push(`<path transform="translate(${n/2} ${n/2}) scale(${radius/4})" fill="${accent}" d="M0 3.45C-.65 2.7-3.95 .55-3.95-1.5C-3.95-3.9-1.2-4.3 0-2.1C1.2-4.3 3.95-3.9 3.95-1.5C3.95 .55 .65 2.7 0 3.45Z"/>`)
  } else {
    for (const [x,y] of eyes) {
      svg.push(`<path transform="translate(${x+3.5} ${y+3.5})" fill="white" d="M0 .75C-2-.6-.35-1 0-.4C.35-1 2-.6 0 .75Z"/>`)
    }
  }
  return Buffer.from(svg.join('') + '</g></svg>')
}

export async function hearts(url) {
  const { modules } = QRCode.create(url, { errorCorrectionLevel: 'H' })
  for (const style of ['olive', 'rose']) {
    const svg = draw(modules, style === 'rose')
    const png = await sharp(svg).png().toBuffer()
    for (const width of [200, 320, 600]) {
      if (await readCode(png, width) !== url) throw new Error(style + ' QR 인식 실패. 기본 QR을 사용하세요.')
    }
    const path = 'print/invitation-' + style
    await sharp(svg).resize((modules.size + 8) * 7).png().toFile('print/' + style + '-preview.png')
    await writeFile(path + '.svg', svg)
    await writeFile(path + '.png', png)
    console.log(path + ' SVG, PNG 인식 검증 완료')
  }
}

// A diamond with a semicircle on each upper side forms a heart.
function silhouette(modules, rose) {
  const n = modules.size
  const side = Math.ceil(n * (1 + Math.SQRT1_2)) + 8
  const tip = side / 2 - n * Math.SQRT1_2 + n * (1 - Math.SQRT1_2) / 4
  const ink = rose ? '#812e46' : '#364c3a'
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}" width="${side*24}" height="${side*24}">`,
    `<rect width="${side}" height="${side}" fill="#ffffff"/><g transform="translate(${side/2},${tip}) rotate(45)" fill="${ink}">`,
  ]
  const dot = (x,y,r) => svg.push(`<circle cx="${x+.5}" cy="${y+.5}" r="${r}"/>`)
  const eyes = [[0,0], [n-7,0], [0,n-7]]
  for (const [x,y] of eyes) {
    svg.push(`<g transform="translate(${x} ${y})"><rect width="7" height="7" rx="1.8"/><rect x="1" y="1" width="5" height="5" rx="1" fill="white"/><rect x="2" y="2" width="3" height="3" rx=".85" fill="${ink}"/></g>`)
  }
  for (let y=0; y<n; y++) {
    for (let x=0; x<n; x++) {
      if (!modules.get(y,x) || eyes.some(([a,b]) => x>=a && x<a+7 && y>=b && y<b+7)) continue
      if (modules.isReserved(y,x)) svg.push(`<rect x="${x}" y="${y}" width="1" height="1" rx=".15"/>`)
      else dot(x,y,.5)
    }
  }
  let seed = 379
  for (let y=0; y<n/2; y++) {
    for (let x=0; x<n; x++) {
      const distance = Math.hypot(x+.5-n/2,y+.5)
      if (distance > n/2) continue
      seed = (seed * 16807) % 2147483647
      if (distance < n/2-1 && seed % 100 > 52) continue
      if (y<4) svg.push('<g opacity=".18">')
      dot(x,-1-y,.49)
      dot(-1-y,x,.49)
      if (y<4) svg.push('</g>')
    }
  }
  return Buffer.from(svg.join('') + '</g></svg>')
}

export async function heartShapes(url) {
  const { modules } = QRCode.create(url, { errorCorrectionLevel: 'Q' })
  for (const tone of ['rose', 'olive']) {
    const svg = silhouette(modules, tone === 'rose')
    const png = await sharp(svg).png().toBuffer()
    const path = 'print/heart-' + tone

    for (const width of [240,320,400,600,900]) {
      if (await readCode(png, width) !== url) throw new Error(tone + ' 하트 외곽 QR 인식 실패')
    }
    await sharp(svg).resize(400).png().toFile(path + '-preview.png')
    console.log(path + ' 하트형 QR 검증 완료')
    await writeFile(path + '.svg', svg)
    await writeFile(path + '.png', png)
  }
}
