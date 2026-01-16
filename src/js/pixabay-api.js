import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '54224807-fc5c1337988bef78842d4988b';

export function getImagesByQuery(query) {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
}
