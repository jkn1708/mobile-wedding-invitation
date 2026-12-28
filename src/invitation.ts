// 공개용 예시입니다. 예식 시각은 한국 시간으로 입력하세요.
export const invitation = {
  groom: '김도윤',
  bride: '이서연',
  date: '2027-05-15T14:00:00+09:00',
  venue: '봄빛정원 2층 그린홀',
  message: '함께 걷던 길에 또 한 번 봄이 왔습니다.\n이제 부부로 내딛는 첫걸음에\n소중한 분들을 모시고 싶습니다.',
  families: [
    { side: '신랑', parents: ['김정호', '박은주'], relation: '아들' },
    { side: '신부', parents: ['이영준', '최지영'], relation: '딸' },
  ],
  // 예금주와 계좌번호는 예시입니다.
  accounts: [
    { side: '신랑', holder: '김도윤', bank: '예시은행', number: '000-0000-0001' },
    { side: '신부', holder: '이서연', bank: '예시은행', number: '000-0000-0002' },
  ],
}

export const fullDate = new Date(invitation.date).toLocaleString('ko-KR', {
  timeZone: 'Asia/Seoul', dateStyle: 'full', timeStyle: 'short',
})
