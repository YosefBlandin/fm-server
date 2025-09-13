import type { Request, Response } from 'express';
import zod from 'zod';
import { pool } from '../../config/db.js';
import bcrypt from 'bcrypt';

const SignUpSchema = zod.object({
  firstName: zod.string().min(4).max(20),
  lastName: zod.string().min(4).max(20),
  email: zod.email(),
  password: zod.string().min(8).max(16),
});

export const signUpController = async (req: Request, res: Response) => {
  try {
    const parsed = SignUpSchema.parse(req.body);

    const SALT_ROUNDS = 20;

    const salt = await bcrypt.genSalt(SALT_ROUNDS);

    const encryptedPassword = await bcrypt.hash(parsed.password, salt);

    const storeUser = await pool.query(
      `INSERT INTO users (firstName, lastName, email, password) VALUES (${parsed.firstName}, ${parsed.lastName}, ${encryptedPassword})`,
    );

    res
      .status(200)
      .json({ message: 'User signed up successfully', data: parsed });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error' });
  }
};

export const loginController = async (req: Request, res: Response) => {};
