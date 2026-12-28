// import axios from 'axios';

// // Base URLs for your microservices
// const QUERY_SERVICE_URL = 'http://localhost:8083/api/analytics';
// const INGESTION_SERVICE_URL = 'http://localhost:8081/api/logs';

// export const fetchAnalytics = async () => {
//   const response = await axios.get(`${QUERY_SERVICE_URL}/dashboard`);
//   return response.data;
// };

// export const sendTestLog = async (rawText) => {
//   const response = await axios.post(INGESTION_SERVICE_URL, { rawText });
//   return response.data;
// };

import axios from 'axios';

// LIVE HARDCODED URLS (Guaranteed to work, bypassing Vercel env vars)
const QUERY_SERVICE_URL = 'https://log-query-service.onrender.com/api/analytics';
const INGESTION_SERVICE_URL = 'https://log-ingestion-service-du1c.onrender.com/api/logs';

export const fetchAnalytics = async () => {
  const response = await axios.get(`${QUERY_SERVICE_URL}/dashboard`);
  return response.data;
};

export const sendTestLog = async (rawText) => {
  const response = await axios.post(INGESTION_SERVICE_URL, { rawText });
  return response.data;
};