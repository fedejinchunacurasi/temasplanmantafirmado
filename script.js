/* =========================================================
   PLAN DE MANTENIMIENTO VIAL — datos y comportamiento
   ========================================================= */

/* ---------- Integrantes ---------- */
const TEAM = [
  { id:"i1", name:"Integrante 1", role:"Diagnóstico y Estrategia", color:"#E4590F" },
  { id:"i2", name:"Integrante 2", role:"Inventario y Control",     color:"#4B7A5B" },
  { id:"i3", name:"Integrante 3", role:"Estudios de Campo y Logística", color:"#3C5563" },
  { id:"i4", name:"Integrante 4", role:"Programación y Seguridad", color:"#EFB123" },
  { id:"i5", name:"Integrante 5", role:"Presupuesto y Sostenibilidad", color:"#8A5A2B" },
];

/* ---------- Fases del flujo de trabajo (ruta crítica) ---------- */
const PHASES = [
  { id:"p1", km:"KM 01", when:"Semana 1", title:"Fase 1 — Fundamentos",
    why:"Se hacen en paralelo porque nadie depende de nadie todavía, pero TODO lo demás depende de ellos: tránsito, suelos, canteras y normas aplicables se citan en casi cada capítulo posterior.",
    chapters:["3","4","5"] },
  { id:"p2", km:"KM 02", when:"Semana 2", title:"Fase 2 — Diagnóstico de campo",
    why:"Cadena estricta 6 → 7 → 8: no se puede evaluar el pavimento (7) sin el inventario de calzada (6), ni identificar deterioros (8) sin la evaluación (7).",
    chapters:["6","7","8"] },
  { id:"p3", km:"KM 03", when:"Semana 3", title:"Fase 3 — Análisis",
    why:"El diagnóstico de causas (9) necesita el cuadro de fallas cerrado (8); la selección de mantenimiento (10) necesita el diagnóstico (9) resuelto.",
    chapters:["9","10"] },
  { id:"p4", km:"KM 04", when:"Semana 3–4", title:"Fase 4 — Planificación",
    why:"La priorización (11) cruza fallas (8) con el tipo de mantenimiento (10); el programa de actividades (12) recién se arma con la priorización lista.",
    chapters:["11","12"] },
  { id:"p5", km:"KM 05", when:"Semana 4", title:"Fase 5 — Implementación",
    why:"Recursos, presupuesto, seguridad y ambiental se redactan en paralelo porque todos comparten un mismo insumo ya cerrado: el cronograma (12).",
    chapters:["13","14","15","16"] },
  { id:"p6", km:"KM 06", when:"Semana 5", title:"Fase 6 — Cierre técnico",
    why:"Los indicadores de seguimiento (17) resumen metas que solo existen si 10, 11 y 12 ya están aprobados. Con esto el cuerpo técnico queda completo.",
    chapters:["17"],
    closing:true },
];

