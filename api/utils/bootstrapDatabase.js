import mysql from "mysql2/promise";
import { execSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_MYSQL_PORT = 3306;

export const bootstrapDatabase = async () => {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.warn("DATABASE_URL is not defined. Skipping database bootstrap.");
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(databaseUrl);
  } catch (err) {
    console.error("Failed to parse DATABASE_URL", err);
    throw err;
  }

  const databaseName = parsedUrl.pathname?.replace(/^\//, "");
  if (!databaseName) {
    throw new Error("DATABASE_URL must include a database name.");
  }

  const connectionConfig = {
    host: parsedUrl.hostname || "localhost",
    port: parsedUrl.port ? parseInt(parsedUrl.port, 10) : DEFAULT_MYSQL_PORT,
    user: decodeURIComponent(parsedUrl.username || "root"),
    password: decodeURIComponent(parsedUrl.password || ""),
    multipleStatements: true,
  };

  let connection;
  try {
    connection = await mysql.createConnection(connectionConfig);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${databaseName}\``);
    console.log(`Ensured database "${databaseName}" exists`);
  } catch (err) {
    console.error("Unable to ensure database existence", err);
    throw err;
  } finally {
    if (connection) {
      await connection.end();
    }
  }

  try {
    execSync("npx prisma db push --skip-generate", {
      stdio: "inherit",
      cwd: path.join(__dirname, ".."),
      env: process.env,
    });
  } catch (err) {
    console.error("Failed to synchronize Prisma schema with the database", err);
    throw err;
  }
};
