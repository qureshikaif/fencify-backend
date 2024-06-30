export type Billing = {
  billing_id: number;
  tenant_id: number;
  stripe_customer_id: string;
  plan_id: string;
  plan_name: string;
  plan_price: string;
  billing_cycle: string;
  payment_method: string;
};
