import express from "express";
import * as controller from "../controller/billing";
const billing = express.Router();

billing.post("/billing", controller.createBilling);
billing.get("/billing", controller.getBilling);
billing.put("/billing/:id", controller.updateBilling);
billing.post("/billing/process", controller.createBillingStripe);

export default billing;
