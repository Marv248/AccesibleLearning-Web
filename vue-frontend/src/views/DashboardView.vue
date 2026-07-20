<template>
  <div class="content-view">
    <!-- Breadcrumbs -->
    <div class="breadcrumbs">
      <router-link to="/dashboard" class="breadcrumb-item">Inicio</router-link>
      <span class="breadcrumb-separator">/</span>
      <span class="breadcrumb-item active">Dashboards</span>
    </div>    
    <div class="topbar">
      <div>
        <h2 class="view-title">Dashboard General</h2>
        <p class="view-subtitle">Métricas y estadísticas globales de tus recursos académicos.</p>
      </div>
    </div>

    <div v-if="cargando" class="estado-carga">
      <div class="spinner"></div>
      <p>Procesando estadísticas...</p>
    </div>

    <div v-else-if="noDataGeneral" class="no-data-chart-global">Datos insuficientes o inexistentes.</div>

    <div v-else class="dashboard-layout">
      <!-- Dashboard A1: Tarjetas de Materias (Columna Izquierda) -->
      <aside class="materias-sidebar">
        <h3 class="section-title">Tus materias</h3>
        <div class="cards-vertical">
          
          <!-- Tarjetas con métricas 2 -->
           <div
              v-for="(materia, idx) in materiasStats"
              :key="materia.id"
              class="materia-card"
              :style="{
                background: materia.slug?.startsWith('http')
                  ? `url('${materia.slug}') center/cover no-repeat`
                  : getGradient(idx)
              }"
              @click="irATemas(materia)"
            >
              <!-- Overlay oscuro para legibilidad cuando hay imagen de fondo -->
              <div v-if="materia.slug" class="materia-card-img-overlay"></div>
              <div class="materia-card-content">
                <h4 class="materia-title">{{ materia.nombre }}</h4>
                <div class="materia-metrics">
                  <div class="metric metric-alumnos" :class="{ 'metric-empty': materia.alumnosInscritos === 0 }">
                    <template v-if="materia.alumnosInscritos > 0">
                      <span class="metric-value">{{ materia.alumnosInscritos }}</span>
                      <span class="metric-label">Alumnos</span>
                    </template>
                    <span v-else class="metric-empty-text">Sin alumnos inscritos</span>
                  </div>
                  <div class="metric">
                    <span class="metric-value">{{ materia.totalTemas }}</span>
                    <span class="metric-label">Temas</span>
                  </div>
                </div>
              </div>
              <div class="materia-card-footer">

                <span class="materia-action-link">Ver Temas &rarr;</span>
              </div>
            </div>
          <!-- Mensaje si no hay materias -->
          <div v-if="materiasStats.length === 0" class="no-data-chart-inner">
            No tienes materias registradas o con datos suficientes.
          </div>
        </div>
      </aside>

      <!-- Gráficos (Columna Derecha) -->
      <div class="charts-grid">
        <!-- Dashboard A2: Contenido Académico Generado -->
        <section class="chart-card chart-a2">
          <h3 class="chart-title">Contenido Generado (Últimos Meses)</h3>
          <div v-if="noDataA2" class="no-data-chart-inner">No hay contenido generado aún.</div>
          <div v-else class="chart-container">
            <apexchart type="line" height="100%" :options="chartA2Options" :series="chartA2Series"></apexchart>
          </div>
        </section>

        <!-- Dashboard A3: Materias Más Activas -->
        <section class="chart-card chart-a3">
          <h3 class="chart-title">Materias con Más Actividad</h3>
          <div v-if="noDataA3" class="no-data-chart-inner">No hay intentos de ejercicios aún.</div>
          <div v-else class="chart-container">
            <apexchart type="bar" height="100%" :options="chartA3Options" :series="chartA3Series"></apexchart>
          </div>
        </section>

        <!-- Dashboard A4: Usuarios Activos vs Inactivos -->
        <section class="chart-card chart-a4">
          <h3 class="chart-title">Estado de Usuarios</h3>
          <div v-if="noDataA4" class="no-data-chart-inner">No hay datos de conexión de usuarios aún.</div>
          <div v-else class="chart-container">
            <apexchart type="donut" height="100%" :options="chartA4Options" :series="chartA4Series"></apexchart>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import api from '../api/axios';

const router = useRouter();
const authStore = useAuthStore();
const idUsuario = authStore.user?.idUsuario;

const cargando = ref(true);
const noDataA2 = ref(false); // ahora significa "sin recursos por materia"
const noDataA3 = ref(false);
const noDataA4 = ref(false);
const noDataGeneral = ref(false);

