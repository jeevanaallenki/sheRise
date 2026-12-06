import api from './api'

export async function checkBackendHealth() {
  try {
    const response = await api.get('/health')
    return {
      ok: true,
      data: response.data,
    }
  } catch (error) {
    return {
      ok: false,
      error: error.message || 'Backend request failed',
    }
  }
}

export async function checkDatabaseHealth() {
  try {
    const response = await api.get('/health/db')
    return {
      ok: true,
      data: response.data,
    }
  } catch (error) {
    const status = error.response?.status
    return {
      ok: false,
      error:
        status === 503
          ? 'Database unavailable'
          : error.message || 'Database health check failed',
    }
  }
}
