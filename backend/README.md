# Creating .env

The env variables you will need are located in the env-example file

# Creating table with sql:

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