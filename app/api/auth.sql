CREATE DATABASE auth;
CREATE TABLE loginUsers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(30),
    username VARCHAR(30),
    email VARCHAR(30) UNIQUE,
    password VARCHAR(30)
);
INSERT INTO loginUsers ( name, username,email, password)
VALUES ('Mosaddik','Anik','anik@gmail.com', '123456');

SELECT * FROM loginUsers;

