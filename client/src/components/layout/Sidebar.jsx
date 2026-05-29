import {
  LayoutDashboard,
  FileText,
  Search,
  MessageSquare,
  Database,
  LogOut,
} from "lucide-react"

import { NavLink } from "react-router-dom"

import { useAuth } from "../../context/AuthContext"

function Sidebar() {

  const { logout } = useAuth()

  const menu = [
    {
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: <FileText size={20} />,
      label: "Drive Files",
      path: "/drive-files",
    },
    {
      icon: <Search size={20} />,
      label: "Semantic Search",
      path: "/semantic-search",
    },
    {
      icon: <MessageSquare size={20} />,
      label: "AI Chat",
      path: "/ai-chat",
    },
    {
      icon: <Database size={20} />,
      label: "Vector DB",
      path: "/vector-db",
    },
  ]

  return (

    <div className="w-[320px] border-r border-white/10 bg-white/5 backdrop-blur-2xl flex flex-col justify-between">

      <div>

        <div className="p-8">

          <h1 className="text-5xl font-black">

            AuthSphere

          </h1>

          <p className="text-zinc-400 mt-3 text-lg">

            AI Authentication Platform

          </p>

        </div>

        <div className="px-4 space-y-2">

          {menu.map((item, index) => (

            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition ${
                  isActive
                    ? "bg-white text-black"
                    : "hover:bg-white/10 text-white"
                }`
              }
            >

              {item.icon}

              <span className="font-medium text-lg">

                {item.label}

              </span>

            </NavLink>
          ))}

        </div>

      </div>

      <div className="p-4">

        <button
          onClick={logout}
          className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl bg-red-500/10 hover:bg-red-500/20 transition"
        >

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </div>
  )
}

export default Sidebar