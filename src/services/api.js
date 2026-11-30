import { API_URL, CLOUD_NAME, UPLOAD_PRESET } from '../config';

// Una sola "puerta" a la API: todas las páginas usan estas funciones.
// Si el usuario viene, se manda el encabezado x-user-id que pide el backend.
async function pedir(ruta, opciones = {}, usuario = null) {
  const headers = { 'Content-Type': 'application/json' };
  if (usuario) headers['x-user-id'] = usuario._id;

  const respuesta = await fetch(API_URL + ruta, { ...opciones, headers });
  const datos = await respuesta.json().catch(() => ({}));

  // fetch no falla con un 404 o un 401: hay que revisarlo a mano
  if (!respuesta.ok) throw new Error(datos.error || 'Error ' + respuesta.status);
  return datos;
}

// ---------- Usuarios ----------
export const registrar = (datos) =>
  pedir('/users/register', { method: 'POST', body: JSON.stringify(datos) });

export const iniciarSesion = (datos) =>
  pedir('/users/login', { method: 'POST', body: JSON.stringify(datos) });

export const verUsuario = (id) => pedir('/users/' + id);

export const actualizarUsuario = (id, datos) =>
  pedir('/users/' + id, { method: 'PUT', body: JSON.stringify(datos) });

// ---------- Publicaciones ----------
export const listarPosts = () => pedir('/posts');

export const crearPost = (usuario, datos) =>
  pedir('/posts', { method: 'POST', body: JSON.stringify(datos) }, usuario);

export const editarPost = (usuario, id, datos) =>
  pedir('/posts/' + id, { method: 'PUT', body: JSON.stringify(datos) }, usuario);

export const eliminarPost = (usuario, id) =>
  pedir('/posts/' + id, { method: 'DELETE' }, usuario);

// ---------- Fotos ----------
// La API guarda solo URLs, así que la foto se sube a Cloudinary y se guarda el enlace.
export async function subirImagen(archivo) {
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error('Falta configurar Cloudinary para poder subir fotos.');
  }
  const form = new FormData();
  form.append('file', archivo);
  form.append('upload_preset', UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: form,
  });
    const datos = await res.json();
  if (!res.ok) {
    throw new Error(datos.error?.message || 'No se pudo subir la foto.');
  }
  return datos.secure_url;
}
