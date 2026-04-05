import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import { createBrowserRouter, RouterProvider} from 'react-router-dom'

import Home from './routes/Home.jsx'
import AddMemory from './routes/AddMemory.jsx'
import Memory from './routes/Memory.jsx'

const router=createBrowserRouter([
  {
    path: "/",
    element:<App></App>,
    children:[
      {path:"/", element:<Home></Home>},
      {path: "/add-memory", element:<AddMemory></AddMemory>},
      {path: "/memories/:id", element:<Memory></Memory>}
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
