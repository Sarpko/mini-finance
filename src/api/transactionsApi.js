import axios from 'axios';

const API_URL = 'http://localhost:5000/transactions';

export const transactionsApi = {
  getAll: async () => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  create: async (transaction) => {
    const response = await axios.post(API_URL, transaction);
    return response.data;
  },

  update: async (id, transaction) => {
    const response = await axios.put(`${API_URL}/${id}`, transaction);
    return response.data;
  },

  delete: async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  }
};
