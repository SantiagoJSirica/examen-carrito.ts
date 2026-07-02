
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}

interface ItemCarrito {
  productId: number;
  nombre: string;
  precio: number;
  cantidad: number;
  subtotal: number;
}

const productosDisponibles: Producto[] = [
  { id: 1, nombre: "Notebook Lenovo", precio: 450000, stock: 5, categoria: "tecnologia" },
  { id: 2, nombre: "Mouse Inalámbrico", precio: 15000, stock: 20, categoria: "tecnologia" },
  { id: 3, nombre: "Zapatillas Nike", precio: 80000, stock: 10, categoria: "deportes" },
  { id: 4, nombre: "Remera Algodón", precio: 12000, stock: 0, categoria: "ropa" },
];

const carrito: ItemCarrito[] = [];


function agregarProducto(id: number, cantidad: number): void {

  if (cantidad <= 0) {
    throw new Error(
      `La cantidad debe ser mayor a 0. Se recibió: ${cantidad}`
    );
  }


  const producto: Producto | undefined = productosDisponibles.find(
    (p) => p.id === id
  );

  if (!producto) {
    throw new Error(`El producto con ID ${id} no existe en el catálogo.`);
  }


  if (producto.stock < cantidad) {
    throw new Error(
      `Stock insuficiente para "${producto.nombre}". ` +
        `Solicitado: ${cantidad}, Disponible: ${producto.stock}.`
    );
  }


  const itemExistente: ItemCarrito | undefined = carrito.find(
    (item) => item.productId === id
  );

  if (itemExistente) {

    itemExistente.cantidad += cantidad;
    itemExistente.subtotal = itemExistente.cantidad * itemExistente.precio;
  } else {
 
    const nuevoItem: ItemCarrito = {
      productId: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: cantidad,
      subtotal: producto.precio * cantidad,
    };
    carrito.push(nuevoItem);
  }


  producto.stock -= cantidad;

  console.log(
    `✅ Se agregaron ${cantidad} unidad(es) de "${producto.nombre}" al carrito.`
  );
}


function mostrarDesgloseCarrito(): void {
  const subtotalNeto: number = carrito.reduce(
    (acumulado, item) => acumulado + item.subtotal,
    0
  );

  const superaUmbral: boolean = subtotalNeto > 100000;
  const descuento: number = superaUmbral ? subtotalNeto * 0.1 : 0;

  const baseConDescuento: number = subtotalNeto - descuento;
  const iva: number = baseConDescuento * 0.21;

  const totalFinal: number = subtotalNeto - descuento + iva;

  console.log("\n--- 🧾 DESGLOSE DEL CARRITO ---");
  carrito.forEach((item) => {
    console.log(
      `  ${item.nombre} | Cant: ${item.cantidad} | Precio unit: $${item.precio} | Subtotal: $${item.subtotal}`
    );
  });
  console.log(`Subtotal Neto:        $${subtotalNeto.toFixed(2)}`);
  console.log(
    `Descuento (${superaUmbral ? "10%" : "0%"}):     $${descuento.toFixed(2)}`
  );
  console.log(`IVA (21%):             $${iva.toFixed(2)}`);
  console.log(`TOTAL FINAL:           $${totalFinal.toFixed(2)}`);
  console.log("--------------------------------\n");
}


console.log("=== INICIO DE SIMULACIÓN ===\n");


try {
  agregarProducto(1, 1); // Notebook Lenovo
  agregarProducto(2, 2); // Mouse Inalámbrico
  mostrarDesgloseCarrito();
} catch (error) {
  console.error(" Error inesperado en Caso 1:", (error as Error).message);
}


try {
  agregarProducto(1, 10);
} catch (error) {
  console.error(" Caso 2 - Error de Stock:", (error as Error).message);
}


try {
  agregarProducto(4, 1); // Remera Algodón (stock 0)
} catch (error) {
  console.error(" Caso 3 - Producto sin Stock:", (error as Error).message);
}

try {
  agregarProducto(999, 1);
} catch (error) {
  console.error(" Caso 4 - Producto Inexistente:", (error as Error).message);
}

console.log("=== FIN DE SIMULACIÓN ===");