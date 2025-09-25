import React, { useEffect, useState } from "react";

interface Brand {
  brand_id: string;
  brand_name: string;
  brand_slug: string;
  device_count: number;
}

const Home: React.FC = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        // ✅ Llamamos directamente a nuestro backend
        const res = await fetch("http://localhost:3000/api/brands");

        if (!res.ok) throw new Error("Error al obtener datos");

        // la API de tu backend ya devuelve { data: [...] }
        const data = await res.json();

        // Si la respuesta es { data: [...] }
        // setBrands(data.data);

        // Si la respuesta es directamente un array (según lo que devolviste en server.js)
        setBrands(data.data || data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar las marcas. Intenta nuevamente.");
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  if (loading) return <p className="text-center mt-6">Cargando marcas...</p>;
  if (error) return <p className="text-center mt-6 text-red-500">{error}</p>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Marcas de Teléfonos
      </h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {brands.map((brand) => (
          <li
            key={brand.brand_id}
            className="border p-4 rounded-lg shadow hover:shadow-md cursor-pointer bg-white"
          >
            <h2 className="text-xl font-semibold">{brand.brand_name}</h2>
            <p className="text-gray-500">
              {brand.device_count} dispositivos disponibles
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
