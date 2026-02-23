import { dummy, type InsertDummy, type Dummy } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  getDummies(): Promise<Dummy[]>;
}

export class DatabaseStorage implements IStorage {
  async getDummies(): Promise<Dummy[]> {
    return await db.select().from(dummy);
  }
}

export const storage = new DatabaseStorage();
