import express from "express";
import * as model from "../model/user";

// Create a new user
export const createUser = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const result = await model.createUser(req.body);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Login a user
export const loginUser = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const result = await model.loginUser(req.body);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Get all users
export const getUser = async (req: express.Request, res: express.Response) => {
  try {
    const result = await model.getUser();
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Update a user
export const updateUser = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const id = parseInt(req.params.id);
    const result = await model.updateUser(req.body, id);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};
