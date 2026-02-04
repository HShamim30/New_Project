import { TaskModel } from '../../../infrastructure/db/models/task.js';

export const listTasks = async (req, res, next) => {
  try {
    const tasks = await TaskModel.find({ userId: req.user?.id }).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const task = await TaskModel.create({ ...req.body, userId: req.user?.id });
    res.status(201).json({ task });
  } catch (error) {
    next(error);
  }
};
