export const createTenant =
  "INSERT INTO tenants (company_name, company_email, phone, address, timezone, logo) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *";
export const getTenant = "SELECT * FROM tenants WHERE tenant_id = $1";
export const updateTenant =
  "UPDATE tenants SET company_name = $1, company_email = $2, phone = $3, address = $4, timezone = $5, logo = $6 WHERE tenant_id = $7 RETURNING *";
