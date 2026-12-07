import redis from "../../../shared/redis/redis.js"
import { getMessages } from "../utils/getMessages.js"
export const getMemory=async (conversationId)=>{
    const key=`messages-${conversationId}`
    const cached=await redis.get(key)
    if(cached){
        return JSON.parse(cached)
    }
    //if not found in redis, get from chat service and store in redis
    const messages=await getMessages(conversationId)
    await redis.set(key,JSON.stringify(messages),"EX",24*60*60)
    
    //set expiration time of 24 hours for the messages in redis
    return messages
}

//add a new message to the redis
export const addMessage=async (conversationId,role,content)=>{
     const key=`messages-${conversationId}`
     const rawMessages=await redis.get(key)
     const messages=rawMessages?JSON.parse(rawMessages):[]

     // add the new message to the messages array
     messages.push({
        role,content
     })
 // if the number of messages exceeds 20, remove the oldest message
     if(messages.length>20){
        messages.shift()
     }

     await redis.set(key,JSON.stringify(messages))
}
//memmory.js is used to store the messages in redis. It has two functions getMemory and addMessage. getMemory is used to get the messages from redis. If the messages are not found in redis, it will call the getMessages function from chat service to get the messages from the database and store them in redis. addMessage is used to add a new message to the redis. It will also remove the oldest message if the number of messages exceeds 20. 
//through conversationId, we can get the messages of a conversation. The messages are stored in redis with the key messages-conversationId. The messages are stored as an array of objects with role and content. The role can be user or assistant. The content is the message content.