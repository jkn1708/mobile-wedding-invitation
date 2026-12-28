import Location from './Location'
import { useEffect, useRef, useState } from 'react'
import { invitation, fullDate } from './invitation'
import { CoverPhoto, Gallery } from './Photos'
import Calendar from './Calendar'

const { groom, bride, date, venue, message, families, accounts } = invitation

function Account({ account }: { account: typeof accounts[number] }) {
  const { holder, bank, number } = account
  const [status, setStatus] = useState('')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(number.replace(/\D/g, ''))
      setStatus('계좌번호를 복사했어요.')
    } catch {
      setStatus('계좌번호를 길게 눌러 복사해 주세요.')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus(''), 3500)
  }

  return (
    <div className="account">
      <div>{bank} · {holder}<bdi>{number}</bdi></div>
      <button onClick={copy} aria-label={holder + ' 계좌번호 복사'}>
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor">
          <rect x="7" y="7" width="10" height="11" rx="2" />
          <path d="M4 13H3V2h10v2" />
        </svg>복사
      </button>
      <small role="status">{status}</small>
    </div>
  )
}

export default function App() {
  return (
    <main>
      <header>
        <p className="masthead" lang="en">Wedding Invitation</p>
        <CoverPhoto />
        <h1>{groom} <i>&amp;</i> {bride}</h1>
        <time dateTime={date}>{fullDate}</time>
        <p>{venue}</p>
      </header>

      <section className="intro">
        <span className="label">Invitation</span>
        <h2>초대합니다</h2>
        <p className="message">{message}</p>
        <div className="heart" aria-hidden="true">♥</div>
        {families.map(({ side, parents, relation }) => (
          <p key={side} className="family">
            {parents.join(' · ')} <small>의 {relation}</small>
            <strong>{side === '신랑' ? groom : bride}</strong>
          </p>
        ))}
      </section>

      <Calendar date={date} fullDate={fullDate} />
      <Gallery />
      <Location venue={venue} />

      <section className="gifts">
        <span className="label">With gratitude</span>
        <h2>마음 전하실 곳</h2>
        <p>보내주신 따뜻한 마음을<br />오래도록 간직하겠습니다.</p>
        {families.map(({ side }) => (
          <details key={side}>
            <summary>{side} 측 계좌번호</summary>
            {accounts.filter(a => a.side === side).map(a => (
              <Account key={a.number} account={a} />
            ))}
          </details>
        ))}
      </section>
      <footer>{groom} <span>♥</span> {bride}</footer>
    </main>
  )
}
