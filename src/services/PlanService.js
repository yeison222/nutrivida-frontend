import api from './api';

// Endpoints de planes del backend Spring Boot (el token JWT lo agrega api.js)
const BASE_URL = '/planes';

class PlanService {
  getAllPlanes() {
    return api.get(BASE_URL);
  }

  getPlanById(id) {
    return api.get(`${BASE_URL}/${id}`);
  }

  createPlan(plan) {
    return api.post(BASE_URL, plan);
  }

  updatePlan(id, plan) {
    return api.put(`${BASE_URL}/${id}`, plan);
  }

  deletePlan(id) {
    return api.delete(`${BASE_URL}/${id}`);
  }
}

export default new PlanService();
