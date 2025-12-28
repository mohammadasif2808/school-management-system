import axios from 'axios'
import mockApi from '../mocks/mockApi'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

const api = useMock
  ? mockApi
  : axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
      headers: {
        'Content-Type': 'application/json'
      }
    })

export default api
