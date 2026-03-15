import express from 'express';
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  softDeleteUser,
  enableUser,
  disableUser,
} from '../controllers/UserController.js';

const router = express.Router();

// Additional actions
router.post('/enable', enableUser);
router.post('/disable', disableUser);

// CRUD
router.post('/', createUser);
router.get('/', getUsers);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.delete('/:id', softDeleteUser);

export default router;
