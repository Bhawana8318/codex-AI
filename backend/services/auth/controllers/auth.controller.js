

// Import Firebase authentication to verify the user's ID token.
import { getAuth } from "firebase-admin/auth"

// Import the initialized Firebase Admin app.
import { app } from "../config/firebase.js"

// Import the User model to interact with MongoDB.
import User from "../models/user.model.js"

// Import createConnection from Mongoose (not used in this code).
import { createConnection } from "mongoose"

// Import Redis to store session data.
import redis from "../../../shared/redis/redis.js"


// ==================== LOGIN ====================

export const login = async (req, res) => {
    try {
        // Get the Firebase token sent by the frontend.
        const { token } = req.body

        // Verify the token and extract the user's Firebase information.
        const decoded = await getAuth(app).verifyIdToken(token)

        // Check whether this Firebase user already exists in MongoDB.
        let user = await User.findOne({
            firebaseUid: decoded.uid
        })

        // If the user does not exist, create a new user.
        if (!user) {
            user = await User.create({
                firebaseUid: decoded.uid, // Unique Firebase user ID.
                name: decoded.name,       // User's name.
                email: decoded.email,     // User's email.
                avatar: decoded.picture   // Profile picture URL.
            })
        }

        // Generate a unique ID for this login session.
        const sessionId = crypto.randomUUID() 
        
        // Store the session ID against the user's MongoDB ID in Redis.
        // EX means the key expires after the specified number of seconds.
        await redis.set(
            `user-session-${user?._id}`,
            sessionId,
            "EX",
            7 * 24 * 60 * 60
        )

        // Store the user's session information as a JSON string in Redis.
        await redis.set(`session-${sessionId}`, JSON.stringify({
            userId: user._id,                 // MongoDB user ID.
            name: user.name,                  // User's name.
            email: user.email,                // User's email.
            avatar: user.avatar,              // Profile picture.
            plan: user.plan,                  // Subscription plan.
            credits: user.credits,             // Available credits.
            totalCredits: user.totalCredits,   // Total accumulated credits.
            planExpiresAt: user.planExpiresAt  // Plan expiry date.
        }), "EX", 7 * 24 * 60 * 60)

        // Send the session ID to the browser using a cookie.
        res.cookie("session", sessionId, {
            httpOnly: true, // Prevent JavaScript from reading the cookie.
            secure: false,  // Use HTTPS and true in production.
            sameSite: "strict", // Restrict cross-site cookie requests.
            maxAge: 7 * 24 * 60 * 60 * 1000 // Cookie expires after 7 days.
        })

        // Return success and the user information to the frontend.
        return res.status(200).json(user)

    } catch (error) {
        // Return an error if login fails.
        returres.status(500).json({ message: `login error ${error}` })
    }
}


// ==================== LOGOUT ====================

export const logOut = async (req, res) => {
    try {
        // Read the session ID from the browser's cookie.
        const sessionId = req.cookies?.session

        // Delete the session data stored in Redis.
        await redis.del(`session-${sessionId}`)

        // Remove the session cookie from the browser.
        res.clearCookie("session")

        // Return a successful logout response.
        return res.status(200).json({ message: "logout successfully" })

    } catch (error) {
        // Return an error if logout fails.
        return res.status(500).json({ message: `logout error ${error}` })
    }
}


// ==================== UPDATE USER PAYMENT ====================

// export const updateUserPayment = async (req, res) => {
//     try {
//         // Get the plan, credits to add, and user ID from the request.
//         const { plan, credits, userId } = req.body

//         // Find the user in MongoDB using their ID.
//         const user = await User.findById(userId)

//         // If the user does not exist, return a 404 error.
//         if (!user) {
//             return res.status(404).json({ message: "User not found" })
//         }

//         // Update the user's subscription plan.
//         user.plan = plan

//         // Add the purchased credits to the existing balance.
//         user.credits += credits

//         // Update the total accumulated credits.
//         user.totalCredits += credits

//         // Set the plan expiry date to 30 days from now.
//         user.planExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

//         // Save the updated user information in MongoDB.
//         await user.save()

//         // Retrieve the user's session ID from Redis.
//         const sessionId = await redis.get(`user-session-${user?._id}`)

//         // Print the session ID in the terminal for debugging.
//         console.log("sessionId", sessionId)

//         // Update the cached session with the latest user information.
//         await redis.set(`session-${sessionId}`, JSON.stringify({
//             userId: user._id,                 // MongoDB user ID.
//             name: user.name,                  // User's name.
//             email: user.email,                // User's email.
//             avatar: user.avatar,              // Profile picture.
//             plan: user.plan,                  // Updated plan.
//             credits: user.credits,             // Updated credit balance.
//             totalCredits: user.totalCredits,   // Updated total credits.
//             planExpiresAt: user.planExpiresAt  // Updated expiry date.
//         }), "EX", 7 * 24 * 60 * 60)

//         // Tell the frontend the update succeeded.
//         return res.status(200).json({ success: true })

//     } catch (error) {
//         // Return an error if the payment update fails.
//         return res.status(500).json({ message: `update user payment error ${error}` })
//     }
// }


// // ==================== DEDUCT CREDITS ====================

// export const deductCredits = async (req, res) => {
//     try {
//         // Get the user's ID and the AI agent they want to use.
//         const { userId, agent } = req.body

//         // Define the credit cost for each agent.
//         const COST = {
//             chat: 1,    // Chat costs 1 credit.
//             search: 5,  // Search costs 5 credits.
//             coding: 10, // Coding costs 10 credits.
//             pdf: 10,    // PDF processing costs 10 credits.
//             ppt: 10,    // Presentation generation costs 10 credits.
//             vision: 10  // Vision processing costs 10 credits.
//         };

//         // Find the user in MongoDB.
//         const user = await User.findById(userId)

//         // If the user does not exist, return an error.
//         if (!user) {
//             return res.status(400).json({ message: "user not found" })
//         }

//         // Get the cost for this agent.
//         // If the agent is not listed, default to 1 credit.
//         const requiredCredits = COST[agent] || 1

//         // Check whether the user has enough credits.
//         if (user.credits < requiredCredits) {
//             return res.status(400).json({ message: "Not enough credits." })
//         }

//         // Subtract the required credits from the user's balance.
//         user.credits -= requiredCredits

//         // Save the updated balance in MongoDB.
//         await user.save()

//         // Get the user's session ID from Redis.
//         const sessionId = await redis.get(`user-session-${user?._id}`)

//         // Print the session ID for debugging.
//         console.log("sessionId", sessionId)

//         // Update the cached session with the remaining credits.
//         await redis.set(`session-${sessionId}`, JSON.stringify({
//             userId: user._id,                 // MongoDB user ID.
//             name: user.name,                  // User's name.
//             email: user.email,                // User's email.
//             avatar: user.avatar,              // Profile picture.
//             plan: user.plan,                  // Current subscription plan.
//             credits: user.credits,             // Remaining credits.
//             totalCredits: user.totalCredits,   // Total accumulated credits.
//             planExpiresAt: user.planExpiresAt  // Plan expiry date.
//         }), "EX", 7 * 24 * 60 * 60)

//         // Return success and the remaining credit balance.
//         return res.status(200).json({
//             success: true,
//             credits: user.credits
//         })

//     } catch (error) {
//         // Return an error if credit deduction fails.
//         return res.status(500).json({ message: `deduct credits error ${error}` })
//     }
// }