import { integer, pgTable, varchar, timestamp, text } from "drizzle-orm/pg-core";

// Decks tablosu - kullanıcıların oluşturduğu flashcard destelerini saklar
export const decksTable = pgTable("decks", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar({ length: 255 }).notNull(), // Clerk user ID
  name: varchar({ length: 255 }).notNull(),
  description: text(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Cards tablosu - her bir flashcard'ı saklar
export const cardsTable = pgTable("cards", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  deckId: integer("deck_id")
    .notNull()
    .references(() => decksTable.id, { onDelete: "cascade" }),
  front: text().notNull(), // Kartın ön yüzü (örn: "Dog" veya "When was the battle of hastings?")
  back: text().notNull(), // Kartın arka yüzü (örn: "Anjing" veya "1066")
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
