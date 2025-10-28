import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export async function purchaseTicket(data) {
  try {
    const res = await axios.post(`${API_URL}/purchase/ticket`, data);
    return res.data; // nên return để gọi từ component khác
  } catch (error) {
    console.error("Error purchasing ticket:", error);
    throw error;
  }
}

export async function getStations() {
  try {
    const res = await axios.get(`${API_URL}/station/stations`);
    return res.data;
  } catch (error) {
    console.error("Error getting stations:", error);
    throw error;
  }
}
