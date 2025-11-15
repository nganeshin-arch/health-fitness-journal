import { db } from '../database';
import { Activity, ActivityType } from '../models';
import { randomUUID } from 'crypto';
import { differenceInHours } from 'date-fns';

export class ActivityRepository {
  create(activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Activity {
    const id = randomUUID();
    const now = new Date().toISOString();
    
    const stmt = db.prepare(`
      INSERT INTO activities (
        id, type, duration, intensity, date, notes, 
        calories_burned, distance, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      activity.type,
      activity.duration,
      activity.intensity,
      activity.date.toISOString(),
      activity.notes || null,
      activity.caloriesBurned || null,
      activity.distance || null,
      now,
      now
    );

    return this.findById(id)!;
  }

  update(id: string, updates: Partial<Activity>): Activity {
    const existing = this.findById(id);
    if (!existing) {
      throw new Error(`Activity with id ${id} not found`);
    }

    // Validate 24-hour edit window
    const hoursSinceCreation = differenceInHours(new Date(), existing.createdAt);
    if (hoursSinceCreation > 24) {
      throw new Error('Cannot edit activity older than 24 hours');
    }

    const now = new Date().toISOString();
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.type !== undefined) {
      fields.push('type = ?');
      values.push(updates.type);
    }
    if (updates.duration !== undefined) {
      fields.push('duration = ?');
      values.push(updates.duration);
    }
    if (updates.intensity !== undefined) {
      fields.push('intensity = ?');
      values.push(updates.intensity);
    }
    if (updates.date !== undefined) {
      fields.push('date = ?');
      values.push(updates.date.toISOString());
    }
    if (updates.notes !== undefined) {
      fields.push('notes = ?');
      values.push(updates.notes);
    }
    if (updates.caloriesBurned !== undefined) {
      fields.push('calories_burned = ?');
      values.push(updates.caloriesBurned);
    }
    if (updates.distance !== undefined) {
      fields.push('distance = ?');
      values.push(updates.distance);
    }

    fields.push('updated_at = ?');
    values.push(now);
    values.push(id);

    const stmt = db.prepare(`
      UPDATE activities 
      SET ${fields.join(', ')}
      WHERE id = ?
    `);

    stmt.run(...values);
    return this.findById(id)!;
  }

  delete(id: string): boolean {
    const stmt = db.prepare('DELETE FROM activities WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  findById(id: string): Activity | null {
    const stmt = db.prepare('SELECT * FROM activities WHERE id = ?');
    const row = stmt.get(id) as any;
    return row ? this.mapRowToActivity(row) : null;
  }

  findAll(): Activity[] {
    const stmt = db.prepare('SELECT * FROM activities ORDER BY date DESC');
    const rows = stmt.all() as any[];
    return rows.map(row => this.mapRowToActivity(row));
  }

  findByDateRange(startDate: Date, endDate: Date): Activity[] {
    const stmt = db.prepare(`
      SELECT * FROM activities 
      WHERE date >= ? AND date <= ?
      ORDER BY date DESC
    `);
    const rows = stmt.all(startDate.toISOString(), endDate.toISOString()) as any[];
    return rows.map(row => this.mapRowToActivity(row));
  }

  findByType(type: ActivityType): Activity[] {
    const stmt = db.prepare('SELECT * FROM activities WHERE type = ? ORDER BY date DESC');
    const rows = stmt.all(type) as any[];
    return rows.map(row => this.mapRowToActivity(row));
  }

  private mapRowToActivity(row: any): Activity {
    return {
      id: row.id,
      type: row.type as ActivityType,
      duration: row.duration,
      intensity: row.intensity,
      date: new Date(row.date),
      notes: row.notes,
      caloriesBurned: row.calories_burned,
      distance: row.distance,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at)
    };
  }
}
