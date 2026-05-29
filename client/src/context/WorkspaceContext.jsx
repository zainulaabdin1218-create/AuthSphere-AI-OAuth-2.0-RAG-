import { createContext, useContext, useState } from "react"

const WorkspaceContext = createContext()

export function WorkspaceProvider({ children }) {

  const [selectedFile, setSelectedFile] = useState(null)

  return (

    <WorkspaceContext.Provider
      value={{
        selectedFile,
        setSelectedFile
      }}
    >

      {children}

    </WorkspaceContext.Provider>
  )
}

export function useWorkspace() {

  return useContext(WorkspaceContext)
}