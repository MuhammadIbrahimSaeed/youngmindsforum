import { eq, asc, desc } from "drizzle-orm";
import { db } from "./db";
import {
  type User, type InsertUser,
  type Program, type InsertProgram,
  type Event, type InsertEvent,
  type Partner, type InsertPartner,
  type TeamMember, type InsertTeamMember,
  type ImpactStat, type InsertImpactStat,
  type FormSubmission, type InsertFormSubmission,
  users, programs, events, partners, teamMembers, impactStats, formSubmissions,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getPrograms(): Promise<Program[]>;
  getProgramById(id: number): Promise<Program | undefined>;
  createProgram(program: InsertProgram): Promise<Program>;
  updateProgram(id: number, program: Partial<InsertProgram>): Promise<Program | undefined>;
  deleteProgram(id: number): Promise<void>;
  reorderPrograms(ids: number[]): Promise<void>;

  getEvents(): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: number, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: number): Promise<void>;
  reorderEvents(ids: number[]): Promise<void>;

  getPartners(): Promise<Partner[]>;
  createPartner(partner: InsertPartner): Promise<Partner>;
  updatePartner(id: number, partner: Partial<InsertPartner>): Promise<Partner | undefined>;
  deletePartner(id: number): Promise<void>;
  reorderPartners(ids: number[]): Promise<void>;

  getTeamMembers(): Promise<TeamMember[]>;
  createTeamMember(member: InsertTeamMember): Promise<TeamMember>;
  updateTeamMember(id: number, member: Partial<InsertTeamMember>): Promise<TeamMember | undefined>;
  deleteTeamMember(id: number): Promise<void>;
  reorderTeamMembers(ids: number[]): Promise<void>;

  getImpactStats(): Promise<ImpactStat[]>;
  createImpactStat(stat: InsertImpactStat): Promise<ImpactStat>;
  updateImpactStat(id: number, stat: Partial<InsertImpactStat>): Promise<ImpactStat | undefined>;
  deleteImpactStat(id: number): Promise<void>;
  reorderImpactStats(ids: number[]): Promise<void>;

  getFormSubmissions(): Promise<FormSubmission[]>;
  createFormSubmission(submission: InsertFormSubmission): Promise<FormSubmission>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getPrograms(): Promise<Program[]> {
    return db.select().from(programs).orderBy(asc(programs.sortOrder));
  }

  async getProgramById(id: number): Promise<Program | undefined> {
    const result = await db.select().from(programs).where(eq(programs.id, id));
    return result[0];
  }

  async createProgram(program: InsertProgram): Promise<Program> {
    const result = await db.insert(programs).values(program).returning();
    return result[0];
  }

  async updateProgram(id: number, program: Partial<InsertProgram>): Promise<Program | undefined> {
    const result = await db.update(programs).set(program).where(eq(programs.id, id)).returning();
    return result[0];
  }

  async deleteProgram(id: number): Promise<void> {
    await db.delete(programs).where(eq(programs.id, id));
  }

  async reorderPrograms(ids: number[]): Promise<void> {
    await Promise.all(ids.map((id, index) =>
      db.update(programs).set({ sortOrder: index + 1 }).where(eq(programs.id, id))
    ));
  }

  async getEvents(): Promise<Event[]> {
    return db.select().from(events).orderBy(asc(events.sortOrder));
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const result = await db.insert(events).values(event).returning();
    return result[0];
  }

  async updateEvent(id: number, event: Partial<InsertEvent>): Promise<Event | undefined> {
    const result = await db.update(events).set(event).where(eq(events.id, id)).returning();
    return result[0];
  }

  async deleteEvent(id: number): Promise<void> {
    await db.delete(events).where(eq(events.id, id));
  }

  async reorderEvents(ids: number[]): Promise<void> {
    await Promise.all(ids.map((id, index) =>
      db.update(events).set({ sortOrder: index + 1 }).where(eq(events.id, id))
    ));
  }

  async getPartners(): Promise<Partner[]> {
    return db.select().from(partners).orderBy(asc(partners.sortOrder));
  }

  async createPartner(partner: InsertPartner): Promise<Partner> {
    const result = await db.insert(partners).values(partner).returning();
    return result[0];
  }

  async updatePartner(id: number, partner: Partial<InsertPartner>): Promise<Partner | undefined> {
    const result = await db.update(partners).set(partner).where(eq(partners.id, id)).returning();
    return result[0];
  }

  async deletePartner(id: number): Promise<void> {
    await db.delete(partners).where(eq(partners.id, id));
  }

  async reorderPartners(ids: number[]): Promise<void> {
    await Promise.all(ids.map((id, index) =>
      db.update(partners).set({ sortOrder: index + 1 }).where(eq(partners.id, id))
    ));
  }

  async getTeamMembers(): Promise<TeamMember[]> {
    return db.select().from(teamMembers).orderBy(asc(teamMembers.sortOrder));
  }

  async createTeamMember(member: InsertTeamMember): Promise<TeamMember> {
    const result = await db.insert(teamMembers).values(member).returning();
    return result[0];
  }

  async updateTeamMember(id: number, member: Partial<InsertTeamMember>): Promise<TeamMember | undefined> {
    const result = await db.update(teamMembers).set(member).where(eq(teamMembers.id, id)).returning();
    return result[0];
  }

  async deleteTeamMember(id: number): Promise<void> {
    await db.delete(teamMembers).where(eq(teamMembers.id, id));
  }

  async reorderTeamMembers(ids: number[]): Promise<void> {
    await Promise.all(ids.map((id, index) =>
      db.update(teamMembers).set({ sortOrder: index + 1 }).where(eq(teamMembers.id, id))
    ));
  }

  async getImpactStats(): Promise<ImpactStat[]> {
    return db.select().from(impactStats).orderBy(asc(impactStats.sortOrder));
  }

  async createImpactStat(stat: InsertImpactStat): Promise<ImpactStat> {
    const result = await db.insert(impactStats).values(stat).returning();
    return result[0];
  }

  async updateImpactStat(id: number, stat: Partial<InsertImpactStat>): Promise<ImpactStat | undefined> {
    const result = await db.update(impactStats).set(stat).where(eq(impactStats.id, id)).returning();
    return result[0];
  }

  async deleteImpactStat(id: number): Promise<void> {
    await db.delete(impactStats).where(eq(impactStats.id, id));
  }

  async reorderImpactStats(ids: number[]): Promise<void> {
    await Promise.all(ids.map((id, index) =>
      db.update(impactStats).set({ sortOrder: index + 1 }).where(eq(impactStats.id, id))
    ));
  }

  async getFormSubmissions(): Promise<FormSubmission[]> {
    return db.select().from(formSubmissions).orderBy(desc(formSubmissions.id));
  }

  async createFormSubmission(submission: InsertFormSubmission): Promise<FormSubmission> {
    const result = await db.insert(formSubmissions).values(submission).returning();
    return result[0];
  }
}

export const storage = new DbStorage();
