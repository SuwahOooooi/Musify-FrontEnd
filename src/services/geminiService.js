import axios from 'axios';

const BACKEND_URL = 'https://musify-backend-api.onrender.com/api/v1'; 

export const getSongMeaning = async (title, artist) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/ai/insight`, { title, artist });
    return response.data.insight;
  } catch (error) {
    console.error("AI Fetch Error:", error);
    return "AI unavailable.";
  }
};