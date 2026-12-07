import axios from "axios"
import { graph } from "../graph/graph.js"
import { addMessage } from "../config/memory.js"
import redis from "../../../shared/redis/redis.js"


export const agent=async (req,res,next) => {
    try {
        const {prompt,conversationId,agent}=req.body //we will receive prompt, conversationId and agent type from the user. The agent type can be chat, search, coding, pdfRag or imageAnalyzer. Based on the agent type, we will route the request to the appropriate agent. The agents are executed in parallel, and the results are collected and returned to the user.   
        const file=req.file
        console.log("file",file)
        const userId=req.headers["x-user-id"]
        // axios used to call an api endpoint
        await axios.post(`${process.env.CHAT_SERVICE}/save-message`,{
            conversationId,role:"user",content:prompt
        }) 
        // to call graph.invoke to get the response from the appropriate agent based on the agent type
        const result=await graph.invoke({
            prompt,conversationId,agent,userId,file
        })
        console.log("result",result)
       await addMessage(conversationId,"user",prompt)
        await addMessage(conversationId,"assistant",result.aiResponse)
        await axios.post(`${process.env.CHAT_SERVICE}/save-message`,{
            conversationId,role:"assistant",content:result?.aiResponse,images:result?.images,artifacts:result?.artifacts
        })
        return res.status(200).json({
            answer:result?.aiResponse,
            images:result?.images,
            artifacts:result?.artifacts
        })
       
    } catch (error) {
       next(error)
    }
}