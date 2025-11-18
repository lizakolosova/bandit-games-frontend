import {type PropsWithChildren} from 'react'
import SecurityContext from './SecurityContext'

export default function SecurityContextProvider({children}: PropsWithChildren) {

    // Mock functions - replace with real Keycloak later
    function login() {
        console.log('Login not implemented yet')
    }

    function logout() {
        console.log('Logout not implemented yet')
    }

    function register() {
        console.log('Register not implemented yet')
    }

    function isAuthenticated() {
        return false // No authentication yet
    }

    return (
        <SecurityContext.Provider
            value={{
                isInitialised: true, // Always initialized for now
                isAuthenticated,
                loggedInUser: undefined,
                login,
                register,
                logout,
            }}
        >
            {children}
        </SecurityContext.Provider>
    )
}