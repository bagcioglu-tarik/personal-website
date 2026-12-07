import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { LanguageProvider } from "./contexts/LangContext";

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
    <StrictMode>
      <App />
    </StrictMode>
    </LanguageProvider>
  </QueryClientProvider>
)
