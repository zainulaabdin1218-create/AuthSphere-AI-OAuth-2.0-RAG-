function Login() {

  const handleGoogleLogin = () => {

    window.location.href =
  "http://127.0.0.1:8000/auth/google"
  }

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center">

      <div className="bg-zinc-900 p-10 rounded-2xl shadow-2xl w-[400px]">

        <h1 className="text-4xl font-bold mb-6 text-center">

          AuthSphere

        </h1>

        <p className="text-zinc-400 text-center mb-8">

          OAuth 2.0 Authentication Platform

        </p>

        <button
          onClick={handleGoogleLogin}
          className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-zinc-200 transition"
        >

          Continue with Google

        </button>

      </div>

    </div>
  )
}

export default Login