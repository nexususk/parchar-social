// Las variables VITE_* vienen del archivo .env
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
export const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '';
export const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_PRESET || '';
