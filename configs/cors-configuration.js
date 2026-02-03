// Segunda clase que se crea

const CorsOptions = {
    // Permite que cualquiera acceda a la API
    origin : true,
    // Permite que la API envie y reciba cookies
    credentials: true,
    // Establece los metodos permitidos en la API
    methods: "GET, POST, PUT, DELETE",
    // Define los headers que el cliente puede enviar
    allowHeaders: "Content-Type, Authorization"
}

export {CorsOptions}