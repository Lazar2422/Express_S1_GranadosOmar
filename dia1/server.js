const express = require("express");
const app = express();
const fs = require("fs");
const path = require("path");

app.use(express.json());

// Importar rutas
const coordinadorRoutes = require("./routes/coordinadorRoutes");
const estudiantesRoutes = require("./routes/estudiantesRoutes");
const grupoRoutes = require("./routes/grupoRoutes");
const horariosRoutes = require("./routes/horariosRoutes");
const notasRoutes = require("./routes/notasRoutes");
const rutasRoutes = require("./routes/rutasRoutes");
const salonesRoutes = require("./routes/salonesRoutes");
const trainersRoutes = require("./routes/trainersRoutes");

// Usar rutas
app.use("/api/coordinador", coordinadorRoutes);
app.use("/api/estudiantes", estudiantesRoutes);
app.use("/api/grupos", grupoRoutes);
app.use("/api/horarios", horariosRoutes);
app.use("/api/notas", notasRoutes);
app.use("/api/rutas", rutasRoutes);
app.use("/api/salones", salonesRoutes);
app.use("/api/trainers", trainersRoutes);

// Puerto
const PORT = 4567;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
