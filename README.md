# agenda-web-node

## Configuración del .env

Crea un archivo llamado `.env` en la raíz del proyecto y añade las siguientes variables (recuerda editar tus campos):

```env
PORT = 3001
NODE_ENV = development

# MongoDB
URL_MONGODB = mongodb://localhost:27017/agendaWeb

# Cloudinary (upload de imagenes de campos)
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_cloud_key
CLOUDINARY_API_SECRET=tu_cloud_secret
CLOUDINARY_FOLDER=agendaWeb/
CLOUDINARY_CONTACTS_FOLDER=agendaWeb/contacts
CLOUDINARY_TASKS_FOLDER=agendaWeb/tasks
```

## Configuración para las dependencias de node
Copia el siguiente comando dentro de la terminal de tu proyecto en linux y windows para descargar las dependencias 
necesarias de node
```bash
npm install 
```

## Ejecucion del proyecto
Una vez instalado las dependencias y configurado el entorno, inicia el servidor con
```bash
npm run dev
```
