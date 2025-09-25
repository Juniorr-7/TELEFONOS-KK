import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwtPkg from "jsonwebtoken";



const { sign, verify, TokenExpiredError } = jwtPkg;

const prisma = new PrismaClient();
const app = express();

// Configurar CORS
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

// ✅ Registro
app.post("/auth/register", async (req, res) => {
  const { nombre, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.Usuario.create({
      data: { nombre, email, password: hashedPassword },
    });
    res.json({ message: "Usuario creado", user });
  } catch (error) {
    console.error("Error en registro:", error);
    res.status(500).json({ error: "Error al registrar" });
  }
});

// ✅ Login
app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.Usuario.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ error: "Usuario no encontrado" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: "Contraseña incorrecta" });

    const token = sign({ userId: user.id }, "your_jwt_secret", { expiresIn: "1h" });
    res.json({ token });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ error: "Error al loguear" });
  }
});

// ✅ Celulares
app.get("/celulares", async (req, res) => {
  try {
    const celulares = await prisma.Celular.findMany();
    res.json(celulares);
  } catch (error) {
    console.error("Error en celulares:", error);
    res.status(500).json({ error: "Error al obtener celulares" });
  }
});

// ✅ Preguntas
app.get("/preguntas", async (req, res) => {
  const { celularId } = req.query;
  try {
    const preguntas = await prisma.Pregunta.findMany({
      where: celularId ? { celularId: parseInt(celularId) } : {},
      include: { respuestas: true, usuario: { select: { nombre: true } } },
    });
    res.json(preguntas);
  } catch (error) {
    console.error("Error en preguntas:", error);
    res.status(500).json({ error: "Error al obtener preguntas" });
  }
});

// ✅ Crear pregunta (requiere token)
app.post("/preguntas", async (req, res) => {
  const { titulo, descripcion, celularId } = req.body;
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Token requerido" });

  try {
    const token = authHeader.split(" ")[1];
    const decoded = verify(token, "your_jwt_secret");
    const pregunta = await prisma.Pregunta.create({
      data: {
        titulo,
        descripcion,
        celularId: parseInt(celularId),
        usuarioId: decoded.userId,
      },
    });
    res.json(pregunta);
  } catch (error) {
    console.error("Error en crear pregunta:", error);
    if (error instanceof TokenExpiredError) {
      return res.status(401).json({ error: "Token expirado" });
    }
    res.status(401).json({ error: "Token inválido o error al crear pregunta" });
  }
});

// ✅ Crear respuesta (requiere token)
app.post("/respuestas", async (req, res) => {
  const { respuesta, preguntaId } = req.body;
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Token requerido" });

  try {
    const token = authHeader.split(" ")[1];
    const decoded = verify(token, "your_jwt_secret");
    const nuevaRespuesta = await prisma.Respuesta.create({
      data: {
        respuesta,
        preguntaId: parseInt(preguntaId),
        usuarioId: decoded.userId,
      },
    });
    res.json(nuevaRespuesta);
  } catch (error) {
    console.error("Error en crear respuesta:", error);
    res.status(401).json({ error: "Token inválido o error al crear respuesta" });
  }
});

// ✅ Stats
app.get("/stats", async (req, res) => {
  try {
    const totalUsuarios = await prisma.Usuario.count();
    const totalCelulares = await prisma.Celular.count();
    const totalPreguntas = await prisma.Pregunta.count();
    res.json({ usuarios: totalUsuarios, celulares: totalCelulares, preguntas: totalPreguntas });
  } catch (error) {
    console.error("Error en stats:", error);
    res.status(500).json({ error: "Error al obtener estadísticas" });
  }
});


// ---------- API externa de celulares ----------

const EXTERNAL_API = "https://api-mobilespecs.azharimm.dev/v2";

// Lista de marcas
app.get("/api/brands", async (req, res) => {
  try {
    const response = await fetch(`${EXTERNAL_API}/brands`, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`API externa respondió ${response.status}`);
    }

    const data = await response.json();
    res.json(data.data); // devolvemos solo las marcas
  } catch (error) {
    console.error("Error al obtener marcas:", error);
    res.status(500).json({ error: "Error al obtener marcas desde la API externa" });
  }
});

// Modelos de una marca
app.get("/api/brands/:brandSlug", async (req, res) => {
  const { brandSlug } = req.params;
  try {
    const response = await fetch(`${EXTERNAL_API}/brands/${brandSlug}`, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`API externa respondió ${response.status}`);
    }

    const data = await response.json();
    res.json(data.data); // devolvemos solo los modelos
  } catch (error) {
    console.error("Error al obtener modelos:", error);
    res.status(500).json({ error: "Error al obtener modelos desde la API externa" });
  }
});






// 🚀 Iniciar
app.listen(3000, () => console.log("Backend corriendo en http://localhost:3000"));
