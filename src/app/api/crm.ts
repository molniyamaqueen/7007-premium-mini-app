// src/app/api/crm.ts

// Тип данных для нашего CRM
export interface UserRecord {
  id: string;
  username: string;
  joinedAt: Date;
}

// Эмуляция базы данных (в будущем здесь будет подключение к БД)
const database: UserRecord[] = [];

export async function saveUserToCRM(userData: UserRecord) {
  // Добавляем юзера в "базу"
  database.push(userData);
  console.log("CRM: Юзер записан", userData);
  return { success: true };
}