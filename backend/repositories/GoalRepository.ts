import { db } from '../database';
import { Goal, GoalStatus, GoalType, ActivityType } from '../models';
import { randomUUID } from 'crypto';
import { isFuture } from 'date-fns';

export class GoalRepository {
  create(goal: Omit<Goal, 'id' | 'currentValue' | 'status' | 'createdAt' | 'updatedAt'>): Goal {
    // Validate future date
    if (!isFuture(goal.targetDate)) {
      throw new Error('Target date must be in the future');
    }

    const id = randomUUID();
    const now = new Date().toISOString();
    
    const stmt = db.prepare(`
      INSERT INTO goals (
        id, title, type, target_value, current_value, unit, 
        target_date, status, related_activity_types, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      goal.title,
      goal.type,
      goal.targetValue,
      0, // currentValue starts at 0
      goal.unit,
      goal.targetDate.toISOString(),
      GoalStatus.ACTIVE,
      JSON.stringify(goal.relatedActivityTypes),
      now,
      now
    );

    return this.findById(id)!;
  }

  update(id: string, updates: Partial<Goal>): Goal {
    const existing = this.findById(id);
    if (!existing) {
      throw new Error(`Goal with id ${id} not found`);
    }

    const now = new Date().toISOString();
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.title !== undefined) {
      fields.push('title = ?');
      values.push(updates.title);
    }
    if (updates.type !== undefined) {
      fields.push('type = ?');
      values.push(updates.type);
    }
    if (updates.targetValue !== undefined) {
      fields.push('target_value = ?');
      values.push(updates.targetValue);
    }
    if (updates.currentValue !== undefined) {
      fields.push('current_value = ?');
      values.push(updates.currentValue);
    }
    if (updates.unit !== undefined) {
      fields.push('unit = ?');
      values.push(updates.unit);
    }
    if (updates.targetDate !== undefined) {
      fields.push('target_date = ?');
      values.push(updates.targetDate.toISOString());
    }
    if (updates.status !== undefined) {
      fields.push('status = ?');
      values.push(updates.status);
    }
    if (updates.relatedActivityTypes !== undefined) {
      fields.push('related_activity_types = ?');
      values.push(JSON.stringify(updates.relatedActivityTypes));
    }

    fields.push('updated_at = ?');
    values.push(now);
    values.push(id);

    const stmt = db.prepare(`
      UPDATE goals 
      SET ${fields.join(', ')}
      WHERE id = ?
    `);

    stmt.run(...values);
    return this.findById(id)!;
  }

  delete(id: string): boolean {
    const stmt = db.prepare('DELETE FROM goals WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  findById(id: string): Goal | null {
    const stmt = db.prepare('SELECT * FROM goals WHERE id = ?');
    const row = stmt.get(id) as any;
    return row ? this.mapRowToGoal(row) : null;
  }

  findAll(): Goal[] {
    const stmt = db.prepare('SELECT * FROM goals ORDER BY created_at DESC');
    const rows = stmt.all() as any[];
    return rows.map(row => this.mapRowToGoal(row));
  }

  findByStatus(status: GoalStatus): Goal[] {
    const stmt = db.prepare('SELECT * FROM goals WHERE status = ? ORDER BY created_at DESC');
    const rows = stmt.all(status) as any[];
    return rows.map(row => this.mapRowToGoal(row));
  }

  private mapRowToGoal(row: any): Goal {
    return {
      id: row.id,
      title: row.title,
      type: row.type as GoalType,
      targetValue: row.target_value,
      currentValue: row.current_value,
      unit: row.unit,
      targetDate: new Date(row.target_date),
      status: row.status as GoalStatus,
      relatedActivityTypes: JSON.parse(row.related_activity_types) as ActivityType[],
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at)
    };
  }
}
