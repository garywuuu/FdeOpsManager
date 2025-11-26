import { 
  users, 
  customers,
  deliverables,
  workflows,
  pipelines,
  evals,
  type User, 
  type InsertUser,
  type Customer,
  type InsertCustomer,
  type Deliverable,
  type InsertDeliverable,
  type Workflow,
  type InsertWorkflow,
  type Pipeline,
  type InsertPipeline,
  type Eval,
  type InsertEval,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Customers
  getCustomers(): Promise<Customer[]>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  deleteCustomer(id: number): Promise<void>;
  
  // Deliverables
  getDeliverables(): Promise<Deliverable[]>;
  createDeliverable(deliverable: InsertDeliverable): Promise<Deliverable>;
  deleteDeliverable(id: number): Promise<void>;
  
  // Workflows
  getWorkflows(): Promise<Workflow[]>;
  createWorkflow(workflow: InsertWorkflow): Promise<Workflow>;
  deleteWorkflow(id: number): Promise<void>;
  
  // Pipelines
  getPipelines(): Promise<Pipeline[]>;
  createPipeline(pipeline: InsertPipeline): Promise<Pipeline>;
  deletePipeline(id: number): Promise<void>;
  
  // Evals
  getEvals(): Promise<Eval[]>;
  createEval(evalData: InsertEval): Promise<Eval>;
  deleteEval(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }
  
  // Customers
  async getCustomers(): Promise<Customer[]> {
    return await db.select().from(customers).orderBy(desc(customers.createdAt));
  }
  
  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const [newCustomer] = await db
      .insert(customers)
      .values(customer)
      .returning();
    return newCustomer;
  }
  
  async deleteCustomer(id: number): Promise<void> {
    await db.delete(customers).where(eq(customers.id, id));
  }
  
  // Deliverables
  async getDeliverables(): Promise<Deliverable[]> {
    return await db.select().from(deliverables).orderBy(desc(deliverables.createdAt));
  }
  
  async createDeliverable(deliverable: InsertDeliverable): Promise<Deliverable> {
    const [newDeliverable] = await db
      .insert(deliverables)
      .values(deliverable)
      .returning();
    return newDeliverable;
  }
  
  async deleteDeliverable(id: number): Promise<void> {
    await db.delete(deliverables).where(eq(deliverables.id, id));
  }
  
  // Workflows
  async getWorkflows(): Promise<Workflow[]> {
    return await db.select().from(workflows).orderBy(desc(workflows.createdAt));
  }
  
  async createWorkflow(workflow: InsertWorkflow): Promise<Workflow> {
    const [newWorkflow] = await db
      .insert(workflows)
      .values(workflow)
      .returning();
    return newWorkflow;
  }
  
  async deleteWorkflow(id: number): Promise<void> {
    await db.delete(workflows).where(eq(workflows.id, id));
  }
  
  // Pipelines
  async getPipelines(): Promise<Pipeline[]> {
    return await db.select().from(pipelines).orderBy(desc(pipelines.createdAt));
  }
  
  async createPipeline(pipeline: InsertPipeline): Promise<Pipeline> {
    const [newPipeline] = await db
      .insert(pipelines)
      .values(pipeline)
      .returning();
    return newPipeline;
  }
  
  async deletePipeline(id: number): Promise<void> {
    await db.delete(pipelines).where(eq(pipelines.id, id));
  }
  
  // Evals
  async getEvals(): Promise<Eval[]> {
    return await db.select().from(evals).orderBy(desc(evals.createdAt));
  }
  
  async createEval(evalData: InsertEval): Promise<Eval> {
    const [newEval] = await db
      .insert(evals)
      .values(evalData)
      .returning();
    return newEval;
  }
  
  async deleteEval(id: number): Promise<void> {
    await db.delete(evals).where(eq(evals.id, id));
  }
}

export const storage = new DatabaseStorage();
