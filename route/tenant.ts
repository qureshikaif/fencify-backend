import express from "express";
import * as controller from "../controller/tenant";
const tenant = express.Router();

tenant.post("/tenants/register", controller.createTenant);
tenant.get("/tenants/:id", controller.getTenant);
tenant.put("/tenants/:id", controller.updateTenant);

export default tenant;
