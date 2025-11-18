
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ChakraProvider } from '@chakra-ui/react'
import { BrowserRouter } from 'react-router-dom'
import SecurityContextProvider from './context/SecurityContextProvider'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()


createRoot(document.getElementById('root')!).render(
    <ChakraProvider>
        <BrowserRouter>
            <QueryClientProvider client={queryClient}>
                <SecurityContextProvider>
                    <App />
                </SecurityContextProvider>
            </QueryClientProvider>
        </BrowserRouter>
    </ChakraProvider>
)
