// src/app/logic/actions.ts
'use server'
import { saveUserToCRM } from '../api/crm'

export async function joinGiveaway(userId: string, username: string) {
  // Логика записи в CRM
  await saveUserToCRM({
    id: userId,
    username: username,
    joinedAt: new Date()
  });
  
  return { success: true, message: "Вы в базе участников!" };
}