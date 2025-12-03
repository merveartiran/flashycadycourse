'use server';

import { db } from '@/src/db';
import { usersTable } from '@/src/db/schema';
import { eq } from 'drizzle-orm';

export async function createUser(data: { name: string; age: number; email: string }) {
  try {
    const result = await db.insert(usersTable).values(data).returning();
    return { success: true, data: result[0] };
  } catch (error) {
    console.error('Kullanıcı oluşturma hatası:', error);
    return { success: false, error: 'Kullanıcı oluşturulamadı' };
  }
}

export async function getUsers() {
  try {
    const users = await db.select().from(usersTable);
    return { success: true, data: users };
  } catch (error) {
    console.error('Kullanıcıları getirme hatası:', error);
    return { success: false, error: 'Kullanıcılar getirilemedi' };
  }
}

export async function updateUser(email: string, data: { name?: string; age?: number }) {
  try {
    const result = await db
      .update(usersTable)
      .set(data)
      .where(eq(usersTable.email, email))
      .returning();
    return { success: true, data: result[0] };
  } catch (error) {
    console.error('Kullanıcı güncelleme hatası:', error);
    return { success: false, error: 'Kullanıcı güncellenemedi' };
  }
}

export async function deleteUser(email: string) {
  try {
    await db.delete(usersTable).where(eq(usersTable.email, email));
    return { success: true };
  } catch (error) {
    console.error('Kullanıcı silme hatası:', error);
    return { success: false, error: 'Kullanıcı silinemedi' };
  }
}

