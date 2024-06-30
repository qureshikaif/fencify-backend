export const createBilling =
  "INSERT INTO billing (stripe_customer_id, plan_id, plan_name, plan_price,billing_cycle,payment_method) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *";
export const getBilling = "SELECT * FROM billing WHERE tenant_id = $1";
export const updateBilling =
  "UPDATE billing SET stripe_customer_id = $1, plan_id = $2, plan_name = $3,plan_price = $4,billing_cycle = $5,payment_method = $6 WHERE billing_id = $7 RETURNING *";
