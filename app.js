// ==========================================
// 1. MAPEO DE ELEMENTOS (DOM)
// ==========================================
const LISTA_VISUAL = document.getElementById("lista-planetas");

// ==========================================
// 2. DATOS (ARRAY DE PLANETAS)
// ==========================================
const planetas = [
    "Mercurio",
    "Venus",
    "Tierra",
    "Marte",
    "Júpiter",
    "Saturno",
    "Urano",
    "Neptuno",
    "Plutón",
];

// ==========================================
// 3. FUNCIONES
// ==========================================

function explorar() {
    // Limpiamos la lista en el HTML antes de empezar
    LISTA_VISUAL.innerHTML = "";

    console.log("--- INICIANDO EXPLORACIÓN (FOR-OF) ---");

    // Usamos el bucle for-of para iterar sobre el array
    for (const planeta of planetas) {
        // 1. Mostrar por consola (como pide el ejercicio)
        console.log("Planeta detectado: " + planeta);

        // 2. Mostrar en la pantalla (para que se vea bonito)
        const item = `
            <li class="flex items-center gap-2 border-b border-[#fca311]/10 pb-1">
                <span class="text-[#fca311]">➤</span> ${planeta}
            </li>`;
        LISTA_VISUAL.insertAdjacentHTML("beforeend", item);
    }

    console.log("--- MISIÓN COMPLETADA ---");
}
