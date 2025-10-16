import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando carga de datos...");

  /* =============================
     📱 CELULARES
  ============================= */
  const celulares = [
    { marca: "Apple", modelo: "iPhone 15 Pro Max", ram: "8 GB", almacenamiento: "256 GB", bateria: "4422 mAh", otros: "Chip A17 Pro, iOS 17" },
    { marca: "Apple", modelo: "iPhone 14", ram: "6 GB", almacenamiento: "128 GB", bateria: "3279 mAh", otros: "Chip A15 Bionic" },
    { marca: "Samsung", modelo: "Galaxy S24 Ultra", ram: "12 GB", almacenamiento: "256 GB", bateria: "5000 mAh", otros: "Snapdragon 8 Gen 3" },
    { marca: "Samsung", modelo: "Galaxy Z Fold 5", ram: "12 GB", almacenamiento: "512 GB", bateria: "4400 mAh", otros: "Pantalla plegable AMOLED" },
    { marca: "Xiaomi", modelo: "Xiaomi 14 Pro", ram: "16 GB", almacenamiento: "512 GB", bateria: "4880 mAh", otros: "Snapdragon 8 Gen 3" },
    { marca: "Xiaomi", modelo: "Redmi Note 13 Pro+", ram: "8 GB", almacenamiento: "256 GB", bateria: "5000 mAh", otros: "Carga rápida 120W" },
    { marca: "Motorola", modelo: "Edge 50 Pro", ram: "12 GB", almacenamiento: "512 GB", bateria: "4600 mAh", otros: "Carga rápida 125W" },
    { marca: "Motorola", modelo: "Moto G84", ram: "8 GB", almacenamiento: "256 GB", bateria: "5000 mAh", otros: "Pantalla OLED 120Hz" },
    { marca: "Huawei", modelo: "P60 Pro", ram: "8 GB", almacenamiento: "256 GB", bateria: "4815 mAh", otros: "Cámara XMAGE" },
    { marca: "Huawei", modelo: "Mate 60 Pro", ram: "12 GB", almacenamiento: "512 GB", bateria: "5000 mAh", otros: "Chip Kirin 9000S" },
    { marca: "Google", modelo: "Pixel 8 Pro", ram: "12 GB", almacenamiento: "256 GB", bateria: "5050 mAh", otros: "Tensor G3, Android 14" },
    { marca: "Google", modelo: "Pixel 7a", ram: "8 GB", almacenamiento: "128 GB", bateria: "4385 mAh", otros: "Tensor G2" },
    { marca: "OnePlus", modelo: "OnePlus 12", ram: "16 GB", almacenamiento: "512 GB", bateria: "5400 mAh", otros: "Carga 100W" },
    { marca: "OnePlus", modelo: "Nord 3", ram: "8 GB", almacenamiento: "256 GB", bateria: "5000 mAh", otros: "MediaTek Dimensity 9000" },
    { marca: "Oppo", modelo: "Find X7 Ultra", ram: "16 GB", almacenamiento: "512 GB", bateria: "5000 mAh", otros: "Cámaras Hasselblad" },
    { marca: "Realme", modelo: "GT 5 Pro", ram: "12 GB", almacenamiento: "512 GB", bateria: "5400 mAh", otros: "Snapdragon 8 Gen 3" },
    { marca: "Honor", modelo: "Magic 6 Pro", ram: "12 GB", almacenamiento: "512 GB", bateria: "5600 mAh", otros: "Pantalla AMOLED 120Hz" },
    { marca: "Sony", modelo: "Xperia 1 V", ram: "12 GB", almacenamiento: "256 GB", bateria: "5000 mAh", otros: "Cámara Alpha" },
    { marca: "Nokia", modelo: "G60 5G", ram: "6 GB", almacenamiento: "128 GB", bateria: "4500 mAh", otros: "Procesador Snapdragon 695" },
    { marca: "Asus", modelo: "ROG Phone 8 Pro", ram: "16 GB", almacenamiento: "512 GB", bateria: "5500 mAh", otros: "Gaming, Snapdragon 8 Gen 3" },
  ];

  console.log("🚀 Insertando celulares...");
  for (const celular of celulares) {
    await prisma.celular.create({ data: celular });
  }
  console.log("✅ Celulares insertados correctamente.");

  /* =============================
     👥 CLIENTES
  ============================= */
  await prisma.clientes.createMany({
    data: [
      { nombre: "Carlos Pérez", email: "carlos@example.com", telefono: "3001234567", direccion: "Calle 123 #45-67" },
      { nombre: "Ana Gómez", email: "ana@example.com", telefono: "3019876543", direccion: "Carrera 45 #10-20" },
    ],
  });

  /* =============================
     🧑‍💼 VENDEDORES
  ============================= */
  await prisma.vendedores.createMany({
    data: [
      { nombre: "Laura Ramírez", email: "laura@empresa.com" },
      { nombre: "Juan Torres", email: "juan@empresa.com" },
    ],
  });

  /* =============================
     📦 PRODUCTOS
  ============================= */
  await prisma.productos.createMany({
    data: [
      { nombre: "Laptop HP", descripcion: "HP Pavilion 15", precio: 3200000, stock: 5 },
      { nombre: "Mouse Logitech", descripcion: "Mouse inalámbrico", precio: 90000, stock: 20 },
      { nombre: "Teclado Redragon", descripcion: "Teclado mecánico RGB", precio: 250000, stock: 10 },
    ],
  });

  /* =============================
     🧾 FACTURAS Y DETALLES
  ============================= */
  const factura1 = await prisma.facturas.create({
    data: { fecha: new Date(), clienteId: 1, vendedorId: 1, total: 0 },
  });

  const factura2 = await prisma.facturas.create({
    data: { fecha: new Date(), clienteId: 2, vendedorId: 2, total: 0 },
  });

  const detalle1 = await prisma.facturaDetalle.create({
    data: { facturaId: factura1.id, productoId: 1, cantidad: 1, precioUnitario: 3200000, subtotal: 3200000 },
  });

  const detalle2 = await prisma.facturaDetalle.create({
    data: { facturaId: factura1.id, productoId: 2, cantidad: 2, precioUnitario: 90000, subtotal: 180000 },
  });

  const detalle3 = await prisma.facturaDetalle.create({
    data: { facturaId: factura2.id, productoId: 3, cantidad: 1, precioUnitario: 250000, subtotal: 250000 },
  });

  const totalFactura1 = detalle1.subtotal + detalle2.subtotal;
  const totalFactura2 = detalle3.subtotal;

  await prisma.facturas.update({ where: { id: factura1.id }, data: { total: totalFactura1 } });
  await prisma.facturas.update({ where: { id: factura2.id }, data: { total: totalFactura2 } });

  console.log("✅ Datos de ejemplo insertados correctamente.");
}

/* =============================
   🚀 EJECUCIÓN
============================= */
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Error al ejecutar seed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });


  