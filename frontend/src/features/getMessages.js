
import api from '../../utils/axios'

async function getMessages(id) {
try {
    const {data}=await api.get(`/api/chat/get-messages/${id}`)
    console.log(data)
    return data
} catch (error) {
    console.log(error)
    return [] //empty array in case of error to avoid breaking the application
}
}

export default getMessages
