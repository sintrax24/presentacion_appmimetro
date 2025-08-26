// Sidebar toggle y minimizado con iconos
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
let isMinimized = false;

sidebarToggle.onclick = () => {
  isMinimized = !isMinimized;
  if (isMinimized) {
    sidebar.classList.add('minimized');
    sidebar.classList.remove('closed');
  } else {
    sidebar.classList.remove('minimized');
    sidebar.classList.remove('closed');
  }
};

// Mostrar solo iconos al salir el mouse de la barra
sidebar.onmouseleave = () => {
  sidebar.classList.add('minimized');
  sidebar.classList.remove('closed');
};
// Expandir barra al entrar el mouse
sidebar.onmouseenter = () => {
  sidebar.classList.remove('minimized');
  sidebar.classList.remove('closed');
};
sidebarToggle.onmouseenter = () => {
  sidebar.classList.remove('minimized');
  sidebar.classList.remove('closed');
};

document.querySelectorAll('.nav-links button[data-section]').forEach(btn => {
  btn.onclick = () => {
    showSection(btn.getAttribute('data-section'));
    sidebar.classList.add('minimized');
    sidebar.classList.remove('closed');
  };
});

const sections = {
  home: `
    <div class="card home-card" style="background:rgba(35,39,43,0.95); box-shadow:0 4px 24px #00ffae44; display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:350px;">
      <div class="home-icon" style="font-size:5rem; margin-bottom:1rem; color:#00ffae; text-shadow:0 0 24px #00ffae99;">🚇</div>
      <h1 style="margin-bottom:0.5rem; font-size:3.2rem; font-weight:900; letter-spacing:2px;">App Mi Metro</h1>
      <h2 style="margin-bottom:1.5rem; font-size:1.5rem; font-weight:400; color:#fff; text-align:center; max-width:600px;">La app colaborativa para reportar y visualizar fallas en el Metro de Medellín</h2>
      <div class="creators-list" style="margin-bottom:1.5rem;">
        <span style="font-weight:600; color:#00ffae; font-size:1.1rem;">Creadores:</span>
        <ul style="display:inline-block; text-align:left; margin:0.5rem auto; color:#fff;">
          <li>Simon Vargas</li>
          <li>Juan Cano</li>
          <li>Andres Escobar</li>
          <li>Samuel Duque</li>
          <li>Valentina Villada</li>
        </ul>
      </div>
      <div class="metro-lines" style="width:80%; margin:1.5rem auto 0 auto;">
        <div class="line verde"></div>
        <div class="line amarillo"></div>
        <div class="line gris"></div>
      </div>
      <p class="desc" style="text-align:center; margin-top:2rem; color:#00ffae; font-size:1.2rem; font-weight:500;">Explora las secciones para conocer más sobre el proyecto.</p>
    </div>
  `,
  creators: `
    <div class="card">
      <h2>Creadores</h2>
      <ul>
        <li>Simon Vargas</li>
        <li>Juan Cano</li>
        <li>Andres Escobar</li>
        <li>Samuel Duque</li>
        <li>Valentina Villada</li>
      </ul>
      <p>¡Un equipo comprometido con la mejora del transporte público!</p>
    </div>
  `,
  features: `
    <div class="card">
      <h2>Características</h2>
      <ul>
        <li>Reporta fallas y problemas en el metro de manera colaborativa.</li>
        <li>Base de datos alimentada por los usuarios.</li>
        <li>Visualización de datos en tiempo real.</li>
        <li>Gráficas de estaciones congestionadas, accidentes y retrasos.</li>
        <li>Enfoque: De los usuarios para los usuarios.</li>
      </ul>
    </div>
  `,
  data: `
    <div class="card">
      <h2>Ejemplos de Gráficas</h2>
      <div class="charts-container">
        <div class="chart-block">
          <h3 style="color:#009640;">Incidentes por Línea</h3>
          <div class="bar-chart">
            <div class="bar" style="height:120px;">Verde</div>
            <div class="bar yellow" style="height:80px;">Amarillo</div>
            <div class="bar white" style="height:60px; color:#23272b;">Blanco</div>
          </div>
        </div>
        <div class="chart-block">
          <h3 style="color:#FFD600;">Distribución de Incidentes</h3>
          <div class="pie-chart">
            <div class="pie-slice verde" style="--value:45;"></div>
            <div class="pie-slice amarillo" style="--value:30;"></div>
            <div class="pie-slice blanco" style="--value:25;"></div>
            <div class="pie-center">100</div>
          </div>
          <div class="pie-legend">
            <span class="legend verde">Verde</span>
            <span class="legend amarillo">Amarillo</span>
            <span class="legend blanco">Blanco</span>
          </div>
        </div>
      </div>
    </div>
  `,
  contact: `
    <div class="card">
      <h2>Contacto y Agradecimientos</h2>
      <p>Gracias por apoyar nuestro proyecto. Para más información, contáctanos.</p>
      <ul>
        <li>Email: ejemplo@metroapp.com</li>
        <li>Teléfono: 000-000-0000</li>
      </ul>
    </div>
  `,
  objective: `
    <div class="card">
      <h2>Objetivo del Proyecto</h2>
      <p>Desarrollar una aplicación web colaborativa que permita a los usuarios reportar y visualizar incidentes en el Metro de Medellín, facilitando la toma de decisiones y mejorando la experiencia de los pasajeros.</p>
      <ul>
        <li>Fomentar la participación ciudadana en la gestión del transporte público.</li>
        <li>Proveer datos útiles para la administración y mejora del metro.</li>
        <li>Impulsar la transparencia y el acceso a la información.</li>
      </ul>
    </div>
  `,
  justification: `
    <div class="card">
      <h2>Justificación</h2>
      <p>La app responde a la necesidad de contar con información actualizada y confiable sobre el estado del metro, permitiendo a la comunidad participar activamente en la mejora del servicio y la seguridad.</p>
      <ul>
        <li>El transporte público requiere soluciones innovadoras y colaborativas.</li>
        <li>La participación ciudadana mejora la calidad y seguridad del servicio.</li>
        <li>El acceso a datos en tiempo real permite una mejor gestión de incidentes.</li>
      </ul>
    </div>
  `,
  results: `
    <div class="card">
      <h2>Resultados Esperados</h2>
      <ul>
        <li>Mayor participación ciudadana en la gestión del metro.</li>
        <li>Reducción de incidentes y tiempos de respuesta.</li>
        <li>Mejor comunicación entre usuarios y operadores.</li>
        <li>Generación de reportes útiles para la administración del metro.</li>
        <li>Mejor experiencia y seguridad para los pasajeros.</li>
      </ul>
    </div>
  `,
  manual: `
    <div class="card">
      <h2>Manual de Usuario</h2>
      <ol>
        <li>Selecciona la sección "Ejemplos" para visualizar incidentes y gráficas.</li>
        <li>Usa el menú lateral para navegar entre las diferentes páginas y secciones informativas.</li>
        <li>Para reportar un incidente, dirígete a la sección de contacto y completa el formulario.</li>
        <li>Consulta el objetivo, justificación y resultados para entender el propósito de la app.</li>
      </ol>
      <p>La interfaz es intuitiva y está diseñada para facilitar la participación de todos los usuarios. Si tienes dudas, consulta la sección de contacto.</p>
    </div>
  `
};

function showSection(section) {
  document.querySelectorAll('main > section, section').forEach(sec => {
    sec.style.display = 'none';
    sec.classList.remove('active');
  });
  const target = document.getElementById(`section-${section}`);
  if (target) {
    target.style.display = 'block';
    setTimeout(() => {
      target.classList.add('active');
    }, 10);
    target.innerHTML = sections[section] || '';
  }
}

// Mostrar sección inicial
showSection('home');
