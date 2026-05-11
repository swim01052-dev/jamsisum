import React, { useEffect, useRef, useState } from 'react'

const AVATAR_COLORS = [
  '#7c9e6e', '#e8a87c', '#82b4c8', '#c47eb5', '#e8d47c',
  '#7cb8a0', '#d4826a', '#8aa3c8', '#b87cb4', '#a8c87c'
]

const AVATAR_EMOJIS = ['🌱', '🌊', '🌾', '🌸', '🍃', '🐚', '🦀', '🌿', '🌺', '🍀']

function PixelAvatar({ user, index, total }) {
  const angle = (index / Math.max(total, 1)) * Math.PI * 2 - Math.PI / 2
  const radius = Math.min(60 + index * 8, 110)
  const cx = 160 + Math.cos(angle) * radius
  const cy = 130 + Math.sin(angle) * radius * 0.45

  const color = AVATAR_COLORS[index % AVATAR_COLORS.length]
  const emoji = AVATAR_EMOJIS[index % AVATAR_EMOJIS.length]

  return (
    <div
      className="pixel-avatar"
      style={{
        left: `${cx}px`,
        top: `${cy}px`,
        background: color,
        animationDelay: `${index * 0.15}s`
      }}
      title={user.nickname}
    >
      <span className="avatar-emoji">{emoji}</span>
      <div className="avatar-name">{user.nickname}</div>
    </div>
  )
}

export default function IslandView({ visitors }) {
  const [wave, setWave] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setWave(w => w + 1), 2000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="island-container">
      <div className="sky">
        <div className="cloud cloud-1">☁️</div>
        <div className="cloud cloud-2">☁️</div>
        <div className="sun">☀️</div>
      </div>

      <div className="sea" style={{ '--wave': wave }}>
        <div className="wave-line" />
        <div className="wave-line wave-line-2" />
      </div>

      <div className="island-body">
        <div className="island-top-layer" />
        <div className="island-trees">
          <span className="tree tree-left">🌴</span>
          <span className="tree tree-right">🌴</span>
          <span className="tree tree-center">🌿</span>
        </div>

        {visitors.map((user, i) => (
          <PixelAvatar
            key={user.id}
            user={user}
            index={i}
            total={visitors.length}
          />
        ))}
      </div>

      <div className="visitor-count">
        🏝️ 지금 이 섬에 <strong>{visitors.length}명</strong>이 있어요
      </div>
    </div>
  )
}
