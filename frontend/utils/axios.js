// Import axios to make HTTP requests from the frontend to the backend.
import axios from "axios";

// Create a customized axios instance with default settings.
const api = axios.create({

    // Set the base URL for all backend API requests.
    // The URL is read from the VITE_SERVER_URL environment variable.
    baseURL: import.meta.env.VITE_SERVER_URL,

    // Allow the browser to send cookies with requests
    // and accept cookies sent back by the server.
    withCredentials: true

})

// Export the axios instance so other files can import and use it.
export default api