import { useEffect, useState } from 'react'
import { invitation, fullDate } from './invitation'

const ceremony = new Date(invitation.date)
const timeZone = 'Asia/Seoul'

// 한국의 달력 날짜를 UTC 자정으로 맞춰 시간 차이 없이 날짜만 비교합니다.
function calendarDay(date: Date) {
  const local = new Intl.DateTimeFormat('sv-SE', { timeZone }).format(date)
  return Date.parse(local + 'T00:00:00Z')
}

const wedding = new Date(calendarDay(ceremony))
const year = wedding.getUTCFullYear()
const month = wedding.getUTCMonth()
const first = new Date(Date.UTC(year, month, 1)).getUTCDay()
const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
const remaining = () => (wedding.getTime() - calendarDay(new Date())) / 86400000

export default function Calendar() {
  const [days, setDays] = useState(remaining)
  useEffect(() => {
    const refresh = () => setDays(remaining())
    const id = window.setInterval(refresh, 1000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return (
    <section>
      <span className="label">Save the date</span>
      <h2>{year}년 {month + 1}월</h2>
      <time dateTime={invitation.date}>{fullDate}</time>
      <div className="calendar">
        {[...'일월화수목금토'].map(day => <small key={day}>{day}</small>)}
        {Array.from({ length: first + count }, (_, i) => {
          const day = i - first + 1
          return <span key={i} className={day === wedding.getUTCDate() ? 'wedding' : ''}>
            {day > 0 && day}
          </span>
        })}
      </div>
      <p className="countdown">
        <strong>{days === 0 ? 'D-Day' : days > 0 ? 'D-' + days : 'D+' + -days}</strong>
        {days === 0 ? '오늘, 저희 결혼합니다.' :
          days > 0 ? '결혼식까지 ' + days + '일 남았어요.' : '결혼한 지 ' + -days + '일 되었어요.'}
      </p>
    </section>
  )
}
