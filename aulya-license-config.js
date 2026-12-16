/* ==========================================================================
   Séneca Clic · Configuración de Autenticación Firebase y Licencia Aulya
   © 2026 Rafael Sánchez Guzmán. Todos los derechos reservados.

   INSTRUCCIONES RÁPIDAS:
   1. Pega aquí la configuración web pública de tu proyecto Firebase
      (la misma que usas en app.aulya.es).
   2. Añade "seneca.aulya.es" en Firebase Console -> Authentication ->
      Settings -> Authorized domains.
   3. Indica la URL de tu backend Express en Google Cloud Run.
   ========================================================================== */
window.AULYA_LICENSE_CONFIG = {
  appId: 'seneca',
  appName: 'Séneca Clic',
  iconUrl: './icons/icon-192.png',
  demoModeEnabled: true,
  demoBannerText: '9 de 113 rutas disponibles gratis · Desbloquea el catálogo completo con tu cuenta @g.educaand.es',
  demoModalHeadline: 'Desbloquea las 113 rutas de Séneca Clic',
  demoModalSubtitle: 'Inicia sesión con tu cuenta @g.educaand.es (o correo verificado). Los centros con licencia vitalicia o suscripción activa entran automáticamente.',
  firebaseConfig: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: ''
  },
  backendUrl: '', // Ej: 'https://api.aulya.es' o 'https://tu-servicio.run.app'
  verifyEndpoint: '/api/suite/verify-access',
  requestLicenseUrl: 'https://aulya.es/#contacto'
};
