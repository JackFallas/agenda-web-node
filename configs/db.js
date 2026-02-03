/*
    Las primeras clases que se crean son configs
    siendo la primera db
*/
`use strict`;

import mongoose, { mongo } from "mongoose";

export const dbConnection = async () => {
    try {
        // Monitoreo
        mongoose.connection.on('error', () => {
            console.log("MongoDB | No se puede conectar a MongoDB");
            mongoose.disconnect();
        });
        mongoose.connection.on('connecting', () => {
            console.log("MongoDB | Conectando a MongoDB");
        });
        mongoose.connection.on('connected', () => {
            console.log("MongoDB | Conectado a MongoDB");
        });
        mongoose.connection.on('open', () => {
            console.log("MongoDB | Conectado a MongoDB");
        });
        mongoose.connection.on('reconnected', () => {
            console.log("MongoDB | Reconectado a MongoDB");
        });
        mongoose.connection.on('error', () => {
            console.log("MongoDB | Desconectado de MongoDB");
        });

        // Conexion
        await mongoose.connect(process.env.URL_MONGODB, {
            serverSelectionTimeoutMS: 5000,
            maxPoolSize: 10,
        })
    } catch (error) {
        console.log(`MondoDB | Error de conexion: ${error}`);
        process.exit(1);
    }
}

// Cierre controlado
const gracefulShutdown = async (signal) => {
    console.log(`MongoDB | Recived ${signal}. Closing MongoDB connection...`);
    try {
        await mongoose.connection.close();
        console.log('MongoDB | Database connection closed successfully');
        //Salida exitosa (sin errores)
        process.exit(0);
    } catch (error) {
        console.error('MongoDB | Error closing database connection:', error.message);
        // Salida con error
        process.exit(1);
    }
}

// Manejadores de señales de proceso (Process Signal Handlers)
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on("SIGTERM", () => gracefulShutdown('SIGTERM'));
// For nodemon restarts
process.on("SIGUSR2", () => gracefulShutdown('SIGUSR2'));