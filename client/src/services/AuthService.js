import axios from 'axios';

const BASE_URL = 'https://localhost:7136/api/Auth';

export async function register(userData) {
  const res = await axios.post(`${BASE_URL}/register`, userData);
  return res.data;
}

export async function login(userData) {
  const res = await axios.post(`${BASE_URL}/login`, userData);
  return res;
}
