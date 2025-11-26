import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertCustomerSchema,
  insertDeliverableSchema,
  insertWorkflowSchema,
  insertPipelineSchema,
  insertEvalSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Customers
  app.get("/api/customers", async (req, res) => {
    try {
      const customers = await storage.getCustomers();
      res.json(customers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch customers" });
    }
  });

  app.post("/api/customers", async (req, res) => {
    try {
      const data = insertCustomerSchema.parse(req.body);
      const customer = await storage.createCustomer(data);
      res.status(201).json(customer);
    } catch (error) {
      res.status(400).json({ error: "Invalid customer data" });
    }
  });

  app.delete("/api/customers/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteCustomer(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete customer" });
    }
  });

  // Deliverables
  app.get("/api/deliverables", async (req, res) => {
    try {
      const deliverables = await storage.getDeliverables();
      res.json(deliverables);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch deliverables" });
    }
  });

  app.post("/api/deliverables", async (req, res) => {
    try {
      const data = insertDeliverableSchema.parse(req.body);
      const deliverable = await storage.createDeliverable(data);
      res.status(201).json(deliverable);
    } catch (error) {
      res.status(400).json({ error: "Invalid deliverable data" });
    }
  });

  app.delete("/api/deliverables/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteDeliverable(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete deliverable" });
    }
  });

  // Workflows
  app.get("/api/workflows", async (req, res) => {
    try {
      const workflows = await storage.getWorkflows();
      res.json(workflows);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch workflows" });
    }
  });

  app.post("/api/workflows", async (req, res) => {
    try {
      const data = insertWorkflowSchema.parse(req.body);
      const workflow = await storage.createWorkflow(data);
      res.status(201).json(workflow);
    } catch (error) {
      res.status(400).json({ error: "Invalid workflow data" });
    }
  });

  app.delete("/api/workflows/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteWorkflow(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete workflow" });
    }
  });

  // Pipelines
  app.get("/api/pipelines", async (req, res) => {
    try {
      const pipelines = await storage.getPipelines();
      res.json(pipelines);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pipelines" });
    }
  });

  app.post("/api/pipelines", async (req, res) => {
    try {
      const data = insertPipelineSchema.parse(req.body);
      const pipeline = await storage.createPipeline(data);
      res.status(201).json(pipeline);
    } catch (error) {
      res.status(400).json({ error: "Invalid pipeline data" });
    }
  });

  app.delete("/api/pipelines/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deletePipeline(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete pipeline" });
    }
  });

  // Evals
  app.get("/api/evals", async (req, res) => {
    try {
      const evals = await storage.getEvals();
      res.json(evals);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch evals" });
    }
  });

  app.post("/api/evals", async (req, res) => {
    try {
      const data = insertEvalSchema.parse(req.body);
      const evalResult = await storage.createEval(data);
      res.status(201).json(evalResult);
    } catch (error) {
      res.status(400).json({ error: "Invalid eval data" });
    }
  });

  app.delete("/api/evals/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteEval(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete eval" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
