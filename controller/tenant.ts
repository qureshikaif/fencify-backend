import express from "express";
import * as model from "../model/tenant";

// Create a new tenant
export const createTenant = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const result = await model.createTenant(req.body);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Get a specific tenant
export const getTenant = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const id = parseInt(req.params.id);
    const result = await model.getTenant(id);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Update tenant
export const updateTenant = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const id = parseInt(req.params.id);
    const result = await model.updateTenant(req.body, id);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};
