import React from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import '@fontsource-variable/frank-ruhl-libre'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource/mrs-saint-delafield'
import '@fontsource/newsreader/latin-400-italic.css'
import './styles.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Memberships from './pages/Memberships.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Legal from './pages/Legal.jsx'
import NotFound from './pages/NotFound.jsx'
import { privacy, terms } from './legal.js'
import { photos } from './photos.js'
import { heroLoader, homeLoader, preloadPages } from './preload.js'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', loader: homeLoader, element: <Home /> },
      { path: '/servicios', loader: heroLoader(photos.services), element: <Services /> },
      { path: '/membresias', loader: heroLoader(photos.memberships), element: <Memberships /> },
      { path: '/nuestra-empresa', loader: heroLoader(photos.about), element: <About /> },
      { path: '/contacto', loader: heroLoader(photos.contact), element: <Contact /> },
      { path: '/terminos', loader: heroLoader(photos.legal), element: <Legal {...terms} /> },
      { path: '/privacidad', loader: heroLoader(photos.legal), element: <Legal {...privacy} /> },
      { path: '*', loader: heroLoader(photos.notFound), element: <NotFound /> },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' })

const start = () => {
  createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>,
  )
  preloadPages()
}

if (router.state.initialized) {
  start()
} else {
  const stop = router.subscribe((state) => {
    if (!state.initialized) return
    stop()
    start()
  })
}
