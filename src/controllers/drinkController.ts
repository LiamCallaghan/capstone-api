// HTTP concerns only — calls service, formats response
import { Request, Response } from 'express';
import * as drinkService from '../services/drinkService.js';

/*
export async function getAll(req: Request, res: Response) {
  const drinks = await drinkService.getAllDrinks();
res.status(200).json(drinks);
}
  */

export async function getAllDrinks(req: Request, res: Response) {
  // req.log.info('Fetching all drinks');

  const drinks = await drinkService.getAllDrinks();

  /*req.log.info(
    { count: drinks.length },
    'Drinks retrieved succesfully'
  );
*/
  res.status(200).json(drinks);
}



export async function getById(req: Request, res: Response) {
  const id = parseInt(req.params.id as string);
  const drink = await drinkService.getDrinkById(id);

  if (!drink) {
    return res.status(404).json({ error: 'Drink not found' });
  }

  res.status(200).json(drink);
}

export async function create(req: Request, res: Response) {
  const { name, ingredient1, ingredient2, ingredient3, ingredient4, ingredient5, method } = req.body;
  const drink = await drinkService.createDrink(name, ingredient1, ingredient2, ingredient3, ingredient4, ingredient5, method);
  res.status(201).json(drink);
}

/*
export async function update(req: Request, res: Response) {
  const id = parseInt(req.params.id as string);
  const { name, stream, isActive } = req.body;
  const updatedDrink = await drinkService.updateDrink(id, { name });

  if (!updatedDrink) {
    return res.status(404).json({ error: 'Drink not found' });
  }

  res.status(200).json(updatedDrink);
}
*/

export async function remove(req: Request, res: Response) {
  const id = parseInt(req.params.id as string);
  const deletedDrink = await drinkService.deleteDrink(id);

  if (!deletedDrink) {
    return res.status(404).json({ error: 'Drink not found' });
  }

  res.status(200).json(deletedDrink);
}