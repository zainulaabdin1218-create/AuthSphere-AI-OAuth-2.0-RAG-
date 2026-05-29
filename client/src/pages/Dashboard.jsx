import DashboardLayout from "../layouts/DashboardLayout"

import { useWorkspace } from "../context/WorkspaceContext"

function Dashboard() {

  const { selectedFile } = useWorkspace()

  return (

    <DashboardLayout>

      <div className="p-8">

        <div className="mb-10">

          <h1 className="text-5xl font-black">
            Workspace Dashboard
          </h1>

          <p className="text-zinc-400 mt-3">
            Opened AI-ready documents workspace
          </p>

        </div>

        {!selectedFile ? (

          <div className="border border-white/10 rounded-3xl p-20 text-center bg-white/5">

            <h2 className="text-3xl font-bold">
              {selectedFile ? (

  <iframe
    src={selectedFile.url}
    title={selectedFile.name}
    className="w-full h-[800px] rounded-3xl"
  />

) : (

  <div>
    No Document Opened
  </div>

)}
            </h2>

            <p className="text-zinc-400 mt-4">
              Open a Google Drive file to begin
            </p>

          </div>

        ) : (

          <div className="border border-white/10 rounded-3xl overflow-hidden bg-white/5">

            <div className="p-6 border-b border-white/10 flex items-center justify-between">

              <div>

                <h2 className="text-2xl font-bold">
                  {selectedFile.name}
                </h2>

                <p className="text-zinc-400 mt-1">
                  {selectedFile.type}
                </p>

              </div>

              <div className="px-4 py-2 rounded-xl bg-green-500/20 text-green-400">
                Ready
              </div>

            </div>

            <iframe
              src={selectedFile.url}
              title="PDF Viewer"
              className="w-full h-[800px] bg-black"
            />

          </div>

        )}

      </div>

    </DashboardLayout>
  )
}

export default Dashboard