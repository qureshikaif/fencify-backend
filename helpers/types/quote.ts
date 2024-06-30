export type Quote = {
  quote_id: number;
  tenant_id: number;
  customer_name: string;
  customer_email: string;
  customer_zip_code: string;
  customer_phone: string;
  timeline: string;
  fence_configuration_code: string;
  browser_details: string;
  time_of_submission: Date;
};
