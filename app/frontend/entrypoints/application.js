// To see this message, add the following to the `<head>` section in your
// views/layouts/application.html.erb
//
//    <%= vite_client_tag %>
//    <%= vite_javascript_tag 'application' %>
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from '~/components/App'

document.addEventListener('DOMContentLoaded', () => {
  const rootEl = document.getElementById('root')
  if (rootEl) {
    const root = createRoot(rootEl)
    root.render(<App />)
  }
})
