import express from "express";
import cors from "cors";
import { pool } from "./db";
import tenant from "./route/tenant";
import user from "./route/user";
import quote from "./route/quote";
import billing from "./route/billing";
const app = express();
const port = 8080;
app.use(cors());
app.use(express.json());

app.get("/", (req: express.Request, res: express.Response) => {
  const result = pool.query("SELECT * FROM users");
  res.json({ result });
});

app.use("/api/", tenant);
app.use("/api/", user);
app.use("/api/", quote);
app.use("/api/", billing);

app.listen(port, () => {
  console.log(`Server started at PORT: ${port}`);
});
