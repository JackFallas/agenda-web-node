// quinta clase a crear

`use strict`;

// Importaciones
import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import { helmetConfiguration } from "./helmet-configuration";
import { CorsOptions} from "./cors-configuration";
import { dbConnection } from "./db";

//Importacion de rutas (pendiente)

const BASE_URL = '/agendaWebAdmin/v1';

//Configuracion de lso middlewares
// Se almacenan en una funcion para ser exportados y usados
const middlewares = (app) => {
    // Relizamos la implementacion de seguridad a nuestra app.
    app.use(helmet(helmetConfiguration));
    // Permite el uso de formulario y su limite de tamaño es de 10mb
    app.use(express.urlencoded({ extended: false, limit: '10mb'}));
    // Permite el uso JSON y su limite de tamaño es de 10mb
    app.use(express.json({ limit: '10mb'}));
    /*
    Configuracion de CORS la cual se define en un archivo aparte y se importa,
    la cual permite definir los origenes permitidos
    */
   app.use(cors(CorsOptions));
   // Permite el use de morgan en modo desarrollo
   app.use(morgan('dev'));
}

// Integracion de rutas
const routes = (app) => {
    app.use(`${BASE_URL}/fields`, fieldRoutes);
}

// Funcion para iniciar el servidor
export const initServer = async (app) => {
    // Creacion de la instancia de la aplicacion
    app = express();
    const PORT = process.env.PORT || 3001;
    try {
        // Configuracion de los middlewares (Mi app)
        dbConnection();
        middlewares(app);
        routes(app);

        app.listen( PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}`);
            console.log(`URL Base: http://localhost:${PORT}${BASE_URL}`);
        });

        app.get(`${BASE_URL}/HEAD`, (req, res) => {
            res.status(200).json({
                status: 'succes',
                service: 'AgendaWeb Admin',
                version: "1.0.0"
            });
        });
    } catch (error) {
        console.error('Error al iniciar el servidor: ', error);
    }
}