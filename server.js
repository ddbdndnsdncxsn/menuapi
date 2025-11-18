const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public')); // serve static files

const menuItems = [
    { id: 1, name: "Margherita Pizza", category: "Main Course", price: 350, isVegetarian: true, description: "Classic pizza with tomato and mozzarella." },
    { id: 2, name: "Caesar Salad", category: "Appetizer", price: 200, isVegetarian: true, description: "Fresh romaine lettuce with parmesan." },
    { id: 3, name: "Spaghetti Bolognese", category: "Main Course", price: 400, isVegetarian: false, description: "Traditional spaghetti with meat sauce." },
    { id: 4, name: "Cheesecake", category: "Dessert", price: 250, isVegetarian: true, description: "Rich and creamy cheesecake." },
    { id: 5, name: "Chicken Wings", category: "Appetizer", price: 300, isVegetarian: false, description: "Spicy chicken wings served with dipping sauce." },
    { id: 6, name: "Mango Lassi", category: "Beverage", price: 150, isVegetarian: true, description: "Refreshing yogurt drink with mango." }
];

// Endpoint 1: GET /menu
app.get('/menu', (req, res) => {
    res.json(menuItems);
});

// Endpoint 2: GET /menu/vegetarian
app.get('/menu/vegetarian', (req, res) => {
    const vegetarianItems = menuItems.filter(item => item.isVegetarian);
    res.json(vegetarianItems);
});

// Endpoint 3: GET /menu/categories
app.get('/menu/categories', (req, res) => {
    const categories = {};
    
    menuItems.forEach(item => {
        if (!categories[item.category]) {
            categories[item.category] = 0;
        }
        categories[item.category]++;
    });

    const result = Object.keys(categories).map(category => ({
        name: category,
        itemCount: categories[category]
    }));
    
    res.json({ categories: result });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
