import axios from 'axios'
import type {SecuredMessage} from "../../model/secured-message.ts"

const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL

export async function getSecuredMessage() {
    const {data} = await axios.get<SecuredMessage>(`${BACKEND_URL}/secured/message`)
    return data
}


