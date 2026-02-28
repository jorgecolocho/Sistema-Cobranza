let ventas = localStorage.getItem("ventas")
  ? JSON.parse(localStorage.getItem("ventas"))
  : [];

let numeroVenta = localStorage.getItem("numeroVenta")
  ? parseInt(localStorage.getItem("numeroVenta"))
  : 0;

const tabla = document.querySelector("#tablaVentas tbody");

let totalPersonas = 0;
let totalDinero = 0;

// 🔥 Cargar al iniciar
cargarTabla();

function calcular() {

  const precio = parseFloat(document.getElementById("precio").value);
  const cantidad = parseInt(document.getElementById("cantidad").value);
  const pago = parseFloat(document.getElementById("pago").value);

  if (!cantidad || cantidad <= 0) {
    alert("Ingrese una cantidad válida");
    return;
  }

  const totalCompra = precio * cantidad;

  if (pago < totalCompra) {
    alert("El pago es insuficiente");
    return;
  }

  const vuelto = pago - totalCompra;

  numeroVenta++;

  ventas.push({
    id: numeroVenta,
    personas: cantidad,
    total: totalCompra,
    pago: pago,
    vuelto: vuelto
  });

  guardarDatos();
  cargarTabla();

  document.getElementById("resultado").innerText =
    "Total: $" + totalCompra.toFixed(2) +
    " | Vuelto: $" + vuelto.toFixed(2);

  document.getElementById("cantidad").value = "";
  document.getElementById("pago").value = "";
}

// 🔥 Cargar tabla
function cargarTabla() {

  tabla.innerHTML = "";
  totalPersonas = 0;
  totalDinero = 0;

  ventas.forEach((venta) => {

    totalPersonas += venta.personas;
    totalDinero += venta.total;

    const fila = tabla.insertRow();

    fila.insertCell(0).innerText = venta.id;
    fila.insertCell(1).innerText = venta.personas;
    fila.insertCell(2).innerText = "$" + venta.total.toFixed(2);
    fila.insertCell(3).innerText = "$" + venta.pago.toFixed(2);
    fila.insertCell(4).innerText = "$" + venta.vuelto.toFixed(2);

    // ❌ YA NO SE CREA BOTÓN ROJO
  });

  document.getElementById("personas").innerText = totalPersonas;
  document.getElementById("total").innerText = totalDinero.toFixed(2);
}

// 🔥 Guardar datos
function guardarDatos() {
  localStorage.setItem("ventas", JSON.stringify(ventas));
  localStorage.setItem("numeroVenta", numeroVenta);
}

// 🔥 REINICIAR TODO
function reiniciarTodo() {

  if (confirm("¿Seguro que quieres borrar todos los registros?")) {

    ventas = [];
    numeroVenta = 0;

    localStorage.removeItem("ventas");
    localStorage.removeItem("numeroVenta");

    document.getElementById("resultado").innerText = "";

    cargarTabla();
  }
}