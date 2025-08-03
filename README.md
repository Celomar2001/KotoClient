# 🎮 Koto Client

Cliente desktop para **Koto** con música de **D&D** integrada vía [OpenTogetherTube](https://opentogethertube.com/).

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Platform](https://img.shields.io/badge/platform-Windows-lightgrey.svg)
![Electron](https://img.shields.io/badge/Electron-37.2.5-9feaf9.svg)

## 🎯 Características

- 🎮 **Cliente Koto**: Acceso directo a la plataforma Koto
- 🎵 **Música D&D Integrada**: OpenTogetherTube en segundo plano para sesiones épicas
- 🔇 **Música Invisible**: Los jugadores no ven la interfaz de música
- 🎲 **Control DM**: El Dungeon Master controla la música desde cualquier navegador
- ⚡ **Autoplay**: La música se reproduce automáticamente sin interacción del usuario
- 🖥️ **Modo Kiosko**: Experiencia inmersiva a pantalla completa

## 🚀 Descarga Rápida

Descarga la última versión desde [Releases](../../releases):

- **KotoClient-v1.0.0-Portable.exe** - Versión portable (recomendada)

## 🎵 Cómo Funciona la Música

1. **Los jugadores** ejecutan `KotoClient-v1.0.0-Portable.exe`
2. **En segundo plano** se conecta automáticamente a OpenTogetherTube
3. **El DM** controla la música desde [https://opentogethertube.com/room/D20sesiones](https://opentogethertube.com/room/D20sesiones)
4. **Todos escuchan** la música sincronizada sin ver la interfaz

### 🎛️ Para Dungeon Masters

1. Abre [OpenTogetherTube D20sesiones](https://opentogethertube.com/room/D20sesiones) en tu navegador
2. Agrega música ambiental, efectos de sonido, etc.
3. Los jugadores escucharán automáticamente todo lo que reproduzcas

## 📋 Requisitos del Sistema

- **Sistema Operativo**: Windows 10/11 (64-bit)
- **RAM**: 4GB mínimo, 8GB recomendado
- **Espacio**: 500MB libres
- **Internet**: Conexión estable para Koto y música

## 🛠️ Desarrollo

### Prerrequisitos

```bash
Node.js >= 16.0.0
npm >= 8.0.0
```

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/koto-client.git
cd koto-client

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm start
```

### Scripts Disponibles

```bash
npm start          # Ejecutar la aplicación
npm run dev        # Modo desarrollo
npm run build      # Compilar para distribución
npm run build:portable  # Solo versión portable
npm run clean      # Limpiar archivos de build
```

### Estructura del Proyecto

```
koto-client/
├── index.js           # Aplicación principal de Electron
├── icono.ico          # Icono de la aplicación
├── package.json       # Configuración del proyecto
├── .gitignore         # Archivos ignorados por Git
├── README.md          # Este archivo
└── dist/              # Archivos compilados (generado)
```

## ⚙️ Configuración

### URLs por Defecto

- **Koto**: `http://kotovidesktop.tail2ba044.ts.net:30000/join`
- **Música D&D**: `https://opentogethertube.com/room/D20sesiones`

### Personalización

Puedes modificar las URLs en `index.js`:

```javascript
// Línea 42 - URL principal de Koto
win.loadURL('tu-nueva-url-koto');

// Línea 62 - URL de OpenTogetherTube para música
musicView.webContents.loadURL('tu-sala-de-musica');
```

## 🎮 Uso en Sesiones D&D

### Para Jugadores
1. Descargar y ejecutar `KotoClient-v1.0.0-Portable.exe`
2. ¡Listo! La música se sincronizará automáticamente

### Para DMs
1. Abrir [OpenTogetherTube D20sesiones](https://opentogethertube.com/room/D20sesiones)
2. Agregar música/efectos según la situación:
   - 🏰 Música de taverna para roleplay
   - ⚔️ Música épica para combates
   - 👻 Efectos ambientales para dungeons
   - 🎭 Temas específicos para NPCs importantes

## 🔧 Solución de Problemas

### La música no se reproduce
- Verificar conexión a internet
- Comprobar que OpenTogetherTube esté funcionando
- Revisar los logs en la consola de la aplicación

### La aplicación no se conecta a Koto
- Verificar que el servidor Koto esté en línea
- Comprobar la URL en la configuración
- Revisar configuración de firewall/antivirus

### Errores de cache
Los errores de cache son normales y no afectan el funcionamiento:
```
ERROR:disk_cache - Unable to move the cache: Acceso denegado
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📝 Changelog

### v1.0.0 (2025-08-03)
- ✨ **Nuevo**: Cliente desktop para Koto
- ✨ **Nuevo**: Integración con OpenTogetherTube para música D&D
- ✨ **Nuevo**: Música en segundo plano invisible para jugadores
- ✨ **Nuevo**: Autoplay automático sin interacción del usuario
- ✨ **Nuevo**: Modo kiosko para experiencia inmersiva

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- **Koto Team** - Por la plataforma principal
- **OpenTogetherTube** - Por la funcionalidad de música sincronizada
- **Electron** - Por hacer posible las aplicaciones desktop con web technologies

## 📞 Soporte

- 🐛 **Issues**: [GitHub Issues](../../issues)
- 💬 **Discusiones**: [GitHub Discussions](../../discussions)
- 📧 **Email**: tu.email@example.com

---

**¡Que tengas épicas sesiones de D&D con la banda sonora perfecta!** 🎲🎵 