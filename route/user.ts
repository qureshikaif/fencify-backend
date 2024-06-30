import express from "express";
import * as controller from "../controller/user";
const user = express.Router();

user.post("/users/register", controller.createUser);
user.post("/users/login", controller.loginUser);
user.get("/users/profile", controller.getUser);
user.put("/users/profile", controller.updateUser);

export default user;
