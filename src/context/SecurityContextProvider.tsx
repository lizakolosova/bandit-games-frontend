import {type PropsWithChildren, useEffect, useState} from 'react'
import SecurityContext from './SecurityContext'
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from '../services/security/auth'
import { isExpired } from 'react-jwt'
import Keycloak from 'keycloak-js'
import { Center, Spinner, Text, VStack } from '@chakra-ui/react'

const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
}

const keycloak: Keycloak = new Keycloak(keycloakConfig)

export default function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<{email: string} | undefined>(undefined)
    const [isInitialised, setIsInitialised] = useState(false)

    useEffect(() => {
        const initKeycloak = async () => {
            try {
                const authenticated = await keycloak.init({
                    onLoad: 'check-sso',
                    checkLoginIframe: false
                })

                if (authenticated && keycloak.token) {
                    addAccessTokenToAuthHeader(keycloak.token)
                    updateUserFromToken()
                }

                setIsInitialised(true)
            } catch (error) {
                console.error('Keycloak init failed:', error)
                setIsInitialised(true)
            }
        }

        initKeycloak()
    }, [])

    useEffect(() => {
        if (!isInitialised) return

        keycloak.onAuthSuccess = () => {
            addAccessTokenToAuthHeader(keycloak.token)
            updateUserFromToken()
        }

        keycloak.onAuthLogout = () => {
            removeAccessTokenFromAuthHeader()
        }

        keycloak.onAuthError = () => {
            removeAccessTokenFromAuthHeader()
        }

        keycloak.onTokenExpired = () => {
            keycloak.updateToken(30).then(function () {
                addAccessTokenToAuthHeader(keycloak.token)
                updateUserFromToken()
            })
        }
    }, [isInitialised])

    function login() {
        keycloak.login({
            redirectUri: window.location.origin + '/owner'
        })
    }

    function logout() {
        keycloak.logout({
            redirectUri: window.location.origin
        })
    }


    function register() {
        keycloak.register({
            redirectUri: window.location.origin + '/owner'
        })
    }

    function isAuthenticated() {
        if (keycloak.token) return !isExpired(keycloak.token)
        else return false
    }

    function updateUserFromToken() {
        if (!keycloak.idTokenParsed) return

        const email = keycloak.idTokenParsed.email
        setLoggedInUser({
            email: email,
        })
    }

    if (!isInitialised) {
        return (
            <Center minH="100vh">
                <VStack spacing={4}>
                    <Spinner size="xl" />
                    <Text>Checking permissions...</Text>
                </VStack>
            </Center>
        )
    }

    return (
        <SecurityContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                loggedInUser,
                login,
                register,
                logout,
            }}
        >
            {children}
        </SecurityContext.Provider>
    )
}