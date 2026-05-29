import { motion } from "framer-motion"

import {
  ShieldCheck,
  Database,
  FileSearch,
  Sparkles,
} from "lucide-react"

function LandingPage() {

  const handleGoogleLogin = () => {

    window.location.href =
      `${import.meta.env.VITE_API_BASE_URL}/auth/google`
  }

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* Background Glow */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl" />

        <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl" />

      </div>

      {/* Navbar */}

      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-xl">

        <h1 className="text-2xl font-bold tracking-wide">

          AuthSphere

        </h1>

        <button
          onClick={handleGoogleLogin}
          className="px-5 py-2 rounded-xl bg-white text-black font-semibold hover:scale-105 transition"
        >

          Login

        </button>

      </nav>

      {/* Hero Section */}

      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-32">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">

            <Sparkles size={18} />

            <span className="text-sm text-zinc-300">

              AI Powered Authentication Platform

            </span>

          </div>

          <h1 className="text-6xl md:text-7xl font-black leading-tight max-w-5xl">

            Secure Authentication
            <br />

            Meets
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">

              {" "}AI Intelligence

            </span>

          </h1>

          <p className="mt-8 text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">

            AuthSphere combines OAuth 2.0 authentication,
            Google Drive intelligence, semantic document search,
            and AI-powered workflows into one futuristic platform.

          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

            <button
              onClick={handleGoogleLogin}
              className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:scale-105 transition"
            >

              Continue with Google

            </button>

            <button
              className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition"
            >

              Explore Features

            </button>

          </div>

        </motion.div>

      </section>

      {/* Features */}

      <section className="relative z-10 px-6 pb-32">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <FeatureCard
            icon={<ShieldCheck />}
            title="OAuth 2.0 Security"
            description="Secure Google authentication without passwords."
          />

          <FeatureCard
            icon={<Database />}
            title="Vector Database"
            description="Store embeddings using FAISS semantic indexing."
          />

          <FeatureCard
            icon={<FileSearch />}
            title="Semantic Search"
            description="Search document meaning instead of keywords."
          />

          <FeatureCard
            icon={<Sparkles />}
            title="AI Intelligence"
            description="Prepare documents for future RAG workflows."
          />

        </div>

      </section>

    </div>
  )
}

function FeatureCard({ icon, title, description }) {

  return (

    <motion.div
      whileHover={{ y: -6 }}
      className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl"
    >

      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-5">

        {icon}

      </div>

      <h3 className="text-xl font-semibold mb-3">

        {title}

      </h3>

      <p className="text-zinc-400 leading-relaxed">

        {description}

      </p>

    </motion.div>
  )
}

export default LandingPage