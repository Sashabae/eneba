# Eneba Mock Website

This project is a mock version of Eneba, created as a homework assignment for a job application. It demonstrates a functional frontend and backend with features like listing games, search, pagination, and serving images.

![eneba website mock](image-1.png)
## Deployment

Configure Postgres database in `.env`, there's `env-example` file in both folders `backend` and `frontend`.

To deploy this project run:
```bash
  cd backend
  npm i
  npm run start
```
```bash
cd frontend
npm i
npm run dev
```
Create table in pgAdmin:
```bash
CREATE TABLE games (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    place VARCHAR(255) NOT NULL,
    starter_price DECIMAL(10, 2) NOT NULL,
    discounted_price DECIMAL(10, 2),
    cashback DECIMAL(10, 2),
    favorites_count INT DEFAULT 0,
    image VARCHAR(500),
    app VARCHAR(255)
);
```

Add 3 games into the table:
```bash
INSERT INTO games (name, place, starter_price, discounted_price, cashback, favorites_count, image, app)
VALUES
  (
    'FIFA 23',
    'Global',
    59.99,
    49.99,
    5.00,
    120,
    'fifa23.jpg',
    'EA Sports Store'
  ),
  (
    'Red Dead Redemption 2',
    'Global',
    69.99,
    59.99,
    7.50,
    200,
    'rdr2.jpg',
    'Steam'
  ),
  (
    'Split Fiction',
    'Europe',
    39.99,
    29.99,
    3.00,
    50,
    'splitf.jpg',
    'EA App'
  );

```

## Technologies
- Backend: Node.js, Express.js, Postgres
- Frontend: React, Tailwind CSS, DaisyUI