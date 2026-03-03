import * as healthService from '../services/health.service.js';
import { successResponse } from '../utils/response.util.js';

export const getHealth = async (req, res, next) => {
  try {
    const health = await healthService.checkHealth();
    successResponse(res, health);
  } catch (error) {
    next(error);
  }
};
