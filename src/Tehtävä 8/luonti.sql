
CREATE DATABASE IF NOT EXISTS `athlete-app` /*!40100 DEFAULT CHARACTER SET latin1 */;
USE `athlete-app`;
DROP TABLE IF EXISTS accolades;
DROP TABLE IF EXISTS athlete;

CREATE TABLE IF NOT EXISTS `athlete` (
  `athlete_id` int(11) NOT NULL AUTO_INCREMENT,
  `firstname` varchar(100) NOT NULL,
  `surname` varchar(100) NOT NULL,
  `callname` varchar(100) NOT NULL,
  `weight` DOUBLE NOT NULL,
  `birthday` date NOT NULL,
  `linktophoto` VARCHAR(500) NOT NULL,
  `sport` varchar(100) NOT NULL,
  PRIMARY KEY (`athlete_id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=latin1;
CREATE TABLE IF NOT EXISTS `accolades`(
`accolade_id` int(11) NOT NULL AUTO_INCREMENT,
`rank` varchar(100) NOT NULL,
`description` varchar(100) NOT NULL,
  `date` date NOT NULL,
`athlete_id` int(11) NOT NULL,
PRIMARY KEY(`accolade_id`),
FOREIGN KEY (`athlete_id`) REFERENCES athlete(`athlete_id`) ON DELETE CASCADE);


INSERT INTO athlete VALUES(
0,
"Matti",
"Nykänen", 
"Matti", 
"101.1",
"1963-07-16", 
"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Matti_Nyk%C3%A4nen_2014-01-30_001.jpg/960px-Matti_Nyk%C3%A4nen_2014-01-30_001.jpg",
"mäkihyppy");
INSERT INTO accolades VALUES(0, "1","maailmamestaruus kulta", "2000-10-31",16);

INSERT INTO accolades VALUES(0, "2","maailmanmestaruus hopea", "2001-11-30",16);
INSERT INTO athlete VALUES(
0,
"Domen",
"Prevc", 
"Domen", 
"85.6",
"1999-06-03", 
"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/20170105_VST_Bischofshofen_3086.jpg/250px-20170105_VST_Bischofshofen_3086.jpg",
"mäkihyppy");


