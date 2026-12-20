# Séneca Clic · Ecosistema Aulya

Buscador rápido, editable e instalable (PWA) del **Ecosistema Aulya** para encontrar al instante cualquier ruta de la plataforma **Séneca**, **iSéneca**, **PASEN** y el **Portal Docente** en Andalucía.

**URL oficial:** https://seneca.aulya.es

## Características

- **Base de conocimiento estructurada (357 rutas verificadas)** con semáforo de 3 estados (🟢 Comprobada, 🟡 Por comprobar, 🔴 Puede haber cambiado) y fecha de revisión para evitar rutas obsoletas.
- **Buscador semántico en lenguaje natural** (*«Quiero cambiar el tutor de un alumno»*): diccionario de sinónimos docentes de Andalucía, lematización en español, tolerancia a erratas y detección de intención (100% determinista, sin alucinaciones).
- **Ruta exacta + perfil necesario + flujos multipaso interactivos** con checklist paso a paso.
- **Capturas de pantalla con zoom (lightbox)** adjuntables y comprimidas automáticamente desde móvil, iPad o PC.
- **Aportaciones del profesorado**: cualquier docente puede proponer nuevas rutas o avisar si un menú ha cambiado en Séneca.
- **Favoritos, 100% editable, exportación `.json` y PWA instalable sin conexión** adaptada a móvil, tablet y PC.

## Cómo añadir o editar rutas permanentemente para todos

1. Añade o edita las rutas directamente desde la app.
2. Pulsa el icono de **Ajustes (⚙)** arriba a la derecha → **Copiar catálogo completo (`routes-data.js`)**.
3. Pega el contenido en [`routes-data.js`](./routes-data.js) en este repositorio y guarda los cambios.

## Autoría y licencia

**© 2026 Rafael Sánchez Guzmán. Todos los derechos reservados.**

Todo el código fuente, diseño, iconos y recopilación de rutas son propiedad exclusiva de **Rafael Sánchez Guzmán** (ver [`LICENSE`](./LICENSE)). Prohibida su reproducción, distribución o modificación sin autorización expresa por escrito.

