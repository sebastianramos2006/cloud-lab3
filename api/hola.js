export default function handler(req, res) {
  // 1. Validar el método HTTP (buena práctica de seguridad)
  if (req.method !== 'GET') {
    return res.status(405).json({ error: "Método no permitido. Usa GET" });
  }

  // 2. Extraer parámetros con limpieza básica
  const { nombre } = req.query;
  const usuario = nombre ? nombre.trim() : "Estudiante";

  // 3. Añadir metadatos adicionales (da una apariencia más profesional)
  const responseData = {
    mensaje: `Hola ${usuario}, bienvenido a mi función Serverless`,
    fecha: new Date().toISOString(),
    status: "success"
  };

  // 4. Responder con código 200
  return res.status(200).json(responseData);
}