// Datos procesados para A1
const materiasStats = ref([]);

// Datos para A2 (Distribución por materia)
const chartA2Series = ref([]);
const chartA2Options = ref({
  chart: { type: 'bar', toolbar: { show: false } },
  plotOptions: { bar: { horizontal: false, columnWidth: '55%' } },
  xaxis: { categories: [] },
  colors: ['#2563eb', '#10b981', '#f59e0b'],
  legend: { position: 'top' },
  theme: { mode: 'light' }
});

// Datos para A3
const chartA3Series = ref([{ name: 'Intentos', data: [] }]);
const chartA3Options = ref({
  chart: { type: 'bar', toolbar: { show: false } },
  plotOptions: { bar: { horizontal: true, borderRadius: 4 } },
  xaxis: { categories: [] },
  colors: ['#8b5cf6']
});

// Datos para A4
const chartA4Series = ref([]);
const chartA4Options = ref({
  chart: { type: 'donut' },
  labels: ['Activos (< 7 días)', 'Inactivos (> 7 días)'],
  colors: ['#10b981', '#ef4444'],
  legend: { position: 'bottom' }
});

const gradients = [
  'linear-gradient(135deg, #3b82f6, #1d4ed8)',
  'linear-gradient(135deg, #10b981, #047857)',
  'linear-gradient(135deg, #8b5cf6, #5b21b6)',
  'linear-gradient(135deg, #ec4899, #be185d)'
];
const getGradient = (index) => gradients[index % gradients.length];

function obtenerIdUsuarioRelacion(relacion) {
  return relacion.idUsuario ?? relacion.usuario?.idUsuario ?? relacion.usuario?.id ?? relacion.usuarioId;
}

function obtenerIdMateriaRelacion(relacion) {
  return relacion.idMateria ?? relacion.materia?.id ?? relacion.materia?.idMateria ?? relacion.materiaId;
}

function contarAlumnosInscritos(relaciones, idMateria) {
  return relaciones.filter(relacion => {
    const relacionMateriaId = obtenerIdMateriaRelacion(relacion);
    const relacionUsuarioId = obtenerIdUsuarioRelacion(relacion);
    return String(relacionMateriaId) === String(idMateria) && String(relacionUsuarioId) !== String(idUsuario);
  }).length;
}

