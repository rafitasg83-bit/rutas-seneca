/* ==========================================================================
   Séneca Clic · Configuración de Autenticación Firebase y Licencia Aulya
   © 2026 Rafael Sánchez Guzmán. Todos los derechos reservados.
   ========================================================================== */
window.AULYA_LICENSE_CONFIG = {
  appId: 'seneca',
  appName: 'Séneca Clic',
  iconUrl: './icons/icon-192.png?v=12',
  demoModeEnabled: true,
  trialMode: 'searches',
  maxTrialSearches: 5,
  allowedTrialDomains: ['g.educaand.es'],
  superLicenseEmails: ['rafita.sg83@gmail.com'],
  demoBannerText: 'Inicia sesión con tu cuenta @g.educaand.es para disfrutar de 5 búsquedas gratuitas en las 357 rutas',
  demoModalHeadline: 'Accede a las 357 rutas de Séneca Clic',
  demoModalSubtitle: 'Entra con tu cuenta corporativa @g.educaand.es. Si tu centro ya tiene licencia, accedes sin límites; si no, dispones de 5 búsquedas gratuitas (una única vez por correo).',
  firebaseConfig: {
    apiKey: 'AIzaSyBTXFRS3GKCYjlvCU2SjVcSpj8StiU0azQ',
    authDomain: 'gen-lang-client-0691891216.firebaseapp.com',
    projectId: 'gen-lang-client-0691891216',
    storageBucket: 'gen-lang-client-0691891216.firebasestorage.app',
    messagingSenderId: '262383573438',
    appId: '1:262383573438:web:e443146d9e03f55fc381ef'
  },
  backendUrl: 'https://app.aulya.es',
  verifyEndpoint: '/api/suite/verify-access',
  consumeSearchEndpoint: '/api/suite/seneca-consume-search',
  requestLicenseEndpoint: '/api/suite/request-license',
  requestLicenseUrl: 'https://aulya.es/#contacto',
  contributeEmail: 'info@aulya.es'
};
