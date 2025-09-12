import React from 'react'
import Logo from './components/Logo'
import Loader from './components/Loader'
import { BrowserRouter, createBrowserRouter, Navigate } from 'react-router'
import Login from './pages/Login'
import Home from './pages/Home'
import Subject from './pages/Subject'
import LoginVerify from './pages/LoginVerify'
import { RouterProvider } from 'react-router/dom'
import Admin from './pages/Admin'
import ProtectedRoutes from './components/ProtectedRoutes'
import AdminProtected from './components/AdminProtected'
import PdfViewer from './pages/PdfViewer'
import Profile from './pages/Profile'
// import Bookmark from './pages/Bookmark'
import Search from './pages/Search'
import AllSubject from './pages/AllSubject'
import { PWAInstallProvider } from './context/PWAInstallProvider'

function App() {

  // Setup Routes

  const routes = createBrowserRouter([
    {
      element: <Login />,
      path: "/login",
    },
    {
      element: <LoginVerify />,
      path: "/auth/success/",
    },
    {
      element: (
        <ProtectedRoutes>
          <Home />
        </ProtectedRoutes>
      ),
      path: "/",
    },
    {
      element: (
        <ProtectedRoutes>
          <Subject />
        </ProtectedRoutes>
      ),
      path: "/subject/:subjectId",
    },
    {
      element: <PdfViewer />,
      path: "/pdf/:id",
    },
    {
      element: <AllSubject/>,
      path: "/all-subjects",
    },
    {
      element: <Profile />,
      path: "/profile",
    },
    // {
    //   path: "/bookmark",
    //   element: <Bookmark />,
    // },
    {
      path: "/search",
      element: <Search />,
    },
    {
      path:"*",
      element:<Navigate to={"/home"} replace/>
    },
    {
      element: (
        // <AdminProtected>
        <Admin />
        // </AdminProtected>
      ),
      path: "/admin/:page",
    },
  ]);
  
  
  return (
    <PWAInstallProvider>
      <RouterProvider router={routes}/>
    </PWAInstallProvider>
  )
}

export default App
