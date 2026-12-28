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
    <div className="cover">
      {cover ? <img src={cover} alt="신랑 신부 웨딩 사진" /> :
        <div className="placeholder" aria-label="웨딩 사진 자리">
          <svg viewBox="0 0 136 155" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M48 149C49 108 89 85 76 36M53 127Q65 101 52 72M64 103Q77 82 101 73M76 78Q81 56 95 43"/>
            <path d="M55 81C31 78 20 60 21 46C45 55 50 62 55 81ZM22 47Q44 71 55 81M57 112C37 105 24 99 14 84Q44 82 57 112ZM15 85Q42 97 57 112"/>
            <path d="M76 88Q108 90 123 59Q95 59 76 88ZM122 60Q101 77 76 88M54 124C79 121 93 113 101 99Q76 98 54 124ZM55 123Q74 110 100 100"/>
            <path d="M76 40C59 35 55 18 59 12Q65 14 70 19Q69 10 76 4Q83 11 82 20Q88 13 92 15Q92 34 76 40ZM70 19Q79 26 76 40M82 20L76 33M92 47Q88 31 105 24Q107 41 92 47Z"/>
          </svg>
          <em lang="en">Our Wedding</em>
        </div>}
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
