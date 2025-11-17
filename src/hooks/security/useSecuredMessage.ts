import {useQuery} from '@tanstack/react-query'
import {getSecuredMessage} from "../../services/security/api.ts"


export function useSecuredMessage() {
    const {isLoading, isError, data: message} = useQuery({queryKey: ['message'], queryFn: () => getSecuredMessage()})
    return {
        isLoading,
        isError,
        message,
    }
}


