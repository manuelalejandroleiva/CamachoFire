PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_sucursales` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`company_name` text NOT NULL,
	`description` text NOT NULL,
	`matriz` text NOT NULL,
	`exitintores_sucursal` integer NOT NULL,
	`sucursales_clientes` integer NOT NULL,
	FOREIGN KEY (`sucursales_clientes`) REFERENCES `clientes`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_sucursales`("id", "company_name", "description", "matriz", "exitintores_sucursal", "sucursales_clientes") SELECT "id", "company_name", "description", "matriz", "exitintores_sucursal", "sucursales_clientes" FROM `sucursales`;--> statement-breakpoint
DROP TABLE `sucursales`;--> statement-breakpoint
ALTER TABLE `__new_sucursales` RENAME TO `sucursales`;--> statement-breakpoint
PRAGMA foreign_keys=ON;