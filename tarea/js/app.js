import { curso, estudiantes } from "./datos.js";
import { promedio, estado, reporte } from "./calculos.js";

const nuevo = { ...estudiantes[0], nombre: "Ana María" };
const todos = [...estudiantes, nuevo];

console.log(`Curso: ${curso}`);

const listaReportes = document.querySelector("#reportes");

todos.forEach((est) => {
    const textoReporte = reporte(est);
    console.log(textoReporte);
    
    const li = document.createElement("li");
    li.textContent = textoReporte;
    listaReportes.appendChild(li);
});