import React, { useState, useEffect } from 'react'
import { supabase } from './supabase'
import { getOrCreateNickname, getOrCreateUserId } from './nickname'
import IslandView from './IslandView'
import ChatView from './ChatView'
import MyCard from './MyCard'
import './App.css'

const VALID_CODES = ['JAMSI-05', 'JAMSI05', 'jamsi05', 'jamsi-05']

function getInviteCodeFromUrl() {
  const params = new URLSearchParams(window.location.search)
  return params.get('invite') || params.get('code') || null
}

export default function App() {
  const [tab, setTab] = useState('island')
  const [authorized, setAuthorized] = useState(false)
  const [codeInput, setCodeInput] = useState('')
  const [codeError, setCodeError] = useState(false)
  const [visitors, setVisitors] = useState([])
  const [myNickname] = useState(() => getOrCreateNickname())
  const [myUserId] = useState(() => getOrCreateUserId())
  const [joinedAt] = useState(() => {
    const stored = localStorage.getItem('jamsisum_joined_at')
    if (stored) return stored
    const now = new Date().toISOString()
    localStorage.setItem('jamsisum_joined_at', now)
    return now
  })

  useEffect(() => {
    const code = getInviteCodeFromUrl()
    const savedAuth = localStorage.getItem('jamsisum_authorized')

    if (savedAuth === 'true') {
      setAuthorized(true)
      registerVisitor()
    } else if (code && VALID_CODES.includes(code)) {
      localStorage.setItem('jamsisum_authorized', 'true')
      setAuthorized(true)
      registerVisitor()
    }
  }, [])

  useEffect(() => {
    if (!authorized) return
    fetchVisitors()
    const channel = supabase
      .channel('visitors')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'visitors' }, () => {
        fetchVisitors()
      })
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [authorized])

  async function registerVisitor() {
    const userId = getOrCreateUserId()
    const nickname = getOrCreateNickname()
    await supabase.from('visitors').upsert({
      user_id: userId,
      nickname: nickname,
      last_seen: new Date().toISOString(),
    }, { onConflict: 'user_id' })
  }

  async function fetchVisitors() {
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    const { data } = await supabase
      .from('visitors')
      .select('*')
      .gte('last_seen', since)
      .order('last_seen', { ascending: false })
    if (data) setVisitors(data)
  }

  function tryCode() {
    if (VALID_CODES.includes(codeInput.trim())) {
      localStorage.setItem('jamsisum_authorized', 'true')
      setAuthorized(true)
      setCodeError(false)
      registerVisitor()
    } else {
      setCodeError(true)
      setTimeout(() => setCodeError(false), 1500)
    }
  }

  if (!authorized) {
    return (
      <div className="entry-screen">
        <div className="entry-card">
          <div className="entry-island-emoji">🏝️</div>
          <h1 className="entry-title">잠시섬</h1>
          <p className="entry-sub">잠깐, 이곳에 머물다 가요</p>
          <div className="entry-form">
            <input
              className={`entry-input ${codeError ? 'shake' : ''}`}
              type="text"
              placeholder="초대 코드를 입력하세요"
              value={codeInput}
              onChange={e => setCodeInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && tryCode()}
            />
            <button className="entry-btn" onClick={tryCode}>
              섬에 들어가기 →
            </button>
            {codeError && <p className="entry-error">올바르지 않은 코드예요 🌊</p>}
          </div>
          <p className="entry-hint">초대 링크를 통해 오셨나요?<br />링크를 다시 확인해 주세요</p>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <span className="header-island">🏝️</span>
        <span className="header-title">잠시섬</span>
        <span className="header-badge">나: {myNickname}</span>
      </header>

      <main className="app-main">
        {tab === 'island' && <IslandView visitors={visitors} />}
        {tab === 'chat' && <ChatView myNickname={myNickname} myUserId={myUserId} />}
        {tab === 'card' && <MyCard nickname={myNickname} joinedAt={joinedAt} />}
      </main>

      <nav className="bottom-nav">
        <button className={`nav-btn ${tab === 'island' ? 'active' : ''}`} onClick={() => setTab('island')}>
          <span className="nav-icon">🏝️</span>
          <span>섬</span>
        </button>
        <button className={`nav-btn ${tab === 'chat' ? 'active' : ''}`} onClick={() => setTab('chat')}>
          <span className="nav-icon">💬</span>
          <span>대화</span>
        </button>
        <button className={`nav-btn ${tab === 'card' ? 'active' : ''}`} onClick={() => setTab('card')}>
          <span className="nav-icon">🪪</span>
          <span>내 카드</span>
        </button>
      </nav>
    </div>
  )
}
