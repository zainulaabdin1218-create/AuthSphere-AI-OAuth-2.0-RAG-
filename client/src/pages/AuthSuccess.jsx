import { useEffect } from "react"

import { useNavigate } from "react-router-dom"

function AuthSuccess() {

  const navigate = useNavigate()

  useEffect(() => {

    const params = new URLSearchParams(
      window.location.search
    )

    const token = params.get("token")

    if (token) {

      localStorage.setItem(
        "token",
        token
      )

      navigate("/dashboard")
    }

  }, [])

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center">

      <h1 className="text-3xl">

        Logging you in...

      </h1>

    </div>
  )
}

export default AuthSuccess