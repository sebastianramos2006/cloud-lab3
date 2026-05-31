export default function handler(req, res) {
  // Obtenemos el nombre de la query string, si no existe usamos "Estudiante"
  const nombre = req.query.nombre || "Estudiante";

  // Respondemos con un JSON
  res.status(200).json({
    mensaje: `Hola ${nombre}, esto es una función serverless`
  });
}