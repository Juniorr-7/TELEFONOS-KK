// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwtPkg from "jsonwebtoken";

dotenv.config();
const { sign, verify, TokenExpiredError } = jwtPkg;

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

const prisma = new PrismaClient();
const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());

/* ==============================
   Helper: Auth middleware
   - Verifica token Bearer y añade req.userId
============================== */
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Token requerido" });

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") return res.status(401).json({ error: "Formato de token inválido" });

  const token = parts[1];
  try {
    const payload = verify(token, JWT_SECRET);
    req.userId = payload.userId;
    next();
  } catch (err) {
    if (err instanceof TokenExpiredError) return res.status(401).json({ error: "Token expirado" });
    return res.status(401).json({ error: "Token inválido" });
  }
}

/* ==============================
   AUTH: register / login
============================== */
app.post("/auth/register", async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password) return res.status(400).json({ error: "Faltan campos" });

    // verificar si existe
    const existing = await prisma.Usuario.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ error: "Usuario ya existe" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.Usuario.create({
      data: { nombre, email, password: hashed },
    });

    // no devolver password
    const { password: _p, ...userSafe } = user;
    res.json({ message: "Usuario creado", user: userSafe });
  } catch (error) {
    console.error("Error en register:", error);
    res.status(500).json({ error: "Error al registrar" });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Faltan campos" });

    const user = await prisma.Usuario.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ error: "Usuario no encontrado" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: "Contraseña incorrecta" });

    const token = sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: "8h" });
    res.json({ token });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ error: "Error al loguear" });
  }
});

/* ==============================
   CELULARES - CRUD
   Endpoints:
     GET  /celulares
     GET  /celulares/:id
     POST /celulares
     PUT  /celulares/:id
     DELETE /celulares/:id
   (POST/PUT/DELETE no requieren autenticación por defecto,
    si quieres protegerlos, añade authMiddleware en la ruta)
============================== */

app.get("/celulares", async (req, res) => {
  try {
    const celulares = await prisma.Celular.findMany({ orderBy: { id: "asc" } });
    res.json(celulares);
  } catch (error) {
    console.error("Error al obtener celulares:", error);
    res.status(500).json({ error: "Error al obtener celulares" });
  }
});

app.get("/celulares/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const celular = await prisma.Celular.findUnique({ where: { id } });
    if (!celular) return res.status(404).json({ error: "Celular no encontrado" });
    res.json(celular);
  } catch (error) {
    console.error("Error al obtener celular:", error);
    res.status(500).json({ error: "Error al obtener celular" });
  }
});

// Crear celular (si quieres restringir: usa authMiddleware)
app.post("/celulares", async (req, res) => {
  try {
    const { marca, modelo, ram, almacenamiento, bateria, otros } = req.body;
    if (!marca || !modelo) return res.status(400).json({ error: "Marca y modelo son requeridos" });

    const nuevo = await prisma.Celular.create({
      data: { marca, modelo, ram, almacenamiento, bateria, otros },
    });
    res.status(201).json(nuevo);
  } catch (error) {
    console.error("Error al crear celular:", error);
    res.status(500).json({ error: "Error al crear celular" });
  }
});

// Actualizar celular
app.put("/celulares/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const payload = req.body;
    const actualizado = await prisma.Celular.update({
      where: { id },
      data: payload,
    });
    res.json(actualizado);
  } catch (error) {
    console.error("Error al actualizar celular:", error);
    // si falla por no encontrado
    if (error.code === "P2025") return res.status(404).json({ error: "Celular no encontrado" });
    res.status(500).json({ error: "Error al actualizar celular" });
  }
});

// Eliminar celular
app.delete("/celulares/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.Celular.delete({ where: { id } });
    res.json({ message: "Celular eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar celular:", error);
    if (error.code === "P2025") return res.status(404).json({ error: "Celular no encontrado" });
    res.status(500).json({ error: "Error al eliminar celular" });
  }
});

/* ==============================
   PREGUNTAS y RESPUESTAS
   - GET  /preguntas?celularId=#
   - GET  /preguntas/:id
   - POST /preguntas    (protected)
   - PUT /preguntas/:id (protected, solo autor)
   - DELETE /preguntas/:id (protected, solo autor)
   - GET  /respuestas?preguntaId=#
   - POST /respuestas (protected)
============================== */

app.get("/preguntas", async (req, res) => {
  try {
    const { celularId } = req.query;
    const where = celularId ? { celularId: parseInt(celularId) } : {};
    const preguntas = await prisma.Pregunta.findMany({
      where,
      include: {
        respuestas: { include: { usuario: { select: { nombre: true } } } },
        usuario: { select: { id: true, nombre: true } },
        celular: { select: { id: true, marca: true, modelo: true } },
      },
      orderBy: { creadoEn: "desc" },
    });
    res.json(preguntas);
  } catch (error) {
    console.error("Error en GET /preguntas:", error);
    res.status(500).json({ error: "Error al obtener preguntas" });
  }
});

