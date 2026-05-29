import { useEffect, useState } from "react"

import axios from "axios"

import DashboardLayout from "../layouts/DashboardLayout"

function VectorDB() {

  const [data, setData] = useState(null)

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetchVectors()

  }, [])

  const fetchVectors = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/vector/data"
      )

      setData(response.data)

    } catch (error) {

      console.error(error)

    } finally {

      setLoading(false)
    }
  }

  if (loading) {

    return (

      <DashboardLayout>

        <div className="p-10 text-zinc-400">
          Loading Vector Database...
        </div>

      </DashboardLayout>
    )
  }

  return (

    <DashboardLayout>

      <div className="p-8">

        <div className="mb-10">

          <h1 className="text-6xl font-black mb-4">
            Vector Database
          </h1>

          <p className="text-zinc-400 text-lg">
            Real FAISS embedding vectors
          </p>

        </div>

        {/* HEADER */}

        <div className="grid grid-cols-2 gap-6 mb-10">

          <div className="p-8 rounded-3xl bg-white/5 border border-white/10">

            <div className="text-zinc-400 mb-2">
              Total Stored Vectors
            </div>

            <div className="text-5xl font-black">
              {data.total_vectors}
            </div>

          </div>

          <div className="p-8 rounded-3xl bg-white/5 border border-white/10">

            <div className="text-zinc-400 mb-2">
              Vector Dimensions
            </div>

            <div className="text-5xl font-black">
              {data.dimension}
            </div>

          </div>

        </div>

        {/* VECTOR LIST */}

        <div className="space-y-8">

          {data.vectors.map((item) => (

            <div
              key={item.id}
              className="p-6 rounded-3xl bg-white/5 border border-white/10"
            >

              <div className="flex items-center justify-between mb-4">

                <div className="text-2xl font-bold">

                  Vector #{item.id}

                </div>

                <div className="text-zinc-500">

                  384 Dimensions

                </div>

              </div>

              <div className="mb-6">

                <div className="text-zinc-400 mb-2">

                  Source Chunk

                </div>

                <div className="text-zinc-300 leading-7">

                  {item.chunk}

                </div>

              </div>

              <div>

                <div className="text-zinc-400 mb-3">

                  Vector Values

                </div>

                <div className="bg-black/40 rounded-2xl p-4 overflow-x-auto">

                  <code className="text-green-400 text-sm">

                    [
                    {item.vector.map((v, i) => (

                      <span key={i}>
                        {v.toFixed(6)}
                        {i !== item.vector.length - 1 && ", "}
                      </span>

                    ))}
                    ]

                  </code>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </DashboardLayout>
  )
}

export default VectorDB