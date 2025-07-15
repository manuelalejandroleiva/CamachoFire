import { sql } from 'drizzle-orm'
import { date } from 'drizzle-orm/mysql-core'
import { sqliteTable, text, integer, } from 'drizzle-orm/sqlite-core'


export const Clientes = sqliteTable('clientes', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    companyName: text('companyName').notNull(),
    comercialName: text('comercialName').notNull(),
    clientes_id:integer('clientesId').notNull(),
    contactName: text('contactName').notNull(),
    sucursales: integer('sucursales').notNull()

})


export const User = sqliteTable('user', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    username: text('username').notNull(),
    password: text('password').notNull(),
    token: text('token')

})



export const Sucursales = sqliteTable('sucursales', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    company_name: text('company_name').notNull(),
    description: text('description').notNull(),
    sucursal_id:integer('sucursal_id').notNull(),
    matriz: text('matriz').notNull(),
    extintores_sucursal: integer('exitintores_sucursal').notNull(),
    sucursales_clientes: integer('sucursales_clientes').notNull().references(() => Clientes.id)
})


export const Rutas=sqliteTable('rutas',{
    id: integer('id').primaryKey({ autoIncrement: true }),
    name:text('route_name').notNull(),
    fecha:text('fecha').notNull(),
    offices_visit:integer('oficinas_visit').notNull(),
    route_type:text('tipo_ruta').notNull(),
    taller:text('taller').notNull(),

})


export const Extintores = sqliteTable('Extintores', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    description: text('description').notNull(),
    id_false:integer('id_false').notNull()
})


export const ExtintoresSucursalesTable = sqliteTable('ExtintoresSucursalesTable', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    client_name:text('nombre_cliente').notNull(),
    tag: text('etiqueta').notNull(),
    fechafabricacion: text('fechafabricacion').notNull(),
    folio: text('folio').notNull(),
    ubicacion: text('ubicacion').notNull(),
    fechamanufactura: text('fechamanufactura').notNull(),
    comentarios: text('comentarios'),
    id_extintor:integer('extintor_id').notNull().references(() => Extintores.id_false),
    ultima_recarga: text('ultima_recarga').notNull(),
    ultimo_mantenimiento: text('ultimo_mantenimiento').notNull(),
    description:text('description').notNull(),
    ph: text('ph', { mode: 'json' })
        .notNull()
        .$type<string[]>()
        .default(sql`(json_array())`),
    idCliente: integer('idCliente').notNull(),
    idOffice: integer('idOffice').notNull()



})



export type ClienteInsert = typeof Clientes.$inferInsert
export type Clientes = typeof Clientes.$inferSelect

export type SucursalesInsert = typeof Sucursales.$inferInsert
export type Sucursales = typeof Sucursales.$inferSelect

export type RutasInsert = typeof Rutas.$inferInsert
export type Rutas = typeof Rutas.$inferSelect


export type ExtintoresInsert = typeof Extintores.$inferInsert
export type Extintores = typeof Extintores.$inferSelect


export type ExtintoresSucursalesTableInsert = typeof ExtintoresSucursalesTable.$inferInsert
export type ExtintoresSucursalesTable = typeof ExtintoresSucursalesTable.$inferSelect


