const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let estudiantes = [
  {
    id: 1,
    firstName: "Juan",
    lastName: "Pérez",
    age: 20,
    email: "juan.perez@email.com",
    phone: "+503 7000 0000",
    address: {
      country: "El Salvador",
      city: "San Salvador"
    },
    isActive: true,
    courses: ["Matemáticas", "Programación", "Base de Datos"]
  },
  {
    id: 2,
    firstName: "María",
    lastName: "López",
    age: 19,
    email: "maria.lopez@email.com",
    phone: "+503 7111 1111",
    address: {
      country: "El Salvador",
      city: "Santa Ana"
    },
    isActive: true,
    courses: ["Contabilidad", "Administración"]
  }
];

app.get("/estudiantes", (req, res) => {
  res.status(200).json(estudiantes);
});

app.get("/estudiantes/:id", (req, res) => {
  const estudiante = estudiantes.find(e => e.id === parseInt(req.params.id));
  if (!estudiante) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }
  res.status(200).json(estudiante);
});

app.post("/estudiantes", (req, res) => {
  const nuevoEstudiante = {
    id: estudiantes.length ? estudiantes[estudiantes.length - 1].id + 1 : 1,
    ...req.body
  };

  estudiantes.push(nuevoEstudiante);

  res.status(201).json({
    mensaje: "Estudiante agregado correctamente",
    estudiante: nuevoEstudiante
  });
});

app.put("/estudiantes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const indice = estudiantes.findIndex(e => e.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }

  estudiantes[indice] = {
    ...estudiantes[indice],
    ...req.body,
    id
  };

  res.status(200).json({
    mensaje: "Estudiante actualizado correctamente",
    estudiante: estudiantes[indice]
  });
});

app.delete("/estudiantes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const indice = estudiantes.findIndex(e => e.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }

  estudiantes.splice(indice, 1);

  res.status(200).json({
    mensaje: "Estudiante eliminado correctamente"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