async function cargarDatosGenerales() {
  cargando.value = true;
  try {
    // 1. Obtener materias del docente
    const { data: materiasUser } = await api.get(`/usuario-materia/usuario/${idUsuario}/materias`).catch(() => ({ data: [] }));

    // Obtener todas las relaciones usuario-materia (para contar alumnos inscritos)
    const { data: todosUsuarioMateria } = await api.get(`/usuario-materia`).catch(() => ({ data: [] }));

    // Mapeos auxiliares para A2/A3
    const ejToSubtema = {}; // ejercicio.id -> subtemaId
    const subToTema = {}; // subtema.id -> temaId
    const temaIdToNombre = {}; // temaId -> nombre
    const temaToMateria = {}; // temaId -> materiaId

    const materiasStatsTemp = [];

    // Variables para la gráfica A2
    const nombresMaterias = [];
    const temasPorMateria = [];
    const teoriasPorMateria = [];
    const ejerciciosPorMateria = [];

    // Recorremos materias y contamos temas, teorías y ejercicios por materia
    for (const mat of materiasUser) {
      nombresMaterias.push(mat.nombre || `Materia ${mat.id}`);

      const alumnosInscritos = contarAlumnosInscritos(todosUsuarioMateria, mat.id);

      // Temas de la materia
      const { data: temasMateria } = await api.get(`/materia/${mat.id}/temas`).catch(() => ({ data: [] }));
      const totalTemas = temasMateria.length;

      let totalTeorias = 0;
      let totalEjercicios = 0;

      for (const tema of temasMateria) {
        temaIdToNombre[tema.id] = tema.nombre || tema.titulo || `Tema ${tema.id}`;
        temaToMateria[tema.id] = mat.id;

        // Subtemas del tema
        const { data: subtemas } = await api.get(`/tema/${tema.id}/subtemas`).catch(() => ({ data: [] }));

        for (const sub of subtemas) {
          subToTema[sub.id] = tema.id;

          // Teorías del subtema
          const { data: teorias } = await api.get(`/subtema/${sub.id}/teoria`).catch(() => ({ data: [] }));
          totalTeorias += teorias.length;

          // Ejercicios del subtema
          const { data: ejercicios } = await api.get(`/subtema/${sub.id}/ejercicios`).catch(() => ({ data: [] }));
          totalEjercicios += ejercicios.length;

          // Mapear ejercicios a subtema para A3
          ejercicios.forEach(e => { if (e?.id) ejToSubtema[e.id] = sub.id; });
        }
      }

      materiasStatsTemp.push({
        id: mat.id,
        nombre: mat.nombre,
        slug: mat.slug,
        alumnosInscritos,
        totalTemas: totalTemas
      });

      temasPorMateria.push(totalTemas);
      teoriasPorMateria.push(totalTeorias);
      ejerciciosPorMateria.push(totalEjercicios);
    }

    materiasStats.value = materiasStatsTemp;

    // A2: Distribución de Recursos Académicos por materia
    if (nombresMaterias.length === 0) {
      noDataA2.value = true;
    } else {
      noDataA2.value = temasPorMateria.every(v => v === 0) && teoriasPorMateria.every(v => v === 0) && ejerciciosPorMateria.every(v => v === 0);
      chartA2Options.value = { ...chartA2Options.value, xaxis: { categories: nombresMaterias } };
      chartA2Series.value = [
        { name: 'Temas', data: temasPorMateria },
        { name: 'Teorías', data: teoriasPorMateria },
        { name: 'Ejercicios', data: ejerciciosPorMateria }
      ];
    }

    // A3: Materias con más actividad (usa intentos)
    const { data: intentos } = await api.get(`/intento-ejercicio`).catch(() => ({ data: [] }));
    if ((intentos?.length ?? 0) === 0) {
      noDataA3.value = true;
    } else {
      // Inicializar actividad sólo para las materias del usuario
      const actividadMaterias = {};
      materiasUser.forEach(mat => {
        actividadMaterias[mat.id] = { nombre: mat.nombre || `Materia ${mat.id}`, intentos: 0 };
      });

      // Contar intentos únicamente si pertenecen a las materias del docente
      intentos.forEach(intento => {
        const idEj = intento.idEjercicio;
        const idSub = ejToSubtema[idEj];
        const idTema = idSub ? subToTema[idSub] : null;
        const idMat = idTema ? temaToMateria[idTema] : null;
        if (idMat && actividadMaterias[idMat]) {
          actividadMaterias[idMat].intentos++;
        }
      });

      const sortedMaterias = Object.values(actividadMaterias)
        .filter(m => m.intentos > 0)
        .sort((a, b) => b.intentos - a.intentos)
        .slice(0, 5);

      if (sortedMaterias.length === 0) {
        noDataA3.value = true;
      } else {
        noDataA3.value = false;
        chartA3Options.value = { ...chartA3Options.value, xaxis: { categories: sortedMaterias.map(m => m.nombre) } };
        chartA3Series.value = [{ name: 'Intentos', data: sortedMaterias.map(m => m.intentos) }];
      }
    }

    // A4: Usuarios Activos vs Inactivos
    const { data: conexiones } = await api.get(`/ultima-conexion`).catch(() => ({ data: [] }));
    if ((conexiones?.length ?? 0) === 0) {
      noDataA4.value = true;
    } else {
      noDataA4.value = false;
      const userUltimaConexion = {};
      conexiones.forEach(c => {
        if (!userUltimaConexion[c.idUsuario] || new Date(c.ultimaConexion) > new Date(userUltimaConexion[c.idUsuario])) {
          userUltimaConexion[c.idUsuario] = c.ultimaConexion;
        }
      });

      const limiteInactivo = new Date();
      limiteInactivo.setDate(limiteInactivo.getDate() - 7);

      let activos = 0, inactivos = 0;
      Object.values(userUltimaConexion).forEach(fecha => {
        if (new Date(fecha) >= limiteInactivo) activos++;
        else inactivos++;
      });

      if (activos === 0 && inactivos === 0) { activos = 1; inactivos = 0; }
      chartA4Series.value = [activos, inactivos];
    }

    // Determinar si no hay datos relevantes en todo el dashboard
    noDataGeneral.value = (materiasStats.value.length === 0) && noDataA2.value && noDataA3.value && noDataA4.value;

  } catch (error) {
    console.error('Error cargando dashboard general', error);
  } finally {
    cargando.value = false;
  }
}

function irAMateria(materia) {
  const mensaje = `¿Deseas entrar a la materia "${materia.nombre}"?`;
  if (!window.confirm(mensaje)) return;
  router.push({ name: 'tema', params: { idMateria: materia.id, nombreMateria: materia.nombre } });
}

onMounted(() => {
  cargarDatosGenerales();
});

