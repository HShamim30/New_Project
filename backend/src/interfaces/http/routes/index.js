import { Router } from 'express';
import { healthController } from '../controllers/health-controller.js';
import { register, login } from '../controllers/auth-controller.js';
import { listTasks, createTask } from '../controllers/task-controller.js';
import { requireAuth } from '../middlewares/auth.js';

export const router = Router();

router.get('/health', healthController);
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/tasks', requireAuth, listTasks);
router.post('/tasks', requireAuth, createTask);
