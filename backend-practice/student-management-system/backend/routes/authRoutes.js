import express from 'express'
const router = express.Router();
import {register,login, logout} from '../controllers/authController.js';
import {registerValidator, loginValidator}  from '../validators/authValidator.js';

router.post('/register', registerValidator, register)
router.post('/login', loginValidator, login)
router.post('/logout', logout)

export default router;  