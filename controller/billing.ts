import express from "express";
import * as model from "../model/billing";

// Create new bill
export const createBilling = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const result = await model.createBilling(req.body);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Get bills for a specific tenant
export const getBilling = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const id = parseInt(req.params.id);
    const result = await model.getBilling(id);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Update bill status
export const updateBilling = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const id = parseInt(req.params.id);
    const result = await model.updateBilling(id);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Create billing with Stripe
export const createBillingStripe = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const result = await model.createBillingStripe();
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};
