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
    description:text('description').notNull(),
    matriz:text('matriz').notNull(),
    extintores_sucursal:integer('exitintores_sucursal').notNull(),
    cantidad_sucursales:integer('cantidad').notNull().references(()=>Clientes.id)
})


export type Clientes =typeof Clientes.$inferSelect

