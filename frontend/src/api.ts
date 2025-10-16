const BASE_URL = "http://localhost:3000";

/* ==================== USUARIOS ==================== */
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

/* ==================== CELULARES ==================== */
export const getCelulares = async () => {
  try {
    const res = await fetch(`${BASE_URL}/celulares`);
    return await res.json();
  } catch (error) {
    console.error("Error en getCelulares:", error);
    throw error;
  }
};

export const getCelularById = async (id: number) => {
  try {
    const res = await fetch(`${BASE_URL}/celulares/${id}`);
    return await res.json();
  } catch (error) {
    console.error("Error en getCelularById:", error);
    throw error;
  }
};

export const createCelular = async (token: string, data: any) => {
  try {
    const res = await fetch(`${BASE_URL}/celulares`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en createCelular:", error);
    throw error;
  }
};

export const updateCelular = async (token: string, id: number, data: any) => {
  try {
    const res = await fetch(`${BASE_URL}/celulares/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en updateCelular:", error);
    throw error;
  }
};

export const deleteCelular = async (token: string, id: number) => {
  try {
    const res = await fetch(`${BASE_URL}/celulares/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (error) {
    console.error("Error en deleteCelular:", error);
    throw error;
  }
};

/* ==================== PREGUNTAS ==================== */
export const getPreguntas = async () => {
  try {
    const res = await fetch(`${BASE_URL}/preguntas`);
    return await res.json();
  } catch (error) {
    console.error("Error en getPreguntas:", error);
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

export const updatePregunta = async (token: string, id: number, data: any) => {
  try {
    const res = await fetch(`${BASE_URL}/preguntas/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en updatePregunta:", error);
    throw error;
  }
};

export const deletePregunta = async (token: string, id: number) => {
  try {
    const res = await fetch(`${BASE_URL}/preguntas/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (error) {
    console.error("Error en deletePregunta:", error);
    throw error;
  }
};
