import express from 'express'
const router = express.Router();
import register from '../controllers/authController.js';
import registerValidator  from '../validators/authValidator.js';

router.post('/register', registerValidator, register)

export default router;