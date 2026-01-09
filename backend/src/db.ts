import { Pool } from "pg";

const pool = new Pool({
  user: "postgres",
  host: "postgres",   // 👈 Docker service name
  database: "twitter",
  password: "Rushidb@123",
  port: 5432,
});

pool.query("SELECT 1")
  .then(() => console.log("Database connected"))
  .catch(err => console.error("DB connection error:", err.message));

export { pool };
