import * as SQLite from 'expo-sqlite';

export type TaskStatus = 'pending' | 'done';
export type Task = { id: number; title: string; status: TaskStatus };
const databaseName = 'friday015.db';
let database: Promise<SQLite.SQLiteDatabase> | undefined;

async function db(): Promise<SQLite.SQLiteDatabase> {
  if (!database) {
    database = SQLite.openDatabaseAsync(databaseName).then(async (connection) => {
      await connection.execAsync('CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, status TEXT NOT NULL CHECK(status IN (\'pending\', \'done\')));');
      return connection;
    }).catch((error: unknown) => { database = undefined; throw error; });
  }
  return database;
}

export function validateTitle(value: string): string {
  const title = value.trim();
  if (title.length < 3 || title.length > 80) throw new Error('Informe uma tarefa entre 3 e 80 caracteres.');
  return title;
}

export async function listTasks(status?: TaskStatus): Promise<Task[]> {
  const connection = await db();
  if (status) return connection.getAllAsync<Task>('SELECT id, title, status FROM tasks WHERE status = ? ORDER BY id DESC', status);
  return connection.getAllAsync<Task>('SELECT id, title, status FROM tasks ORDER BY id DESC');
}

export async function getTask(id: number): Promise<Task | null> {
  return (await (await db()).getFirstAsync<Task>('SELECT id, title, status FROM tasks WHERE id = ?', id)) ?? null;
}

export async function createTask(value: string): Promise<void> {
  await (await db()).runAsync('INSERT INTO tasks (title, status) VALUES (?, ?)', validateTitle(value), 'pending');
}

export async function setTaskStatus(id: number, status: TaskStatus): Promise<void> {
  await (await db()).runAsync('UPDATE tasks SET status = ? WHERE id = ?', status, id);
}

export async function removeTask(id: number): Promise<void> {
  await (await db()).runAsync('DELETE FROM tasks WHERE id = ?', id);
}
