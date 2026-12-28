import { invitation } from './invitation'
import swans from './swans.svg'

const { groom, bride, date, venue, message } = invitation
const ceremony = new Date(date)
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('ko-KR', { ...options, timeZone: 'Asia/Seoul' }).format(ceremony)

export default function App() {
  return (
    <main>
      <p className="caption" lang="en">Wedding Invitation</p>
      <h1>{groom} <i aria-hidden="true">&amp;</i> {bride}</h1>
      <img src={swans} alt="" width="320" height="232" />
      <p className="message">{message}</p>
      <section aria-label="예식 안내">
        <time dateTime={date}>
          {format({ dateStyle: 'full' })} {format({ hour: 'numeric', minute: '2-digit' })}
        </time>
        <p>{venue}</p>
      </section>
    </main>
  )
}
