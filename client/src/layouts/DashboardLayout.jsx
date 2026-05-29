import Sidebar from "../components/layout/Sidebar"
import Topbar from "../components/layout/Topbar"

function DashboardLayout({ children }) {

  return (

    <div className="min-h-screen bg-black text-white flex overflow-hidden">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Topbar />

        <main className="flex-1 p-6 overflow-y-auto">

          {children}

        </main>

      </div>

    </div>
  )
}

export default DashboardLayout