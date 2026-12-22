import axios from 'axios'

const API_BASE = '/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const movieApi = {
  getAll: (page = 0, size = 100, sortBy = 'movieId', direction = 'asc') => 
    api.get(`/movies?page=${page}&size=${size}&sortBy=${sortBy}&direction=${direction}`),
  getById: (id) => api.get(`/movies/search/movie-id/${id}`),
  searchByName: (name) => api.get(`/movies/search/movie-name/${name}`),
  searchByType: (type) => api.get(`/movies/search/movie-type/${type}`),
  searchByStatus: (status) => api.get(`/movies/search/status/${status}`),
  create: (formData) => api.post('/movies', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, formData) => api.put(`/movies/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => api.delete(`/movies/${id}`)
}

export const showApi = {
  getAll: (page = 0, size = 100, sortBy = 'showId', direction = 'asc') => 
    api.get(`/shows?page=${page}&size=${size}&sortBy=${sortBy}&direction=${direction}`),
  getById: (id) => api.get(`/shows/search/show-id/${id}`),
  getByMovieId: (movieId) => api.get(`/shows/search/movie-id/${movieId}`),
  create: (data) => api.post('/shows', data),
  update: (id, data) => api.put(`/shows/${id}`, data),
  delete: (id) => api.delete(`/shows/${id}`)
}

export const bookingApi = {
  getAll: (page = 0, size = 100, sortBy = 'bookingId', direction = 'asc') => 
    api.get(`/bookings?page=${page}&size=${size}&sortBy=${sortBy}&direction=${direction}`),
  getById: (id) => api.get(`/bookings/search/booking-id/${id}`),
  getByCustomerName: (name) => api.get(`/bookings/search/customer-name/${name}`),
  getByShowId: (showId) => api.get(`/bookings/search/show-id/${showId}`),
  create: (data) => api.post('/bookings', data),
  update: (id, data) => api.put(`/bookings/${id}`, data),
  delete: (id) => api.delete(`/bookings/${id}`),
  checkBooking: (data) => api.post('/bookings/check', data),
  getQRCode: (id) => `${API_BASE}/bookings/qr/${id}`
}

export const seatApi = {
  getAll: (page = 0, size = 100) => api.get(`/seats?page=${page}&size=${size}`),
  getById: (id) => api.get(`/seats/search/seat-id/${id}`),
  getBySeatCode: (code) => api.get(`/seats/search/seat-code/${code}`),
  getBySeatTypeId: (typeId) => api.get(`/seats/search/seat-type-id/${typeId}`),
  create: (data) => api.post('/seats', data),
  update: (id, data) => api.put(`/seats/${id}`, data),
  delete: (id) => api.delete(`/seats/${id}`)
}

export const seatTypeApi = {
  getAll: (page = 0, size = 100) => api.get(`/seat-types?page=${page}&size=${size}`),
  getById: (id) => api.get(`/seat-types/search/seat-type-id/${id}`),
  getByName: (name) => api.get(`/seat-types/search/seat-type-name/${name}`),
  create: (data) => api.post('/seat-types', data),
  update: (id, data) => api.put(`/seat-types/${id}`, data),
  delete: (id) => api.delete(`/seat-types/${id}`)
}

export default api
