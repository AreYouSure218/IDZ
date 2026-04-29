-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Хост: 127.0.0.1
-- Час створення: Квт 29 2026 р., 17:36
-- Версія сервера: 10.4.32-MariaDB
-- Версія PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- База даних: `site_db`
--

-- --------------------------------------------------------

--
-- Структура таблиці `contacts`
--

CREATE TABLE `contacts` (
  `id` int(11) NOT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `role` varchar(50) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп даних таблиці `contacts`
--

INSERT INTO `contacts` (`id`, `first_name`, `last_name`, `email`, `phone`, `role`, `message`, `created_at`) VALUES
(1, 'Vladyslav', 'Nazarenko', 'nazarenkovlad1610@gmail.com', '0985496531', 'Покупець', 'Hello World!', '2026-04-13 11:05:27'),
(3, 'Vladyslav', 'Nazarenko', 'nazarenkovlad1610@gmail.com', '0985496531', 'Покупець', 'Hallo!', '2026-04-13 11:09:19'),
(4, 'Igor', 'Müller', 'test@gmail.com', '3424532453', 'Постачальник', 'shjcssjcjksckcssc', '2026-04-13 11:11:28'),
(17, 'Vladyslav', 'Nazarenko', 'nazarenkovlad1610@gmail.com', '2345567432', 'Партнер', 'ааа', '2026-04-13 11:14:46'),
(18, 'dfdf', 'dffdd', 'test123@gmail.com', '0990887876', 'Інше', 'fggffggf', '2026-04-13 12:41:41'),
(19, 'Artem', 'Larik', 'test27392@gmail.com', '18304239403924', 'Покупець', 'Хочу замовити блендер.', '2026-04-14 07:08:41'),
(20, '2432344', '2424', 'nazadwwd@gmail.com', '3344435565775', NULL, 'віива', '2026-04-26 10:13:21'),
(21, NULL, NULL, NULL, NULL, NULL, NULL, '2026-04-26 10:52:35'),
(22, 'Владислав', 'Назаренко', 'nazarenkovlad1610@gmail.com', '18304239403924', 'Партнер', 'dbdffbdb', '2026-04-26 11:49:17'),
(23, 'Владислав', 'Назаренко', 'nazarenkovlad1610@gmail.com', '3334354554', 'Партнер', '4grfdfbfdfdb', '2026-04-26 13:00:57');

--
-- Індекси збережених таблиць
--

--
-- Індекси таблиці `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT для збережених таблиць
--

--
-- AUTO_INCREMENT для таблиці `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
