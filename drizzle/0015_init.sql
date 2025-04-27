PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_ExtintoresSucursalesTable` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`etiqueta` text NOT NULL,
	`fechafabricacion` text NOT NULL,
	`folio` text NOT NULL,
	`ubicacion` text NOT NULL,
	`fechamanufactura` text NOT NULL,
	`comentarios` text,
	`ultima_recarga` text NOT NULL,
	`ultimo_mantenimiento` text NOT NULL,
	`phDate` text DEFAULT (json_array()) NOT NULL,
	`idCliente` integer NOT NULL,
	`idOffice` integer NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_ExtintoresSucursalesTable`("id", "etiqueta", "fechafabricacion", "folio", "ubicacion", "fechamanufactura", "comentarios", "ultima_recarga", "ultimo_mantenimiento", "phDate", "idCliente", "idOffice") SELECT "id", "etiqueta", "fechafabricacion", "folio", "ubicacion", "fechamanufactura", "comentarios", "ultima_recarga", "ultimo_mantenimiento", "phDate", "idCliente", "idOffice" FROM `ExtintoresSucursalesTable`;--> statement-breakpoint
DROP TABLE `ExtintoresSucursalesTable`;--> statement-breakpoint
ALTER TABLE `__new_ExtintoresSucursalesTable` RENAME TO `ExtintoresSucursalesTable`;--> statement-breakpoint
PRAGMA foreign_keys=ON;