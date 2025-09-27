import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'       /* Import global styles */
import './i18n'            /* Initialize i18n translations */

import LanguageSelectionPage from './pages/LanguageSelectionPage'
import ServicePage from './pages/ServicePage'
import Layout from './pages/Layout'

/* Define app routes with react-router-dom */
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />, /* Main layout wrapper */
    children: [
      { index: true, element: <LanguageSelectionPage /> }, /* Default page */
      { path: '/services', element: <ServicePage /> },    /* Services page */
    ],
  },
])

/* Get the root element in the HTML */
const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('Root element not found') /* Safety check */

/* Render the React application */
ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <RouterProvider router={router} />  {/* Attach the router to the app  */}
  </React.StrictMode>
)
