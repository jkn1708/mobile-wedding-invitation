import { useEffect, useRef, useState } from 'react'

const key = import.meta.env.VITE_KAKAO_MAP_KEY?.trim()
const address = import.meta.env.VITE_VENUE_ADDRESS?.trim()
const lat = Number(import.meta.env.VITE_VENUE_LAT || NaN)
const lng = Number(import.meta.env.VITE_VENUE_LNG || NaN)
const located = Math.abs(lat) <= 90 && Math.abs(lng) <= 180

type Maps = {
  load: (ready: () => void) => void
  LatLng: new (lat: number, lng: number) => object
  Map: new (node: HTMLElement, options: { center: object; level: number }) => {
    relayout(): void
    setCenter(center: object): void
  }
  Marker: new (options: { map: object; position: object }) => object
}

let sdk: Promise<Maps> | undefined
function loadMaps() {
  sdk ??= new Promise<Maps>((resolve, reject) => {
    const script = document.createElement('script')
    const timeout = window.setTimeout(reject, 12000)
    script.src = 'https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&appkey=' + encodeURIComponent(key)
    script.onerror = () => reject()
    script.onload = () => {
      const maps = (window as Window & { kakao?: { maps: Maps } }).kakao?.maps
      if (!maps?.load) return reject()
      maps.load(() => {
        window.clearTimeout(timeout)
        resolve(maps)
      })
    }
    document.head.append(script)
  })
  return sdk
}

function KakaoMap() {
  const container = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const node = container.current!
    let active = true
    let observer: ResizeObserver | undefined
    loadMaps().then(maps => {
      if (!active) return
      const center = new maps.LatLng(lat, lng)
      const map = new maps.Map(node, { center, level: 3 })
      new maps.Marker({ position: center, map })
      observer = new ResizeObserver(() => {
        map.relayout()
        map.setCenter(center)
      })
      observer.observe(node)
    }).catch(() => {
      if (active) setFailed(true)
    })
    return () => {
      active = false
      observer?.disconnect()
      node.replaceChildren()
    }
  }, [])
  return failed
    ? <small>지도를 불러오지 못했어요. 아래 버튼으로 위치를 확인해 주세요.</small>
    : <div className="venue-map" ref={container} role="region" aria-label="예식장 지도" />
}

export default function Location({ venue }: { venue: string }) {
  const [status, setStatus] = useState('')
  const search = encodeURIComponent(address || venue)
  const name = encodeURIComponent(venue)
  const kakao = located
    ? 'https://map.kakao.com/link/to/' + name + ',' + lat + ',' + lng
    : 'https://map.kakao.com/link/search/' + search

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address)
      setStatus('주소를 복사했어요.')
    } catch {
      setStatus('주소를 길게 눌러 복사해 주세요.')
    }
  }

  return (
    <section className="location">
      <span className="label">Location</span>
      <h2>오시는 길</h2>
      <p>{venue}</p>
      {address && <>
        <address>{address}</address>
        <button onClick={copyAddress}>주소 복사</button>
        <small role="status">{status}</small>
      </>}
      {key && located && <KakaoMap />}
      <nav aria-label="지도에서 열기">
        <a href={kakao} target="_blank" rel="noopener noreferrer">카카오맵</a>
        <a href={'https://map.naver.com/p/search/' + search} target="_blank" rel="noopener noreferrer">네이버지도</a>
        {located && <a href={'tmap://route?goalname=' + name + '&goalx=' + lng + '&goaly=' + lat}>티맵 앱</a>}
      </nav>
    </section>
  )
}
