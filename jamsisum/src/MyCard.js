import React from 'react'

const TRAITS = [
  { key: 'friendly', label: '다정함', emoji: '🤝', color: '#7cb8a0' },
  { key: 'curious', label: '호기심', emoji: '🔍', color: '#82b4c8' },
  { key: 'calm', label: '평온함', emoji: '🌊', color: '#8aa3c8' },
  { key: 'warm', label: '따뜻함', emoji: '☀️', color: '#e8a87c' },
  { key: 'free', label: '자유로움', emoji: '🌿', color: '#7c9e6e' },
]

function getCardType(nickname) {
  const types = [
    { name: '섬의 수호자', desc: '잠시섬을 조용히 지키는 존재', emoji: '🏝️', bg: '#2d6a4f' },
    { name: '파도의 친구', desc: '바다와 함께 흐르는 자유로운 영혼', emoji: '🌊', bg: '#1a5276' },
    { name: '갯벌 탐험가', desc: '소소한 것에서 보물을 찾는 사람', emoji: '🦀', bg: '#6e3b3b' },
    { name: '마니산 나그네', desc: '높은 곳에서 세상을 바라보는 자', emoji: '⛰️', bg: '#4a4e69' },
    { name: '강화 바람', desc: '스쳐 지나가며 향기를 남기는 존재', emoji: '🌾', bg: '#7c6d3f' },
  ]
  const idx = nickname.length % types.length
  return types[idx]
}

function getStatValue(nickname, trait) {
  let hash = 0
  for (let i = 0; i < nickname.length + trait.length; i++) {
    hash = (hash * 31 + (nickname.charCodeAt(i % nickname.length) || 0)) % 100
  }
  return Math.max(30, hash % 70 + 30)
}

export default function MyCard({ nickname, joinedAt }) {
  const cardType = getCardType(nickname)
  const joinDate = joinedAt ? new Date(joinedAt).toLocaleDateString('ko-KR', {
    year: 'numeric', month: 'long', day: 'numeric'
  }) : '오늘'

  return (
    <div className="mycard-container">
      <div className="card-inner">
        <div className="card-header" style={{ background: cardType.bg }}>
          <div className="card-emoji-big">{cardType.emoji}</div>
          <div className="card-type-name">{cardType.name}</div>
          <div className="card-nickname">{nickname}</div>
          <div className="card-joined">잠시섬 입도일 · {joinDate}</div>
        </div>

        <div className="card-body">
          <div className="card-desc">"{cardType.desc}"</div>

          <div className="traits-section">
            <div className="traits-label">나의 섬 성향</div>
            {TRAITS.map(trait => {
              const val = getStatValue(nickname, trait.key)
              return (
                <div key={trait.key} className="trait-row">
                  <span className="trait-emoji">{trait.emoji}</span>
                  <span className="trait-label">{trait.label}</span>
                  <div className="trait-bar-bg">
                    <div
                      className="trait-bar-fill"
                      style={{ width: `${val}%`, background: trait.color }}
                    />
                  </div>
                  <span className="trait-val">{val}</span>
                </div>
              )
            })}
          </div>

          <div className="card-footer-note">
            🌱 매월 새로운 초대코드와 함께 성향이 업데이트돼요
          </div>
        </div>
      </div>
    </div>
  )
}
