function Topbar() {

  return (

    <div className="h-[80px] border-b border-white/10 bg-white/5 backdrop-blur-2xl flex items-center justify-between px-8">

      <div>

        <h2 className="text-2xl font-bold">

          Dashboard

        </h2>

        <p className="text-zinc-400 text-sm">

          AI Document Intelligence Workspace

        </p>

      </div>

      <div className="flex items-center gap-4">

        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

      </div>

    </div>
  )
}

export default Topbar