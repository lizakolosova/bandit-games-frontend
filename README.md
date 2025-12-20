Authentication Flow:
1. App Starts:
   main.tsx loads → creates Keycloak instance → calls setKeycloakInstance(keycloak)
   This stores a reference to the Keycloak object in api.ts
2. User Not Logged In:
   User visits /friends → ProtectedRoute checks keycloak.authenticated
   → false → redirects to landing page
3. User Logs In:
   User clicks login → Keycloak popup → user enters credentials
   → Keycloak returns JWT token → token stored in keycloak.token
4. Making API Calls (Logged In):
   getFriends() called
   → getApiClient() called
   → Gets keycloak.token from stored instance
   → axios interceptor adds "Authorization: Bearer <token>" header
   → Request sent to backend with token
   → Backend validates token → returns data 
5. Making API Calls (Public Endpoint):
   createGame() called (public endpoint)
   → getApiClient() called
   → keycloak.token is undefined (not logged in)
   → No Authorization header added
   → Request sent to backend without token
   → Backend allows it (permitAll) → creates game 
   Key Points:

keycloakInstance = reference to Keycloak object (stored once)
keycloak.token = JWT token (changes when user logs in/out)
Interceptor = automatically adds token to every request if available
Works for both public (no token) and protected (with token) endpoints

