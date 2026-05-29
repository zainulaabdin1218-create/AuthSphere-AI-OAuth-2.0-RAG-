import { useState } from "react"

import axios from "axios"

import DashboardLayout from "../layouts/DashboardLayout"

function SemanticSearch() {

  const [query, setQuery] = useState("")

  const [results, setResults] = useState([])

  const [loading, setLoading] = useState(false)

  const [message, setMessage] = useState("")

  const handleSearch = async () => {

    if (!query) return

    try {

      setLoading(true)

      setMessage("")

      const response = await axios.get(
        `http://127.0.0.1:8000/search?query=${query}`
      )

      console.log(response.data)

      if (response.data.message) {

        setMessage(response.data.message)

        setResults([])

      } else {

        setResults(response.data)
      }

    } catch (error) {

      console.error(error)

      setMessage("Semantic search failed")

    } finally {

      setLoading(false)
    }
  }

  return (

    <DashboardLayout>

      <div className="p-8">

        <div className="mb-10">

          <h1 className="text-6xl font-black leading-none">
            Semantic Search
          </h1>

          <p className="text-zinc-400 mt-4 text-lg">
            Search intelligently inside AI processed documents
          </p>

        </div>

        <div className="flex gap-4 mb-10">

          <input
            type="text"
            placeholder="Ask anything about your documents..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-6 py-5 rounded-2xl bg-white/5 border border-white/10 outline-none text-lg"
          />

          <button
            onClick={handleSearch}
            className="px-10 py-5 rounded-2xl bg-white text-black font-black hover:scale-105 transition"
          >
            Search
          </button>

        </div>

        {loading && (

          <div className="text-zinc-400 text-lg">
            Searching AI vectors...
          </div>

        )}

        {message && (

          <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-300 mb-8">

            {message}

          </div>

        )}

        <div className="space-y-8">

          {results.map((result) => (

            <div
              key={result.id}
              className="p-8 rounded-3xl border border-white/10 bg-white/5"
            >

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-2xl font-black">

                  AI Match #{result.id}

                </h2>

                <div className="px-4 py-2 rounded-xl bg-green-500/10 text-green-400">

                  {result.score}

                </div>

              </div>

              <p className="text-zinc-300 leading-8 whitespace-pre-wrap">

                {result.chunk}

              </p>

            </div>

          ))}

        </div>

      </div>

    </DashboardLayout>
  )
}

export default SemanticSearch