app.get("/preguntas/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const pregunta = await prisma.Pregunta.findUnique({
      where: { id },
      include: {
        respuestas: { include: { usuario: { select: { nombre: true } } } },
        usuario: { select: { id: true, nombre: true } },
        celular: { select: { id: true, marca: true, modelo: true } },
      },
    });
    if (!pregunta) return res.status(404).json({ error: "Pregunta no encontrada" });
    res.json(pregunta);
  } catch (error) {
    console.error("Error en GET /preguntas/:id:", error);
    res.status(500).json({ error: "Error al obtener pregunta" });
  }
});

// Crear pregunta (requiere token)
app.post("/preguntas", authMiddleware, async (req, res) => {
  try {
    const { titulo, descripcion, celularId } = req.body;
    if (!titulo || !descripcion || !celularId) return res.status(400).json({ error: "Faltan campos" });

    const pregunta = await prisma.Pregunta.create({
      data: {
        titulo,
        descripcion,
        celularId: parseInt(celularId),
        usuarioId: req.userId,
      },
    });
    res.status(201).json(pregunta);
  } catch (error) {
    console.error("Error en POST /preguntas:", error);
    res.status(500).json({ error: "Error al crear pregunta" });
  }
});

// Actualizar pregunta (solo autor)
app.put("/preguntas/:id", authMiddleware, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const pregunta = await prisma.Pregunta.findUnique({ where: { id } });
    if (!pregunta) return res.status(404).json({ error: "Pregunta no encontrada" });
    if (pregunta.usuarioId !== req.userId) return res.status(403).json({ error: "No tienes permiso" });

    const actualizado = await prisma.Pregunta.update({
      where: { id },
      data: { titulo: req.body.titulo ?? pregunta.titulo, descripcion: req.body.descripcion ?? pregunta.descripcion },
    });
    res.json(actualizado);
  } catch (error) {
    console.error("Error en PUT /preguntas/:id:", error);
    res.status(500).json({ error: "Error al actualizar pregunta" });
  }
});

// Eliminar pregunta (solo autor)
app.delete("/preguntas/:id", authMiddleware, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const pregunta = await prisma.Pregunta.findUnique({ where: { id } });
    if (!pregunta) return res.status(404).json({ error: "Pregunta no encontrada" });
    if (pregunta.usuarioId !== req.userId) return res.status(403).json({ error: "No tienes permiso" });

    // eliminar respuestas asociadas (opcional: cascade en DB sería mejor)
    await prisma.Respuesta.deleteMany({ where: { preguntaId: id } });
    await prisma.Pregunta.delete({ where: { id } });

    res.json({ message: "Pregunta y respuestas eliminadas" });
  } catch (error) {
    console.error("Error en DELETE /preguntas/:id:", error);
    res.status(500).json({ error: "Error al eliminar pregunta" });
  }
});

// Respuestas
app.get("/respuestas", async (req, res) => {
  try {
    const { preguntaId } = req.query;
    const where = preguntaId ? { preguntaId: parseInt(preguntaId) } : {};
    const respuestas = await prisma.Respuesta.findMany({
      where,
      include: { usuario: { select: { id: true, nombre: true } } },
      orderBy: { creadoEn: "asc" },
    });
    res.json(respuestas);
  } catch (error) {
    console.error("Error en GET /respuestas:", error);
    res.status(500).json({ error: "Error al obtener respuestas" });
  }
});

// Crear respuesta (requiere token)
app.post("/respuestas", authMiddleware, async (req, res) => {
  try {
    const { respuesta, preguntaId } = req.body;
    if (!respuesta || !preguntaId) return res.status(400).json({ error: "Faltan campos" });

    // validar pregunta existe
    const pregunta = await prisma.Pregunta.findUnique({ where: { id: parseInt(preguntaId) } });
    if (!pregunta) return res.status(404).json({ error: "Pregunta no encontrada" });

    const nueva = await prisma.Respuesta.create({
      data: { respuesta, preguntaId: parseInt(preguntaId), usuarioId: req.userId },
    });
    res.status(201).json(nueva);
  } catch (error) {
    console.error("Error en POST /respuestas:", error);
    res.status(500).json({ error: "Error al crear respuesta" });
  }
});

/* ==============================
   STATS (opcional)
============================== */
app.get("/stats", async (req, res) => {
  try {
    const totalUsuarios = await prisma.Usuario.count();
    const totalCelulares = await prisma.Celular.count();
    const totalPreguntas = await prisma.Pregunta.count();
    res.json({ usuarios: totalUsuarios, celulares: totalCelulares, preguntas: totalPreguntas });
  } catch (error) {
    console.error("Error en /stats:", error);
    res.status(500).json({ error: "Error al obtener stats" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Backend corriendo en http://localhost:${PORT}`));
