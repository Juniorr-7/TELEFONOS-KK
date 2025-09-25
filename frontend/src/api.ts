const BASE_URL = "http://localhost:3000";

export const registerUser = async (nombre: string, email: string, password: string) => {
  try {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, password }),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en registerUser:", error);
    throw error;
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en loginUser:", error);
    throw error;
  }
};

export const getCelulares = async () => {
  try {
    const res = await fetch(`${BASE_URL}/celulares`);
    return await res.json();
  } catch (error) {
    console.error("Error en getCelulares:", error);
    throw error;
  }
};

export const getPreguntasByCelular = async (celularId: number) => {
  try {
    const res = await fetch(`${BASE_URL}/preguntas?celularId=${celularId}`);
    return await res.json();
  } catch (error) {
    console.error("Error en getPreguntasByCelular:", error);
    throw error;
  }
};

export const createPregunta = async (token: string, titulo: string, descripcion: string, celularId: number) => {
  try {
    const res = await fetch(`${BASE_URL}/preguntas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ titulo, descripcion, celularId }),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en createPregunta:", error);
    throw error;
  }
};