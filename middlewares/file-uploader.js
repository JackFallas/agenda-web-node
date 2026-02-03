// Sexta clase a crear

// Importaciones
import multer from "multer";
import dotevn from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import { v4 as uuidv4 } from "uuid";
import { extname} from "path";
import { CloudinaryStorage } from "multer-storage-cloudinary";

dotevn.config();

// Configuracion de Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MIMETYPES = [
    'image/jpeg',
    'image/png',
    'image/jpg',
    'image/webp',
    'image/avif',
];
// Definimos tamaño maximo del archivo en 10MB
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const createCloudinaryUploader = (folder) => {
    const storage = new CloudinaryStorage({
        cloudinary: cloudinary,
        params: (req, file) => {
            // Obtener nombre base sin extension y sanitizarlo
            const fileExt = extname(file.originalname);
            const baseName = file.originalname.replace(fileExt, '');
            const safeBase = baseName
                .toLowerCase()
                .replace(/[^a-z0-9]+/gi, '-')
                .replace(/^-+|-+$/g, '');

            // UUID corto para evitar colisiones
            const shortUuid = uuidv4().sub
        }
    })
}