import { useState, useRef, useEffect } from "react"

import axios from "axios"

import DashboardLayout from "../layouts/DashboardLayout"

function AIChat() {

  const [query, setQuery] = useState("")

  const [messages, setMessages] = useState([])

  const [loading, setLoading] = useState(false)

  const messagesEndRef = useRef(null)

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    })

  }, [messages])

  const handleSend = async () => {

    if (!query.trim()) return

    const currentQuery = query

    setQuery("")

    const userMessage = {
      role: "user",
      text: currentQuery
    }

    setMessages((prev) => [
      ...prev,
      userMessage
    ])

    try {

      setLoading(true)

      const response = await axios.post(
        "http://127.0.0.1:8000/ai/chat",
        {
          query: currentQuery
        }
      )

      const aiMessage = {
        role: "ai",
        text:
          response.data.response ||
          "No response received from AI."
      }

      setMessages((prev) => [
        ...prev,
        aiMessage
      ])

    } catch (error) {

      console.error(error)

      const errorMessage = {
        role: "ai",
        text:
          "AI server error. Please check backend connection."
      }

      setMessages((prev) => [
        ...prev,
        errorMessage
      ])

    } finally {

      setLoading(false)
    }
  }

  return (

    <DashboardLayout>

      <div className="h-full flex flex-col p-8">

        {/* HEADER */}

        <div className="mb-8">

          <h1 className="text-6xl font-black mb-4">
            AI Smart Chat
          </h1>

          <p className="text-zinc-400 text-lg">
            Chat with your AI-powered document workspace
          </p>

        </div>

        {/* CHAT AREA */}

        <div className="flex-1 overflow-y-auto pr-2 space-y-6 mb-6">

          {messages.length === 0 && (

            <div className="h-full flex items-center justify-center">

              <div className="text-center">

                <div className="text-7xl mb-6">
                  🤖
                </div>

                <h2 className="text-3xl font-bold mb-4">
                  Your AI Assistant Is Ready
                </h2>

                <p className="text-zinc-500 text-lg max-w-xl">
                  Ask questions about your uploaded
                  documents, resumes, reports,
                  PDFs, or Google Drive files.
                </p>

              </div>

            </div>

          )}

          {messages.map((message, index) => (

            <div
              key={index}
              className={`flex ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-4xl rounded-3xl px-6 py-5 ${
                  message.role === "user"
                    ? "bg-white text-black"
                    : "bg-white/5 border border-white/10 text-white"
                }`}
              >

                <div className="font-bold mb-3 text-sm uppercase tracking-wider">

                  {message.role === "user"
                    ? "You"
                    : "AuthSphere AI"}

                </div>

                <div className="leading-8 whitespace-pre-wrap text-[16px]">

                  {message.text}

                </div>

              </div>

            </div>

          ))}

          {loading && (

            <div className="flex justify-start">

              <div className="bg-white/5 border border-white/10 rounded-3xl px-6 py-5">

                <div className="font-bold mb-3 text-sm uppercase tracking-wider">
                  AuthSphere AI
                </div>

                <div className="flex gap-2">

                  <div className="w-3 h-3 rounded-full bg-white animate-bounce"></div>

                  <div className="w-3 h-3 rounded-full bg-white animate-bounce delay-150"></div>

                  <div className="w-3 h-3 rounded-full bg-white animate-bounce delay-300"></div>

                </div>

              </div>

            </div>

          )}

          <div ref={messagesEndRef}></div>

        </div>

        {/* INPUT */}

        <div className="border border-white/10 bg-white/5 rounded-3xl p-4 flex gap-4">

          <input
            type="text"
            placeholder="Ask anything about your documents..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {

              if (e.key === "Enter") {

                handleSend()
              }
            }}
            className="flex-1 bg-transparent outline-none text-lg px-4"
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:scale-105 transition-all duration-300 disabled:opacity-50"
          >

            {loading ? "Thinking..." : "Send"}

          </button>

        </div>

      </div>

    </DashboardLayout>
  )
}

export default AIChat