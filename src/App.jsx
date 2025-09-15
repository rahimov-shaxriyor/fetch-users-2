import React from 'react'
import Cards from './components/Cards'
import Detail from './components/Detail'
import MainLayout from './layouts/MainLayout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { index: true, element: <Cards /> },
        { path: "detail/:id", element: <Detail /> },
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App
