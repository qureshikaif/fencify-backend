import { pool } from "../db";
import { User } from "../helpers/types/user";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as queries from "../helpers/queries/user";
const JWT_KEY = "e89xje2m3M00";

// Create a new user function
export const createUser = async (user: User) => {
  try {
    const { first_name, last_name, email, phone, password_hash } = user;
    const passwordHash = await bcrypt.hash(password_hash, 10);
    const result = await pool.query(queries.createUser, [
      first_name,
      last_name,
      email,
      phone,
      passwordHash,
    ]);
    return result;
  } catch (error) {
    throw error;
  }
};

// Login a user function
export const loginUser = async (user: User) => {
  try {
    const { email, password_hash } = user;
    const result = await pool.query(queries.loginUser, [email]);
    if (result.rows.length > 0) {
      const user = result.rows[0];
      const userId = user.user_id;
      const name = user.first_name + " " + user.last_name;
      const email = user.email;
      const match = await bcrypt.compare(password_hash, user.password_hash);
      if (match) {
        if (!JWT_KEY) throw new Error("JWT secret key not defined");
        const token = jwt.sign({ id: userId }, JWT_KEY, {
          expiresIn: "1h",
        });
        return { flag: 200, token, userId, name, email };
      } else {
        return { flag: 401 };
      }
    } else {
      return { flag: 404 };
    }
  } catch (error) {
    throw error;
  }
};

// Get all user function
export const getUser = async () => {
  try {
    const result = await pool.query(queries.getUser);
    return result.rows;
  } catch (error) {
    throw error;
  }
};

// Update a user function
export const updateUser = async (user: User, id: number) => {
  try {
    const { first_name, last_name, email, phone } = user;
    const result = await pool.query(queries.updateUser, [
      first_name,
      last_name,
      email,
      phone,
      id,
    ]);
    return result;
  } catch (error) {
    throw error;
  }
};