/* ---------- Capítulos (Cap. 3 al 17) ---------- */
const CHAPTERS = [
  {
    num:"3", km:"Km 03+000", title:"Información General de la Vía",
    integrante:"i1", phase:"p1",
    resumen:[
      "Memoria descriptiva: antecedentes del tramo, descripción general, justificación y alcance del plan.",
      "Ficha técnica de la vía: ubicación, clasificación, longitud, ancho de calzada, IMDA, clima y topografía."
    ],
    software:[
      {n:"Word / Google Docs", u:"redacción de la memoria descriptiva"},
      {n:"Google Earth Pro / QGIS", u:"mapa de ubicación y contexto del tramo"},
      {n:"Excel", u:"armar la ficha técnica de datos generales"},
    ],
    tip:"Coordina con el integrante del Capítulo 4 antes de cerrar los datos de tránsito (IMDA) y clima: son los mismos que se usan en Estudios Básicos, no los dupliques con cifras distintas."
  },
  {
    num:"4", km:"Km 04+000", title:"Estudios Básicos",
    integrante:"i3", phase:"p1",
    resumen:[
      "Informe topográfico: metodología del levantamiento, BMs, perfil longitudinal y secciones transversales.",
      "Informe de suelos: ensayos CBR, Proctor, granulometría, clasificación SUCS/AASHTO y recomendaciones de material.",
      "Canteras y fuentes de agua: ubicación, reservas, calidad, distancias de acarreo y permisos."
    ],
    software:[
      {n:"AutoCAD Civil 3D / Global Mapper", u:"procesar el levantamiento topográfico y generar perfiles"},
      {n:"QGIS", u:"ubicar canteras y fuentes de agua en un mapa georreferenciado"},
      {n:"Excel", u:"registrar y ordenar los ensayos de laboratorio"},
      {n:"Dron + Pix4D / DroneDeploy", u:"opcional, si se cuenta con levantamiento aéreo"},
    ],
    tip:"Es el capítulo más extenso del plan. Empiézalo primero: sus resultados (suelos, canteras, topografía) son insumo directo de los Capítulos 6, 8, 14 y 16."
  },
  {
    num:"5", km:"Km 05+000", title:"Marco Normativo",
    integrante:"i4", phase:"p1",
    resumen:[
      "Listar únicamente las normas efectivamente aplicadas en el plan: RNGIV, Manual de Conservación Vial, EG-2013, Manual de Inventarios Viales, Manual PCI, etc."
    ],
    software:[
      {n:"Word", u:"redacción y formato de citas normativas"},
      {n:"Portal web del MTC", u:"verificar la vigencia de cada norma citada"},
    ],
    tip:"Capítulo corto y sin dependencias técnicas: puedes avanzarlo desde el primer día, en paralelo a los estudios básicos, sin esperar a nadie."
  },
  {
    num:"6", km:"Km 06+000", title:"Inventario de Condición Vial",
    integrante:"i2", phase:"p2",
    resumen:[
      "Levantamiento por progresiva de calzada, bermas y cunetas.",
      "Inventario de señalización vertical y horizontal.",
      "Inventario de drenaje y obras de arte (alcantarillas, badenes, muros, guardavías)."
    ],
    software:[
      {n:"ArcGIS Survey123 / KoBoToolbox / Fulcrum", u:"recolectar datos en campo con georreferenciación"},
      {n:"Excel", u:"consolidar el inventario por progresiva"},
      {n:"QGIS", u:"mapas temáticos por tipo de elemento"},
    ],
    tip:"No se puede iniciar sin el levantamiento topográfico del Capítulo 4. A su vez, es el insumo principal para la evaluación del pavimento (Cap. 7) y la identificación de deterioros (Cap. 8)."
  },
  {
    num:"7", km:"Km 07+000", title:"Evaluación del Estado del Pavimento",
    integrante:"i5", phase:"p2",
    resumen:[
      "Metodología de inspección: visual, índice de condición del afirmado (adaptación del PCI) y evaluación funcional.",
      "Presentación de tipo de falla, severidad y extensión como insumo para el Capítulo 8."
    ],
    software:[
      {n:"Excel", u:"planillas de cálculo del índice tipo PCI adaptado"},
      {n:"HDM-4 / dTIMS", u:"opcional, como referencia de gestión de pavimentos"},
    ],
    tip:"Depende directamente del inventario de calzada (Cap. 6). Debe quedar cerrado antes de que el Capítulo 8 pueda tabular los deterioros."
  },
  {
    num:"8", km:"Km 08+000", title:"Identificación de Deterioros",
    integrante:"i3", phase:"p2",
    resumen:[
      "Cuadro de fallas: ahuellamiento, baches, pérdida de material, ondulaciones, encalaminado, erosión de plataforma.",
      "Registro fotográfico por tipo de falla, severidad y área/unidad afectada."
    ],
    software:[
      {n:"Excel", u:"tabla de deterioros con severidad y extensión"},
      {n:"AutoCAD", u:"croquis de ubicación de fallas por progresiva"},
      {n:"App de fotos georreferenciadas", u:"evidencia fotográfica ordenada por punto"},
    ],
    tip:"Usa como base el inventario (Cap. 6) y la evaluación (Cap. 7). Sus resultados alimentan directamente el diagnóstico (Cap. 9) y los metrados del presupuesto (Cap. 14)."
  },
  {
    num:"9", km:"Km 09+000", title:"Diagnóstico",
    integrante:"i1", phase:"p3",
    resumen:[
      "Explicar las causas de los deterioros identificados: pérdida de finos, drenaje deficiente, falta de bombeo transversal, sobrecarga vehicular, material de baja calidad, falta de mantenimiento oportuno."
    ],
    software:[
      {n:"Word", u:"redacción técnica del diagnóstico"},
      {n:"Excel", u:"cruzar el cuadro de fallas con posibles causas"},
    ],
    tip:"No lo inicies antes de tener consolidado el Capítulo 8. Este diagnóstico es la base directa para elegir el tipo de mantenimiento en el Capítulo 10."
  },
  {
    num:"10", km:"Km 10+000", title:"Selección del Tipo de Mantenimiento",
    integrante:"i1", phase:"p3",
    resumen:[
      "Clasificación de actividades de mantenimiento rutinario y periódico según el Manual de Mantenimiento y Conservación Vial 2018 del MTC."
    ],
    software:[
      {n:"Word", u:"redacción de la matriz falla → actividad"},
      {n:"Manual MTC (consulta digital)", u:"verificar la clasificación oficial de actividades"},
    ],
    tip:"Depende directamente del diagnóstico (Cap. 9). Sus resultados definen el contenido de los Capítulos 11 al 16, así que conviene cerrarlo sin apuro pero sin demorarlo."
  },
  {
    num:"11", km:"Km 11+000", title:"Priorización de Intervenciones",
    integrante:"i2", phase:"p4",
    resumen:[
      "Matriz de tramos por estado (bueno / regular / malo) y prioridad de intervención (baja / media / alta)."
    ],
    software:[
      {n:"Excel", u:"matriz de priorización por tramo"},
      {n:"QGIS", u:"mapa de prioridades a lo largo de la vía"},
    ],
    tip:"Requiere el cuadro de fallas (Cap. 8) y el tipo de mantenimiento ya definido (Cap. 10). No se puede priorizar lo que aún no está clasificado."
  },
  {
    num:"12", km:"Km 12+000", title:"Programa de Actividades",
    integrante:"i4", phase:"p4",
    resumen:[
      "Cronograma consolidado tipo Gantt que integra mantenimiento rutinario y periódico.",
      "Programación detallada del mantenimiento periódico y del mantenimiento rutinario, por tramo o frecuencia."
    ],
    software:[
      {n:"MS Project / ProjectLibre", u:"construir el diagrama de Gantt consolidado"},
      {n:"Excel", u:"cronogramas de detalle por tramo o frecuencia"},
    ],
    tip:"Es el capítulo bisagra del plan: no avanza sin la priorización (Cap. 11) y, a la vez, es insumo obligatorio de Recursos (13), Presupuesto (14), Seguridad (15) y Ambiental (16)."
  },
  {
    num:"13", km:"Km 13+000", title:"Recursos",
    integrante:"i3", phase:"p5",
    resumen:[
      "Personal requerido: residente, supervisor, capataz, operadores, peones.",
      "Equipos, maquinaria y herramientas manuales según el cronograma."
    ],
    software:[
      {n:"Excel", u:"cuadro de personal y maquinaria por actividad"},
      {n:"S10 Costos y Presupuestos", u:"vincular recursos con rendimientos para el presupuesto"},
    ],
    tip:"Depende del cronograma (Cap. 12). Coordina con el integrante del Capítulo 14: ambos usan los mismos rendimientos de mano de obra y equipo."
  },
  {
    num:"14", km:"Km 14+000", title:"Presupuesto",
    integrante:"i5", phase:"p5",
    resumen:[
      "Resumen de metrados por partida (rutinaria y periódica).",
      "Presupuesto de mantenimiento periódico, rutinario y presupuesto general consolidado (mano de obra, materiales, equipos, gastos generales, utilidad, IGV)."
    ],
    software:[
      {n:"S10 Costos y Presupuestos", u:"estándar peruano para metrados, APU y presupuesto"},
      {n:"Excel", u:"resúmenes de metrados y presupuesto consolidado"},
    ],
    tip:"Junto con el Capítulo 4, es el más pesado del plan. Necesita cerrados el cronograma (12), los recursos (13) y las cantidades del inventario y deterioros (6 y 8)."
  },
  {
    num:"15", km:"Km 15+000", title:"Plan de Seguridad",
    integrante:"i4", phase:"p5",
    resumen:[
      "Señalización temporal, desvíos, EPP, control del tránsito y plan de emergencias durante la ejecución del mantenimiento."
    ],
    software:[
      {n:"AutoCAD", u:"planos de señalización temporal y desvíos"},
      {n:"Manual de Dispositivos de Control del Tránsito (consulta)", u:"verificar señalización reglamentaria"},
    ],
    tip:"Se redacta en paralelo a Recursos y Presupuesto, una vez que el cronograma (Cap. 12) ya está definido y aprobado."
  },
  {
    num:"16", km:"Km 16+000", title:"Plan Ambiental",
    integrante:"i5", phase:"p5",
    resumen:[
      "Control de polvo, manejo de residuos, control de derrames, protección de drenajes.",
      "Manejo ambiental de las canteras y fuentes de agua utilizadas, incluyendo restauración de áreas afectadas."
    ],
    software:[
      {n:"Word", u:"redacción del plan de manejo ambiental"},
      {n:"QGIS", u:"mapa de áreas ambientalmente sensibles"},
    ],
    tip:"Usa directamente la información de canteras y fuentes de agua del Capítulo 4.3. Redáctalo junto con el cronograma ya definido (Cap. 12)."
  },
  {
    num:"17", km:"Km 17+000", title:"Indicadores de Seguimiento",
    integrante:"i2", phase:"p6",
    resumen:[
      "Indicadores de gestión: % de vía perfilada/recargada, N° de baches reparados, km mantenidos, tiempo de respuesta, índice de condición del afirmado, nivel de servicio."
    ],
    software:[
      {n:"Excel", u:"tablero simple de indicadores"},
      {n:"Power BI / Google Data Studio", u:"opcional, si se quiere un dashboard visual"},
    ],
    tip:"Se redacta al final, cuando ya están definidas las metas de los Capítulos 10 al 16. Cierra el desarrollo técnico antes de pasar a Conclusiones y Recomendaciones."
  },
];

