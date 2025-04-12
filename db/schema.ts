import { date } from 'drizzle-orm/mysql-core'
import { sqliteTable,text,integer,} from 'drizzle-orm/sqlite-core'


export const Clientes=sqliteTable('clientes',{
    id:integer('id').primaryKey({autoIncrement:true}),
    companyName:text('companyName').notNull(),
    comercialName:text('comercialName').notNull(),
    contactName:text('contactName').notNull(),
    sucursales:integer('sucursales').notNull()
   
})


export const User =sqliteTable('user',{
    id:integer('id').primaryKey({autoIncrement:true}),
    username:text('username').notNull(),
    password:text('password').notNull(),
    token:text('token')
    
})



export const Sucursales=sqliteTable('sucursales',{
    id:integer('id').primaryKey({autoIncrement:true}),
    company_name:text('company_name').notNull(),
    description:text('description').notNull(),
    matriz:text('matriz').notNull(),
    extintores_sucursal:integer('exitintores_sucursal').notNull(),
    sucursales_clientes: integer('sucursales_clientes').notNull().references(() => Clientes.id)
})


export const Extintores=sqliteTable('Extintores',{
    id:integer('id').primaryKey({autoIncrement:true}),
    description:text('description').notNull()
})


export const ExtintoresSucursales=sqliteTable('ExtintoresSucursales',{
    id:integer('id').primaryKey({autoIncrement:true}),
    tag:text('etiqueta').notNull(),
    fechafabricacion:text('fechafabricacion').notNull(),
    folio:text('folio').notNull(),
    ubicacion:text('ubicacion').notNull(),
    fechamanufactura:text('fechamanufactura').notNull(),
    comentarios:text('comentarios'),
    ultima_recarga:text('ultima_recarga').notNull(),
    ultimo_mantenimiento:text('ultimo_mantenimiento').notNull(),
    ph:text('phDate').notNull()



})


 
export type ClienteInsert =typeof Clientes.$inferInsert
export type Clientes =typeof Clientes.$inferSelect

export type SucursalesInsert= typeof Sucursales.$inferInsert
export type Sucursales = typeof Sucursales.$inferSelect


export type ExtintoresInsert=typeof Extintores.$inferInsert
export type Extintores=typeof Extintores.$inferSelect


export type  ExtintoresSucursalesInsert=typeof ExtintoresSucursales.$inferInsert
export type ExtintoresSucursales=typeof ExtintoresSucursales.$inferSelect


