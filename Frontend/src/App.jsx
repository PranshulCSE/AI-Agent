import React, { useState } from 'react'

const suggestions = ['Weather', 'Bitcoin', 'GitHub', 'News']

export default function App() {
    const [text, setText] = useState('')
    const [msg, setMsg] = useState('')

    const handleSuggestion = (s) => {
        if (s === 'Weather') setText('Delhi ka mausam bata')
        else if (s === 'Bitcoin') setText('Bitcoin ka price kya hai')
        else if (s === 'GitHub') setText('torvalds ka github profile dikhao')
        else setText('AI ki latest news batao')
    }

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(text)
            setMsg('Copied to clipboard — paste in backend terminal')
            setTimeout(() => setMsg(''), 2500)
        } catch (e) {
            setMsg('Copy failed')
            setTimeout(() => setMsg(''), 2500)
        }
    }

    return (
        <div className="container">
            <h1>Multi-Agent AI Assistant</h1>
            <p className="muted">Simple UI to compose agent queries (backend is a CLI).</p>

            <div className="card">
                <label>Type your question</label>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="e.g., Delhi ka aaj mausam kaisa hai?"
                />

                <div className="suggestions">
                    {suggestions.map((s) => (
                        <button key={s} onClick={() => handleSuggestion(s)} className="chip">
                            {s}
                        </button>
                    ))}
                </div>

                <div className="actions">
                    <button onClick={copyToClipboard} className="primary">Copy & Use with Backend</button>
                </div>

                {msg && <div className="msg">{msg}</div>}
            </div>

            <footer>
                <p>Backend runs as a terminal program. Run `npm start` in the `backend` folder and paste your query there.</p>
            </footer>
        </div>
    )
}
