import { pool } from "../db";
import { Billing } from "../helpers/types/billing";
import * as queries from "../helpers/queries/billing";

// Create a new bill function
export const createBilling = async (billing: Billing) => {
  try {
    const {
      stripe_customer_id,
      plan_id,
      plan_name,
      plan_price,
      billing_cycle,
      payment_method,
    } = billing;
    const result = await pool.query(queries.createBilling, [
      stripe_customer_id,
      plan_id,
      plan_name,
      plan_price,
      billing_cycle,
      payment_method,
    ]);
    return result;
  } catch (error) {
    throw error;
  }
};

// Get bills for a specific tenant function
export const getBilling = async (id: number) => {
  try {
    const result = await pool.query(queries.getBilling, [id]);
    return result;
  } catch (error) {
    throw error;
  }
};

// Update billing function
export const updateBilling = async (id: number) => {
  try {
    const result = await pool.query(queries.updateBilling, [id]);
    return result;
  } catch (error) {
    throw error;
  }
};

export const createBillingStripe = async () => {
  try {
    const result = await pool.query("");
    return result;
  } catch (error) {
    throw error;
  }
};
