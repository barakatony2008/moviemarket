-- MariaDB dump 10.17  Distrib 10.4.11-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: movie_store
-- ------------------------------------------------------
-- Server version	10.4.11-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `ads`
--

DROP TABLE IF EXISTS `ads`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `ads` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `link_url` varchar(500) DEFAULT NULL,
  `position` varchar(50) DEFAULT 'home_top',
  `active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ads`
--

LOCK TABLES `ads` WRITE;
/*!40000 ALTER TABLE `ads` DISABLE KEYS */;
/*!40000 ALTER TABLE `ads` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `comments`
--

DROP TABLE IF EXISTS `comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `comments` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `movie_id` int(11) NOT NULL,
  `user_name` varchar(100) DEFAULT 'Guest',
  `comment` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `movie_id` (`movie_id`),
  CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `comments`
--

LOCK TABLES `comments` WRITE;
/*!40000 ALTER TABLE `comments` DISABLE KEYS */;
/*!40000 ALTER TABLE `comments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `movies`
--

DROP TABLE IF EXISTS `movies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `movies` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `category` varchar(100) NOT NULL,
  `release_date` date DEFAULT NULL,
  `poster` varchar(500) DEFAULT NULL,
  `video_url` varchar(500) DEFAULT NULL,
  `trailer_url` varchar(500) DEFAULT NULL,
  `likes` int(11) DEFAULT 0,
  `views` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `movies`
--

LOCK TABLES `movies` WRITE;
/*!40000 ALTER TABLE `movies` DISABLE KEYS */;
INSERT INTO `movies` VALUES (15,'BAD DAY','','Drama','2026-01-22','/uploads/1798456069894-Screenshot_2026-12-25_125528.png','/uploads/1798456069927-BAD_DAY.mp4',NULL,1,1,'2026-12-28 11:07:56'),(16,'COLD LIGHT OF A DAY','','Action',NULL,'/uploads/1798456123192-Screenshot_2026-12-25_231925.png','/uploads/1798456123203-A_COLD_LIGHT_OF_A_DAY_A.mp4',NULL,1,1,'2026-12-28 11:08:47'),(17,'A COLD LIGHT OF A DAY B','','Action',NULL,'/uploads/1798456181333-Screenshot_2026-12-25_231925.png','/uploads/1798456181341-A_COLD_LIGHT_OF_A_DAY_B.mp4','/uploads/1798456183582-Earth_from_space____Video_clip__.mp4',1,1,'2026-12-28 11:09:43'),(18,'PROXIES A','','Documentary',NULL,'/uploads/1798456230156-Screenshot_2026-12-25_232024.png','/uploads/1798456230171-Praxies_A_Hd_.mp4',NULL,1,2,'2026-12-28 11:10:35'),(19,'PROXIES B','','Documentary','2026-01-02','/uploads/1798456292728-Screenshot_2026-12-25_232044.png','/uploads/1798456292736-Proxies_B_ROCKY.mp4',NULL,1,1,'2026-12-28 11:11:36'),(20,'ASAP','This is the best song while you are waiting for new release movie you can watch this song','Romance','2025-01-02','/uploads/1798456429215-Screenshot_2026-12-25_232232.png','/uploads/1798456429224-Gisa_himself-ASAP.mp4',NULL,1,1,'2026-12-28 11:13:49'),(21,'sprinter','','Romance','0000-00-00','/uploads/1798456501413-Screenshot_2026-12-28_024138.png','/uploads/1798456501424-Central_Cee_x_Dave_-_Sprinter_[Music_Video]_-_Copy.mp4',NULL,1,1,'2026-12-28 11:15:01'),(22,'UMWANDA','','Action','2026-12-23','/uploads/1798456575249-Screenshot_2026-12-28_025106.png','/uploads/1798456575257-UMWANDA_By_ZEOTRAP_DRILL_FREESTYLE_2_[Official_video]_2023__KIGALI_DRILL.mp4.mp4',NULL,1,1,'2026-12-28 11:16:15'),(23,'KRISTO YEZU','','Romance','2027-02-12','/uploads/1798456643847-Screenshot_2026-12-28_024837.png','/uploads/1798456643859-Kristo_yezu-ZEO_TRAP.mp4',NULL,1,1,'2026-12-28 11:17:24'),(24,'BIG BOYS','','Romance','2026-12-24','/uploads/1798456692151-Screenshot_2026-12-28_023944.png','/uploads/1798456692166-Big_boyz_By_Davis_D_Feat_Kivumbi_King_-_Davis_D.mp4',NULL,1,1,'2026-12-28 11:18:12');
/*!40000 ALTER TABLE `movies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'admin','$2a$10$/qYBCejtTMWaRBIOEEdGKubPD6ySVWTfRgSBAFGibBbGJWoVY/VFu','admin','2026-12-25 20:48:33');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-28  5:19:03
