CREATE TABLE `ExtintoresSucursalesTable` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`etiqueta` text NOT NULL,
	`fechafabricacion` text NOT NULL,
	`folio` text NOT NULL,
	`ubicacion` text NOT NULL,
	`fechamanufactura` text NOT NULL,
	`comentarios` text,
	`ultima_recarga` text NOT NULL,
	`ultimo_mantenimiento` text NOT NULL,
	`phDate` text DEFAULT '[]' NOT NULL,
	`idCliente` integer NOT NULL,
	`idOffice` integer NOT NULL
);
--> statement-breakpoint
DROP TABLE `ExtintoresSucursales`;