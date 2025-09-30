import axios from 'axios';

const API_KEY = 'YOUR_FRED_API_KEY'; // <-- Replace with your actual FRED API key
const BASE_URL = 'https://api.stlouisfed.org/fred';

export const fetchSeriesData = async (seriesId) => {
  try {
    const response = await axios.get(`${BASE_URL}/series/observations`, {
      params: {
        series_id: seriesId,
        api_key: API_KEY,
        file_type: 'json'
      }
    });
    return response.data.observations;
  } catch (error) {
    console.error('FRED API error:', error);
    return [];
  }
};
