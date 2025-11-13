import { config } from "dotenv";
import { validateEnv } from "./schema";

export function loadEnv() {
  config();
  validateEnv();
}
