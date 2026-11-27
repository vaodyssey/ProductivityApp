import { CAPSULES_TABLE_NAME } from "@/constants/database";
import { Capsule } from "@/models/capsule";
import * as SQLite from "expo-sqlite";

interface ICapsuleRepository {
  create(capsule: Capsule): Promise<number>;
  getById(id: number): Promise<Capsule | null>;
  getAll(): Promise<Capsule[]>;
  update(capsule: Capsule): Promise<number>;
  delete(id: number): Promise<void>;
}

export default class CapsuleRepository implements ICapsuleRepository {
  private db: SQLite.SQLiteDatabase;
  constructor(db: SQLite.SQLiteDatabase) {
    this.db = db;
  }
  async create(capsule: Capsule): Promise<number> {
    try {
      const result = await this.db.runAsync(
        `INSERT INTO capsules (
          id, description, goodHabitName,
          badAppPackageName, goodImageUrl,
          selectedDays, nextRefreshDate
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        capsule.id,
        capsule.description,
        capsule.goodHabitName,
        capsule.badAppPackageName,
        capsule.goodImageUrl,
        capsule.selectedDays,
        capsule.nextRefreshDate,
      );
      return result.lastInsertRowId;
    } catch (e) {
      console.error("Error creating capsule:", e);
      throw new Error("Failed to create capsule due to a database error.");
    }
  }
  async getById(id: number): Promise<Capsule | null> {
    try {
      const query = `
        SELECT
          id,
          description,
          goodHabitName,
          badAppPackageName,
          goodImageUrl,
          selectedDays,
          nextRefreshDate
        FROM capsules
        WHERE id = ?
      `;
      const result = await this.db.getFirstAsync<Capsule>(query, id);
      return result;
    } catch (e) {
      console.error("Error reading capsule:", e);
      throw new Error("Failed to read capsule due to a database error.");
    }
  }
  async getAll(): Promise<Capsule[]> {
    try {
      const query = `
        SELECT
          id,
          description,
          goodHabitName,
          badAppPackageName,
          goodImageUrl,
          selectedDays,
          nextRefreshDate
        FROM capsules
        ORDER BY id ASC
      `;
      const res = await this.db.getAllAsync<Capsule>(query);
      return res;
    } catch (e) {
      console.error("Error reading all capsules:", e);
      throw new Error("Failed to read capsules due to a database error.");
    }
  }
  async delete(id: number): Promise<void> {
    try {
      await this.db.runAsync("DELETE FROM capsules WHERE id = ?", id);
    } catch (e) {
      console.error("Error deleting capsule:", e);
      throw new Error("Failed to delete capsule due to a database error.");
    }
  }
  async update(capsule: Capsule): Promise<number> {
    try {
      if (!capsule.id) return 0;
      const result = await this.db.runAsync(
        `UPDATE capsules
          SET
            description = ?,
            goodHabitName = ?,
            badAppPackageName = ?,
            goodImageUrl = ?,
            selectedDays = ?,
            nextRefreshDate = ?
          WHERE id = ?`,
        capsule.description,
        capsule.goodHabitName,
        capsule.badAppPackageName,
        capsule.goodImageUrl,
        capsule.selectedDays,
        capsule.nextRefreshDate,
        capsule.id,
      );
      return result.changes;
    } catch (e) {
      console.error("Error updating capsule:", e);
      throw new Error("Failed to update capsule due to a database error.");
    }
  }
  async getLatestId(): Promise<string> {
    const query = `
        SELECT MAX(id) AS latestId
        FROM ${CAPSULES_TABLE_NAME};
      `;

    console.log("[DAL] Executing SQL Query:", query);

    try {
      // MAX() on an empty table returns one row with latestId = null
      const row = await this.db.getFirstAsync<{ latestId: string | null }>(
        query,
      );
      return row?.latestId ?? "";
    } catch (e) {
      console.error("Error retrieving latest completion log id:", e);
      throw new Error(
        "Failed to retrieve latest completion log id due to a database error.",
      );
    }
  }
}
