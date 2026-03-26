import React from "react"
import ReactDOM from "react-dom/client"
import { StoreProvider } from "./Context/StoreProvider"
import { RouterProvider } from "react-router-dom"
import { router } from "./routes"
import './index.css'

export const Main = () =>{
  return(
    <React.StrictMode>
      <StoreProvider>
        <RouterProvider router={router}>
        </RouterProvider>
      </StoreProvider>
    </React.StrictMode>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Main/>)