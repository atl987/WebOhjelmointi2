
CREATE DATABASE IF NOT EXISTS `athlete-app` /*!40100 DEFAULT CHARACTER SET latin1 */;
USE `athlete-app`;
-- //     Tietokannassa oltava:
-- //         Nimet (etunimi, sukunimi, kutsumanimi),
-- //         Syntymävuosi (Date)
-- //         Paino (number)
-- //         www-linkki kuvaan,
-- //         Laji
-- //         Saavutukset
CREATE TABLE IF NOT EXISTS `athlete` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `firstname` varchar(100) NOT NULL,
  `surname` varchar(100) NOT NULL,
  `callname` varchar(100) NOT NULL
  `birthday` date NOT NULL,
  `linktophoto` varchar(100) NOT NULL,
  'sport' varchar(50) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=latin1;
CREATE TABLE IF NOT EXISTS `accolades`(
`id` int(11) NOT NULL AUTO_INCREMENT,
`rank` varchar(100) NOT NULL,
`decription` varchar(100) NOT NULL,
  `date` date NOT NULL,
`athlete_id` int(11) NOT NULL,
PRIMARY KEY(`id`),
FOREIGN KEY (`athlete_id`) REFERENCES athlete(`id`) ON DELETE CASCADE)
-- Dumping data for table blog-app.posts: ~6 rows (suunnilleen)
/*!40000 ALTER TABLE `posts` DISABLE KEYS */;
-- INSERT INTO `posts` (`id`, `title`, `body`, `created_at`) VALUES
-- 	(1, 'Post one', 'This is the body if post one', '2022-11-24'),
-- 	(2, 'Second post', 'This is 2. post', '2022-11-24'),
-- 	(3, 'Third post', '3. post test', '2022-11-28');
/*!40000 ALTER TABLE `posts` ENABLE KEYS */;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
