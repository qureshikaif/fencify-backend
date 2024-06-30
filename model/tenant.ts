import { pool } from "../db";
import { Tenant } from "../helpers/types/tenant";
import * as queries from "../helpers/queries/tenant";

// Create a new tenant function
export const createTenant = async (tenant: Tenant) => {
  try {
    const { company_name, company_email, phone, address, timezone, logo } =
      tenant;
    const result = await pool.query(queries.createTenant, [
      company_name,
      company_email,
      phone,
      address,
      timezone,
      logo,
    ]);
    return result;
  } catch (error) {
    throw error;
  }
};

// Get a specific tenant function
export const getTenant = async (id: number) => {
  try {
    const result = await pool.query(queries.getTenant, [id]);
    return result.rows;
  } catch (error) {
    throw error;
  }
};

// Update a tenant function
export const updateTenant = async (tenant: Tenant, id: number) => {
  try {
    const { company_name, company_email, phone, address, timezone, logo } =
      tenant;
    const result = await pool.query(queries.updateTenant, [
      company_name,
      company_email,
      phone,
      address,
      timezone,
      logo,
      id,
    ]);
    return result;
  } catch (error) {
    throw error;
  }
};
