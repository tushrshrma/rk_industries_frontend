import axios from 'axios';

const BASE_URL = "http://localhost:8000/api";

const fetchData = async (url , method = "get" , data = null) => {

    const token = localStorage.getItem('token');

    const config = {
    method,
    url: BASE_URL + url,
    headers: {
      ...(token && { Authorization: "Bearer " + token }),
    },
    ...(data && { data })
  };

    try {
        const response = await axios(config);
        return response
    } catch (error) {
        console.log(error);
        return error
    }
}

export default fetchData;