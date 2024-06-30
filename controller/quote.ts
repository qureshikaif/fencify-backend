import express from "express";
import * as model from "../model/quote";

// Create a new quote
export const createQuote = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const result = await model.createQuote(req.body);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Get all quotes
export const getAllQuote = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const result = await model.getAllQuote();
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Get a specific quote
export const getQuote = async (req: express.Request, res: express.Response) => {
  try {
    const id = parseInt(req.params.id);
    const result = await model.getQuote(id);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};

// Update quote status
export const updateQuote = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const id = parseInt(req.params.id);
    const result = await model.updateQuote(req.body, id);
    res.status(200).json({ status: "Success", result });
  } catch (error) {
    res.status(500).json({ status: "Error", message: "Server error occured" });
  }
};
