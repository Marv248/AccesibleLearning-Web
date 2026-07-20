<template>
  <div class="admin-layout-container">
    <Navbar />
    
    <nav class="admin-nav" v-if="authStore.isAuthenticated">
      <ul class="admin-menu">
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        
        <!-- Módulos para DOCENTES -->
        <li v-if="authStore.isDocente || authStore.isAdmin"><router-link to="/materias">Materias</router-link></li>
        <li v-if="authStore.isDocente || authStore.isAdmin"><router-link to="/ayuda">Ayuda</router-link></li>
        
        <!-- Módulos exclusivos para ADMIN -->
        <li v-if="authStore.isAdmin"><router-link to="/usuario">Usuarios</router-link></li>
      </ul>
    </nav>
    
    <main role="main">
        <router-view></router-view>
    </main>

    <section v-if="route.path === '/ayuda'" class="help-section">
      <div class="help-content">
        <h1>Centro de Ayuda</h1>
        <p>Encuentra respuestas rápidas, preguntas frecuentes y datos de contacto del equipo Smart Learn.</p>

        <div class="help-card">
          <h2>Preguntas comunes</h2>

          <div class="faq-item">
            <h3>¿Cómo creo una materia?</h3>
            <p>
              En la pantalla de "Materias", haz clic en el botón "Crear Materia". 
              Completa el formulario con el nombre, descripción y asigna una imagen a la materia. 
              Luego, haz clic en "Guardar" para crear la materia.
            </p>
          </div>

          <div class="faq-item">
            <h3>¿Por qué debo ingresar un código de verificación al iniciar sesión?</h3>
            <p>
              Smart Learn utiliza autenticación de dos factores (2FA) para
              proteger la información de los usuarios. Después de ingresar
              tus credenciales, recibirás un código temporal en tu correo
              electrónico para confirmar tu identidad.
            </p>
          </div>

          <div class="faq-item">
            <h3>¿Qué hago si encuentro un problema en la plataforma?</h3>
            <p>
              Puedes comunicarte con el equipo de soporte mediante los datos
              de contacto mostrados en esta sección. Incluye una descripción
              del problema y, si es posible, capturas de pantalla para una
              atención más rápida.
            </p>
          </div>
        </div>

        <div class="help-card">
          <h2>Aplicación Móvil</h2>
          <p><strong>Smart Learn</strong> Busca nuestra app proximamente disponible en App Store y Google Play</p>
          <p>
            En esta aplicación, los estudiantes pueden acceder a sus materias, realizar ejercicios y recibir retroalimentación personalizada.
            Como docente, podrás analizar el contenido de los ejercicios, revisar el desempeño de tus alumnos y ajustar tus clases para mejorar su aprendizaje.
            La aplicación incluye funciones de accesibilidad avanzadas, como lectura en voz alta, navegación por voz y compatibilidad con dispositivos Braille, para garantizar que todos los estudiantes puedan aprender de manera efectiva.
            Para aclar cualquier duda sobre el uso de la aplicación móvil, no dudes en contactar al equipo de soporte.
          </p>
        </div>
        <div class="help-card">
          <h2>Preguntas frecuentes sobre seguridad</h2>

          <div class="faq-item">
            <h3>¿Cómo cambiar mis datos?</h3>
            <p>
              En la pantalla de inicio de sesión, haz clic en "Editar Perfil".
              Desde allí, podrás actualizar tu nombre, correo electrónico y contraseña.
              Recuerda guardar los cambios antes de salir.
              Es necesario ingresar tu contraseña actual para confirmar cualquier cambio en tus datos personales.
              Si solo requieres cambiar tu contraseña, puedes hacerlo desde la sección "Cambiar Contraseña" dentro de tu perfil.
            </p>
          </div>

          <div class="faq-item">
            <h3>¿Qué hago si sospecho que mi cuenta ha sido comprometida?</h3>
            <p>
              Contacta inmediatamente al equipo de soporte a través del correo electrónico proporcionado. 
              Proporciona detalles sobre la actividad sospechosa y sigue las indicaciones para asegurar tu cuenta.
            </p>
          </div>
        </div>
        <div class="help-card">
            <h2>Contacto con el equipo de Smart Learn</h2>
            <p><strong>Equipo de soporte:</strong> Smart Learn Support</p>
            <p><strong>Correo electrónico:</strong> cyberpathcontacto@gmail.com</p>
            <p>
              Horario de atención: lunes a viernes de 9:00 a 18:00 horas.
              Para incidencias relacionadas con acceso o seguridad, incluye tu
              correo institucional y una descripción detallada del problema.
            </p>
        </div>
      </div>
    </section>

    <footer role="contentinfo">
        <div class="footer-content">
            <div class="footer-col">
                <h3>CyberPath S.A.S.</h3>
                <p>Desarrollado por <i>CyberPath</i> &copy; 2026</p>
                <p><a href="mailto:cyberpathcontacto@gmail.com">cyberpathcontacto@gmail.com</a></p>
            </div>
            <div class="footer-col">
                <h3>Recursos</h3>
                <p><router-link to="/privacidad">Aviso de privacidad</router-link></p>
                <p><router-link to="/smartlearn">¿Qué es Smart Learn?</router-link></p>
            </div>
            <div class="footer-col">
                <p><strong>Redes Sociales</strong></p>
                <div class="social-icons">
                    <a href="https://instagram.com/cyberpath_oficial/" target="_blank" aria-label="Síguenos en Instagram">
                        <img src="/images/icon_instagram.png" width="50" alt="Logo de Instagram">
                    </a>
                    <a href="https://www.youtube.com/@CyberPath_oficial" target="_blank" aria-label="Visita nuestro canal de YouTube">
                        <img src="/images/icon_youtube.png" width="70" alt="Logo de YouTube">
                    </a>
                </div>
            </div>
        </div>
        <p class="footer-copy">Hecho en México · Smart Learn · CyberPath S.A.S.</p>
    </footer>
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue';
import { useAuthStore } from '../stores/auth';
import { useRoute } from 'vue-router';

const authStore = useAuthStore();
const route = useRoute();
</script>

<style scoped>
.admin-layout-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
main {
  flex: 1;
}
.admin-nav {
  background-color: white;
  border-bottom: 1px solid #edf2f7;
  padding: 0 40px;
  display: flex;
  align-items: center;
}

.admin-menu {
  list-style: none;
  display: flex;
  gap: 32px;
}

.admin-menu li a {
  text-decoration: none;
  color: #718096;
  font-weight: 500;
  padding: 16px 4px;
  display: inline-block;
  border-bottom: 2px solid transparent;
  transition: all 0.3s ease;
}

.admin-menu li a:hover {
  color: #2d3748;
}

.admin-menu li a.router-link-exact-active {
  color: #4a90e2;
  border-bottom: 2px solid #4a90e2;
  background-color: transparent;
}

.help-section {
  background: #f9fafb;
  padding: 40px 20px;
}

.help-content {
  max-width: 1000px;
  margin: 0 auto;
}

.help-content h1 {
  margin-bottom: 12px;
  color: #2d3748;
}

.help-content p {
  margin-bottom: 24px;
  color: #4a5568;
}

.help-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
}

.help-card h2 {
  margin-bottom: 16px;
  color: #1a202c;
}

.faq-item {
  margin-bottom: 18px;
}

.faq-item h3 {
  font-size: 1rem;
  margin-bottom: 8px;
  color: #2d3748;
}

.faq-item p {
  color: #4a5568;
  line-height: 1.6;
}
</style>
