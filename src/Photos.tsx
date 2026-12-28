import { useRef, useState } from 'react'

const covers = import.meta.glob<string>('./photos/main.{jpg,jpeg,png,webp,avif}', {
  eager: true, import: 'default', caseSensitive: false,
})
const photos = import.meta.glob<string>('./photos/gallery/*.{jpg,jpeg,png,webp,avif}', {
  eager: true, import: 'default', caseSensitive: false,
})
const cover = Object.values(covers)[0]
const gallery = Object.keys(photos)
  .sort((a, b) => a.localeCompare(b, 'ko', { numeric: true }))
  .map(key => photos[key])

function Placeholder() {
  return (
    <svg viewBox="0 0 64 54" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M10 14h10l4-7h16l4 7h10q5 0 5 5v24q0 5-5 5H10q-5 0-5-5V19q0-5 5-5Z"/>
      <circle cx="32" cy="30" r="12"/>
      <circle cx="51" cy="21" r="1.6" fill="currentColor"/>
      <path fill="currentColor" stroke="none" d="M32 36C18 26 30 22 32 28c2-6 14-2 0 8"/>
    </svg>
  )
}

export function CoverPhoto() {
  return (
    <div className="frame">
      <div className="cover">
        {cover ? <img src={cover} alt="신랑 신부 웨딩 사진" /> :
          <div className="placeholder"><Placeholder />웨딩 사진</div>}
      </div>
      <svg className="bow" viewBox="0 0 144 86" fill="none" stroke="currentColor"
        strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M71 35C43 7 9-7 12 19S52 38 71 35C45 22 22 17 14 26M73 35C98 9 134-7 132 19S94 39 73 35C96 23 119 15 130 26"/>
        <path d="M71 36C42 41 53 72 20 68M73 36c22 9 18 43 47 42M66 36Q46 46 48 57M78 36q14 5 19 18"/>
        <ellipse cx="72" cy="34" rx="6" ry="5" fill="#fffaf3"/>
      </svg>
    </div>
  )
}

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const move = (step: number) => setIndex(i => (i + step + gallery.length) % gallery.length)
  return (
    <section className="gallery">
      <span className="label">Gallery</span>
      <h2>우리의 순간들</h2>
      <div className="grid">
        {gallery.length ? gallery.map((src, i) => (
          <button key={i} onClick={() => { setIndex(i); dialog.current?.showModal() }}>
            <img src={src} alt={'웨딩 사진 ' + (i + 1)} loading="lazy" />
          </button>
        )) : Array.from({ length: 6 }, (_, i) => (
          <div className="placeholder" key={i}><Placeholder /></div>
        ))}
      </div>
      <dialog ref={dialog} aria-label="웨딩 사진 크게 보기" onKeyDown={e => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}>
        {gallery.length > 0 && <img src={gallery[index]} alt={'웨딩 사진 ' + (index + 1)} loading="lazy" />}
        <div className="controls">
          {gallery.length > 1 && <>
            <button onClick={() => move(-1)}>이전</button>
            <span aria-live="polite">{index + 1} / {gallery.length}</span>
            <button onClick={() => move(1)}>다음</button>
          </>}
          <button onClick={() => dialog.current?.close()}>닫기</button>
        </div>
      </dialog>
    </section>
  )
}