// Navegar a temas de la materia seleccionada
function irATemas(materia) {
  router.push({ name: 'tema', params: { idMateria: materia.id, nombreMateria: materia.nombre } });
}
</script>

<style scoped>
.content-view {
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  /* Altura total viewport menos tamaño estimado del nav superior */
  height: calc(100vh - 72px); 
  overflow: hidden; /* Evita el scroll global */
  gap: 16px;
  box-sizing: border-box;
}

.topbar {
  flex-shrink: 0;
}

.view-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: #1a202c;
  margin: 0 0 2px 0;
  letter-spacing: -0.025em;
}

.view-subtitle {
  font-size: 0.85rem;
  color: #718096;
  margin: 0;
}

/* Breadcrumbs */
.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: #718096;
  margin-bottom: 12px;
}
.breadcrumb-item {
  text-decoration: none;
  color: #718096;
  transition: color 0.2s;
}
.breadcrumb-item:hover:not(.active) {
  color: #2b6cb0;
}
.breadcrumb-item.active {
  color: #2d3748;
  font-weight: 500;
}
.breadcrumb-separator {
  color: #cbd5e0;
}

.dashboard-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 20px;
  flex-grow: 1;
  min-height: 0; /* Crítico para que los hijos flex/grid con 100% height funcionen */
}

.materias-sidebar {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.section-title {
  font-size: 1.2rem;
  color: #2d3748;
  margin: 0 0 12px 0;
  font-weight: 700;
  flex-shrink: 0;
}

.cards-vertical {
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  padding-right: 4px;
  flex-grow: 1;
}

.cards-vertical::-webkit-scrollbar {
  width: 6px;
}
.cards-vertical::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 4px;
}

.materia-title {
  font-size: 1.1rem;
  margin: 0;
  font-weight: 700;
}

.materia-metrics {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  gap: 10px;
  padding-top: 6px;
}

.metric {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.metric-value {
  font-size: 1.2rem;
  font-weight: 800;
}

.metric-label {
  font-size: 0.7rem;
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.metric-alumnos {
  flex: 1;
}

.metric-empty {
  justify-content: center;
}

.metric-empty-text {
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.2;
  opacity: 0.92;
  text-transform: uppercase;
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 16px;
  min-height: 0;
}

.chart-a2 {
  grid-column: 1 / -1;
}

.chart-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.chart-title {
  font-size: 1rem;
  color: #2d3748;
  margin: 0 0 8px 0;
  font-weight: 700;
  flex-shrink: 0;
}

.chart-container {
  flex-grow: 1;
  min-height: 0;
  position: relative;
}

.no-data-chart-inner {
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #a0aec0;
  font-size: 0.9rem;
  text-align: center;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px dashed #cbd5e1;
  padding: 20px;
}

.no-data-chart-global {
  padding: 40px 16px;
  text-align: center;
  color: #4a5568;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px dashed #cbd5e0;
  font-weight: 600;
}

.estado-carga {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #718096;
  gap: 16px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(37, 99, 235, 0.1);
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin 1s infinite linear;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 1024px) {
  .content-view {
    height: auto;
    overflow-y: auto;
    padding: 16px;
  }
  
  .dashboard-layout {
    grid-template-columns: 1fr;
    display: flex;
    flex-direction: column;
  }
  
  .cards-vertical {
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    padding-bottom: 8px;
  }
  
  .stat-card {
    min-width: 220px;
  }
  
  .charts-grid {
    display: flex;
    flex-direction: column;
  }
  
  .chart-card {
    height: 320px; /* Tamaño fijo en móvil */
    flex-shrink: 0;
  }
}

/* Grid de tarjetas */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
  margin-top: 8px;
}

.materia-card {
  border-radius: 14px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 112px;
  cursor: pointer;
  color: #ffffff;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, filter 0.3s ease;
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.materia-card-img-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.65) 100%);
  z-index: 0;
}

/* Brillo en hover */
.materia-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.materia-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  filter: brightness(1.05);
}

.materia-card:hover::before {
  opacity: 1;
}

.materia-card-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 1;
}

.materia-title {
  font-size: 1.12rem;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.01em;
  line-height: 1.25;
}

.materia-desc {
  font-size: 0.95rem;
  opacity: 0.9;
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.materia-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  font-size: 0.76rem;
  font-weight: 600;
  opacity: 0.95;
  z-index: 1;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 8px;
}

.materia-action-link {
  display: flex;
  align-items: center;
  gap: 4px;
  transition: transform 0.2s;
}

.materia-card:hover .materia-action-link {
  transform: translateX(4px);
}
</style>
