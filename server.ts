import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import {
  testMSSQLConnection,
  executeMSSQLQuery,
  syncLocalDataToMSSQL,
  getMSSQLAuditLogs,
  getMSSQLSchemaScript,
  getDefaultMSSQLConfig,
  MSSQLConfig
} from "./src/server/mssqlConnector.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser middleware
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));

  // =========================================================================
  // API ROUTES (MUST COME BEFORE VITE MIDDLEWARE)
  // =========================================================================

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "ADC Energy Systems - MS SQL 2019 Connector API",
      timestamp: new Date().toISOString()
    });
  });

  // Get Default MS SQL Configuration
  app.get("/api/mssql/config", (_req, res) => {
    const config = getDefaultMSSQLConfig();
    // Hide real password in GET response for security
    res.json({
      ...config,
      password: config.password ? "••••••••••••" : ""
    });
  });

  // Test Connection to Microsoft SQL Server 2019
  app.post("/api/mssql/test-connection", async (req, res) => {
    try {
      const config: MSSQLConfig = {
        ...getDefaultMSSQLConfig(),
        ...req.body
      };
      const result = await testMSSQLConnection(config);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: `MS SQL Connection test failed: ${error.message}`,
        timestamp: new Date().toISOString()
      });
    }
  });

  // Execute T-SQL Query against MS SQL 2019
  app.post("/api/mssql/query", async (req, res) => {
    try {
      const { query, config } = req.body;
      if (!query) {
        return res.status(400).json({ success: false, message: "Query text is required." });
      }
      const result = await executeMSSQLQuery(query, config);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: `T-SQL Execution Error: ${error.message}`
      });
    }
  });

  // Sync Local Application Data to MS SQL 2019 Database
  app.post("/api/mssql/sync-data", async (req, res) => {
    try {
      const { payload, config } = req.body;
      const result = await syncLocalDataToMSSQL(payload || {}, config);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: `Synchronization Error: ${error.message}`
      });
    }
  });

  // Download / Fetch T-SQL Schema Script
  app.get("/api/mssql/schema-script", (_req, res) => {
    try {
      const script = getMSSQLSchemaScript();
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Content-Disposition", "attachment; filename=adc_mssql_2019_schema.sql");
      res.send(script);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  });

  // Get Sync Audit Logs
  app.get("/api/mssql/audit-logs", (_req, res) => {
    try {
      const logs = getMSSQLAuditLogs();
      res.json({ success: true, logs });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  });

  // =========================================================================
  // VITE / STATIC SERVING MIDDLEWARE
  // =========================================================================

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ADC Energy Systems] MS SQL 2019 Connector Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
