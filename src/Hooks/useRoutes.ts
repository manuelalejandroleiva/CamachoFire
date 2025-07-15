import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import *  as schema from '@/db/schema'
import { useAuth } from "./useAuth";
import { Rutas_interface } from "../Interfaces/Rutas";

export const useRoutes = () => {
    const db = useSQLiteContext()
    const { showToast } = useAuth()
    const [routes, setRoutes] = useState<Rutas_interface[]>()

    const dri = drizzle(db, { schema })
    const getAllRoutes = useCallback(async () => {
        if (!db) {
            console.error("Database is not initialized or closed");
            return;
        }
        const rutas = await dri.select().from(schema.Rutas).execute()
        if (!rutas) showToast("No existen rutas disponibles a buscar", 'info')
        const routesMap = new Map<string, Rutas_interface>();

        for (const _route of rutas) {
            if (!routesMap.has(_route.name)) {
                routesMap.set(_route.name, {
                    id: _route.id,
                    name: _route.name,
                    fecha: _route.fecha,
                    offices_visit: _route.offices_visit,
                    route_type: _route.route_type,
                    taller: _route.taller
                });
            }
        }

        setRoutes(Array.from(routesMap.values()));

    }, [db]);


    useEffect(() => {
        getAllRoutes()

    }, [getAllRoutes])



    return {
        routes
    }
}