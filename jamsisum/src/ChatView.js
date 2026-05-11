import React, { useState, useEffect, useRef } from 'react'
import { supabase } from './supabase'

const MONTHS = ['1월', '2월', '3월', '4월', '5월', '6월',
  '7월', '8월', '9월', '10월', '11월', '12월']

export default function ChatView({ myNickname, myUserId }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear] = useState(new Date().getFullYear())
  const [sending, setSending] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    fetchMessages()
    const channel = supabase
      .channel('messages')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
        const msg = payload.new
        const msgDate = new Date(msg.created_at)
        if (msgDate.getMonth() === selectedMonth && msgDate.getFullYear() === selectedYear) {
          setMessages(prev => [...prev, msg])
        }
      })
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [selectedMonth, selectedYear])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function fetchMessages() {
    const start = new Date(selectedYear, selectedMonth, 1).toISOString()
    const end = new Date(selectedYear, selectedMonth + 1, 0, 23, 59, 59).toISOString()
    const { data } = await supabase
      .from('messages')
      .select('*')
      .gte('created_at', start)
      .lte('created_at', end)
      .order('created_at', { ascending: true })
    if (data) setMessages(data)
  }

  async function sendMessage() {
    if (!input.trim() || sending) return
    setSending(true)
    const { error } = await supabase.from('messages').insert({
      content: input.trim(),
      nickname: myNickname,
      user_id: myUserId,
    })
    if (!error) setInput('')
    setSending(false)
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  function formatTime(iso) {
    const d = new Date(iso)
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`
  }

  return (
    <div className="chat-container">
      <div className="month-selector">
        {MONTHS.map((m, i) => (
          <button
            key={i}
            className={`month-btn ${i === selectedMonth ? 'active' : ''}`}
            onClick={() => setSelectedMonth(i)}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="messages-area">
        {messages.length === 0 && (
          <div className="empty-chat">
            <span>🌊</span>
            <p>아직 아무도 말을 걸지 않았어요<br />첫 번째 섬사람이 되어보세요!</p>
          </div>
        )}
        {messages.map(msg => {
          const isMe = msg.user_id === myUserId
          return (
            <div key={msg.id} className={`message-row ${isMe ? 'me' : 'other'}`}>
              {!isMe && <div className="msg-nickname">{msg.nickname}</div>}
              <div className="msg-bubble">
                <span>{msg.content}</span>
                <span className="msg-time">{formatTime(msg.created_at)}</span>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-row">
        <div className="my-badge">{myNickname}</div>
        <input
          className="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="익명으로 메시지 보내기..."
          maxLength={200}
        />
        <button
          className="send-btn"
          onClick={sendMessage}
          disabled={!input.trim() || sending}
        >
          {sending ? '…' : '→'}
        </button>
      </div>
    </div>
  )
}
