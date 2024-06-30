export const createUser =
  "INSERT INTO users (first_name, last_name, email, phone, password_hash) VALUES ($1, $2, $3, $4, $5) RETURNING *";
export const loginUser = "SELECT * FROM users WHERE email = $1";
export const getUser = "SELECT * FROM users";
export const updateUser =
  "UPDATE users SET first_name = $1, last_name = $2, email = $3, phone = $4 WHERE user_id = $5 RETURNING *";
