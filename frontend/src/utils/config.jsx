// Backend API address.
// In production (Cloudflare Pages), set the VITE_API_URL environment variable
// to your deployed backend URL, e.g. https://your-backend.onrender.com/
// Locally it falls back to the dev server on port 5000.
const raw = import.meta.env.VITE_API_URL || "http://localhost:5000/";
// Code joins paths like `${BASE_URL}api`, so always end with exactly one "/".
const BASE_URL = raw.endsWith("/") ? raw : raw + "/";
export default BASE_URL;
