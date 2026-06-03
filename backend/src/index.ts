import express from 'express';
import cors from 'cors';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { z } from 'zod';
import * as schema from './db/schema';
import { desc, eq, sql } from 'drizzle-orm';
import * as dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/typingmaster',
});
const db = drizzle(pool, { schema });

app.get('/api/healthz', (req, res) => {
  res.json({ status: "ok" });
});

app.get('/api/stats', async (req, res) => {
  try {
    const sessions = await db.select().from(schema.typingSessions);
    const progress = await db.select().from(schema.lessonProgress);

    let totalTimeSeconds = 0;
    let totalWpm = 0;
    let bestWpm = 0;
    let accuracySum = 0;

    sessions.forEach(s => {
      totalTimeSeconds += s.duration;
      totalWpm += s.wpm;
      accuracySum += s.accuracy;
      if (s.wpm > bestWpm) bestWpm = s.wpm;
    });

    const avgWpm = sessions.length ? Math.round(totalWpm / sessions.length) : 0;
    const accuracy = sessions.length ? Math.round(accuracySum / sessions.length) : 0;
    const totalPassed = progress.filter(p => p.completed).length;

    res.json({
      avgWpm,
      bestWpm,
      accuracy,
      streak: 0,
      totalPassed,
      totalLessons: progress.length,
      totalTimeSeconds
    });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

app.get('/api/progress', async (req, res) => {
  const data = await db.select().from(schema.lessonProgress);
  res.json(data);
});

const progressSchema = z.object({
  courseId: z.string(),
  lessonId: z.string(),
  wpm: z.number(),
  accuracy: z.number(),
  completed: z.boolean(),
});
app.post('/api/progress', async (req, res) => {
  try {
    const data = progressSchema.parse(req.body);
    const existing = await db.select().from(schema.lessonProgress).where(
      sql`${schema.lessonProgress.courseId} = ${data.courseId} AND ${schema.lessonProgress.lessonId} = ${data.lessonId}`
    );
    if (existing.length > 0) {
      await db.update(schema.lessonProgress).set({
        wpm: data.wpm,
        accuracy: data.accuracy,
        completed: data.completed,
        attempts: (existing[0].attempts || 0) + 1,
        bestWpm: Math.max(existing[0].bestWpm || 0, data.wpm),
        completedAt: new Date()
      }).where(eq(schema.lessonProgress.id, existing[0].id));
    } else {
      await db.insert(schema.lessonProgress).values({
        ...data,
        attempts: 1,
        bestWpm: data.wpm,
        completedAt: new Date()
      });
    }
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: String(err) });
  }
});

app.get('/api/sessions', async (req, res) => {
  const data = await db.select().from(schema.typingSessions).orderBy(desc(schema.typingSessions.createdAt)).limit(50);
  res.json(data);
});

const sessionSchema = z.object({
  wpm: z.number(),
  accuracy: z.number(),
  duration: z.number(),
  charsTyped: z.number(),
  errors: z.number()
});
app.post('/api/sessions', async (req, res) => {
  try {
    const data = sessionSchema.parse(req.body);
    await db.insert(schema.typingSessions).values(data);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: String(err) });
  }
});

app.get('/api/heatmap', async (req, res) => {
  const data = await db.select().from(schema.keyErrors);
  res.json(data);
});

const heatmapSchema = z.object({
  errors: z.record(z.number())
});
app.post('/api/heatmap', async (req, res) => {
  try {
    const { errors } = heatmapSchema.parse(req.body);
    for (const [key, count] of Object.entries(errors)) {
      const existing = await db.select().from(schema.keyErrors).where(eq(schema.keyErrors.key, key));
      if (existing.length > 0) {
        await db.update(schema.keyErrors).set({
          errorCount: (existing[0].errorCount || 0) + count,
          updatedAt: new Date()
        }).where(eq(schema.keyErrors.id, existing[0].id));
      } else {
        await db.insert(schema.keyErrors).values({
          key,
          errorCount: count
        });
      }
    }
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: String(err) });
  }
});

app.get('/api/achievements', async (req, res) => {
  const data = await db.select().from(schema.achievements);
  res.json(data.map(a => a.achievementId));
});

const achievementSchema = z.object({
  achievementId: z.string()
});
app.post('/api/achievements', async (req, res) => {
  try {
    const { achievementId } = achievementSchema.parse(req.body);
    const existing = await db.select().from(schema.achievements).where(eq(schema.achievements.achievementId, achievementId));
    if (existing.length === 0) {
      await db.insert(schema.achievements).values({ achievementId });
    }
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: String(err) });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
