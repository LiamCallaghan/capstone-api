// src/services/drinkService.ts
// Business logic lives here — no HTTP knowledge

import { db } from '../prisma/db.js';

// const drinks = [
 // { id: 1, name: 'Jordan Smith', stream: 'Engineering', isActive: true },
 // { id: 2, name: 'Sam Lee',      stream: 'Data',        isActive: true },
// ];
// createdAt, updatedAt

export async function getAllDrinks() {
  return await db.orm.public.Drinks.all();
}

// export function getAllDrinks() {
//  return drinks;
//}

export async function getDrinkById(id: number) {
  /*const drinks = await db.orm.public.Drinks.all();
  return drinks.find((drink) => drink.id === id) ?? null;
  */
 return await db.orm.public.Drinks.where ({ id}).first();
}

export async function createDrink(name: string, ingredient1: string, ingredient2: string, ingredient3: string, ingredient4: string, ingredient5: string, method: string) {
const newDrink = await db.orm.public.Drinks.create({
    name,
    ingredient1,
    ingredient2,
    ingredient3,
    ingredient4,
    ingredient5,
    method,
});
  return newDrink;
}

/*
export async function updateDrink(id:number, data: { name?: string; }) {
  const existing = await db.orm.public.Drinks.where({ id }).first();
  if (!existing) return null;

  const updated = await db.orm.public.Drinks.where({ id }).update({
    name: data.name ?? existing.name,
  });
  return updated;
}
  */

export async function deleteDrink(id: number) {
  const existing = await db.orm.public.Drinks.where({ id }).first();
  if (!existing) return null;

  await db.orm.public.Drinks.where({ id }).delete();
  return existing;
}