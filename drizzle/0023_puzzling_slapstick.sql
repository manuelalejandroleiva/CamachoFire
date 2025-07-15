CREATE TABLE `rutas` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`route_name` text NOT NULL,
	`fecha` text NOT NULL,
	`oficinas_visit` integer NOT NULL,
	`tipo_ruta` text NOT NULL,
	`taller` text NOT NULL
);
