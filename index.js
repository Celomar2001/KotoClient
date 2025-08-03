const { app, BrowserWindow, BrowserView } = require('electron');

function createWindow () {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    frame: true,         // Oculta la barra superior (sin controles de ventana)
    autoHideMenuBar: true, // Oculta la barra de menú
    kiosk: true,         // true si quieres modo pantalla completa sin cerrar
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false,     // Permite cargar contenido externo (solo para desarrollo)
      allowRunningInsecureContent: false,  // Permite contenido HTTP en HTTPS
      experimentalFeatures: false,  // Habilita características experimentales
      plugins: false,               // Habilita plugins
      images: true,                // Asegura que las imágenes estén habilitadas
      javascript: true             // Asegura que JavaScript esté habilitado
    }
  });

  // Crear BrowserView en segundo plano para OpenTogetherTube (música D&D)
  const musicView = new BrowserView({
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false,
      autoplayPolicy: 'no-user-gesture-required',  // Permite autoplay sin interacción del usuario
      allowRunningInsecureContent: true,
      javascript: true,
      plugins: true,  // Habilita plugins para audio/video
      images: true,
      backgroundThrottling: false  // Evita que se pause cuando no está visible
    }
  });

  // Configurar el BrowserView como invisible (fuera de la vista)
  win.setBrowserView(musicView);
  musicView.setBounds({ x: -1000, y: -1000, width: 800, height: 600 }); // Posición fuera de la pantalla
  
  // Configurar eventos para el BrowserView de música
  musicView.webContents.on('did-finish-load', () => {
    console.log('OpenTogetherTube (música D&D) cargado exitosamente en segundo plano');
    
    // Inyectar script para asegurar que el audio esté habilitado
    musicView.webContents.executeJavaScript(`
      // Asegurar que el audio esté permitido
      if (typeof window.AudioContext !== 'undefined' || typeof window.webkitAudioContext !== 'undefined') {
        console.log('Audio Context disponible para música D&D');
      }
      
      // Configurar volumen si hay elementos de audio/video
      const mediaElements = document.querySelectorAll('audio, video');
      mediaElements.forEach(media => {
        media.volume = 0.7; // Volumen al 70%
        media.muted = false;
      });
    `);
  });

  musicView.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.error('Error cargando OpenTogetherTube:', errorDescription, validatedURL);
  });

  // Cargar OpenTogetherTube en segundo plano
  musicView.webContents.loadURL('https://opentogethertube.com/room/D20sesiones');

  // Agregar manejo de errores para debugging (ventana principal)
  win.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL, isMainFrame) => {
    console.error('Falló al cargar:', errorDescription, validatedURL);
  });

  win.webContents.on('did-finish-load', () => {
    console.log('Página cargada exitosamente');
  });

  win.webContents.on('dom-ready', () => {
    console.log('DOM listo');
  });

  // Abrir DevTools para debugging (opcional - quitar en producción)

  win.loadURL('http://kotovidesktop.tail2ba044.ts.net:30000/join');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
