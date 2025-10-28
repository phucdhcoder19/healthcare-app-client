import axios from './axiosInstance';

export const signup = async (fullName, email, password, bio) => {
  return axios.post('api/auth/signup', {fullName, email, password, bio});
};

export const status = async () => {
  return axios.get('api/status');
};

