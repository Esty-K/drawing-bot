import axios from 'axios';

const BASE_URL = 'https://localhost:7136/api/Drawings';

export async function saveDrawing(drawingData) {
  const res = await axios.post(BASE_URL, drawingData);
  return res;
}

export async function getDrawingCommandsById(id) {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
}

export async function getDrawingsByUserId(userId) {
  const res = await axios.get(`${BASE_URL}/user/${userId}`);
  return res.data;
}
