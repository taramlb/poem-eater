import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const CHUNK_SIZES = { '2': 2, '4': 4, 'minimum': 1 }

export default function MemoriseScreen({ poem }) {
  const navigate = useNavigate()

  const [mode, setMode] = useState('2')
  const [messages, setMessages] = useState([])
  const [userInput, setUserInput] = useState('')
  const [testChunkIndex, setTestChunkIndex] = useState(1)
  const [isComplete, setIsComplete] = useState(false)
  const bottomRef = useRef(null)

  // Filter out empty lines for chunking
  const allLines = poem ? poem.lines.filter((l) => l.trim() !== '') : []
  const chunkSize = CHUNK_SIZES[mode] || 2
  const totalChunks = Math.ceil(allLines.length / chunkSize)

  function getChunk(index) {
    const start = index * chunkSize
    return allLines.slice(start, start + chunkSize)
  }

  function normalise(str) {
    return str.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim()
  }

  // Initialise chat when poem or mode changes
  useEffect(() => {
    if (!poem || allLines.length === 0) return
    setIsComplete(false)
    setTestChunkIndex(1)
    setUserInput('')

    const firstChunk = getChunk(0)
    const initMessages = [
      {
        id: 'coach-0',
        from: 'coach',
        text: `Learn these lines:\n${firstChunk.join('\n')}`,
      },
    ]

    // If there's a second chunk to test on, prompt for it
    if (totalChunks > 1) {
      initMessages.push({
        id: 'coach-1',
        from: 'coach',
        text: 'Now recite the next lines from memory. Your turn.',
      })
    } else {
      // Only one chunk — nothing to test, just complete
      setIsComplete(true)
    }

    setMessages(initMessages)
  }, [poem?.id, mode])

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function handleSubmit(e) {
    e.preventDefault()
    if (!userInput.trim() || isComplete) return

    const attempt = userInput.trim()
    setUserInput('')

    // The user is being tested on testChunkIndex
    const correctLines = getChunk(testChunkIndex)
    const isCorrect = normalise(attempt) === normalise(correctLines.join(' '))

    const newMessages = [
      { id: `user-${Date.now()}`, from: 'user', text: attempt },
    ]

    if (isCorrect) {
      newMessages.push({
        id: `coach-correct-${Date.now()}`,
        from: 'coach',
        text: '✓ Perfect!',
      })
    } else {
      newMessages.push({
        id: `coach-wrong-${Date.now()}`,
        from: 'coach',
        text: `Not quite. Here are your lines:\n${correctLines.join('\n')}\n\nLet's move on.`,
      })
    }

    // Next chunk to SHOW is testChunkIndex + 1
    const nextShowIndex = testChunkIndex + 1
    // Next chunk to TEST is testChunkIndex + 2
    const nextTestIndex = testChunkIndex + 2

    if (nextShowIndex < totalChunks) {
      const nextShowChunk = getChunk(nextShowIndex)
      newMessages.push({
        id: `coach-show-${Date.now()}`,
        from: 'coach',
        text: `Learn these lines:\n${nextShowChunk.join('\n')}`,
      })

      if (nextTestIndex < totalChunks) {
        newMessages.push({
          id: `coach-test-${Date.now()}`,
          from: 'coach',
          text: 'Now recite the next lines from memory. Your turn.',
        })
        setTestChunkIndex(nextTestIndex)
      } else {
        // Showed the last chunk, nothing left to test
        newMessages.push({
          id: `coach-done-${Date.now()}`,
          from: 'coach',
          text: "You've reached the end. Well done.",
        })
        setMessages((prev) => [...prev, ...newMessages])
        setTimeout(() => setIsComplete(true), 1200)
        return
      }
    } else {
      // No more chunks to show or test
      setMessages((prev) => [...prev, ...newMessages])
      setTimeout(() => setIsComplete(true), 1200)
      return
    }

    setMessages((prev) => [...prev, ...newMessages])
  }

  if (!poem) return <div style={{ padding: '2rem', fontFamily: 'Lora, serif' }}>Poem not found.</div>

  if (isComplete) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#F5F0E8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: 'Lora, serif',
      }}>
        <div style={{
          textAlign: 'center',
          border: '1.5px dashed #B8960C',
          borderRadius: '1.5rem',
          padding: '3rem 2rem',
          maxWidth: '380px',
          width: '100%',
          background: '#FAF6EE',
        }}>
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: '#8B6914', textTransform: 'uppercase', marginBottom: '1rem' }}>You finished</p>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', color: '#1C1C1C', margin: '0 0 1rem' }}>"{poem.title}"</h2>
          <p style={{ color: '#555', lineHeight: 1.7, marginBottom: '2rem' }}>Take a breath. Let the lines settle. You can always come back for another slow read.</p>
          <button
            onClick={() => navigate('/')}
            style={{
              background: '#1C1C1C',
              color: '#F5F0E8',
              border: 'none',
              borderRadius: '2rem',
              padding: '0.75rem 2rem',
              fontFamily: 'Lora, serif',
              fontSize: '0.95rem',
              cursor: 'pointer',
            }}
          >
            Return home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F5F0E8',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'Lora, serif',
      maxWidth: '600px',
      margin: '0 auto',
    }}>
      {/* Header */}
      <div style={{ padding: '1.5rem 1.5rem 0.5rem', borderBottom: '1px solid #E0D8C8' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', margin: 0, color: '#1C1C1C' }}>{poem.title}</h2>
            <p style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: '#8B6914', textTransform: 'uppercase', margin: '0.25rem 0 0' }}>{poem.author}</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['2', '4', 'minimum'].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                style={{
                  background: mode === m ? '#1C1C1C' : 'transparent',
                  color: mode === m ? '#F5F0E8' : '#8B6914',
                  border: '1px solid',
                  borderColor: mode === m ? '#1C1C1C' : '#C8B89A',
                  borderRadius: '2rem',
                  padding: '0.3rem 0.75rem',
                  fontSize: '0.7rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  fontFamily: 'Lora, serif',
                }}
              >
                {m === 'minimum' ? 'Min' : `${m} lines`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              background: msg.from === 'user' ? '#EDE8DC' : '#FAF6EE',
              border: '1px solid',
              borderColor: msg.from === 'user' ? '#D4C9B0' : '#E8E0D0',
              borderRadius: msg.from === 'user' ? '1.2rem 1.2rem 0.3rem 1.2rem' : '1.2rem 1.2rem 1.2rem 0.3rem',
              padding: '0.9rem 1.1rem',
              maxWidth: '85%',
              whiteSpace: 'pre-line',
              lineHeight: 1.75,
              fontSize: '0.95rem',
              color: '#1C1C1C',
            }}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} style={{
        padding: '1rem 1.5rem',
        borderTop: '1px solid #E0D8C8',
        display: 'flex',
        gap: '0.75rem',
        background: '#F5F0E8',
      }}>
        <input
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Recite the lines..."
          style={{
            flex: 1,
            background: '#FAF6EE',
            border: '1px solid #D4C9B0',
            borderRadius: '2rem',
            padding: '0.75rem 1.25rem',
            fontFamily: 'Lora, serif',
            fontSize: '0.95rem',
            color: '#1C1C1C',
            outline: 'none',
          }}
        />
        <button
          type="submit"
          style={{
            background: '#1C1C1C',
            color: '#F5F0E8',
            border: 'none',
            borderRadius: '2rem',
            padding: '0.75rem 1.5rem',
            fontFamily: 'Lora, serif',
            fontSize: '0.9rem',
            cursor: 'pointer',
          }}
        >
          Send
        </button>
      </form>
    </div>
  )
}