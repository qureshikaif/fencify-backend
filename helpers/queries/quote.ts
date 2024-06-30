export const createQuote =
  "INSERT INTO quotes (customer_name, customer_email, customer_zip_code, customer_phone,timeline,fence_configuration_code,browser_details,time_of_submission) VALUES ($1,$2,$3,$4,$5,$6,$7,NOW()) RETURNING *";
export const getAllQuote = "SELECT * FROM quotes WHERE tenant_id = $1";
export const getQuote = "SELECT * FROM quotes WHERE quote_id = $1";
export const updateQuote =
  "UPDATE quotes SET customer_name = $1, customer_email = $2, customer_zip_code = $3, customer_phone = $4,timeline = $5, fence_configuration_code = $6 WHERE quote_id = $7 RETURNING *";
