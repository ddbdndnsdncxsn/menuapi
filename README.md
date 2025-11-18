# Restaurant Menu Display API

## About the Restaurant
Welcome to **The Spice Kitchen**, where we serve vibrant and authentic Indian cuisine, offering a blend of traditional flavors with modern presentation.

## Project Description
This project implements a Restaurant Menu Display API using Node.js and Express, allowing users to view the full menu, vegetarian options, and categories of menu items.

### Technologies Used
- Node.js
- Express.js
- HTML/CSS/JavaScript

## Menu Categories Available
- Appetizer
- Main Course
- Dessert
- Beverage

## Project Structure
The project folder is organized as follows:

menuapi/
│ \
├── public/ \
│   └── index.html \
│ \
├── .gitignore \
├── README.md \
├── package.json \
└── server.js


## API Documentation

### 1. GET /menu
- **Description**: Returns a list of all menu items.
- **Sample Response**:
```json
[
    { "id": 1, "name": "Margherita Pizza", "category": "Main Course", "price": 350, "isVegetarian": true, "description": "Classic pizza with tomato and mozzarella." },
    ...
]
```

### 2. GET /menu/vegetarian

   - **Description**: Returns only vegetarian menu items.
   - **Sample Response**:
```json
[
    { "id": 1, "name": "Margherita Pizza", "category": "Main Course", "price": 350, "isVegetarian": true, "description": "Classic pizza with tomato and mozzarella." }
]
```

### 3. GET /menu/categories

   - **Description**: Returns all unique menu categories with item counts.
   - **Sample Response**:
```json
{
    "categories": [
        { "name": "Appetizer", "itemCount": 2 },
        ...
    ]
}
```

### Installation & Setup Instructions

1. **Clone the repository**: 
    ```bash
    git clone <repository-url>

2. **Navigate the project directory**:
    ```bash
    cd menuapi

3. **Install dependencies**:
    ```bash
    npm install

4. **Start the server**:
    ```bash
    node server.js

5. Access the API at http://localhost:3000/ for the frontend and the corresponding paths for API endpoints.

### Features

- View the full menu.
- Filter vegetarian options.
- Display menu categories with item counts.

### GitHub Repository Link
[GitHub Repository](#1-get-menu)