/* ---------- helpers ---------- */
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));
const chapterByNum = n => CHAPTERS.find(c => c.num === n);
const memberById = id => TEAM.find(m => m.id === id);

/* ---------- navegación entre vistas ---------- */
function goToView(viewId){
  $$(".view").forEach(v => v.classList.toggle("is-active", v.dataset.view === viewId));
  $$(".navlink").forEach(b => b.classList.toggle("is-active", b.dataset.view === viewId));
  document.getElementById("mainNav").closest(".topbar").classList.remove("is-open");
  window.scrollTo({top:0, behavior:"smooth"});
}

function initNav(){
  $$(".navlink").forEach(btn=>{
    btn.addEventListener("click", ()=> goToView(btn.dataset.view));
  });
  $$("[data-goto]").forEach(btn=>{
    btn.addEventListener("click", ()=> goToView(btn.dataset.goto));
  });
  const toggle = document.getElementById("menuToggle");
  toggle.addEventListener("click", ()=>{
    const bar = toggle.closest(".topbar");
    const open = bar.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

/* ---------- render: equipo / capítulos ---------- */
function chapterCardHTML(ch){
  const phase = PHASES.find(p => p.id === ch.phase);
  const softwareHTML = ch.software.map(s => `
    <div class="soft-item"><span><b>${s.n}</b> — ${s.u}</span></div>
  `).join("");
  const resumenHTML = ch.resumen.map(r => `<li>${r}</li>`).join("");

  return `
    <article class="chapter" data-chapter="${ch.num}">
      <button class="chapter__head" aria-expanded="false">
        <span class="chapter__km">${ch.km}</span>
        <span class="chapter__title">Cap. ${ch.num} · ${ch.title}</span>
        <span class="chapter__phase-tag">${phase.title.replace("Fase ", "Fase ")}</span>
        <span class="chapter__chevron"></span>
      </button>
      <div class="chapter__body">
        <div class="chapter__body-inner">
          <div class="chapter__block">
            <h4>Qué contiene</h4>
            <ul>${resumenHTML}</ul>
          </div>
          <div class="chapter__block">
            <h4>Software sugerido</h4>
            <div class="soft-list">${softwareHTML}</div>
          </div>
          <div class="chapter__block">
            <div class="tip-box"><b>Sugerencia:</b> ${ch.tip}</div>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderTeam(){
  const tabsEl = document.getElementById("teamTabs");
  const panelsEl = document.getElementById("teamPanels");

  tabsEl.innerHTML = TEAM.map((m, i) => `
    <button class="team-tab ${i===0?'is-active':''}" data-member="${m.id}" role="tab">
      <span class="team-tab__badge" style="background:${m.color}">${m.id.replace('i','')}</span>
      ${m.name}
    </button>
  `).join("");

  panelsEl.innerHTML = TEAM.map((m, i) => {
    const chs = CHAPTERS.filter(c => c.integrante === m.id);
    const chNums = chs.map(c => `Cap. ${c.num}`).join(" · ");
    return `
      <div class="team-panel ${i===0?'is-active':''}" data-member-panel="${m.id}">
        <div class="member-card">
          <div class="member-id" style="border-left:6px solid ${m.color}">
            <p class="member-id__label">Ficha de asignación</p>
            <h3 class="member-id__name">${m.name}</h3>
            <p class="member-id__role">${m.role}</p>
            <p class="member-id__count">${chs.length} capítulos&nbsp;·&nbsp;${chNums}</p>
          </div>
          <div class="member-chapters">
            <p class="member-chapters__intro">Capítulos asignados, combinados a propósito entre distintos tipos
            de contenido (campo, análisis, gestión) para que ${m.name.toLowerCase()} conozca varias partes del plan.</p>
            ${chs.map(chapterCardHTML).join("")}
          </div>
        </div>
      </div>
    `;
  }).join("");

  // tab switching
  $$(".team-tab", tabsEl).forEach(btn=>{
    btn.addEventListener("click", ()=>{
      $$(".team-tab", tabsEl).forEach(b=>b.classList.toggle("is-active", b===btn));
      $$(".team-panel", panelsEl).forEach(p=>p.classList.toggle("is-active", p.dataset.memberPanel===btn.dataset.member));
    });
  });

  // accordion
  panelsEl.addEventListener("click", (e)=>{
    const head = e.target.closest(".chapter__head");
    if(!head) return;
    const chapter = head.closest(".chapter");
    const body = chapter.querySelector(".chapter__body");
    const isOpen = chapter.classList.toggle("is-open");
    head.setAttribute("aria-expanded", isOpen ? "true" : "false");
    body.style.maxHeight = isOpen ? body.scrollHeight + "px" : null;
  });
}

/* ---------- render: flujo de trabajo ---------- */
function phaseCardHTML(phase){
  const chips = phase.chapters.map(num=>{
    const ch = chapterByNum(num);
    const m = memberById(ch.integrante);
    return `
      <span class="phase-chip">
        <span class="phase-chip__num">${ch.num}</span>
        <span>${ch.title}<br><span class="phase-chip__owner">${m.name}</span></span>
      </span>
    `;
  }).join("");

  const closingNote = phase.closing ? `
    <p class="phase__note">Con esta fase cerrada recién se redactan, en conjunto, el Capítulo 18
    (Conclusiones) y el Capítulo 19 (Recomendaciones).</p>
  ` : "";

  return `
    <div class="phase">
      <div class="phase__marker">
        <div class="phase__km"><small>FASE</small><span>${phase.km.replace('KM ','')}</span></div>
        <div class="phase__when">${phase.when}</div>
      </div>
      <div class="phase__card">
        <h3 class="phase__title">${phase.title}</h3>
        <p class="phase__why">${phase.why}</p>
        <div class="phase__chips">${chips}</div>
        ${closingNote}
      </div>
    </div>
  `;
}

function renderRoute(){
  const track = document.getElementById("routeTrack");
  track.innerHTML = PHASES.map(phaseCardHTML).join("");
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", ()=>{
  initNav();
  renderTeam();
  renderRoute();
});
