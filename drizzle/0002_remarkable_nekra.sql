PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_clientes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`companyName` text NOT NULL,
	`comercialName` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_clientes`("id", "companyName", "comercialName") SELECT "id", "companyName", "comercialName" FROM `clientes`;--> statement-breakpoint
DROP TABLE `clientes`;--> statement-breakpoint
ALTER TABLE `__new_clientes` RENAME TO `clientes`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
ALTER TABLE `sucursales` ADD `cantidad` integer NOT NULL REFERENCES clientes(id);