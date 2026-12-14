import { Router } from 'express';
import * as drinkController from '../controllers/drinkController.js';

const router = Router();

/*
const drinks = [
    {id: 1, name: 'Margarita', ingredient1: 'tequila', ingredient2: 'triple sec', ingredient3: 'lime', method: 'shake'},
    {id: 2, name: 'Negroni', ingredient1: 'gin', ingredient2: 'campari', ingredient3: 'sweet vermouth', method: 'stir'}
];

router.get('/', (req, res) => {
    res.status(200).json(drinks);
});

router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const drink = drinks.find(p => p.id === id);

    if (!drink) {
        return res.status(404).json({ error: 'Drink not found' });
    }

    res.status(200).json(drink);
});

router.post('/', (req, res) => {
    const { name, ingredient1, ingredient2, ingredient3, ingredient4, ingredient5, method} = req.body;

    const newDrink = {
        id: drinks.length + 1,
        name,
        ingredient1,
        ingredient2,
        ingredient3,
        ingredient4,
        ingredient5,
        method,
    };

    drinks.push(newDrink);
    res.status(201).json(newDrink);
});
*/
router.get('/', drinkController.getAllDrinks);
router.get('/:id', drinkController.getById);
router.post('/', drinkController.create);
router.delete('/:id', drinkController.remove);

export default router