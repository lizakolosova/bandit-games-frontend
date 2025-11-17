import { createContext } from 'react'

export type SecurityContext = {
    isInitialised: boolean
    isAuthenticated: () => boolean
    loggedInUser: { email: string } | undefined
    login: () => void
    register: () => void
    logout: () => void
}

export default createContext<SecurityContext>({
    isInitialised: false,
    isAuthenticated: () => false,
    loggedInUser: undefined,
    login: () => {},
    register: () => {},
    logout: () => {},
})