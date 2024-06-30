import express from "express";
import * as controller from "../controller/quote";
const quote = express.Router();

quote.post("/quotes", controller.createQuote);
quote.get("/quotes", controller.getAllQuote);
quote.get("/quotes/:id", controller.getQuote);
quote.put("/quotes/:id", controller.updateQuote);

export default quote;
