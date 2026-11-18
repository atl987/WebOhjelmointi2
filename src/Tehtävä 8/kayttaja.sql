CREATE USER IF NOT EXISTS 'athleteuser'@'localhost' IDENTIFIED BY 'bananas';
USE `athlete-app`;
GRANT INSERT,UPDATE,DELETE,SELECT ON posts TO 'athleteuser'@'localhost' IDENTIFIED BY 'bananas'; 