import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.tsx'
import AppContextProvider from './services/providers/context/AppContextProvider.tsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ModalProvider } from './services/providers/modal/ModalProvider.tsx'
import { ThemeProvider } from './services/providers/theme/ThemeProvider.tsx'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
        <AppContextProvider>
          <ModalProvider>
            <App />
          </ModalProvider>
        </AppContextProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
)
