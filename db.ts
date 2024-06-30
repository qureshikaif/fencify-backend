import { Pool } from "pg";
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "fencify",
  password: "db123",
  port: 5432,
});

const createTable = async (tableName: string, columns: string) => {
  const result = await pool.query(
    `
          SELECT EXISTS (
              SELECT FROM information_schema.tables
              WHERE table_name = $1
          )
      `,
    [tableName]
  );
  const tableExists = result.rows[0].exists;
  if (!tableExists) {
    await pool.query(`CREATE TABLE ${tableName} (${columns})`);
  }
};

createTable(
  "tenants",
  "tenant_id SERIAL PRIMARY KEY, company_name TEXT NOT NULL, company_email TEXT NOT NULL UNIQUE, phone TEXT NOT NULL, address TEXT NOT NULL, timezone TEXT NOT NULL, logo TEXT"
);

createTable(
  "users",
  "user_id SERIAL PRIMARY KEY, tenant_id INTEGER REFERENCES tenants(tenant_id), first_name TEXT NOT NULL, last_name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, phone TEXT NOT NULL, password_hash TEXT NOT NULL"
);

createTable(
  "quotes",
  "quote_id SERIAL PRIMARY KEY, tenant_id INTEGER REFERENCES tenants(tenant_id), customer_name TEXT NOT NULL, customer_email TEXT NOT NULL UNIQUE, customer_zip_code TEXT NOT NULL, customer_phone TEXT NOT NULL, timeline TEXT NOT NULL, fence_configuration_code TEXT NOT NULL, browser_details TEXT NOT NULL, time_of_submission TIMESTAMP"
);

createTable(
  "billing",
  "billing_id SERIAL PRIMARY KEY, tenant_id INTEGER REFERENCES tenants(tenant_id), stripe_customer_id TEXT NOT NULL UNIQUE, plan_id TEXT NOT NULL UNIQUE, plan_name TEXT NOT NULL UNIQUE, plan_price TEXT NOT NULL UNIQUE, billing_cycle TEXT NOT NULL UNIQUE, payment_method TEXT NOT NULL UNIQUE"
);

export { pool };
