import express from 'express';
import { loginController, signUpController } from './controller.js';

let router = express.Router();

router.get('/signup', signUpController);

router.get('/login', loginController);

export default router;
