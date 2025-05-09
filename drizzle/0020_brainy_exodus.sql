PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_ExtintoresSucursalesTable` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`etiqueta` text NOT NULL,
	`fechafabricacion` text NOT NULL,
	`folio` text NOT NULL,
	`ubicacion` text NOT NULL,
	`fechamanufactura` text NOT NULL,
	`comentarios` text,
	`extintor_id` integer NOT NULL,
	`ultima_recarga` text NOT NULL,
	`ultimo_mantenimiento` text NOT NULL,
	`ph` text DEFAULT (json_array()) NOT NULL,
	`idCliente` integer NOT NULL,
	`idOffice` integer NOT NULL,
	FOREIGN KEY (`extintor_id`) REFERENCES `Extintores`(`id_false`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_ExtintoresSucursalesTable`("id", "etiqueta", "fechafabricacion", "folio", "ubicacion", "fechamanufactura", "comentarios", "extintor_id", "ultima_recarga", "ultimo_mantenimiento", "ph", "idCliente", "idOffice") SELECT "id", "etiqueta", "fechafabricacion", "folio", "ubicacion", "fechamanufactura", "comentarios", "extintor_id", "ultima_recarga", "ultimo_mantenimiento", "ph", "idCliente", "idOffice" FROM `ExtintoresSucursalesTable`;--> statement-breakpoint
DROP TABLE `ExtintoresSucursalesTable`;--> statement-breakpoint
ALTER TABLE `__new_ExtintoresSucursalesTable` RENAME TO `ExtintoresSucursalesTable`;--> statement-breakpoint
PRAGMA foreign_keys=ON;