import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './styles/globals.css'

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30000 } }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
        <Toaster position="top-right" toastOptions={{
          style: { background: '#1e2538', color: '#e8eaf0', border: '1px solid #2a3450' },
          success: { iconTheme: { primary: '#22c55e', secondary: '#1e2538' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#1e2538' } }
        }} />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
)
