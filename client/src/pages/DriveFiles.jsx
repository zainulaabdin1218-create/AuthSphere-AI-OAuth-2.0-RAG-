import { useEffect, useState } from "react"

import axios from "axios"

import DashboardLayout from "../layouts/DashboardLayout"

import { useNavigate } from "react-router-dom"

import { useWorkspace } from "../context/WorkspaceContext"

function DriveFiles() {

  const [files, setFiles] = useState([])

  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()

  const { setSelectedFile } = useWorkspace()

  useEffect(() => {

    fetchFiles()

  }, [])

  const fetchFiles = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/drive/files"
      )

      console.log(response.data)

      setFiles(response.data)

    } catch (error) {

      console.error(error)

    } finally {

      setLoading(false)
    }
  }

  const handleOpenFile = (file) => {

    setSelectedFile(file)

    navigate("/dashboard")
  }

  return (

    <DashboardLayout>

      <div className="p-8">

        <div className="mb-10">

          <h1 className="text-6xl font-black leading-none">
            Google Drive Files
          </h1>

          <p className="text-zinc-400 mt-4 text-lg">
            Browse and open your Google Drive documents
          </p>

        </div>

        {loading ? (

          <div className="text-zinc-400 text-lg">
            Loading files...
          </div>

        ) : (

          <>

            <div className="mb-8 text-zinc-500">

              Total Files: {files.length}

            </div>

            {files.length === 0 ? (

              <div className="text-zinc-500 text-xl">

                No files found

              </div>

            ) : (

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

                {files.map((file) => (

                  <div
                    key={file.id}
                    className="p-8 rounded-3xl border border-white/10 bg-white/5"
                  >

                    <div className="mb-6">

                      <div className="w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center text-4xl">
                        📄
                      </div>

                    </div>

                    <h2 className="text-2xl font-bold break-words mb-3">

                      {file.name}

                    </h2>

                    <p className="text-zinc-500 break-all mb-6">

                      {file.type}

                    </p>

                    <button
                      onClick={() => handleOpenFile(file)}
                      className="w-full py-4 rounded-2xl bg-white text-black font-bold hover:scale-105 transition"
                    >
                      Open File
                    </button>

                  </div>
                ))}

              </div>

            )}

          </>

        )}

      </div>

    </DashboardLayout>
  )
}

export default DriveFiles