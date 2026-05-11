const adjectives = [
  '귀여운', '신선한', '달콤한', '용감한', '고요한', '따뜻한', '반짝이는',
  '포근한', '작은', '수줍은', '씩씩한', '느긋한', '향긋한', '촉촉한', '맑은',
  '두근두근', '알록달록', '소담한', '넉넉한', '정다운'
]

const nouns = [
  '순무', '쌀', '약쑥', '꽃게', '갯벌', '강화도령', '마니산', '고인돌',
  '화문석', '젓갈', '새우', '바지락', '해당화', '갯바람', '낙조',
  '밴댕이', '숭어', '칠면초', '갈대', '물떼새'
]

export function generateNickname() {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
  const noun = nouns[Math.floor(Math.random() * nouns.length)]
  return `${adj} ${noun}`
}

export function getOrCreateNickname() {
  const stored = localStorage.getItem('jamsisum_nickname')
  if (stored) return stored
  const nickname = generateNickname()
  localStorage.setItem('jamsisum_nickname', nickname)
  return nickname
}

export function getOrCreateUserId() {
  const stored = localStorage.getItem('jamsisum_user_id')
  if (stored) return stored
  const id = 'user_' + Math.random().toString(36).substr(2, 9)
  localStorage.setItem('jamsisum_user_id', id)
  return id
}
