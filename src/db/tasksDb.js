
import * as SQLite from "expo-sqlite";

let db;

export const initDatabase = async () => {
  try {
    if (!db) {
      db = await SQLite.openDatabaseAsync("tasks.db");
    }

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );
    `);

    console.log("SQLite database initialized!");
    return db;
  } catch (error) {
    console.error("Database initialization error:", error);
    throw error;
  }
};

// Lấy danh sách công việc
export const loadTasks = async (keyword = "") => {
  const database = await initDatabase();

  return await database.getAllAsync(
    `SELECT * FROM tasks
     WHERE title LIKE ?
     ORDER BY id DESC`,
    `%${keyword}%`
  );
};

// Thêm công việc
export const insertTask = async (title) => {
  const database = await initDatabase();

  return await database.runAsync(
    `INSERT INTO tasks (title, completed, created_at)
     VALUES (?, 0, ?)`,
    title,
    new Date().toISOString()
  );
};

// Sửa công việc
export const updateTask = async (id, title) => {
  const database = await initDatabase();

  return await database.runAsync(
    `UPDATE tasks SET title = ? WHERE id = ?`,
    title,
    id
  );
};

// Đánh dấu hoàn thành
export const toggleTask = async (id, completed) => {
  const database = await initDatabase();

  return await database.runAsync(
    `UPDATE tasks SET completed = ? WHERE id = ?`,
    completed ? 1 : 0,
    id
  );
};

// Xóa công việc
export const deleteTask = async (id) => {
  const database = await initDatabase();

  return await database.runAsync(
    `DELETE FROM tasks WHERE id = ?`,
    id
  );
};
