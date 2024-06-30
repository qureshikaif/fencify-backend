import { pool } from "../db";
import { Quote } from "../helpers/types/quote";
import * as queries from "../helpers/queries/quote";

// Create a new quote function
export const createQuote = async (quote: Quote) => {
  try {
    const {
      customer_name,
      customer_email,
      customer_zip_code,
      customer_phone,
      timeline,
      fence_configuration_code,
      browser_details,
    } = quote;
    const result = await pool.query(queries.createQuote, [
      customer_name,
      customer_email,
      customer_zip_code,
      customer_phone,
      timeline,
      fence_configuration_code,
      browser_details,
    ]);
    return result;
  } catch (error) {
    throw error;
  }
};

// Get all quotes function
export const getAllQuote = async () => {
  try {
    const result = await pool.query(queries.getAllQuote);
    return result.rows;
  } catch (error) {
    throw error;
  }
};

// Get a specific quote function
export const getQuote = async (id: number) => {
  try {
    const result = await pool.query(queries.getQuote, [id]);
    return result.rows;
  } catch (error) {
    throw error;
  }
};

// Update a quote function
export const updateQuote = async (quote: Quote, id: number) => {
  try {
    const {
      customer_name,
      customer_email,
      customer_zip_code,
      customer_phone,
      timeline,
      fence_configuration_code,
    } = quote;
    const result = await pool.query(queries.updateQuote, [
      customer_name,
      customer_email,
      customer_zip_code,
      customer_phone,
      timeline,
      fence_configuration_code,
      id,
    ]);
    return result;
  } catch (error) {
    throw error;
  }
};
