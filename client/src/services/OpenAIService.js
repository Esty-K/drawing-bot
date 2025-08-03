import axios from 'axios';

const BASE_URL = 'https://localhost:7136/api/OpenAI';

export async function generateDrawing(prompt, existingCommands) {
  const res = await axios.post(`${BASE_URL}/generate`, {
    prompt,
    existingCommands
  });
  return res.data;
}
