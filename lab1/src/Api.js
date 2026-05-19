import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    console.log(`[Request] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('[Request Error]', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log(`[Response] ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('[Response Error]', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

export const getIncidents = async () => {
  try {
    const response = await api({
      method: 'get',
      url: '/incidents',
    });
    return response;
  } catch (error) {
    console.error('GET /incidents failed:', error);
    throw error;
  }
};

export const getIncident = async (id) => {
  try {
    const response = await api({
      method: 'get',
      url: `/incidents/${id}`,
    });
    return response;
  } catch (error) {
    console.error(`GET /incidents/${id} failed:`, error);
    throw error;
  }
};

export const addIncident = async (incident) => {
  try {
    const response = await api({
      method: 'post',
      url: '/incidents',
      data: incident,
    });
    return response;
  } catch (error) {
    console.error('POST /incidents failed:', error);
    throw error;
  }
};

export const updateIncident = async (id, incident) => {
  try {
    const response = await api({
      method: 'put',
      url: `/incidents/${id}`,
      data: incident,
    });
    return response;
  } catch (error) {
    console.error(`PUT /incidents/${id} failed:`, error);
    throw error;
  }
};

export const deleteIncident = async (id) => {
  try {
    const response = await api({
      method: 'delete',
      url: `/incidents/${id}`,
    });
    return response;
  } catch (error) {
    console.error(`DELETE /incidents/${id} failed:`, error);
    throw error;
  }
};
