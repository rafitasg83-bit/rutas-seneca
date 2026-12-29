// =========================================================================
// Catálogo base de Séneca Clic (400 rutas verificadas)
// © 2026 Rafael Sánchez Guzmán. Todos los derechos reservados.
// =========================================================================

window.SENECA_BASE_ROUTES = [
  {
    "id": "boletines-punto-recogida",
    "title": "Subir boletines de notas al Punto de Recogida (generar, visar y publicar)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Boletines de calificaciones del alumnado (Visado electrónico - Punto de Recogida)"
    ],
    "phases": [
      {
        "title": "Paso 1 · Generar los boletines para visado electrónico",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Alumnado",
          "Evaluación",
          "Boletines de calificaciones del alumnado (Visado electrónico - punto de recogida)"
        ],
        "note": "Rellena Convocatoria (1ª, 2ª, Ordinaria...), Curso y Unidad. Pasa todo el alumnado a la derecha y pulsa Aceptar (recuerda haber puesto las observaciones de cada alumno antes)."
      },
      {
        "title": "Paso 2 · Visar todos de una vez con DIPA y enviar al Punto de Recogida",
        "path": [
          "Documentos",
          "Documentos solicitados",
          "Visado y envío al punto de recogida"
        ],
        "note": "Selecciona el tipo de documento «Boletines de calificaciones del alumnado (Visado electrónico - punto de recogida)», pulsa Seleccionar todos y Firma con DIPA (se firman todos a la vez)."
      },
      {
        "title": "Paso 3 · Comprobar informes adjuntos y publicar (candado)",
        "path": [
          "Alumnado",
          "Evaluación",
          "Punto de recogida",
          "Publicar (candado)"
        ],
        "note": "Comprueba que aparecen todos los boletines y los informes pertinentes adjuntos (como PT/AL o final de etapa). Abre el candado solo el día previsto de entrega."
      }
    ],
    "description": "Proceso completo para que las familias reciban y descarguen el boletín oficial de calificaciones en su Punto de Recogida Electrónico de iPasen.",
    "tip": "Un tutorial de evaluación de Séneca documenta esta ruta para validar, visar y enviar los boletines al Punto de Recogida. La disponibilidad de la opción depende del perfil y de los permisos de tutoría/dirección.",
    "keywords": [
      "subir notas",
      "punto de recogida",
      "boletines",
      "visar",
      "visado electronico",
      "publicar notas",
      "entregar notas",
      "candado",
      "ipasen notas",
      "dipa boletines",
      "final de curso"
    ],
    "related": [
      "candado-punto-recogida",
      "subir-manual-punto-recogida",
      "seguimiento-punto-recogida",
      "poner-notas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "candado-punto-recogida",
    "title": "Publicar en el Punto de Recogida los documentos de evaluación ya incorporados",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Punto de recogida",
      "Publicar documentos"
    ],
    "description": "Publicar los documentos de evaluación que ya se han incorporado al Punto de Recogida para que los tutores legales puedan descargarlos.",
    "tip": "El manual del Punto de Recogida confirma que, una vez incorporados los documentos, se publican para permitir la descarga de los tutores legales. La fuente acredita la publicación, pero no permite asegurar que el icono del candado conserve exactamente el mismo diseño o ubicación en la versión actual.",
    "keywords": [
      "candado",
      "abrir candado",
      "cerrar candado",
      "publicar",
      "punto de recogida",
      "ocultar notas",
      "visible familias",
      "final de curso"
    ],
    "related": [
      "boletines-punto-recogida",
      "seguimiento-punto-recogida",
      "fechas-publicacion-notas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "subir-manual-punto-recogida",
    "title": "Añadir manualmente documentos al Punto de Recogida",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Punto de recogida",
      "Subida manual",
      "Otros documentos"
    ],
    "description": "Adjuntar documentos no incorporados automáticamente al Punto de Recogida para su posterior publicación a las familias.",
    "tip": "El manual distingue expresamente entre subida automatizada y subida manual, y contempla «Otros documentos». La fuente no detalla los permisos por perfil ni todos los pasos de la pantalla actual; por eso la ruta queda limitada a esa operación general.",
    "keywords": [
      "subir pdf",
      "subir informe",
      "punto de recogida manual",
      "pendientes",
      "informe pt",
      "informe al",
      "adjuntar documento",
      "otros documentos de evaluacion",
      "final de curso"
    ],
    "related": [
      "boletines-punto-recogida",
      "seguimiento-punto-recogida",
      "informe-final-pt-al"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "seguimiento-punto-recogida",
    "title": "Comprobar qué familias han descargado los documentos del Punto de Recogida",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Punto de recogida",
      "Seguimiento de la recogida",
      "Fecha de recepción (familia)"
    ],
    "description": "Consultar el registro de primera descarga de cada documento publicado y comprobar qué tutores legales lo han recibido.",
    "tip": "El manual del Punto de Recogida indica expresamente que la fecha y hora de la primera descarga queda registrada en la columna «Fecha de recepción (familia)». La guía es de 2020; los nombres de pantalla pueden haber cambiado.",
    "keywords": [
      "han visto las notas",
      "descargado boletin",
      "fecha de recepcion",
      "seguimiento punto de recogida",
      "familias notas",
      "acuse boletin"
    ],
    "related": [
      "boletines-punto-recogida",
      "clave-iande",
      "enviar-mensaje"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "poner-notas",
    "title": "Introducir calificaciones de evaluación (1ª, 2ª, Ordinaria, Extraordinaria)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Evaluación",
      "Calificaciones"
    ],
    "description": "Graba las notas oficiales de cada convocatoria en tus materias/áreas: selecciona Curso, Convocatorias oficiales, Unidad, Evaluación de un conjunto de materias, Convocatoria (Ordinaria), Refrescar y Materias a mostrar (Todas).",
    "tip": "La guía de evaluación de Séneca documenta la introducción de calificaciones en Alumnado > Alumnado > Evaluación > Calificaciones. El formulario requiere seleccionar curso, convocatoria, unidad y tipo de evaluación.",
    "keywords": [
      "notas",
      "calificaciones",
      "evaluacion",
      "boletin",
      "trimestre",
      "ordinaria",
      "extraordinaria",
      "suspenso",
      "aprobado",
      "poner notas",
      "tercera evaluacion",
      "final de curso"
    ],
    "related": [
      "boletines-punto-recogida",
      "observaciones-notas",
      "cuaderno-trasladar-notas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "pendientes-extraordinaria",
    "title": "Poner notas de materias pendientes de cursos anteriores",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Calificaciones",
      "Convocatoria: Pendientes / Extraordinaria"
    ],
    "description": "Introduce las calificaciones de áreas o materias no superadas de cursos anteriores para que consten en actas y expediente.",
    "tip": "Selecciona la materia del curso anterior que el alumnado tiene pendiente y elige la convocatoria correspondiente (en Primaria/ESO suele aparecer como Calificaciones extraordinarias o Pendientes).",
    "keywords": [
      "pendientes",
      "materias pendientes",
      "areas pendientes",
      "recuperacion",
      "cursos anteriores",
      "extraordinaria",
      "final de curso"
    ],
    "related": [
      "poner-notas",
      "medidas-diversidad",
      "subir-manual-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "observaciones-notas",
    "title": "Consultar las observaciones del alumnado desde su seguimiento académico",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos/as",
      "Datos del alumno/a",
      "Mis observaciones"
    ],
    "description": "Acceder a las observaciones registradas para un alumno o alumna desde su ficha de seguimiento académico.",
    "tip": "La guía de Séneca para el profesorado confirma esta ruta de acceso a los datos del alumno y menciona expresamente «mis observaciones». No se presenta como una función específica de edición del boletín.",
    "keywords": [
      "observaciones boletin",
      "comentarios notas",
      "texto boletin",
      "observacion evaluacion",
      "final de curso"
    ],
    "related": [
      "poner-notas",
      "observaciones-evaluacion-punto-recogida",
      "grupos-alumnos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "observaciones-evaluacion-punto-recogida",
    "title": "Vincular observaciones compartidas a una convocatoria de evaluación y publicarlas a las familias",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Séneca Web · iPasen",
    "path": [
      "Alumnado",
      "Evaluación",
      "Calificaciones",
      "Observaciones compartidas"
    ],
    "description": "Añadir observaciones compartidas vinculadas a una evaluación para que se publiquen a las familias junto con las calificaciones cuando se habilite la consulta.",
    "tip": "La documentación consultada describe expresamente observaciones compartidas vinculadas a la evaluación trimestral y su visualización en iPasen al desbloquear las notas. La denominación exacta de la pantalla puede variar en la versión actual.",
    "keywords": [
      "observaciones compartidas evaluacion",
      "compartir observaciones familias",
      "informe observaciones",
      "punto de recogida observaciones"
    ],
    "related": [
      "observaciones-compartidas",
      "boletines-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fechas-publicacion-notas",
    "title": "Configurar fechas de publicación de notas para familias en PASEN",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Convocatorias de evaluación"
    ],
    "description": "Define la fecha y hora de inicio y fin en la que las familias podrán visualizar las notas de cada convocatoria en iPasen.",
    "tip": "Configura las fechas de publicación con margen suficiente para que el profesorado termine de grabar y revisar las actas antes de que salten las notificaciones en iPasen.",
    "keywords": [
      "fecha notas",
      "publicacion notas",
      "convocatorias",
      "activar notas pasen",
      "cuando ven las notas"
    ],
    "related": [
      "boletines-punto-recogida",
      "candado-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "promocion-titulacion",
    "title": "Grabar decisiones de promoción, repetición (REPITE) y titulación",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Calificaciones",
      "Tipo de evaluación: Promoción del alumnado / REPITE"
    ],
    "description": "En Convocatorias oficiales > Ordinaria, selecciona Tipo de evaluación «Promoción del alumnado» (o «REPITE» desde Dirección), pulsa Refrescar y valida las decisiones.",
    "tip": "3 y 4 años de Infantil no requieren promocionar; sí se promociona 5 años EI, 2º, 4º y 6º de Primaria y ESO. A menudo ya aparece premarcado por Dirección: revisa y modifica solo las excepciones antes de pulsar Aceptar.",
    "keywords": [
      "promocion",
      "promociona",
      "repetir",
      "repite",
      "permanencia",
      "titulacion",
      "titulo eso",
      "titulo bachillerato",
      "final de curso"
    ],
    "related": [
      "sesiones-evaluacion",
      "perfil-competencial",
      "admision-matriculacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "sesiones-evaluacion",
    "title": "Crear, adjuntar y firmar el Acta de Sesión de Evaluación (añadiendo firmantes)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Sesiones de evaluación"
    ],
    "description": "Cumplimenta o sube el acta de la sesión de evaluación (Inicial, 1ª, 2ª u Ordinaria) con firma digital y añade a todos los firmantes necesarios en Bandeja de firmas.",
    "phases": [
      {
        "title": "Paso 1 · Cumplimentar o subir el acta en la sesión de evaluación",
        "path": [
          "Alumnado",
          "Evaluación",
          "Sesiones de evaluación"
        ],
        "note": "Selecciona Curso, Unidad, Convocatoria (Ordinaria) y Tipo de firma (digital) > Aceptar. Si tu centro usa modelo propio homologado, súbelo aquí ya cumplimentado."
      },
      {
        "title": "Paso 2 · Enviar el acta a Bandeja de firmas",
        "path": [
          "Documentos",
          "Documentos solicitados",
          "Pinchar sobre el acta",
          "Enviar a bandeja de firmas"
        ],
        "note": "Localiza el acta generada y envíala a la bandeja de firmas."
      },
      {
        "title": "Paso 3 · Añadir otros firmantes (Dirección, Jefatura, PT, AL, Orientación)",
        "path": [
          "Utilidades",
          "Bandeja de firmas",
          "Enviados a firmar (pendientes)",
          "Detalle de la transacción",
          "Otros firmantes (por DNI)"
        ],
        "note": "Añade por DNI a Dirección, Jefatura de Estudios, PT, AL u Orientación si deben firmar también el acta."
      }
    ],
    "tip": "La guía de evaluación documenta la creación de sesiones en Alumnado > Evaluación > Sesiones de evaluación, con selección de curso, unidad y convocatoria, y posibilidad de adjuntar el acta firmada.",
    "keywords": [
      "acta evaluacion",
      "evaluacion inicial",
      "sesion de evaluacion",
      "junta de evaluacion",
      "firmar acta",
      "acuerdos evaluacion",
      "otros firmantes",
      "final de curso"
    ],
    "related": [
      "bandeja-firmas",
      "anadir-firmantes-dni",
      "actillas-evaluacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "programaciones-lomloe",
    "title": "Elaborar o consultar Programaciones Didácticas (Currículo LOMLOE)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias R.G. LOMLOE",
      "Programaciones didácticas"
    ],
    "description": "Configura aspectos generales, concreción anual, criterios de evaluación, ponderaciones/método de cálculo (aritmético o continuo) y bloqueo de la programación.",
    "tip": "La guía oficial de Séneca para el profesorado confirma la elaboración de programaciones didácticas en el módulo de Currículo por competencias LOMLOE. Se mantiene la ruta de menú que figura en el catálogo, respaldada por los tutoriales del módulo.",
    "keywords": [
      "programacion",
      "programacion didactica",
      "lomloe",
      "curriculo",
      "competencias",
      "ponderacion",
      "criterios",
      "bloquear programacion"
    ],
    "related": [
      "sda-lomloe",
      "perfil-competencial",
      "cuaderno-actividades"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "sda-lomloe",
    "title": "Diseñar y compartir Situaciones de Aprendizaje (SdA)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias R.G. LOMLOE",
      "Situaciones de Aprendizaje",
      "Mis Situaciones de Aprendizaje"
    ],
    "description": "Crea Situaciones de Aprendizaje desde cero o clona las del repositorio del centro, vinculando criterios, saberes básicos, DUA e instrumentos de evaluación.",
    "tip": "La Hoja de ruta de Séneca documenta el acceso a «Mis Situaciones de Aprendizaje» y la creación mediante el botón «Nueva situación de aprendizaje». La denominación puede variar ligeramente entre versiones.",
    "keywords": [
      "sda",
      "situaciones de aprendizaje",
      "situacion de aprendizaje",
      "lomloe",
      "unidad didactica",
      "repositorio sda",
      "dua"
    ],
    "related": [
      "programaciones-lomloe",
      "cuaderno-actividades"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "perfil-competencial",
    "title": "Registrar la descripción del nivel competencial del alumnado",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias",
      "Evaluación del alumnado",
      "Descripción del nivel competencial"
    ],
    "description": "Cumplimentar la descripción del nivel competencial del alumnado al finalizar los cursos y ciclos previstos.",
    "tip": "La Consejería confirma que el procedimiento y las escalas se incorporan a Séneca. La ruta de menú aparece en el manual formativo consultado. El acceso requiere perfil autorizado para evaluar.",
    "keywords": [
      "competencias clave",
      "perfil competencial",
      "descriptores",
      "nad",
      "ade",
      "bue",
      "exc",
      "final de ciclo",
      "final de etapa"
    ],
    "related": [
      "poner-notas",
      "programaciones-lomloe",
      "consejo-orientador"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "medidas-diversidad",
    "title": "Cumplimentar Programas de Refuerzo ANEAE (PRn) para alumnado con NEAE",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Organización de la respuesta educativa",
      "Programas de atención a la diversidad ANEAE",
      "Programas de Refuerzo ANEAE Ed. Básica"
    ],
    "description": "Acceder al listado de alumnado NEAE y crear o consultar sus Programas de Refuerzo ANEAE (PRn), vinculados a las medidas de respuesta educativa.",
    "tip": "La ruta está documentada en un tutorial específico. Los PRn sustituyen en este contexto a las antiguas ACNS; no debe interpretarse como una ruta para grabar cualquier medida general de atención a la diversidad.",
    "keywords": [
      "refuerzo",
      "pra",
      "programa de refuerzo",
      "atencion a la diversidad",
      "profundizacion",
      "medidas generales",
      "pendientes"
    ],
    "related": [
      "censo-neae",
      "acs-neae",
      "pendientes-extraordinaria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cuaderno-config",
    "title": "Configurar categorías evaluables del Cuaderno de clase",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Cuaderno de clase",
      "Parámetros",
      "Categorías evaluables"
    ],
    "description": "Crea tus propias categorías de evaluación (Pruebas escritas, Proyectos, Cuaderno, Exposiciones, Prácticas...) y decide cuáles son diarias.",
    "tip": "La Hoja de ruta para la gestión en centros documenta la ruta Alumnado > Alumnado > Cuaderno de clase > Parámetros y la pestaña Categorías, desde la que se crean categorías evaluables.",
    "keywords": [
      "cuaderno",
      "categorias",
      "categorias evaluables",
      "configurar cuaderno",
      "parametros cuaderno"
    ],
    "related": [
      "cuaderno-visibilidad-familias",
      "cuaderno-actividades",
      "grupos-alumnos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "cuaderno-visibilidad-familias",
    "title": "Configurar la información del Cuaderno de clase que se comparte con las familias",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Cuaderno de clase",
      "Parámetros",
      "Información a las familias"
    ],
    "description": "Configurar la comunicación a las familias de determinados datos del Cuaderno, como actitud y comentarios, según la convocatoria.",
    "tip": "La guía del Cuaderno confirma que actitud y comentarios pueden mantenerse solo para el docente o compartirse con las familias a través de Pasen, y que la opción debe activarse en cada convocatoria. La ruta concreta de la pestaña puede haber cambiado.",
    "keywords": [
      "informacion a familias",
      "visibilidad ipasen",
      "ocultar comentarios",
      "actitud familias",
      "parametros cuaderno"
    ],
    "related": [
      "cuaderno-config",
      "cuaderno-actitud-diaria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cuaderno-actividades",
    "title": "Crear actividades evaluables y vincularlas a criterios de evaluación",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Cuaderno de clase",
      "Actividades evaluables"
    ],
    "description": "Crear actividades evaluables en el Cuaderno de clase y asociarlas a criterios para que sus calificaciones puedan alimentar el módulo de evaluación por competencias.",
    "tip": "La guía del profesorado documenta la creación y calificación de actividades evaluables y el traslado de sus calificaciones al módulo de currículo por competencias cuando se han asociado criterios. La ruta exacta del menú puede variar entre web e iSéneca.",
    "keywords": [
      "actividad evaluable",
      "crear examen",
      "crear tarea",
      "vincular criterios",
      "publicar nota ipasen",
      "agenda examen",
      "clonar actividad"
    ],
    "related": [
      "cuaderno-config",
      "cuaderno-calificar",
      "sda-lomloe"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cuaderno-calificar",
    "title": "Calificar actividades evaluables en el Cuaderno de clase",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Cuaderno de clase",
      "Actividades evaluables"
    ],
    "description": "Introduce las calificaciones numéricas o por nivel de logro (rúbricas) de cada alumno/a y añade comentarios individuales por actividad.",
    "tip": "La guía «Calificar con el Cuaderno» confirma la calificación de actividades evaluables tanto en Séneca web como en iSéneca. La consulta del resumen y el traspaso de notas al módulo de currículo por competencias se realiza en web.",
    "keywords": [
      "calificar",
      "poner notas cuaderno",
      "rubrica",
      "cuaderno seneca",
      "evaluar actividad"
    ],
    "related": [
      "cuaderno-actividades",
      "cuaderno-trasladar-notas",
      "informes-cuaderno"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "cuaderno-actitud-diaria",
    "title": "Registrar actitud y comentarios del alumnado en el Cuaderno de clase",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Cuaderno de clase",
      "Cuaderno",
      "Actitud y comentarios"
    ],
    "description": "Anotar información sobre la actitud y el desarrollo de las clases, con posibilidad de mantenerla para uso docente o compartirla con las familias.",
    "tip": "La guía oficial de formación del profesorado describe el apartado «Actitud y comentarios» y su posible comunicación a las familias mediante Pasen, si se activa en la convocatoria.",
    "keywords": [
      "actitud",
      "positivos",
      "negativos",
      "comentarios diarios",
      "no trae material",
      "anotaciones clase"
    ],
    "related": [
      "cuaderno-visibilidad-familias",
      "cuaderno-calificar"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cuaderno-trasladar-notas",
    "title": "Trasladar la nota calculada del Cuaderno a las Calificaciones oficiales",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Cuaderno de clase",
      "Resumen del Cuaderno"
    ],
    "description": "Consulta la nota propuesta por criterios de evaluación de cada trimestre y pásala con un clic a la pantalla oficial de Calificaciones.",
    "tip": "La guía de evaluación del Cuaderno confirma que las calificaciones de actividades vinculadas a criterios se trasladan al módulo de Currículo por competencias, donde se aplican los pesos definidos. La operación se consulta en la versión web.",
    "keywords": [
      "trasladar notas",
      "pasar notas del cuaderno",
      "resumen del cuaderno",
      "nota media",
      "importar calificaciones"
    ],
    "related": [
      "poner-notas",
      "cuaderno-calificar",
      "informes-cuaderno"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "informes-cuaderno",
    "title": "Generar informe del Cuaderno y criterios evaluados (PDF/Excel)",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Documentos",
      "Alumnado",
      "Seguimiento académico"
    ],
    "description": "Descarga el resumen de calificaciones del cuaderno y el mapa de qué criterios se han evaluado y cuántas veces a lo largo del curso.",
    "tip": "La guía de generación de documentos para el profesorado documenta Utilidades > Documentos > Alumnado > Seguimiento académico para extraer informes de evaluación del Cuaderno de clase. El catálogo disponible depende del perfil.",
    "keywords": [
      "informe cuaderno",
      "criterios trabajados",
      "exportar cuaderno",
      "excel cuaderno",
      "pdf cuaderno"
    ],
    "related": [
      "documentos-solicitados",
      "cuaderno-trasladar-notas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "faltas-asistencia",
    "title": "Pasar lista y poner faltas de asistencia o retrasos",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia"
    ],
    "description": "Registra ausencias injustificadas, justificadas o retrasos por día y sesión horaria en cada grupo.",
    "tip": "El manual de usuario del perfil profesorado documenta expresamente Alumnado > Alumnado > Faltas de asistencia, incluida la introducción de faltas y retrasos y la consulta de comunicaciones de tutores legales.",
    "keywords": [
      "pasar lista",
      "faltas",
      "ausencias",
      "retrasos",
      "asistencia",
      "no ha venido",
      "falta",
      "hoy"
    ],
    "related": [
      "justificar-faltas",
      "resumen-faltas",
      "grupos-alumnos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "justificar-faltas",
    "title": "Revisar comunicaciones de ausencia y justificar faltas del alumnado",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Séneca Web · iPasen",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia",
      "A días completos / Comunicaciones de ausencias alumnado / Justificaciones de ausencias alumnado"
    ],
    "description": "Registrar las faltas del alumnado y revisar las comunicaciones o justificaciones remitidas por las familias desde iPasen, para decidir si procede justificarlas.",
    "tip": "La comunicación familiar no convierte automáticamente la falta en justificada: el profesorado debe revisar el motivo y validarlo. La guía consultada documenta la ruta de faltas y las comunicaciones; los nombres de opciones pueden variar según el perfil y la versión.",
    "keywords": [
      "justificar",
      "justificante",
      "medico",
      "falta justificada",
      "tutor",
      "ipasen justificar"
    ],
    "related": [
      "faltas-asistencia",
      "resumen-faltas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "resumen-faltas",
    "title": "Generar el resumen de faltas de asistencia de una unidad",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "Faltas de asistencia",
      "Resumen de Faltas de Asistencia del Alumnado de una Unidad en un Periodo"
    ],
    "description": "Obtén el recuento total de faltas justificadas, injustificadas y retrasos por alumno/a en cualquier periodo o mes.",
    "tip": "El manual de rutas muestra el documento «Resumen de Faltas de Asistencia del Alumnado de una Unidad en un Periodo» dentro de Documentos > Alumnado > Faltas de Asistencia. El informe se genera seleccionando curso, unidad y periodo. Es un documento de consulta, no una pantalla de resumen dentro del menú Seguimiento académico.",
    "keywords": [
      "absentismo",
      "resumen faltas",
      "total faltas",
      "porcentaje faltas",
      "mensual"
    ],
    "related": [
      "faltas-asistencia",
      "justificar-faltas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "grupos-alumnos",
    "title": "Cargar los grupos de alumnado asociados al horario docente",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Mis alumnos y alumnas",
      "Carga de grupos"
    ],
    "description": "Asocia los grupos y materias de tu horario a tu perfil para activar el Cuaderno de clase, faltas, observaciones y listas.",
    "tip": "La Hoja de ruta de Séneca documenta expresamente Alumnado > Alumnado > Mis alumnos y alumnas > Carga de grupos. El proceso carga los grupos, cursos y áreas vinculados al horario del docente para habilitar listas y el Cuaderno. La asignación depende del horario grabado.",
    "keywords": [
      "mis alumnos",
      "grupos",
      "cargar grupos",
      "no me aparecen alumnos",
      "inicio de curso",
      "actualizar clases"
    ],
    "related": [
      "cuaderno-config",
      "faltas-asistencia"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "ficha-alumnado",
    "title": "Consultar la ficha y los datos de contacto del alumno o alumna",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos y alumnas",
      "Seleccionar alumno/a",
      "Ficha del alumno/a / Datos de contacto"
    ],
    "description": "Consultar los datos personales del alumno o alumna y la información de contacto de sus representantes legales desde el menú individual.",
    "tip": "La guía formativa consultada enumera la ficha del alumno y los datos de contacto entre las opciones del menú que aparece al seleccionar un alumno. No se debe interpretar como acceso libre a datos médicos sensibles ni a campos no autorizados.",
    "keywords": [
      "telefono",
      "padres",
      "madre",
      "padre",
      "ficha",
      "datos alumno",
      "contacto",
      "alergias",
      "foto",
      "tutor legal",
      "divorcio"
    ],
    "related": [
      "personas-autorizadas",
      "enviar-mensaje",
      "observaciones-compartidas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "personas-autorizadas",
    "title": "Consultar las personas autorizadas para la recogida del alumnado",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Autorizaciones de recogida del alumnado"
    ],
    "description": "Consultar las autorizaciones de recogida registradas para un alumno o alumna y obtener el listado de personas autorizadas.",
    "tip": "La documentación formativa describe la ruta de autorizaciones de recogida y la posibilidad de obtener un listado de personas autorizadas desde Documentos que se pueden pedir. El registro y la consulta dependen del perfil asignado.",
    "keywords": [
      "recoger",
      "personas autorizadas",
      "quien puede recoger",
      "salida menor",
      "abuelos",
      "dni recogida"
    ],
    "related": [
      "ficha-alumnado",
      "autorizaciones-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "autorizaciones-firmas",
    "title": "Crear autorizaciones digitales y consultar las firmas de las familias",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iPasen",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de autorizaciones/firmas",
      "Añadir"
    ],
    "description": "Crear una autorización para una actividad u otra necesidad del centro, seleccionar el alumnado destinatario y comprobar qué tutores legales han firmado.",
    "tip": "La ruta y el proceso de alta, selección de destinatarios y consulta de firmas están descritos en tutoriales de Séneca. En materiales recientes el menú puede aparecer bajo «Familias y tutores».",
    "keywords": [
      "autorizacion",
      "autorizaciones",
      "excursion",
      "salida",
      "firma familias",
      "derechos de imagen",
      "fotos",
      "uso de imagenes",
      "ipasen autorizar"
    ],
    "related": [
      "actividades-extraescolares",
      "enviar-mensaje",
      "personas-autorizadas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "observaciones-compartidas",
    "title": "Consultar y compartir observaciones del alumnado con el equipo docente o las familias",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos/as",
      "Datos del alumno/a",
      "Observaciones compartidas"
    ],
    "description": "Desde los datos del alumno o alumna, acceder a las observaciones compartidas con el equipo educativo y/o las familias.",
    "tip": "La guía de Séneca para el profesorado sitúa «observaciones compartidas» dentro de los datos del alumno accesibles desde Mis alumnos/as. La disponibilidad de compartir con equipo y familias depende de las opciones y permisos configurados.",
    "keywords": [
      "observaciones",
      "notas internas",
      "equipo docente",
      "comentarios internos",
      "compartidas"
    ],
    "related": [
      "observaciones-evaluacion-punto-recogida",
      "ficha-alumnado"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "lista-repetidores",
    "title": "Obtener listado de alumnado repetidor del grupo o centro",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "Matriculación",
      "Lista de repetidores"
    ],
    "description": "Genera rápidamente el listado oficial de alumnado que repite curso, muy útil para preparar la Evaluación Inicial y los planes específicos.",
    "tip": "Descárgalo tras generarlo en Documentos > Documentos solicitados.",
    "keywords": [
      "repetidores",
      "repite",
      "evaluacion inicial",
      "lista repetidores",
      "permanencia"
    ],
    "related": [
      "pedir-documentos",
      "sesiones-evaluacion",
      "medidas-diversidad"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "conductas-contrarias",
    "title": "Registrar conductas contrarias o gravemente perjudiciales para la convivencia",
    "category": "Convivencia y Orientación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Part. Centros seguimiento de la convivencia"
    ],
    "description": "Registrar incidencias de convivencia, tanto conductas contrarias como gravemente perjudiciales, e indicar las correcciones o medidas disciplinarias adoptadas.",
    "tip": "La documentación oficial confirma el registro de ambos tipos de conductas y, cuando proceda, la asistencia al Aula de Convivencia. La guía consultada no detalla cada pantalla interna ni los permisos concretos de cada perfil.",
    "keywords": [
      "parte",
      "parte leve",
      "disciplina",
      "amonestacion",
      "conducta contraria",
      "convivencia",
      "incidencia",
      "castigo"
    ],
    "related": [
      "conductas-graves",
      "aula-convivencia",
      "compromisos-convivencia"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "conductas-graves",
    "title": "Registrar conductas gravemente perjudiciales para la convivencia",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la convivencia",
      "Conductas gravemente perjudiciales"
    ],
    "description": "Registrar una conducta gravemente perjudicial y las medidas disciplinarias adoptadas conforme al procedimiento de convivencia del centro.",
    "tip": "La normativa y la guía de recogida de incidencias confirman la obligación de registrar en Séneca las conductas gravemente perjudiciales y sus medidas disciplinarias. El nombre exacto de la pantalla puede depender del perfil y de la actualización del módulo.",
    "keywords": [
      "parte grave",
      "expulsion",
      "suspension",
      "grave",
      "expediente disciplinario",
      "convivencia"
    ],
    "related": [
      "conductas-contrarias",
      "protocolo-acoso",
      "compromisos-convivencia"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "aula-convivencia",
    "title": "Registrar la asistencia del alumnado al Aula de Convivencia",
    "category": "Convivencia y Orientación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la convivencia",
      "Registro de incidencias",
      "Asistencia al Aula de Convivencia"
    ],
    "description": "Reflejar en el registro de incidencias, cuando proceda, la asistencia del alumno o alumna al Aula de Convivencia.",
    "tip": "La guía oficial de recogida de incidencias indica que el registro en Séneca debe reflejar, en su caso, la asistencia al Aula de Convivencia. La fuente acredita el registro de asistencia, no un flujo completo de gestión de derivaciones.",
    "keywords": [
      "aula de convivencia",
      "expulsion de clase",
      "derivacion",
      "tareas aula convivencia"
    ],
    "related": [
      "conductas-contrarias",
      "conductas-graves"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "protocolo-acoso",
    "title": "Registrar y realizar el seguimiento del protocolo de supuesto acoso escolar",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Part. Centros seguimiento de la convivencia",
      "Protocolo de supuesto acoso escolar"
    ],
    "description": "Acceder al módulo habilitado para registrar la apertura, las actuaciones, las medidas y el seguimiento de un protocolo de supuesto acoso escolar o ciberacoso.",
    "tip": "La documentación del módulo identifica esta ruta y los perfiles con acceso (Dirección, Centro concertado y Centro público no dependiente de la CEC). La Orden andaluza vigente exige registrar en Séneca las reuniones, la información recogida y las actuaciones acordadas. No sustituye el protocolo normativo ni las actuaciones urgentes.",
    "keywords": [
      "acoso",
      "acoso escolar",
      "bullying",
      "ciberacoso",
      "protocolo",
      "agresion profesorado",
      "maltrato",
      "violencia de genero"
    ],
    "related": [
      "conductas-graves",
      "censo-neae"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "compromisos-convivencia",
    "title": "Registrar compromisos educativos o de convivencia y enviarlos a las familias",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Atención a la Diversidad",
      "Compromisos Educativos / Convivencia",
      "Relación de Compromisos",
      "Nuevo Registro"
    ],
    "description": "Registrar el compromiso, seleccionar al alumno o alumna, el tipo de compromiso, fecha de inicio y medidas acordadas; posteriormente puede remitirse a las familias para firma electrónica mediante iPasen.",
    "tip": "La guía de procedimiento publicada en noviembre de 2026 detalla la ruta de alta, el envío a iPasen y el seguimiento trimestral. La denominación del menú puede variar entre perfiles y versiones.",
    "keywords": [
      "compromiso",
      "compromiso educativo",
      "compromiso de convivencia",
      "acuerdo familia"
    ],
    "related": [
      "conductas-contrarias",
      "citas-tutoria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "citas-tutoria",
    "title": "Programar una visita o cita de tutoría con una familia",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Séneca Web · iPasen",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos y alumnas",
      "Seleccionar alumno/a",
      "Visitas programadas",
      "Nueva visita"
    ],
    "description": "Crear una visita programada con los tutores legales de un alumno o alumna; la cita se incorpora a la agenda y genera una comunicación a la familia.",
    "tip": "La guía consultada confirma el uso de Visitas programadas, la notificación automática a las familias y su reflejo en la agenda. Se indica expresamente que esta operación se realiza desde el navegador web y no desde iSéneca.",
    "keywords": [
      "cita",
      "tutoria",
      "reunion padres",
      "visita",
      "entrevista",
      "citar familia"
    ],
    "related": [
      "enviar-mensaje",
      "observaciones-compartidas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "censo-neae",
    "title": "Consultar y actualizar el Censo de alumnado con NEAE",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Censo de alumnado NEAE"
    ],
    "description": "Registrar o actualizar la información del alumnado con necesidades específicas de apoyo educativo en el censo de Séneca.",
    "tip": "La Consejería identifica el censo de alumnado NEAE en Séneca y ofrece instrucciones específicas para su registro y actualización. El acceso y la edición corresponden a los perfiles autorizados en Gestión de la Orientación.",
    "keywords": [
      "neae",
      "nee",
      "orientacion",
      "informe psicopedagogico",
      "dictamen",
      "censo neae",
      "tdah",
      "tea",
      "dislexia"
    ],
    "related": [
      "acs-neae",
      "acns-pe",
      "becas-neae"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "acs-neae",
    "title": "Elaborar, bloquear y adjuntar Adaptaciones Curriculares Significativas (ACS)",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la Orientación",
      "Medidas Específicas (alumnado NEAE)",
      "ACS"
    ],
    "phases": [
      {
        "title": "Paso 1 · Crear la ACS desde el perfil PT-AL y elegir materias",
        "path": [
          "Alumnado",
          "Alumnado",
          "Gestión de la Orientación",
          "Medidas Específicas (alumnado NEAE)",
          "ACS",
          "Nuevo"
        ],
        "note": "El perfil Profesorado Especialista EE (PT-AL) selecciona curso, unidad, alumno/a NEE y las asignaturas objeto de ACS. En «Profesionales Implicados» asigna al docente de cada materia para que pueda editar su Propuesta Curricular desde perfil Profesorado."
      },
      {
        "title": "Paso 2 · Cargar criterios (2 cursos de desfase) y el Mapa de Relaciones Curriculares",
        "path": [
          "Apartados del documento",
          "Propuesta Curricular por Asignatura",
          "Añadir Criterios (+)",
          "Cargar mapa de relaciones curriculares"
        ],
        "note": "Incluye criterios de dos cursos de desfase respecto al curso de escolarización. Tras añadir criterios, realiza SIEMPRE la carga del mapa de relaciones curriculares y pulsa «Volver». En ESO es obligatorio vincular manualmente Objetivos y Contenidos a cada criterio."
      },
      {
        "title": "Paso 3 · Validar todos los apartados con (*) y bloquear la ACS",
        "path": [
          "Apartados del documento",
          "Bloquear (candado)"
        ],
        "note": "Valida los datos finales de cada propuesta curricular (una vez validada no se puede editar; si hay error usa «Limpiar»). Completa todos los apartados obligatorios con (*) y pulsa el candado para bloquear la ACS."
      }
    ],
    "description": "Cumplimenta la propuesta curricular por asignatura, profesionales implicados, criterios de promoción, organización de apoyos y bloqueo oficial de las Adaptaciones Curriculares Significativas (ACS).",
    "tip": "La ACS debe estar BLOQUEADA y vigente para que tenga validez administrativa y aparezca el asterisco (*) en los documentos y boletines de evaluación del alumnado NEE. También puede bloquearla Dirección para suplir al PT-AL si hace falta.",
    "keywords": [
      "acs",
      "adaptacion curricular significativa",
      "pt",
      "al",
      "educacion especial",
      "medidas especificas",
      "bloquear acs",
      "seguimiento acs",
      "mapa de relaciones curriculares",
      "desfase curricular",
      "asterisco boletin"
    ],
    "related": [
      "acs-valoracion-seguimiento-adjuntar-firmada",
      "acs-documentos-oficiales-borrador",
      "acns-pe",
      "censo-neae"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "acns-pe",
    "title": "Cumplimentar Adaptaciones Curriculares No Significativas y Programas Específicos",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Medidas Específicas (alumnado NEAE)",
      "ACNS / Programas Específicos"
    ],
    "description": "Cumplimentar la documentación de Adaptaciones Curriculares No Significativas y Programas Específicos para el alumnado que lo requiera.",
    "tip": "La página de Gestión Séneca del EOE publica tutoriales específicos para la cumplimentación de ACNS y Programas Específicos en el Módulo de Gestión de la Orientación. La denominación de las medidas puede variar con las actualizaciones normativas; revisar el tipo de programa vigente antes de usar esta ruta.",
    "keywords": [
      "acns",
      "no significativa",
      "programa especifico",
      "pe",
      "acai",
      "valoracion acns",
      "seguimiento pe",
      "dea"
    ],
    "related": [
      "acs-neae",
      "censo-neae",
      "medidas-diversidad"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "deteccion-aaccii",
    "title": "Cumplimentar el cuestionario de detección de altas capacidades intelectuales",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Protocolo Detección Alumnado con AACCII",
      "Cuestionario de detección AACCII"
    ],
    "description": "Acceder al cuestionario de detección de altas capacidades intelectuales dirigido al tutor o tutora docente.",
    "tip": "El material formativo del centro distingue el cuestionario para familias del cuestionario para tutores/as y proporciona esta ruta para el perfil docente. No confundir ambos cuestionarios.",
    "keywords": [
      "altas capacidades",
      "aaccii",
      "cuestionario",
      "protocolo",
      "deteccion",
      "superdotacion"
    ],
    "related": [
      "censo-neae",
      "acns-pe"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "consejo-orientador",
    "title": "Cumplimentar el informe de Consejo Orientador",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Informes oficiales de evaluación",
      "Vigentes",
      "Consejo Orientador",
      "Cumplimentar informe"
    ],
    "phases": [
      {
        "title": "Paso 1 · Cumplimentar el informe del alumnado",
        "path": [
          "Alumnado",
          "Informes",
          "Consejo Orientador",
          "Cumplimentar informe"
        ],
        "note": "Elige «Informe Consejo Orientador ESO», curso y unidad, rellena cada alumno/a y pulsa Aceptar."
      },
      {
        "title": "Paso 2 · Generar documento oficial con firma digital",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Alumnado",
          "Evaluación",
          "Documentos oficiales de ESO",
          "Consejo Orientador (Firma digital)"
        ],
        "note": "Genera los Consejos Orientadores del grupo."
      },
      {
        "title": "Paso 3 · Enviar a Bandeja de firmas (subida automática al Punto de Recogida)",
        "path": [
          "Documentos",
          "Documentos solicitados",
          "Enviar a bandeja de firmas"
        ],
        "note": "Firma desde Utilidades > Bandeja de firmas; cuando firme Dirección, aparecerá automáticamente en el Repositorio Documental y en el Punto de Recogida."
      }
    ],
    "description": "Seleccionar el tipo de informe, curso y unidad, y cumplimentar el Consejo Orientador del alumnado para el que proceda.",
    "tip": "La documentación consultada describe la ruta de informes oficiales vigentes y el proceso de cumplimentación del Consejo Orientador. Es una funcionalidad propia de las enseñanzas que requieren este informe; no es una ruta ordinaria de Educación Primaria.",
    "keywords": [
      "consejo orientador",
      "eso",
      "itinerario",
      "final de curso",
      "fpb",
      "bachillerato",
      "firma consejo orientador"
    ],
    "related": [
      "boletines-punto-recogida",
      "bandeja-firmas",
      "repositorio-documental"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "expediente-complementario",
    "title": "Revisar y cumplimentar los datos complementarios del expediente del alumnado",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Datos complementarios del expediente",
      "Cumplimentar informe"
    ],
    "description": "Seleccionar el expediente de Educación Infantil o Primaria, elegir el alumnado y cumplimentar o revisar los apartados complementarios del expediente.",
    "tip": "Las guías de centro describen la selección del expediente de Infantil/Primaria, la opción Cumplimentar informe y la revisión de apartados como domicilio, observaciones de escolaridad y datos relevantes. Los datos médicos o psicopedagógicos deben tratarse con la debida confidencialidad y coordinación profesional.",
    "keywords": [
      "expediente",
      "historial",
      "datos complementarios",
      "informe final etapa",
      "informe 5 años",
      "final de ciclo",
      "6 primaria"
    ],
    "related": [
      "informe-traslado",
      "perfil-competencial"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "informe-traslado",
    "title": "Cumplimentar el Informe Personal por Traslado de centro",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Informe personal",
      "Cumplimentar informe"
    ],
    "description": "Seleccionar curso, unidad e Informe Personal por Traslado, refrescar el listado, elegir al alumno o alumna y cumplimentar los apartados correspondientes.",
    "tip": "La ruta y los pasos están descritos en procedimientos de final de curso y guías de centro. Este informe se utiliza cuando se produce un traslado durante el curso; no debe confundirse con el informe final de etapa.",
    "keywords": [
      "traslado",
      "cambio de centro",
      "informe personal",
      "se va del colegio",
      "baja alumno"
    ],
    "related": [
      "expediente-complementario",
      "pedir-documentos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "becas-neae",
    "title": "Grabar y tramitar solicitudes de ayudas NEAE",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Ayudas al Estudio",
      "Convocatoria de Becas y Ayudas ME",
      "Ayudas NEAE"
    ],
    "description": "Dar de alta una solicitud de ayuda NEAE, comprobar los datos y documentación y continuar la tramitación con los certificados del equipo de orientación y del centro.",
    "tip": "El manual de centros documenta la creación de la solicitud desde esta ruta y el flujo posterior: pasa al orientador o EOE para el certificado de orientación y vuelve al centro para el certificado correspondiente. Los permisos y la convocatoria anual condicionan la tramitación.",
    "keywords": [
      "becas",
      "becas neae",
      "ayudas neae",
      "certificado orientacion",
      "reeducacion"
    ],
    "related": [
      "bandeja-firmas",
      "censo-neae"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "enviar-mensaje",
    "title": "Enviar mensajes internos a familias, alumnado o profesionales del centro",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Mensajes de salida",
      "Nuevo mensaje"
    ],
    "description": "Redactar y enviar mensajes internos a una persona o a un colectivo del ámbito autorizado, seleccionando destinatarios individuales o una lista de contactos.",
    "tip": "La guía de Séneca para el profesorado documenta la mensajería individual y el envío a colectivos mediante listas de contactos. El alcance de destinatarios depende del perfil y de las relaciones habilitadas.",
    "keywords": [
      "mensaje",
      "enviar mensaje",
      "correo",
      "ipasen",
      "pasen",
      "familias",
      "escribir padres",
      "comunicacion",
      "notificacion"
    ],
    "related": [
      "mensajes-entrada",
      "lista-contactos",
      "avisos-pasen"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "mensajes-entrada",
    "title": "Consultar los mensajes recibidos en la mensajería interna de Séneca",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Mensajes de entrada"
    ],
    "description": "Consultar los mensajes recibidos de otros usuarios de Séneca y gestionar la bandeja de entrada.",
    "tip": "La documentación del módulo de mensajería identifica expresamente «Mensajes de entrada» como una opción de Comunicaciones. La disponibilidad de mensajes depende del perfil y de los destinatarios.",
    "keywords": [
      "bandeja de entrada",
      "mensajes recibidos",
      "leer mensajes",
      "buzon",
      "contestar padres"
    ],
    "related": [
      "enviar-mensaje",
      "citas-tutoria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "lista-contactos",
    "title": "Crear listas personalizadas de contactos para enviar mensajes colectivos",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Lista de contactos"
    ],
    "description": "Crear listas de destinatarios para facilitar el envío de mensajes a colectivos habituales del centro.",
    "tip": "La documentación describe la creación de listas personalizadas y advierte que los destinatarios disponibles dependen del perfil con el que se accede. No todas las listas son visibles para todos los usuarios.",
    "keywords": [
      "contactos",
      "lista de contactos",
      "grupo de padres",
      "mensaje masivo",
      "destinatarios"
    ],
    "related": [
      "enviar-mensaje",
      "avisos-pasen"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "avisos-pasen",
    "title": "Gestionar avisos PASEN para informar a las familias",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Séneca Web · iPasen",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Avisos PASEN"
    ],
    "description": "Acceder a los avisos PASEN para gestionar comunicaciones informativas destinadas a las familias.",
    "tip": "El manual de comunicaciones identifica Utilidades > Comunicaciones > Avisos Pasen. La publicación de avisos y la gestión de suscripciones pueden estar sujetas a permisos y configuración del centro.",
    "keywords": [
      "tablon",
      "anuncio",
      "circular",
      "aviso pasen",
      "noticias familias",
      "muro ipasen"
    ],
    "related": [
      "enviar-mensaje",
      "credenciales-pasen"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "credenciales-pasen",
    "title": "Generar credenciales de acceso iPasen para el alumnado",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "Gestión de credenciales del alumnado"
    ],
    "description": "Activa cuentas de tutores legales o alumnado, consulta bloqueos y reenvía usuario y contraseña de acceso por SMS.",
    "tip": "El manual de rutas documenta la generación de usuario y contraseña del alumnado desde Documentos que se pueden pedir > Alumnado > Gestión de credenciales del alumnado, seleccionando plan educativo y unidad. Esta ruta acredita credenciales del alumnado; no se extiende a la gestión de cuentas de tutores legales.",
    "keywords": [
      "credenciales",
      "usuario pasen",
      "contraseña ipasen",
      "sms pasen",
      "autologin",
      "no tengo acceso",
      "padres sin clave"
    ],
    "related": [
      "clave-iande",
      "ficha-alumnado"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "clave-iande",
    "title": "Registrar presencialmente una clave iANDe para alumnado mayor de 18 años",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Comunicaciones",
      "Gestión de iANDe",
      "Registro iANDe Presencial"
    ],
    "description": "La clave iANDe permite a las familias acceder sin usuario PASEN al Punto de Recogida Electrónico, cheques-libro y Secretaría Virtual.",
    "tip": "El manual documenta esta ruta desde el perfil de Dirección para registrar presencialmente una clave iANDe de una persona mayor de 18 años, con identificación y teléfono móvil. No equivale a una consulta universal de claves iANDe de menores.",
    "keywords": [
      "iande",
      "clave iande",
      "codigo alumno",
      "punto de recogida sin pasen",
      "cheque libro clave"
    ],
    "related": [
      "boletines-punto-recogida",
      "cheque-libro",
      "credenciales-pasen"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "permisos-licencias",
    "title": "Solicitar permiso, licencia o reducción de jornada (Anexo I)",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Ausencias",
      "Solicitud de Permisos y Licencias (Anexo I)",
      "Nueva solicitud"
    ],
    "description": "Tramita online permisos retribuidos y no retribuidos (asuntos particulares, médico, fallecimiento/enfermedad familiar, exámenes, nacimiento...), adjunta justificantes y firma.",
    "tip": "La documentación de la Junta y los manuales de gestión de jornada confirman Personal > Ausencias > Solicitud de Permisos y Licencias (Anexo I), donde se crea, adjunta documentación y firma la solicitud.",
    "keywords": [
      "permiso",
      "licencia",
      "anexo 1",
      "anexo i",
      "ausencia",
      "baja",
      "asuntos propios",
      "dias moscosos",
      "medico",
      "enfermedad",
      "reduccion de jornada",
      "faltar trabajo"
    ],
    "related": [
      "resolver-permisos-direccion",
      "bandeja-firmas",
      "portal-docente"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "resolver-permisos-direccion",
    "title": "Autorizar, rechazar o tramitar permisos del profesorado y grabar ausencias",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Ausencias",
      "Solicitud de Permisos y Licencias (Anexo I)",
      "Relación de Solicitudes de Licencias"
    ],
    "description": "Resuelve los permisos competencia de Dirección (generando resolución y ausencia automática) o tramita hacia Delegación/Servicios Centrales.",
    "tip": "El manual documenta que la solicitud firmada por el docente llega a Dirección, que puede consultar el detalle y seleccionar Aceptar, Rechazar o Tramitar. La ruta y las opciones están descritas expresamente; la competencia para resolver depende del tipo de permiso.",
    "keywords": [
      "autorizar permiso",
      "tramitar anexo 1",
      "ausencias profesorado",
      "bajas profesores",
      "sustituciones",
      "direccion permisos"
    ],
    "related": [
      "permisos-licencias",
      "control-presencia"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "control-presencia",
    "title": "Consultar el registro de fichajes y comunicar incidencias de control de presencia",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Personal",
      "Control de presencia",
      "Registro de fichajes"
    ],
    "description": "Consultar los registros de entrada y salida del personal y, cuando proceda, comunicar una incidencia de fichaje para su validación por el equipo directivo.",
    "tip": "La Hoja de Ruta de Séneca documenta Personal > Control de presencia > Registro de fichajes > Nueva incidencia. La validación posterior corresponde al equipo directivo. Los métodos de fichaje habilitados dependen de la configuración del centro.",
    "keywords": [
      "fichar",
      "fichaje",
      "control de presencia",
      "pin",
      "cambiar pin",
      "marcaje",
      "entrada salida profesor"
    ],
    "related": [
      "horario-personal",
      "permisos-licencias"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "horario-personal",
    "title": "Consultar o completar el horario regular del docente",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Horario",
      "Regular"
    ],
    "description": "Acceder al horario regular individual del profesorado y consultar o completar sus tramos horarios.",
    "tip": "El tutorial de la Junta documenta Personal > Horario > Regular y la opción Horario gráfico. No se amplía esta ruta a guardias ni al horario de grupos, porque esa parte no queda acreditada por la fuente consultada.",
    "keywords": [
      "horario",
      "mi horario",
      "clases",
      "guardias",
      "aulas",
      "tramos horarios"
    ],
    "related": [
      "grupos-alumnos",
      "pedir-documentos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "formacion-cep",
    "title": "Buscar actividades formativas del CEP y consultar solicitudes",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Actividad Formativa",
      "Actividades formativas"
    ],
    "description": "Busca oferta formativa de los Centros del Profesorado (CEP), tramita solicitudes, rellena las encuestas obligatorias y descarga certificados de horas.",
    "tip": "El manual documenta Personal > Actividad formativa > Actividades formativas para buscar acciones formativas y tramitar solicitudes; también describe Personal > Actividad formativa > Mis solicitudes para consultar el estado de cada solicitud. Se limita la ruta principal a la búsqueda/inscripción.",
    "keywords": [
      "cep",
      "cursos",
      "formacion",
      "certificado curso",
      "encuesta cep",
      "inscripcion curso",
      "grupos de trabajo",
      "formacion en centros"
    ],
    "related": [
      "consultar-cdd",
      "portal-docente"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "consultar-cdd",
    "title": "Consultar el nivel acreditado de Competencia Digital Docente",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Actividad Formativa",
      "Formación CDD",
      "Historial de acreditaciones"
    ],
    "description": "Comprueba tu nivel global acreditado (A1, A2, B1, B2, C1, C2) y el desglose alcanzado en cada una de las 6 áreas del marco de Competencia Digital Docente.",
    "tip": "El manual de rutas documenta Personal > Actividad formativa > Formación CDD > Historial de acreditaciones para consultar el nivel acreditado de Competencia Digital Docente. La pantalla también distingue el nivel informativo del nivel oficialmente acreditado.",
    "keywords": [
      "cdd",
      "competencia digital docente",
      "nivel b1",
      "nivel a2",
      "acreditacion digital",
      "areas cdd"
    ],
    "related": [
      "formacion-cep",
      "planes-programas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "datos-personales",
    "title": "Consultar y modificar teléfono y correo en los datos personales",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Configuración del usuario",
      "Mis datos",
      "Datos"
    ],
    "description": "Actualiza tu teléfono móvil, correo electrónico y datos de contacto en Séneca.",
    "tip": "El manual documenta Utilidades > Configuración del usuario > Mis datos > Datos. En esa pantalla se pueden consultar los datos y modificar correo electrónico y teléfonos tras introducir la contraseña actual; otros datos deben tramitarse desde el Portal Docente.",
    "keywords": [
      "datos personales",
      "cambiar correo",
      "email",
      "telefono profesor",
      "domicilio"
    ],
    "related": [
      "perfil-defecto",
      "tarjeta-dipa"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "perfil-defecto",
    "title": "Elegir mi perfil por defecto al iniciar sesión en Séneca",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Configuración del usuario",
      "Mis datos"
    ],
    "description": "Si tienes varios perfiles (Profesorado, Coordinador/a, Dirección, Gestión Económica...), define con cuál quieres entrar automáticamente cada vez.",
    "tip": "Te ahorra tener que cambiar de perfil manualmente en la esquina superior derecha cada vez que abres Séneca.",
    "keywords": [
      "perfil por defecto",
      "cambiar perfil",
      "inicio sesion",
      "configuracion usuario",
      "varios perfiles"
    ],
    "related": [
      "datos-personales",
      "tarjeta-dipa"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "tarjeta-dipa",
    "title": "Generar tarjeta DIPA (coordenadas) o cambiar mi contraseña IdEA",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Configuración del usuario",
      "Tarjeta DIPA / Cambio de contraseña"
    ],
    "description": "Descarga o renueva tu tarjeta de coordenadas del docente (DIPA) para firmar y visar documentos en Séneca, o modifica tu contraseña.",
    "tip": "Guarda el PDF de la tarjeta DIPA en un lugar seguro; la necesitarás constantemente para visar boletines al Punto de Recogida, firmar actas o solicitar permisos.",
    "keywords": [
      "dipa",
      "coordenadas",
      "tarjeta docente",
      "contraseña",
      "clave",
      "idea",
      "cambiar contraseña"
    ],
    "related": [
      "bandeja-firmas",
      "boletines-punto-recogida",
      "permisos-licencias"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "portal-docente",
    "title": "Descargar nóminas, IRPF, trienios, hoja de servicios o pedir sexenios",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Portal Docente",
    "path": [
      "Portal Docente (fuera de Séneca)",
      "Retribuciones / Expediente / Trámites"
    ],
    "description": "Los trámites retributivos y de expediente administrativo no están dentro de Séneca, sino en el Portal Docente de la Junta de Andalucía (mismo usuario IdEA).",
    "tip": "En Portal Docente encontrarás: Nóminas mensuales, Certificado de retenciones (IRPF), Hoja de servicios / tiempo de servicio, Trienios y solicitud online de Sexenios.",
    "keywords": [
      "nomina",
      "nominas",
      "irpf",
      "renta",
      "sexenio",
      "sexenios",
      "trienio",
      "trienios",
      "sueldo",
      "hoja de servicios",
      "tiempo de servicio",
      "sipri"
    ],
    "related": [
      "permisos-licencias",
      "formacion-cep"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "bandeja-firmas",
    "title": "Consultar, firmar o rechazar documentos en la Bandeja de Firmas",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Bandeja de firmas"
    ],
    "description": "Consultar documentos pendientes o firmados, revisar el detalle de la transacción, firmar con certificado digital o tarjeta docente y rechazar documentos cuando proceda.",
    "tip": "La ruta Utilidades > Bandeja de firmas está documentada en manuales y tutoriales de la Junta. El rechazo permite devolver documentos que ya no son válidos para su corrección y nueva generación. Las opciones disponibles dependen del estado del documento y de la persona firmante.",
    "keywords": [
      "firmar",
      "firma",
      "bandeja de firmas",
      "dipa",
      "certificado digital",
      "rechazar firma",
      "anular firma",
      "pendientes de firma"
    ],
    "related": [
      "sesiones-evaluacion",
      "permisos-licencias",
      "repositorio-documental"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "pedir-documentos",
    "title": "Solicitar documentos oficiales y listados del alumnado desde Séneca",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Documentos",
      "Alumnado"
    ],
    "description": "Acceder al árbol de documentos del alumnado para solicitar listados de clase por unidad o materia, horarios de unidades y boletines oficiales de evaluación.",
    "tip": "La memoria de la Comunidad de Prácticas SéneQAs documenta la ruta Utilidades > Documentos > Alumnado > Unidades del centro > Lista de clases por unidades y otros listados. También describe la solicitud de boletines desde Documentos que se pueden pedir > Alumnado > Evaluación > Documentos oficiales de evaluación. No se afirma que todos los documentos imaginables estén disponibles para todos los perfiles.",
    "keywords": [
      "lista de clase",
      "listado",
      "orla",
      "fotos alumnos",
      "boletines",
      "pdf",
      "imprimir",
      "excel",
      "pedir documento"
    ],
    "related": [
      "documentos-solicitados",
      "boletines-punto-recogida",
      "lista-repetidores"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "documentos-solicitados",
    "title": "Consultar, descargar y firmar documentos generados por Séneca",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Documentos solicitados"
    ],
    "description": "Consultar el estado de generación de los documentos solicitados, abrirlos, descargarlos y, cuando proceda, enviarlos a firma o firmarlos.",
    "tip": "La documentación de la Junta confirma la ruta Utilidades > Documentos solicitados y las opciones de ver, descargar y enviar a la Bandeja de Firmas o firmar con tarjeta/certificado. Las acciones concretas dependen del documento y del perfil.",
    "keywords": [
      "descargar",
      "documentos solicitados",
      "donde esta mi pdf",
      "pdf generado",
      "visado y envio"
    ],
    "related": [
      "pedir-documentos",
      "boletines-punto-recogida",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "repositorio-documental",
    "title": "Consultar y archivar documentos en el Repositorio Documental del centro",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Repositorio documental"
    ],
    "description": "Consultar documentos archivados y enviar documentos firmados al repositorio, seleccionando la ubicación documental correspondiente del centro.",
    "tip": "La memoria de la Comunidad de Prácticas SéneQAs muestra el apartado Repositorio documental dentro de Utilidades y describe el envío de documentos firmados al repositorio y la selección de una ruta de archivo. La estructura de carpetas disponible depende de la organización documental del centro y de los permisos.",
    "keywords": [
      "repositorio",
      "repositorio documental",
      "archivo actas",
      "custodia documentos",
      "actas firmadas"
    ],
    "related": [
      "bandeja-firmas",
      "sesiones-evaluacion",
      "organos-colegiados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "manuales-seneca",
    "title": "Descargar los manuales oficiales de cualquier módulo de Séneca",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Manuales",
      "Manuales y Utilidades de Séneca"
    ],
    "description": "Accede a las guías oficiales actualizadas de la Consejería sobre Alumnado, Cuaderno, Punto de Recogida, Permisos y Licencias, Personal y Gestión Económica.",
    "tip": "Cuando cambia una pantalla o se añade un módulo nuevo (como Servicios Complementarios o Licencias), el manual oficial siempre se publica aquí primero.",
    "keywords": [
      "manual",
      "manuales",
      "guia oficial",
      "tutorial seneca",
      "ayuda seneca",
      "documentacion"
    ],
    "related": [
      "cau-seneca",
      "boletines-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "registro-electronico",
    "title": "Acceder al Registro Electrónico y a la Ventanilla Electrónica de Séneca",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Registro y ventanilla electrónica",
      "Registro electrónico"
    ],
    "description": "Acceder al módulo de Registro Electrónico de Séneca y a la Ventanilla Electrónica para consultar las comunicaciones registradas por el centro.",
    "tip": "La documentación oficial de Ventanilla Electrónica muestra el menú Utilidades > Registro y ventanilla electrónica, con las opciones Registro electrónico y Ventanilla electrónica. Se limita la descripción al acceso al módulo y consulta de comunicaciones; no se detallan operaciones de registro no descritas por la guía.",
    "keywords": [
      "registro",
      "registro electronico",
      "registro de entrada",
      "registro auxiliar",
      "ventanilla electronica",
      "csv matriculas"
    ],
    "related": [
      "admision-matriculacion",
      "repositorio-documental"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cau-seneca",
    "title": "Abrir incidencia técnica de Séneca, iSéneca o PASEN (CAU Séneca)",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Portal Docente",
    "path": [
      "CAUCE (Soporte Junta de Andalucía)",
      "CAU Séneca"
    ],
    "description": "Comunica fallos de la aplicación, errores al firmar, problemas con perfiles o incidencias de PASEN/iSéneca usando tus credenciales IdEA.",
    "tip": "Ten a mano el código del centro y captura el mensaje de error exacto. Para incidencias de ordenadores/WiFi del aula se elige «CAU Infraestructuras TIC».",
    "keywords": [
      "incidencia",
      "error seneca",
      "cau",
      "cauce",
      "soporte",
      "no funciona",
      "ayuda tecnica",
      "tic"
    ],
    "related": [
      "manuales-seneca"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-formacion-empresa",
    "title": "Cumplimentar el Plan de Formación Inicial de la fase de Formación en Empresa",
    "category": "FP y Empresa",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Tutoría de FP Dual",
      "Alumnado",
      "FCT, FP Dual, FE y movilidad",
      "Formación en empresa",
      "Planes de formación inicial"
    ],
    "description": "Acceder al Plan de Formación Inicial de la fase de Formación en Empresa u organismo equiparado y cumplimentarlo como tutor o tutora dual del centro.",
    "tip": "La ruta exacta está reproducida en documentación de centros andaluces y el material de Formación Profesional confirma que el tutor o tutora dual cumplimenta este plan en Séneca. Se aplica a enseñanzas de FP con fase de formación en empresa, no a Primaria.",
    "keywords": [
      "fp",
      "formacion en empresa",
      "fe",
      "ffeoe",
      "plan de formacion",
      "practicas fp",
      "ciclos formativos"
    ],
    "related": [
      "fp-dual-proyectos",
      "fp-acuerdos-fct",
      "fp-curriculo-competencias"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-dual-proyectos",
    "title": "Crear, cumplimentar, validar y presentar proyectos de FP Dual",
    "category": "FP y Empresa",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "FCT, FP Dual y movilidad",
      "FP Dual",
      "Relación de proyectos"
    ],
    "description": "Crear un proyecto de FP Dual, cumplimentar sus apartados, validarlo, generar el documento y presentarlo con firma digital y documentación adjunta.",
    "tip": "La guía oficial de la Junta describe esta ruta y diferencia permisos: Tutor FP Dual puede cumplimentar los apartados; la validación, generación, presentación y firma corresponden al perfil Dirección. La guía consultada corresponde a cursos anteriores, por lo que algunos rótulos pueden haber cambiado con la nueva ordenación de FP.",
    "keywords": [
      "fp dual",
      "proyecto dual",
      "relacion de proyectos",
      "renovar dual",
      "tutor dual"
    ],
    "related": [
      "fp-formacion-empresa",
      "fp-acuerdos-fct"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-acuerdos-fct",
    "title": "Gestionar convenios y acuerdos de colaboración de FP Dual y FCT",
    "category": "FP y Empresa",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "FCT, FP Dual y movilidad",
      "FP Dual",
      "Convenios de colaboración"
    ],
    "description": "Crear y gestionar convenios de colaboración con empresas, asociar sedes, periodos y alumnado participante y generar el documento del convenio con sus anexos.",
    "tip": "Los manuales de la Junta documentan la ruta de Convenios de colaboración, la asociación de sedes y alumnado, y la generación del PDF desde Documentos que se pueden pedir > FP Dual y FCT > FP Dual > Convenio de colaboración. La firma digital del documento generado corresponde al perfil Dirección.",
    "keywords": [
      "fct",
      "acuerdo colaboracion",
      "adenda",
      "empresa",
      "practicas",
      "calendario fct"
    ],
    "related": [
      "fp-formacion-empresa",
      "fp-dual-proyectos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-curriculo-competencias",
    "title": "Calificar Resultados de Aprendizaje y criterios en FP",
    "category": "FP y Empresa",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Evaluación",
      "Currículo por competencias FP",
      "Evaluación del alumnado",
      "Calificar"
    ],
    "description": "Consultar y registrar calificaciones por criterio de evaluación y Resultado de Aprendizaje en módulos profesionales de FP.",
    "tip": "El material formativo de Séneca FP documenta la ruta Evaluación > Currículo por competencias FP > Evaluación del alumnado > Calificar, con selección de módulo, Resultado de Aprendizaje y criterio. La guía consultada corresponde a la estructura de FP anterior a los cambios recientes; conviene validar la denominación vigente en la interfaz.",
    "keywords": [
      "curriculo fp",
      "resultados de aprendizaje",
      "ra",
      "ce",
      "modulos fp",
      "instrumentos fp"
    ],
    "related": [
      "cuaderno-actividades",
      "fp-formacion-empresa"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-centros",
    "title": "Crear aulas virtuales vinculadas a grupos y materias de Séneca en Moodle Centros",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Área personal",
      "Gestión de Aulas",
      "Creación de aulas"
    ],
    "description": "Acceder al bloque Gestión de Aulas, seleccionar las aulas asociadas a las materias y grupos docentes y procesar su creación con el alumnado sincronizado desde Séneca.",
    "tip": "La guía oficial de Moodle Centros documenta esta ruta funcional y la sincronización con Séneca. Es una operación que se realiza dentro de Moodle Centros, no en un menú interno de Séneca. En el curso 2026-2027 cada docente activa las aulas que vaya a utilizar; el rol gestor ya no puede activarlas masivamente por todo el claustro.",
    "keywords": [
      "moodle",
      "aula virtual",
      "moodle centros",
      "crear aula",
      "matricular moodle",
      "plat virtual"
    ],
    "related": [
      "correo-educaand",
      "grupos-alumnos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "correo-educaand",
    "title": "Solicitar o consultar la cuenta personal @g.educaand.es desde Séneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Correo corporativo"
    ],
    "description": "Acceder a la pantalla de correo corporativo para solicitar la activación de la cuenta personal del dominio educativo @g.educaand.es.",
    "tip": "La guía oficial de eAprendizaje confirma que cualquier docente de un centro público puede solicitar una cuenta personal desde Séneca > Utilidades > Correo corporativo, incluso si el centro no tiene activado Google Workspace. No confundir esta cuenta educativa con el correo oficial @juntadeandalucia.es.",
    "keywords": [
      "educaand",
      "g.educaand.es",
      "correo corporativo",
      "google workspace",
      "gsuite",
      "classroom",
      "gmail docente"
    ],
    "related": [
      "moodle-centros",
      "tarjeta-dipa"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "actividades-extraescolares",
    "title": "Registrar actividades complementarias y extraescolares del centro",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Actividades complementarias y extraescolares"
    ],
    "description": "Graba salidas, excursiones, visitas culturales o talleres indicando grupos participantes, fechas y profesorado acompañante.",
    "tip": "Para recoger la firma digital de las familias de esa excursión vía iPasen, crea además la autorización en Alumnado > Alumnado > Gestión autorizaciones/firmas.",
    "keywords": [
      "excursion",
      "salida",
      "extraescolar",
      "complementaria",
      "dace",
      "viaje estudios"
    ],
    "related": [
      "autorizaciones-firmas",
      "planes-programas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "planes-programas",
    "title": "Gestionar la participación del centro en Planes y Programas Educativos",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos"
    ],
    "description": "Acceder a la gestión de Planes y Programas Educativos para consultar convocatorias, solicitudes, participación del centro y programas vigentes.",
    "tip": "La guía oficial de inscripción 2025 documenta el acceso con perfil Dirección a Centro > Planes y Programas Educativos y las opciones de convocatoria general y específica. La ruta y las opciones concretas dependen del tipo de programa y del curso escolar.",
    "keywords": [
      "planes",
      "programas",
      "biblioteca",
      "biblioweb",
      "pad",
      "plan digital",
      "tde",
      "proa",
      "aldea",
      "erasmus",
      "bilingue",
      "codigo escuela",
      "igualdad"
    ],
    "related": [
      "organos-colegiados",
      "consultar-cdd"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "organos-colegiados",
    "title": "Gestionar convocatorias y actas de Claustro, Consejo Escolar y ETCP",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Órganos colegiados",
      "Sesiones y actas"
    ],
    "description": "Registra la composición de órganos colegiados, genera convocatorias, guarda actas de reuniones y envíalas al Repositorio Documental.",
    "tip": "Las actas de Claustro y Consejo Escolar deben enviarse manualmente al Repositorio Documental tras su firma en Bandeja de firmas.",
    "keywords": [
      "claustro",
      "consejo escolar",
      "etcp",
      "organos colegiados",
      "actas centro",
      "reunion claustro"
    ],
    "related": [
      "repositorio-documental",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "indicadores-autoevaluacion",
    "title": "Solicitar el informe de Indicadores Homologados del centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Centro",
      "Indicadores homologados"
    ],
    "phases": [
      {
        "title": "Paso 1 · Descargar informe de Indicadores Homologados",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Centro",
          "Indicadores homologados"
        ],
        "note": "Selecciona el último curso disponible para analizar rendimiento, atención a la diversidad y convivencia."
      },
      {
        "title": "Paso 2 · Cumplimentar Plan de Centro y Memoria de Autoevaluación",
        "path": [
          "Centro",
          "Plan de centro / Memoria de autoevaluación"
        ],
        "note": "Actualiza el Proyecto Educativo, ROF, propuestas de mejora y valoración anual del centro."
      }
    ],
    "description": "Solicitar el informe de indicadores homologados para analizar resultados del centro y apoyar el proceso de autoevaluación.",
    "tip": "La documentación consultada confirma la ruta Documentos > Centro > Indicadores Homologados y la selección del informe más reciente. Se separa esta operación de la cumplimentación de la Memoria de Autoevaluación, que se realiza en otra opción de Séneca.",
    "keywords": [
      "indicadores homologados",
      "memoria de autoevaluacion",
      "plan de centro",
      "proyecto educativo",
      "rof",
      "plan de mejora"
    ],
    "related": [
      "planes-programas",
      "organos-colegiados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "servicios-complementarios",
    "title": "Gestionar Servicios Complementarios (Comedor, Aula Matinal, Aula de Tarde y Bonificaciones)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios complementarios",
      "Gestión de usuarios / Bonificaciones"
    ],
    "description": "Graba altas, bajas, modalidades de uso (mes completo/días), control de usos de servicios y solicitudes de bonificación familiar.",
    "tip": "Para Infantil 0-3 existe la pantalla «Control documento usos servicios» que agiliza la gestión simultánea de Aula Matinal, Comedor y Aula de Tarde.",
    "keywords": [
      "comedor",
      "aula matinal",
      "aula de tarde",
      "servicios complementarios",
      "bonificaciones",
      "transporte escolar",
      "recibos"
    ],
    "related": [
      "admision-matriculacion",
      "cheque-libro"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cheque-libro",
    "title": "Acceder al módulo de Gratuidad en Libros de Texto",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Ayuda al Estudio",
      "Gratuidad en Libros de Texto"
    ],
    "phases": [
      {
        "title": "Paso 1 · Asignar libros a materias y comprobar ISBN",
        "path": [
          "Alumnado",
          "Ayuda al estudio",
          "Gratuidad en libros de texto",
          "Asignación de libros a materias"
        ],
        "note": "Selecciona año y curso, pulsa «Cargar selección curso anterior» y verifica que todos los ISBN estén correctos (requiere aprobación previa en Claustro y Consejo Escolar)."
      },
      {
        "title": "Paso 2 · Publicar relación oficial de libros en tablón de anuncios",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Alumnado",
          "Gratuidad de libros de texto",
          "Relación de libros usados en cada materia"
        ],
        "note": "Selecciona el año y pulsa Aceptar para generar el listado oficial que se publica en el tablón y por iPasen."
      }
    ],
    "description": "Acceder al módulo de Gratuidad en Libros de Texto del alumnado para consultar y gestionar las actuaciones del programa.",
    "tip": "El manual oficial de usuario del Punto de Recogida del cheque-libro confirma la navegación Alumnado > Ayuda al Estudio > Gratuidad en Libros de Texto. La fuente consultada confirma el acceso al módulo, pero no todos los pasos específicos de asignación de libros a materias ni la emisión de listados; por eso se acota la descripción.",
    "keywords": [
      "cheque libro",
      "cheques libro",
      "libros de texto",
      "gratuidad",
      "pglt",
      "isbn",
      "banco de libros",
      "anexo xi",
      "final de curso"
    ],
    "related": [
      "clave-iande",
      "servicios-complementarios"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "admision-matriculacion",
    "title": "Consultar matrículas y formalizar una nueva matrícula",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Relación de matrículas"
    ],
    "phases": [
      {
        "title": "Paso 1 · Proceso de Admisión (1 al 30 de mayo)",
        "path": [
          "Alumnado",
          "Admisión",
          "Enseñanzas de Segundo Ciclo de Educación Infantil a Bachillerato"
        ],
        "note": "Grabación de datos y publicación de anexos del procedimiento de admisión."
      },
      {
        "title": "Paso 2 · Activar cursos y materias del próximo año",
        "path": [
          "Centro",
          "Planes de estudios",
          "Cursos impartidos en el centro"
        ],
        "note": "Verifica que están activados los cursos y materias/ámbitos (incluida F.B.O. en Aula Específica si procede)."
      },
      {
        "title": "Paso 3 · Grabar o consolidar matrículas y sobre electrónico",
        "path": [
          "Alumnado",
          "Matriculación",
          "Relación de matrículas"
        ],
        "note": "Consolida matrículas telemáticas revisando antes autorizaciones de imágenes, religión/atención educativa y servicios."
      }
    ],
    "description": "Consultar las matrículas de un curso y, desde el centro receptor y con el perfil habilitado, iniciar una nueva matrícula para alumnado que se incorpora al centro.",
    "tip": "El manual de traslado de expedientes documenta la ruta Alumnado > Matriculación > Relación de matrículas y el botón Nueva matrícula, previa selección de año académico y curso. La fuente describe el procedimiento de incorporación por traslado; no se extiende aquí a todos los trámites del proceso general de admisión.",
    "keywords": [
      "matricula",
      "matriculacion",
      "admision",
      "sobre electronico",
      "escolarizacion",
      "aula especifica",
      "consolidar matriculas",
      "final de curso"
    ],
    "related": [
      "promocion-titulacion",
      "crear-unidades-asignar",
      "certificacion-matricula-religion",
      "registro-electronico"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gestion-economica-facturas",
    "title": "Gestionar asientos, facturas electrónicas y presupuesto del centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Actividad económica",
      "Gestión de asientos",
      "Bandeja de facturas-e",
      "Presupuesto"
    ],
    "description": "Acceder al módulo de Gestión Económica para gestionar asientos, facturas electrónicas, presupuesto, contratos y órdenes de pago.",
    "tip": "La formación de la Junta dirigida a responsables de gestión económica describe el módulo Séneca y sus secciones de subcuentas, centros de gasto, presupuesto, gestión de asientos, bandeja de facturas-e, contratos, órdenes de pago y estado de cuentas. El acceso y las operaciones requieren el perfil Responsable de Gestión Económica.",
    "keywords": [
      "gestion economica",
      "facturas",
      "facturae",
      "presupuesto",
      "asientos",
      "gastos",
      "ingresos",
      "dietas",
      "anexos economia",
      "secretaria",
      "pacto de estado",
      "mas deporte"
    ],
    "related": [
      "conciliacion-bancaria",
      "arqueo-caja",
      "conciliacion-inventario",
      "repositorio-documental"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "conciliacion-inventario",
    "title": "Consultar y actualizar el inventario de material del centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Equipamiento",
      "Inventario",
      "Material inventariado"
    ],
    "description": "Registra altas de material inventariable vinculadas a facturas (> 300,50 €), bajas de material (rotura, obsolescencia, robo) y el Registro de Inventario de Biblioteca.",
    "tip": "El manual de rutas documenta Centro > Equipamiento > Inventario > Material inventariado para consultar el inventario, dar de alta material, darlo de baja y generar el listado. La documentación corresponde al perfil de Dirección.",
    "keywords": [
      "inventario",
      "baja material",
      "biblioteca inventario",
      "anexo ix",
      "material inventariable"
    ],
    "related": [
      "gestion-economica-facturas",
      "conciliacion-bancaria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "seguimiento-refuerzo-aneae",
    "title": "Realizar el seguimiento y crear revisiones de un Programa de Refuerzo ANEAE",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Gestión de la orientación",
      "Organización de la respuesta educativa",
      "Programa de atención a la Diversidad",
      "Programa de Refuerzo ANEAE Ed. Básica",
      "Seguimiento"
    ],
    "description": "Acceder al programa de refuerzo del alumno o alumna, consultar sus apartados y registrar el seguimiento o crear una revisión cuando corresponda.",
    "tip": "El tutorial de PRN en Séneca muestra expresamente las opciones «Seguimiento» y «Crear revisión» en el menú del programa. La denominación actual del programa se ha actualizado a Programa de Refuerzo del Aprendizaje; revisar la modalidad aplicable antes de usarlo.",
    "keywords": [
      "refuerzo aneae",
      "seguimiento aneae",
      "programa de refuerzo neae",
      "organizacion respuesta educativa",
      "candado",
      "final de curso"
    ],
    "related": [
      "acs-neae",
      "acns-pe",
      "seguimiento-profundizacion-neae"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "seguimiento-profundizacion-neae",
    "title": "Seguimiento de Programa de Profundización NEAE (Altas Capacidades / ACAI)",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Organización de la respuesta educativa",
      "Programa de profundización NEAE"
    ],
    "description": "Registra el seguimiento y valoración de los programas de profundización y enriquecimiento para alumnado con Altas Capacidades Intelectuales (ACAI).",
    "tip": "Lo cumplimentan tutores/as con alumnado ACAI en coordinación con especialistas de PT/AL y Orientación antes de finalizar el curso.",
    "keywords": [
      "profundizacion",
      "programa de profundizacion",
      "acai",
      "altas capacidades",
      "seguimiento aaccii",
      "enriquecimiento",
      "final de curso"
    ],
    "related": [
      "deteccion-aaccii",
      "cuestionario-aaccii-familias",
      "seguimiento-refuerzo-aneae"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "valoracion-final-pe",
    "title": "Registrar la valoración continua o final de un Programa Específico (PE)",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Gestión de la Orientación",
      "Medidas Específicas (alumnado NEAE)",
      "Programa Específico",
      "Valoración continua/final"
    ],
    "description": "Registrar la valoración del grado de consecución de los objetivos e indicadores de un Programa Específico, incluyendo la valoración final.",
    "tip": "La guía de orientación de la Junta indica que, una vez bloqueado el Programa Específico, se activan en la rejilla multirregistro las opciones Seguimiento y Valoración Continua y Final. La valoración recoge el grado de consecución de objetivos e indicadores y debe adjuntarse como registro en los seguimientos. La guía es antigua y los nombres pueden haber variado.",
    "keywords": [
      "valoracion final",
      "programa especifico",
      "pt",
      "al",
      "pe",
      "imprimir valoracion",
      "seguimiento pt",
      "final de curso"
    ],
    "related": [
      "informe-final-pt-al",
      "acns-pe",
      "acs-neae"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "informe-final-pt-al",
    "title": "Elaborar el Informe Final de PT o AL del alumnado atendido",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la Orientación",
      "Informe final PT/AL"
    ],
    "description": "Crear un informe final de la intervención de Pedagogía Terapéutica o Audición y Lenguaje para el alumnado atendido.",
    "tip": "La guía de orientación de la Delegación Territorial de Jaén identifica el perfil de Profesorado Especialista en Educación Especial (PT-AL), la opción Informe Final PT/AL y la acción Nuevo informe final. La ruta aparece como Alumnado > Alumnado > Gestión orientación > Informe final PT/AL. El acceso está limitado al perfil especialista correspondiente.",
    "keywords": [
      "informe pt",
      "informe al",
      "informe final pt",
      "informe final al",
      "pedagogia terapeutica",
      "audicion y lenguaje",
      "punto de recogida pt",
      "final de curso"
    ],
    "related": [
      "valoracion-final-pe",
      "subir-manual-punto-recogida",
      "boletines-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cuestionario-aaccii-familias",
    "title": "Generar los cuestionarios de detección de AACCII para las familias",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Gestión de la Orientación",
      "Cuestionario de Detección de AACCII",
      "Cuestionario de detección de AACCII de la familia"
    ],
    "description": "Generar el PDF de los cuestionarios de detección de altas capacidades intelectuales destinados a las familias del alumnado incluido en el procedimiento.",
    "tip": "La ruta está documentada por los equipos de orientación de la Junta. El documento se descarga desde Documentos; no es un formulario que la familia cumplimente directamente en Séneca. La guía consultada indica que se entrega a la familia en papel y se recoge posteriormente.",
    "keywords": [
      "cuestionario familias aaccii",
      "altas capacidades familias",
      "protocolo aaccii",
      "punto de recogida aaccii",
      "5 años",
      "6 primaria",
      "final de curso"
    ],
    "related": [
      "deteccion-aaccii",
      "boletines-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "informe-anual-vision-global",
    "title": "Consultar la Visión Global por Área/Materia del alumnado",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias R.G. LOMLOE",
      "Evaluación del alumnado",
      "Visión global por área/materia"
    ],
    "description": "Obtener una vista global del progreso y las calificaciones del alumnado en un área o materia, a partir de los referentes y ponderaciones configurados.",
    "tip": "La guía Hoja de ruta para la gestión en los centros educativos documenta esta ruta y explica que permite consultar una panorámica del progreso del alumnado en el área seleccionada. Se ajusta el título a la función demostrada: la fuente no confirma que desde esta pantalla se genere el Informe Anual de Evaluación ni el Informe Final de Ciclo.",
    "keywords": [
      "informe anual",
      "informe final de ciclo",
      "vision global",
      "perfil de salida",
      "5 años",
      "2 primaria",
      "4 primaria",
      "6 primaria",
      "lomloe",
      "final de curso"
    ],
    "related": [
      "perfil-competencial",
      "informe-final-etapa-6ep",
      "informes-oficiales-infantil"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "informe-final-etapa-6ep",
    "title": "Cumplimentar el Informe Individualizado Final de Etapa de 6.º de Primaria",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Informe personal",
      "Cumplimentar informe",
      "Informe Final de Etapa"
    ],
    "description": "Cumplimentar el informe personal final de etapa del alumnado de 6.º de Educación Primaria para el traspaso de información a la etapa de Secundaria.",
    "tip": "La orientación educativa de la Delegación Territorial de Málaga documenta la ruta Alumnado > Informes > Informe personal > Cumplimentar informe y la selección posterior del curso, unidad e Informe Final de Etapa. La ruta y denominación proceden de una guía anterior; revisar posibles cambios de interfaz.",
    "keywords": [
      "informe final etapa",
      "informe individualizado",
      "6 primaria",
      "sexto primaria",
      "5 años",
      "informe personal",
      "apartado cualquiera",
      "final de curso"
    ],
    "related": [
      "informe-anual-vision-global",
      "historial-academico-6ep",
      "boletines-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "informes-oficiales-infantil",
    "title": "Generar el Resumen de Escolaridad del segundo ciclo de Educación Infantil",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Evaluación",
      "Documentos oficiales de evaluación",
      "Expediente de 2º ciclo de Ed. Infantil",
      "Resumen de escolaridad en el 2º ciclo"
    ],
    "phases": [
      {
        "title": "Informes anuales de evaluación (3, 4 y 5 años)",
        "path": [
          "Documentos",
          "Alumnado",
          "Evaluación",
          "Documentos oficiales de evaluación",
          "Expediente de 2º Ciclo de Ed. Infantil",
          "Informes anuales de evaluación"
        ],
        "note": "Selecciona Curso, Informe, Unidad, Firma (digital) y pasa todo el alumnado a la derecha > Aceptar."
      },
      {
        "title": "Informe individualizado de final de ciclo (5 años)",
        "path": [
          "Documentos",
          "Alumnado",
          "Evaluación",
          "Documentos oficiales de evaluación",
          "Expediente de 2º Ciclo de Ed. Infantil",
          "Informe individualizado de final de ciclo"
        ],
        "note": "Elige Tipo de firma (digital), Unidad y pasa todo el alumnado a la derecha > Aceptar."
      },
      {
        "title": "Resumen de escolaridad en el 2º Ciclo (5 años)",
        "path": [
          "Documentos",
          "Alumnado",
          "Evaluación",
          "Documentos oficiales de evaluación",
          "Expediente de 2º Ciclo de Ed. Infantil",
          "Resumen de escolaridad en el 2º Ciclo"
        ],
        "note": "Selecciona Curso (5 años), Unidad, Firma (digital), Hojas disponibles (Todas) y Alumnos (Todos) > Aceptar."
      }
    ],
    "description": "Generar el documento oficial de Resumen de Escolaridad del segundo ciclo de Educación Infantil seleccionando curso y unidad.",
    "tip": "La guía de organización del centro consultada detalla la ruta Documentos > Alumnado > Evaluación > Documentos oficiales de evaluación > Expediente de 2º ciclo de Ed. Infantil > Resumen de escolaridad en el 2º ciclo, y describe la selección de curso, unidad y alumnado. Se limita la ruta a este documento, que es el que la fuente concreta.",
    "keywords": [
      "infantil",
      "5 años",
      "resumen escolaridad",
      "informe individualizado infantil",
      "expediente infantil",
      "final de curso"
    ],
    "related": [
      "actillas-evaluacion",
      "informe-anual-vision-global",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "actillas-evaluacion",
    "title": "Generar y firmar Actas / Actillas oficiales de Evaluación (Infantil y Primaria)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Evaluación",
      "Documentos oficiales de evaluación",
      "Acta/Actilla de evaluación"
    ],
    "phases": [
      {
        "title": "Educación Infantil (2º Ciclo)",
        "path": [
          "Documentos",
          "Alumnado",
          "Evaluación",
          "Documentos oficiales de evaluación",
          "Expediente de 2º Ciclo de Ed. Infantil",
          "Acta/actilla de evaluación de 2º ciclo Ed. Infantil"
        ],
        "note": "Selecciona Tipo de firma (digital), Convocatoria, Curso, Unidad, Fecha de sesión, Formato y pulsa Añadir > Aceptar."
      },
      {
        "title": "Educación Primaria",
        "path": [
          "Documentos",
          "Alumnado",
          "Evaluación",
          "Documentos oficiales de evaluación",
          "Documentos oficiales de Ed. Primaria",
          "Acta/Actilla de evaluación Primaria"
        ],
        "note": "Selecciona Tipo de firma (digital), Convocatoria, Curso, Unidad, Fecha de sesión, Formato y pulsa Añadir > Aceptar."
      },
      {
        "title": "Enviar a Bandeja de firmas",
        "path": [
          "Documentos",
          "Documentos solicitados",
          "Seleccionar Acta/Actilla",
          "Enviar a bandeja de firmas"
        ],
        "note": "Envía el documento a Bandeja de firmas para la firma digital de tutoría y Dirección."
      }
    ],
    "description": "Genera las actas y actillas oficiales de evaluación de Infantil y Primaria con firma digital para su custodia en el Repositorio Documental.",
    "tip": "No rompas el flujo descargando y subiendo el PDF como externo: envíalo desde Documentos solicitados a Bandeja de firmas para que viaje solo al Repositorio.",
    "keywords": [
      "actilla",
      "actillas",
      "acta de evaluacion",
      "primaria",
      "infantil",
      "documentos oficiales evaluacion",
      "final de curso"
    ],
    "related": [
      "sesiones-evaluacion",
      "historial-academico-6ep",
      "repositorio-documental"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "historial-academico-6ep",
    "title": "Generar el Historial Académico de Educación Primaria",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Evaluación",
      "Documentos oficiales de evaluación",
      "Documentos oficiales de Educación Primaria",
      "Historial Académico para Primaria"
    ],
    "phases": [
      {
        "title": "Paso 1 · Rellenar antes la fecha de entrega del Historial Académico",
        "path": [
          "Alumnado",
          "Informes",
          "Datos complementarios del expediente",
          "Cumplimentar informe"
        ],
        "note": "¡Paso imprescindible antes de generar el Historial! Introduce la fecha de entrega del Historial Académico en el expediente del alumnado de 6º."
      },
      {
        "title": "Paso 2 · Generar Historial Académico completo con firma digital",
        "path": [
          "Documentos",
          "Alumnado",
          "Evaluación",
          "Documentos oficiales de evaluación",
          "Documentos oficiales de Ed. Primaria",
          "Historial Académico para Primaria"
        ],
        "note": "Elige Firma digital, Completo, pasa al alumnado de 6º a la derecha y pulsa Aceptar."
      }
    ],
    "description": "Solicitar el documento oficial de Historial Académico del alumnado de Educación Primaria.",
    "tip": "La ruta del árbol de documentos oficiales de Educación Primaria está documentada en el manual de informe final de etapa de la Delegación Territorial de Málaga. Se ha eliminado del título la limitación exclusiva a 6.º, ya que el documento se identifica como Historial Académico para Primaria y la fuente no establece esa restricción.",
    "keywords": [
      "historial academico",
      "historial 6",
      "sexto primaria",
      "fecha entrega historial",
      "final etapa primaria",
      "final de curso"
    ],
    "related": [
      "expediente-academico-6ep",
      "expediente-complementario",
      "nota-media-expedientes"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "expediente-academico-6ep",
    "title": "Generar Expediente Académico oficial de 6º de Educación Primaria",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Evaluación",
      "Documentos oficiales de evaluación",
      "Documentos oficiales de Ed. Primaria",
      "Expediente Académico para Primaria"
    ],
    "description": "Genera con firma digital el Expediente Académico completo y global del alumnado que finaliza Educación Primaria.",
    "tip": "En la pantalla de configuración marca: Firma digital, Completo, Global, pasa al alumnado de 6º a la derecha y pulsa Aceptar.",
    "keywords": [
      "expediente academico",
      "expediente 6 primaria",
      "sexto primaria",
      "completo global",
      "final de curso"
    ],
    "related": [
      "historial-academico-6ep",
      "actillas-evaluacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "nota-media-expedientes",
    "title": "Calcular la nota media de los expedientes (mejores expedientes de Primaria)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Relación de expedientes",
      "Educación Primaria",
      "Expedientes",
      "Cálculo de la media por área"
    ],
    "description": "Calcula la media aritmética de las áreas de cada alumno/a que ha finalizado etapa para premios, menciones o mejores expedientes.",
    "tip": "Selecciona Año académico actual, «Considerar el alumnado que: ha finalizado», pulsa «Cálculo de la media por área» y entra en cada alumno en «Media aritmética de las áreas».",
    "keywords": [
      "nota media",
      "mejores expedientes",
      "media aritmetica",
      "relacion de expedientes",
      "premio extraordinario",
      "mencion",
      "final de curso"
    ],
    "related": [
      "historial-academico-6ep",
      "expediente-academico-6ep"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "faltas-dias-completos",
    "title": "Consultar y actualizar las faltas de asistencia a días completos de una unidad",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia",
      "A días completos"
    ],
    "description": "Consultar y actualizar las faltas de asistencia de todo el alumnado de una unidad durante un periodo, incluida la justificación cuando corresponda.",
    "tip": "La guía de formación de Séneca documenta la ruta Alumnado > Alumnado > Faltas de asistencia > Días completos y señala que la actualización está habilitada para tutores de la unidad. La justificación se realiza seleccionando al alumno y accediendo a sus faltas.",
    "keywords": [
      "dias completos",
      "revisar faltas",
      "faltas boletin",
      "asistencia dias completos",
      "final de curso"
    ],
    "related": [
      "faltas-asistencia",
      "justificar-faltas",
      "boletines-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "anadir-firmantes-dni",
    "title": "Añadir otros firmantes externos a un documento en la Bandeja de Firmas",
    "category": "Documentos y Firmas",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Bandeja de firmas",
      "Añadir documento a firmar",
      "Selección de firmantes",
      "Otros firmantes"
    ],
    "description": "Añadir personas externas al centro como firmantes de un documento PDF que se incorpora a la Bandeja de Firmas.",
    "tip": "El tutorial de firma digital de Séneca muestra el formulario Nuevo documento para firmar digitalmente, con las pestañas Personal del centro y Otros firmantes. La fuente confirma la incorporación de otros firmantes, pero no detalla el uso del DNI como identificador; por ello se elimina esa afirmación del título.",
    "keywords": [
      "otros firmantes",
      "añadir firmante",
      "firmar por dni",
      "detalle transaccion",
      "firmar direccion",
      "acta firmar"
    ],
    "related": [
      "bandeja-firmas",
      "sesiones-evaluacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "memoria-biblioteca",
    "title": "Cumplimentar la Memoria anual de Organización y Funcionamiento de la Biblioteca Escolar",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Vigente",
      "Organización y funcionamiento de bibliotecas escolares",
      "Memorias anuales"
    ],
    "description": "Cumplimentar y validar la Memoria anual de la biblioteca escolar para el curso académico correspondiente.",
    "tip": "La Consejería documenta esta ruta y especifica que la cumplimenta la persona responsable de la biblioteca con perfil Coordinador/a de Programa Educativo. La memoria debe validarse antes de tramitar el acta de certificación de la participación. La denominación del programa puede variar ligeramente según el curso.",
    "keywords": [
      "biblioteca",
      "memoria biblioteca",
      "biblioweb",
      "certificacion biblioteca",
      "coordinador biblioteca",
      "final de curso"
    ],
    "related": [
      "certificados-planes-programas",
      "planes-programas",
      "biblioteca-acta-certificacion-participacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "memoria-escuela-paz",
    "title": "Cumplimentar los datos asociados y la memoria de la Red Andaluza Escuela: Espacio de Paz",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Proyectos Educativos",
      "Red Andaluza Escuela: Espacio de Paz",
      "Datos asociados"
    ],
    "description": "Acceder a los datos asociados de la Red Andaluza Escuela: Espacio de Paz para cumplimentar la memoria del programa cuando se habilite el periodo correspondiente.",
    "tip": "El tutorial de la Delegación Territorial de Málaga documenta Centro > Planes y Proyectos Educativos > Red Andaluza Escuela: Espacio de Paz > Datos asociados. El acceso a la memoria está sujeto al calendario de habilitación del programa; no se ha incluido la solicitud Convivencia+ porque la fuente no confirma que se tramite desde esta misma pantalla.",
    "keywords": [
      "escuela espacio de paz",
      "raeep",
      "convivencia+",
      "convivencia positiva",
      "memoria paz",
      "final de curso"
    ],
    "related": [
      "certificados-planes-programas",
      "planes-programas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "tde-compdigedu",
    "title": "Justificación de tareas CompDigEdu, informe trimestral y acta TDE",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Transformación Digital Educativa",
      "Justificación de tareas CompDigEdu"
    ],
    "description": "Registra actividades mensuales/trimestrales TDE, revisa el test CDD del claustro y genera el informe trimestral y el acta final de Transformación Digital Educativa.",
    "tip": "El manual de rutas documenta esta ruta para la justificación de tareas CompDigEdu. La cumplimentación corresponde a la persona responsable CompDigEdu con periodicidad mensual y a Dirección con periodicidad trimestral; la disponibilidad depende del perfil asignado.",
    "keywords": [
      "tde",
      "compdigedu",
      "transformacion digital",
      "justificacion tareas",
      "informe trimestral tde",
      "acta tde",
      "pad",
      "final de curso"
    ],
    "related": [
      "consultar-cdd",
      "certificados-planes-programas",
      "planes-programas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-18"
  },
  {
    "id": "informe-plan-igualdad",
    "title": "Cumplimentar el Informe de Valoración del Plan de Igualdad",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Proyectos Educativos",
      "Planes vigentes",
      "Plan de Igualdad de Género en Educación",
      "Datos asociados",
      "Informe de Valoración"
    ],
    "description": "Cumplimentar y guardar el Informe de Valoración del Plan de Igualdad del centro.",
    "tip": "La guía de la Junta confirma el acceso con perfil de Coordinación de programa educativo. Desde Centro > Planes y Proyectos Educativos se selecciona el Plan de Igualdad vigente; su menú contextual permite entrar en Datos asociados > Informe de Valoración. La guía es antigua, por lo que puede haber cambios menores de interfaz.",
    "keywords": [
      "igualdad",
      "plan de igualdad",
      "informe valoracion igualdad",
      "coeducacion",
      "coordinador igualdad",
      "final de curso"
    ],
    "related": [
      "certificados-planes-programas",
      "planes-programas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "certificados-planes-programas",
    "title": "Generar certificados de participación del profesorado en Programas Educativos",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Centro",
      "Planes y Proyectos Educativos",
      "Certificación de participación en Programa Educativo"
    ],
    "description": "Generar certificados de participación del profesorado inscrito en programas educativos, una vez cumplimentada la evaluación y superados los requisitos de certificación.",
    "tip": "La Junta confirma esta ruta documental y advierte que los certificados solo se emiten si el profesorado participante fue inscrito previamente en Séneca y se han cumplido los requisitos de evaluación y seguimiento del programa.",
    "keywords": [
      "certificados planes",
      "certificacion participacion",
      "cima",
      "prl",
      "practicum",
      "proa",
      "prex",
      "mentores",
      "plan apertura",
      "final de curso"
    ],
    "related": [
      "memoria-biblioteca",
      "tde-compdigedu",
      "informe-plan-igualdad",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cuestionario-satisfaccion-cep",
    "title": "Cumplimentar el cuestionario de satisfacción de los asesoramientos del CEP",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Cuestionarios",
      "Asesoramientos CEP"
    ],
    "description": "Cumplimentar, validar y bloquear el cuestionario de satisfacción sobre los asesoramientos recibidos del Centro del Profesorado.",
    "tip": "El Manual de rutas de Séneca indica expresamente el perfil Dirección y la ruta Centro > Cuestionarios > Asesoramientos CEP. La Dirección establece qué persona responsable de formación cumplimenta el cuestionario; en secciones puede corresponder a la Jefatura de Estudios delegada.",
    "keywords": [
      "cuestionario cep",
      "satisfaccion cep",
      "asesoramientos cep",
      "encuesta direccion",
      "final de curso"
    ],
    "related": [
      "formacion-cep"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "solicitud-uso-instalaciones",
    "title": "Registrar la solicitud de autorización para usar instalaciones del centro fuera del horario escolar",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios Ofertados",
      "Plan de apoyo a las familias",
      "Autorización de proyectos"
    ],
    "description": "Registrar la solicitud del proyecto de utilización de instalaciones del centro fuera del horario escolar para su tramitación y autorización.",
    "tip": "La ruta de grabación con perfil Dirección está documentada como Centro > Servicios Ofertados > Plan de apoyo a las familias > Autorización de proyectos. La guía advierte que no debe grabarse en Séneca hasta que el proyecto haya pasado por Consejo Escolar y la documentación esté completa. No se aplica a actividades ordinarias del Plan de Apertura ni a actividades puntuales excluidas del procedimiento.",
    "keywords": [
      "uso instalaciones",
      "autorizacion proyectos",
      "plan apoyo familias",
      "ceder instalaciones",
      "ampa",
      "final de curso"
    ],
    "related": [
      "oferta-extraescolares-sscc",
      "organos-colegiados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "solicitar-periodo-estival",
    "title": "Solicitar la participación del centro en el Programa de Refuerzo Educativo en Periodo Estival",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Convocatoria específica",
      "Solicitar",
      "Programa de Refuerzo Educativo en periodo estival"
    ],
    "description": "Tramitar la solicitud de participación del centro en el Programa de Refuerzo Educativo en periodo estival.",
    "tip": "La ruta oficial publicada por la Consejería es Centro > Planes y Programas Educativos > Convocatoria específica > Solicitar > Programa de Refuerzo Educativo en periodo estival. Antes de formalizarla deben constar las actas de aprobación del Claustro y del Consejo Escolar. No confundir esta solicitud del centro con la gestión posterior de grupos, asistencia, informes y memoria final, que se realiza desde Servicios ofertados.",
    "keywords": [
      "periodo estival",
      "refuerzo estival",
      "verano",
      "julio",
      "servicios no pac",
      "candidato estival",
      "final de curso"
    ],
    "related": [
      "organos-colegiados",
      "servicios-complementarios"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "oferta-extraescolares-sscc",
    "title": "Grabar oferta de Actividades Extraescolares (SSCC) para el próximo curso",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios ofertados",
      "Servicios del centro",
      "Cambiar al próximo curso",
      "Actividades extraescolares",
      "Nuevo"
    ],
    "description": "Da de alta la oferta de actividades extraescolares del Plan de Apertura para el siguiente curso escolar antes del periodo de matriculación.",
    "tip": "Comprueba siempre que has cambiado el selector al «próximo curso» antes de pulsar Nuevo.",
    "keywords": [
      "grabar extraescolares",
      "servicios del centro",
      "proximo curso",
      "plan apertura",
      "sscc oferta",
      "final de curso"
    ],
    "related": [
      "sscc-solicitudes-conjuntas",
      "servicios-complementarios"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "sscc-solicitudes-conjuntas",
    "title": "Grabar Solicitudes Conjuntas y lanzar adjudicación de SSCC (Aula Matinal, Comedor, AAEE)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios ofertados por el centro",
      "Plan de apoyo a la familia",
      "Solicitudes conjuntas"
    ],
    "description": "Graba solicitudes conjuntas de servicios complementarios (Aula Matinal, Comedor escolar y Actividades Extraescolares) para el curso próximo y lanza la adjudicación provisional.",
    "tip": "Recuerda cambiar el año académico al próximo curso, pulsar Nuevo, buscar y seleccionar al alumno/a.",
    "keywords": [
      "sscc",
      "solicitudes conjuntas",
      "adjudicacion comedor",
      "aula matinal",
      "plan de apoyo a la familia",
      "final de curso"
    ],
    "related": [
      "sscc-listados-certificados",
      "oferta-extraescolares-sscc",
      "servicios-complementarios"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "sscc-listados-certificados",
    "title": "Generar el listado provisional de admitidos y suplentes de Servicios Complementarios",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Centro",
      "Servicios Complementarios del Plan de Ayuda a las Familias Andaluzas",
      "Listado provisional de alumnado (Admitidos y Suplentes)"
    ],
    "phases": [
      {
        "title": "Paso 1 · Listado provisional y Certificado de publicación",
        "path": [
          "Documentos",
          "Centro",
          "Servicios Complementarios Del Plan De Ayuda a Las Familias Andaluzas",
          "Listado provisional de alumnado (Admitidos y Suplentes) (NUEVO)"
        ],
        "note": "Genera también en esta misma carpeta el «Certificado de publicación del listado provisional»."
      },
      {
        "title": "Paso 2 · Tras 10 días de alegaciones: Listado definitivo y Certificado",
        "path": [
          "Documentos",
          "Centro",
          "Servicios Complementarios Del Plan De Ayuda a Las Familias Andaluzas",
          "Listado definitivo de alumnado (Admitidos y Suplentes) (NUEVO)"
        ],
        "note": "Genera junto con el listado definitivo su correspondiente «Certificado de publicación del listado definitivo»."
      }
    ],
    "description": "Generar el documento oficial con la relación provisional de alumnado admitido y suplente en los servicios complementarios del centro.",
    "tip": "La memoria de la Comunidad de Prácticas SéneQAs muestra esta ruta documental y el Anexo III correspondiente al listado provisional de alumnado admitido y suplente. El documento se puede enviar a la Bandeja de Firmas de Dirección para su firma y publicación.",
    "keywords": [
      "listado admitidos",
      "suplentes comedor",
      "certificado publicacion sscc",
      "listado provisional",
      "listado definitivo",
      "alegaciones",
      "final de curso"
    ],
    "related": [
      "sscc-solicitudes-conjuntas",
      "horas-comedor-docentes"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "horas-comedor-docentes",
    "title": "Consultar y certificar las horas de colaboración docente y coordinación en el comedor",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios ofertados",
      "Servicios del centro",
      "Comedor",
      "Otros datos"
    ],
    "description": "Consultar las horas autorizadas y registradas de colaboración docente y coordinación del equipo directivo en el servicio de comedor.",
    "tip": "Las instrucciones de gestión de servicios complementarios señalan expresamente la ruta Servicios ofertados > Servicios del centro > Comedor > Otros datos para consultar las horas registradas y certificadas. La certificación debe ajustarse a las horas autorizadas por la Dirección General competente.",
    "keywords": [
      "horas comedor",
      "docentes comedor",
      "colaboracion comedor",
      "certificacion comedor",
      "empleados participantes",
      "final de curso"
    ],
    "related": [
      "servicios-complementarios",
      "sscc-listados-certificados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "certificacion-matricula-religion",
    "title": "Cumplimentar la certificación de Religión en centros de Infantil y Primaria",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Certificaciones de Matrículas",
      "Religión en centros de infantil-primaria-semiD"
    ],
    "phases": [
      {
        "title": "Paso 1 · Certificación general de matrícula",
        "path": [
          "Documentos",
          "Centro",
          "Certificación de matrícula",
          "Certificación de matrícula"
        ],
        "note": "¡Ojo al año académico! Selecciona el próximo curso escolar antes de pulsar Aceptar."
      },
      {
        "title": "Paso 2 · Certificación de unidades y sesiones de Religión",
        "path": [
          "Centro",
          "Certificaciones de Matrículas",
          "Tipo de certificación: Religión en centros de infantil-primaria-semiD"
        ],
        "note": "Entra en Detalle en cada religión solicitada en el centro, completa las unidades solicitadas y ajusta el nº de minutos por sesión si procede > Aceptar."
      }
    ],
    "description": "Cumplimentar los datos de las confesiones religiosas con alumnado matriculado y generar el documento de certificación de Religión para Infantil y Primaria.",
    "tip": "Las instrucciones oficiales de la Dirección General de Planificación y Centros describen la nueva pantalla asociada al tipo de certificación «Religión en centros de infantil-primaria-semiD» dentro del módulo de certificaciones de matrículas del centro. Tras grabar los datos por confesión religiosa, se genera el documento que debe firmar digitalmente la Dirección.",
    "keywords": [
      "certificacion matricula",
      "religion",
      "certificacion religion",
      "unidades religion",
      "minutos sesion",
      "secretaria",
      "final de curso"
    ],
    "related": [
      "admision-matriculacion",
      "crear-unidades-asignar"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "crear-unidades-asignar",
    "title": "Crear unidades para el curso siguiente y asignar alumnado",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Unidades",
      "Relación de unidades",
      "Cambiar al año siguiente",
      "Asignar alumnos/as a unidades"
    ],
    "description": "Preparar la estructura de unidades del curso siguiente y asignar el alumnado a los grupos correspondientes.",
    "tip": "La memoria de la Comunidad de Prácticas SéneQAs describe el proceso de Unidades: Relación de unidades, Nueva/Crear unidad, configuración de capacidad prevista y tutoría, selección del curso y asignación del alumnado. Se ha conservado la operación de asignación, aunque la secuencia exacta puede variar según la fase de planificación del curso.",
    "keywords": [
      "crear unidades",
      "asignar alumnos",
      "asignar definitivamente",
      "relacion de unidades",
      "hacer grupos",
      "repartir clases",
      "final de curso"
    ],
    "related": [
      "admision-matriculacion",
      "certificacion-matricula-religion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "conciliacion-bancaria",
    "title": "Registrar la conciliación bancaria (Anexo XII o XII bis)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión económica",
      "Generación de anexos",
      "Conciliación bancaria Anexo XII - XII bis"
    ],
    "phases": [
      {
        "title": "Paso 1 · Grabar la conciliación (perfil Responsable Gestión Económica)",
        "path": [
          "Gestión Económica",
          "Generación de Anexos",
          "Conciliación bancaria (Anexo XII/XII bis)",
          "Nuevo"
        ],
        "note": "Rellena el mes final, pulsa Recalcular y contrasta con el extracto bancario del centro."
      },
      {
        "title": "Paso 2 · Generar documento oficial Anexo XII",
        "path": [
          "Documentos",
          "Gestión económica",
          "Anexos",
          "Anexo XII"
        ],
        "note": "Selecciona el mes correspondiente y pulsa Aceptar para emitir el documento oficial."
      }
    ],
    "description": "Registrar la conciliación bancaria del ejercicio económico, seleccionar el periodo, recalcular los saldos, introducir los datos de certificación y validar el resultado.",
    "tip": "El manual de rutas describe el procedimiento desde el perfil Responsable de Gestión Económica: seleccionar el ejercicio, completar los datos de certificación y visto bueno, recalcular y validar cuando el saldo coincida con el banco. Después se solicita el Anexo XII desde Documentos que se pueden pedir > Gestión Económica > Anexos > Anexo XII.",
    "keywords": [
      "conciliacion",
      "conciliacion bancaria",
      "anexo xii",
      "anexo 12",
      "banco",
      "extracto bancario",
      "gestion economica"
    ],
    "related": [
      "arqueo-caja",
      "gestion-economica-facturas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "arqueo-caja",
    "title": "Realizar el arqueo de caja mensual (Anexo XIII)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión económica",
      "Generación de anexos",
      "Arqueo de caja (Anexo XIII)",
      "Nuevo"
    ],
    "phases": [
      {
        "title": "Paso 1 · Registrar el arqueo de caja (perfil Responsable Gestión Económica)",
        "path": [
          "Gestión Económica",
          "Generación de Anexos",
          "Arqueo de caja (Anexo XIII)",
          "Nuevo"
        ],
        "note": "Cumplimenta el recuento de efectivo en caja del centro (del 1 al 5 de cada mes)."
      },
      {
        "title": "Paso 2 · Generar el Acta de Arqueo (Anexo XIII)",
        "path": [
          "Documentos",
          "Gestión económica",
          "Anexos",
          "Acta de Arqueo (Anexo XIII)"
        ],
        "note": "Emite el documento oficial para firma de Dirección y Secretaría."
      }
    ],
    "description": "Registrar el arqueo mensual comparando el saldo calculado en Séneca con el saldo según el registro de caja y el efectivo existente.",
    "tip": "Las instrucciones de Séneca indican entrar en Generación de anexos > Arqueo de caja (Anexo XIII), pulsar Nuevo, seleccionar el mes, recalcular y completar los saldos. El documento se puede imprimir desde Documentos > Gestión Económica > Anexos > Anexo XIII.",
    "keywords": [
      "arqueo",
      "arqueo de caja",
      "anexo xiii",
      "anexo 13",
      "acta de arqueo",
      "efectivo",
      "gestion economica"
    ],
    "related": [
      "conciliacion-bancaria",
      "gestion-economica-facturas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "comunicaciones-faltas-ipasen",
    "title": "Consultar comunicaciones y justificaciones de faltas enviadas por las familias",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia",
      "Comunicaciones de ausencias alumnado",
      "Justificaciones de ausencias alumnado"
    ],
    "description": "Consultar las comunicaciones de ausencia remitidas por las familias desde iPasen y revisar las justificaciones para actualizar el estado de las faltas.",
    "tip": "El manual de rutas de Séneca identifica las opciones Comunicaciones de ausencias alumnado y Justificaciones de ausencias alumnado dentro de Faltas de asistencia. La comunicación familiar no convierte automáticamente la falta en justificada: corresponde al profesorado revisar y validar la justificación.",
    "keywords": [
      "comunicaciones de faltas",
      "avisos faltas",
      "justificaciones ipasen",
      "validar falta",
      "avisos automaticos",
      "familias faltas",
      "ausencias ipasen"
    ],
    "related": [
      "faltas-asistencia",
      "justificar-faltas",
      "resumen-faltas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "entrevistas-acuerdos-tutoria",
    "title": "Programar visitas o citas de tutoría con las familias",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos y alumnas",
      "Seleccionar alumno/a",
      "Visitas programadas"
    ],
    "description": "Programar una visita o cita con los tutores legales del alumno o alumna y consultar o modificar las visitas ya registradas.",
    "tip": "El manual de usuario del perfil Profesorado confirma que la opción Visitas programadas permite programar una visita con los tutores legales, consultar su detalle, modificarla o borrarla. La fuente es antigua; el nombre de la pantalla puede haber cambiado.",
    "keywords": [
      "entrevistas familias",
      "acuerdos tutoria",
      "reunion tutoria",
      "acta tutoria",
      "asistentes reunion",
      "seguimiento familias",
      "entrevista individual",
      "reunion grupal"
    ],
    "related": [
      "citas-tutoria",
      "observaciones-compartidas",
      "compromisos-convivencia"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "notificaciones-medidas-convivencia",
    "title": "Asignar medidas educativas/sanciones y notificar partes de convivencia a familias",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la convivencia",
      "Conductas contrarias / gravemente perjudiciales → Medidas educativas y Notificaciones"
    ],
    "phases": [
      {
        "title": "Paso 1 · Asignar medida correctora o sanción al parte registrado",
        "path": [
          "Alumnado",
          "Alumnado",
          "Gestión de la convivencia",
          "Conductas contrarias / gravemente perjudiciales",
          "Medidas educativas / Sanciones"
        ],
        "note": "Selecciona el incidente registrado, asigna la corrección según el Plan de Convivencia (tareas en aula de convivencia, suspensión de asistencia, etc.) y guarda el seguimiento."
      },
      {
        "title": "Paso 2 · Generar documento oficial y notificar a la familia por iPasen",
        "path": [
          "Alumnado",
          "Alumnado",
          "Gestión de la convivencia",
          "Notificaciones a familias / Comunicaciones iPasen"
        ],
        "note": "Emite el documento oficial de notificación del parte para firma/entrega o envíalo directamente a los tutores legales mediante iPasen."
      }
    ],
    "description": "Gestiona las correcciones o medidas educativas derivadas de un parte de convivencia y genera la notificación oficial o aviso por iPasen a las familias.",
    "tip": "Comprueba que las fechas de audiencia y cumplimiento de la medida quedan registradas correctamente conforme al ROF y al Plan de Convivencia del centro.",
    "keywords": [
      "medidas educativas",
      "sanciones",
      "notificacion parte",
      "notificar familia parte",
      "expulsion temporal",
      "correcciones convivencia",
      "ipasen parte",
      "plan de convivencia"
    ],
    "related": [
      "conductas-contrarias",
      "conductas-graves",
      "aula-convivencia",
      "compromisos-convivencia"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "evaluacion-diagnostico",
    "title": "Gestionar las pantallas de centro de la Evaluación de Diagnóstico",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Evaluación de diagnóstico"
    ],
    "description": "Acceder a las pantallas de gestión de la Evaluación de Diagnóstico habilitadas para los equipos directivos, como alumnado con adaptaciones de acceso, solicitud de cambio de fecha e incidencias en la recepción de cuadernillos.",
    "tip": "Las instrucciones oficiales de la Junta para la Evaluación de Diagnóstico 2023/24 documentan Centro > Evaluación de diagnóstico y enumeran las pantallas disponibles. La documentación 2025/26 confirma que el módulo sigue activo, aunque las opciones concretas pueden variar según la convocatoria.",
    "keywords": [
      "evaluacion de diagnostico",
      "pruebas diagnostico",
      "diagnostico 4 primaria",
      "diagnostico 2 eso",
      "cuestionarios contexto",
      "resultados diagnostico",
      "pruebas externas"
    ],
    "related": [
      "perfil-competencial",
      "indicadores-autoevaluacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "control-cierre-evaluaciones",
    "title": "Controlar cierre de evaluaciones, notas pendientes y bloqueo de sesiones",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Convocatorias / Control de cierre de evaluaciones y Firma de actas"
    ],
    "phases": [
      {
        "title": "Paso 1 · Comprobar docentes con calificaciones pendientes",
        "path": [
          "Alumnado",
          "Evaluación",
          "Seguimiento de calificaciones / Alumnado sin calificar"
        ],
        "note": "Verifica qué materias o docentes tienen aún notas sin grabar antes de cerrar la convocatoria."
      },
      {
        "title": "Paso 2 · Bloquear/desbloquear sesiones y firmar actas oficiales",
        "path": [
          "Alumnado",
          "Evaluación",
          "Sesiones de evaluación / Convocatorias de evaluación",
          "Bloquear evaluación y Bandeja de firmas"
        ],
        "note": "Bloquea la convocatoria una vez celebradas las sesiones para evitar cambios accidentales y coordina la firma digital de las actas por el equipo directivo."
      }
    ],
    "description": "Panel para Jefatura de Estudios y Dirección que permite detectar calificaciones pendientes, bloquear o reabrir sesiones de evaluación y supervisar la firma digital de actas.",
    "tip": "Realiza siempre esta comprobación antes de abrir el candado del Punto de Recogida para evitar que salgan boletines con asignaturas en blanco.",
    "keywords": [
      "cierre evaluaciones",
      "notas pendientes",
      "bloquear evaluacion",
      "desbloquear notas",
      "sin calificar",
      "jefatura evaluacion",
      "control notas",
      "firma actas direccion"
    ],
    "related": [
      "fechas-publicacion-notas",
      "sesiones-evaluacion",
      "actillas-evaluacion",
      "candado-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "plan-centro-proyecto-educativo",
    "title": "Consultar y actualizar el Plan de Centro (Proyecto Educativo, ROF, POAT y Memoria)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Plan de Centro",
      "Proyecto Educativo / ROF / Proyecto de Gestión / Seguimiento y evaluación"
    ],
    "description": "Repositorio oficial del centro para consultar, subir y actualizar el Proyecto Educativo, el Reglamento de Organización y Funcionamiento (ROF), el Proyecto de Gestión, el POAT, el Plan de Convivencia y la Memoria de Autoevaluación.",
    "tip": "Las modificaciones anuales del Plan de Centro aprobadas por Claustro y Consejo Escolar deben subirse y validarse antes del plazo de noviembre (y la Memoria de Autoevaluación en junio).",
    "keywords": [
      "plan de centro",
      "proyecto educativo",
      "rof",
      "poat",
      "proyecto de gestion",
      "memoria autoevaluacion",
      "plan de convivencia",
      "documentos centro",
      "seguimiento plan de centro"
    ],
    "related": [
      "indicadores-autoevaluacion",
      "organos-colegiados",
      "repositorio-documental"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "elaboracion-gestion-horarios",
    "title": "Elaborar, importar y validar los horarios del claustro y unidades",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Horarios",
      "Elaboración / Gestión e importación de horarios"
    ],
    "description": "Módulo de Jefatura de Estudios para diseñar, editar, importar desde generadores externos (como Aulya o archivos XML compatibles) y validar los horarios lectivos y no lectivos de todo el profesorado y grupos.",
    "tip": "Antes de importar horarios en septiembre, comprueba que las unidades, el cupo de profesorado y la asignación de materias estén completamente grabados en Séneca.",
    "keywords": [
      "elaborar horarios",
      "gestion horarios",
      "importar horarios",
      "horario claustro",
      "horario unidades",
      "validar horario",
      "jefatura horarios",
      "xml horarios",
      "aulya horarios"
    ],
    "related": [
      "horario-personal",
      "asignacion-tutorias-cargos",
      "crear-unidades-asignar"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "guardias-sustituciones-profesorado",
    "title": "Gestionar cuadrante de guardias, ausencias diarias y sustituciones internas",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Guardias y sustituciones",
      "Cuadrante de guardias / Ausencias del profesorado"
    ],
    "description": "Registra las ausencias diarias del profesorado del centro, consulta el cuadrante de guardias por tramo horario y asigna docentes de guardia o sustituciones internas.",
    "tip": "Para permisos oficiales que requieran documentación (Anexo I, baja médica o asuntos propios) tramítalos también en Personal → Ausencias.",
    "keywords": [
      "guardias",
      "cuadrante guardias",
      "sustituciones",
      "ausencias profesorado",
      "cubrir guardia",
      "bajas profesorado",
      "jefatura guardias",
      "sustituciones internas"
    ],
    "related": [
      "resolver-permisos-direccion",
      "permisos-licencias",
      "horario-personal"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "asignacion-tutorias-cargos",
    "title": "Asignar tutorías, coordinaciones, cargos directivos y materias al claustro",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Personal del centro",
      "Cargos directivos / Tutorías / Asignación de materias y unidades"
    ],
    "description": "Permite al Equipo Directivo asignar tutorías de grupo, coordinaciones de ciclo o departamento, jefaturas y el reparto de áreas o materias a cada docente del claustro.",
    "tip": "Una asignación correcta de tutorías y materias es imprescindible para que cada docente vea sus grupos, pueda pasar lista, abrir su Cuaderno de clase y firmar actas.",
    "keywords": [
      "asignar tutorias",
      "plantilla",
      "cargos directivos",
      "coordinaciones ciclo",
      "jefaturas departamento",
      "asignacion materias",
      "reparto grupos",
      "claustro seneca"
    ],
    "related": [
      "elaboracion-gestion-horarios",
      "grupos-alumnos",
      "crear-unidades-asignar"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cambio-unidad-optatividad",
    "title": "Realizar cambio de unidad del alumnado y configurar materias optativas",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Relación de matrículas → Cambio de unidad / Materias optativas"
    ],
    "description": "Gestiona altas, bajas, traslados internos de grupo o clase y la configuración de materias optativas o Religión/Atención Educativa dentro de la matrícula de cada alumno.",
    "tip": "Al cambiar a un alumno de unidad con el curso iniciado, revisa si ya tenía calificaciones o faltas grabadas en la unidad anterior para evitar desajustes en los boletines.",
    "keywords": [
      "cambio de unidad",
      "cambiar clase alumno",
      "optatividad",
      "materias optativas",
      "alta matricula",
      "baja matricula",
      "reparto grupos",
      "censo alumnado"
    ],
    "related": [
      "admision-matriculacion",
      "crear-unidades-asignar",
      "certificacion-matricula-religion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "certificados-informes-inspeccion",
    "title": "Emitir certificados de matrícula, estadísticas de absentismo e informes para Inspección",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado / Centro → Certificados de matrícula, Absentismo e Informes estadísticos"
    ],
    "description": "Extracción masiva de listados oficiales en PDF y Excel: certificados de matrícula, estadísticas de absentismo escolar, censos y datos consolidados solicitados por Secretaría o Inspección Educativa.",
    "tip": "Todos los informes generados se procesan en segundo plano y quedan listos para descargar o enviar a Bandeja de firmas en Documentos → Documentos solicitados.",
    "keywords": [
      "generador informes",
      "certificado matricula",
      "estadisticas absentismo",
      "inspeccion educativa",
      "listados excel",
      "listados pdf",
      "documentos oficiales",
      "datos consolidados"
    ],
    "related": [
      "pedir-documentos",
      "documentos-solicitados",
      "resumen-faltas",
      "indicadores-autoevaluacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "proveedores-contratacion-pedidos",
    "title": "Dar de alta proveedores, gestionar contratación y pedidos / servicios",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Contratación / Proveedores",
      "Alta de proveedores, pedidos y facturas electrónicas"
    ],
    "description": "Gestiona el fichero de terceros y proveedores del centro, registra pedidos de material o servicios y vincula sus facturas electrónicas (PUEF / FACe) a la contabilidad.",
    "tip": "Verifica el NIF y el IBAN del proveedor antes de validar el asiento de pago para evitar rechazos en el cuaderno de transferencias.",
    "keywords": [
      "proveedores",
      "alta proveedor",
      "contratacion",
      "pedidos",
      "servicios",
      "terceros",
      "facturas electronicas",
      "puef",
      "face"
    ],
    "related": [
      "gestion-economica-facturas",
      "conciliacion-bancaria",
      "conciliacion-inventario"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "asistencia-facturacion-sscc",
    "title": "Control diario de asistencia y facturación de Comedor, Aula Matinal y Extraescolares",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios complementarios",
      "Control diario de asistencia / Facturación y recibos (Plan de Apertura)"
    ],
    "description": "Registra los usos diarios del alumnado en Comedor escolar, Aula Matinal y Actividades Extraescolares, revisa las bonificaciones aplicadas y controla la facturación mensual de recibos.",
    "tip": "Conviene cerrar el control de asistencias antes del final de cada mes para que los recibos y liquidaciones a las empresas adjudicatarias salgan sin incidencias.",
    "keywords": [
      "asistencia comedor",
      "facturacion comedor",
      "plan de apertura",
      "recibos aula matinal",
      "control usos sscc",
      "facturacion extraescolares",
      "usos diarios comedor"
    ],
    "related": [
      "servicios-complementarios",
      "sscc-listados-certificados",
      "horas-comedor-docentes"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "evaluacion-psicopedagogica-dictamen",
    "title": "Registrar Evaluación Psicopedagógica, Dictamen de Escolarización y resoluciones",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Evaluación psicopedagógica / Dictamen de escolarización"
    ],
    "description": "Módulo para EOE y Departamentos de Orientación destinado a redactar, firmar y consultar informes de evaluación psicopedagógica, dictámenes de escolarización y resoluciones administrativas.",
    "tip": "Una vez bloqueado y firmado el informe psicopedagógico o dictamen, el alumnado queda actualizado en el Censo NEAE y visible para la tutoría y especialistas PT/AL.",
    "keywords": [
      "evaluacion psicopedagogica",
      "informe psicopedagogico",
      "dictamen escolarizacion",
      "resolucion escolarizacion",
      "eoe",
      "orientacion",
      "orientador",
      "neae dictamen"
    ],
    "related": [
      "censo-neae",
      "acs-neae",
      "acns-pe",
      "recursos-atencion-diversidad"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "recursos-atencion-diversidad",
    "title": "Gestionar recursos personales y materiales de Atención a la Diversidad (PT / AL / PTIS)",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Atención a la diversidad",
      "Recursos personales y materiales"
    ],
    "description": "Permite registrar el reparto horario de especialistas de apoyo (PT, AL, PTIS) asignados al alumnado con NEAE y tramitar solicitudes de recursos personales o materiales específicos.",
    "tip": "Mantener actualizado el Censo NEAE y las horas de atención de PT/AL en este apartado es fundamental para justificar el cupo de especialistas ante la Delegación Territorial.",
    "keywords": [
      "recursos atencion diversidad",
      "reparto horario pt",
      "reparto al",
      "ptis",
      "recursos materiales neae",
      "recursos personales neae",
      "especialistas apoyo",
      "solicitud recursos"
    ],
    "related": [
      "censo-neae",
      "evaluacion-psicopedagogica-dictamen",
      "valoracion-final-pe",
      "medidas-diversidad"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "elecciones-consejo-escolar",
    "title": "Gestionar el proceso electoral del Consejo Escolar en Séneca",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Organización del Centro",
      "Órganos del centro",
      "Consejo Escolar"
    ],
    "phases": [
      {
        "title": "Paso 1 · Censos electorales, Junta Electoral y candidaturas",
        "path": [
          "Centro",
          "Órganos colegiados",
          "Procesos electorales (Consejo Escolar)",
          "Censos y Candidaturas"
        ],
        "note": "Genera y publica los censos por sectores (familias, profesorado, PAS, alumnado), constituye la Junta Electoral y graba las candidaturas admitidas."
      },
      {
        "title": "Paso 2 · Escrutinio, proclamación y acta de constitución",
        "path": [
          "Centro",
          "Órganos colegiados",
          "Procesos electorales (Consejo Escolar)",
          "Resultados, Escrutinio y Actas"
        ],
        "note": "Introduce los votos de cada sector, genera las actas de escrutinio y proclamación de representantes electos y graba la sesión de constitución del nuevo Consejo Escolar."
      }
    ],
    "description": "Configurar y gestionar la convocatoria electoral del Consejo Escolar: calendario, cupos, censos, Junta Electoral, candidaturas, mesas y resultados.",
    "tip": "El tutorial oficial de Gestión de Elecciones a Consejos Escolares en Séneca 2026 confirma esta ruta y detalla las opciones del proceso electoral. El procedimiento debe realizarse desde el perfil Dirección y las pantallas se habilitan progresivamente conforme se completan las fases.",
    "keywords": [
      "elecciones consejo escolar",
      "procesos electorales",
      "renovacion consejo escolar",
      "censos consejo escolar",
      "candidaturas consejo",
      "escrutinio",
      "junta electoral",
      "votaciones consejo escolar"
    ],
    "related": [
      "organos-colegiados",
      "plan-centro-proyecto-educativo",
      "repositorio-documental"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "agenda-calendario-centro",
    "title": "Consultar el calendario escolar desde la Agenda Personal de Séneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Agenda personal"
    ],
    "description": "Consultar el calendario del curso y visualizar eventos por mes, semana o día.",
    "tip": "La memoria de la Comunidad de Prácticas SéneQAs documenta la ruta Utilidades > Agenda personal y explica que permite consultar el calendario escolar y desglosarlo por mes, semana y día. Se acota el título a la consulta; no se afirma que sea un calendario general editable del centro.",
    "keywords": [
      "agenda centro",
      "calendario escolar",
      "festivos locales",
      "dias no lectivos",
      "fechas evaluacion",
      "calendario claustros",
      "reuniones ciclo",
      "agenda seneca"
    ],
    "related": [
      "organos-colegiados",
      "fechas-publicacion-notas",
      "actividades-extraescolares"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "expedientes-absentismo-escolar",
    "title": "Abrir y seguir expedientes de Absentismo escolar y derivación a Servicios Sociales",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Absentismo escolar",
      "Expedientes de absentismo"
    ],
    "phases": [
      {
        "title": "Paso 1 · Apertura del expediente y registro de citas con la familia",
        "path": [
          "Alumnado",
          "Alumnado",
          "Absentismo escolar",
          "Expedientes de absentismo → Nuevo expediente / Actuaciones"
        ],
        "note": "Cuando se supera el umbral de faltas injustificadas (habitualmente 5 días o 25 horas lectivas al mes sin justificar), abre el expediente, registra las llamadas/cartas certificadas y las entrevistas con la familia."
      },
      {
        "title": "Paso 2 · Informe de seguimiento y derivación a Servicios Sociales",
        "path": [
          "Alumnado",
          "Alumnado",
          "Absentismo escolar",
          "Seguimiento y Derivación a Servicios Sociales / Comisión Municipal"
        ],
        "note": "Si persiste el absentismo tras la intervención del centro y Jefatura de Estudios, cumplimenta el informe oficial y realiza la derivación a Servicios Sociales Comunitarios."
      }
    ],
    "description": "Protocolo oficial en Séneca para la detección temprana, apertura de expedientes de absentismo escolar, registro de citas y compromisos con familias y derivación a Servicios Sociales.",
    "tip": "Es imprescindible que todas las faltas diarias estén correctamente pasadas y clasificadas como injustificadas para que el protocolo de absentismo quede respaldado documentalmente.",
    "keywords": [
      "absentismo escolar",
      "expediente absentismo",
      "protocolo absentismo",
      "servicios sociales",
      "derivacion absentismo",
      "umbral faltas injustificadas",
      "comision absentismo",
      "citas absentismo"
    ],
    "related": [
      "resumen-faltas",
      "faltas-asistencia",
      "comunicaciones-faltas-ipasen",
      "entrevistas-acuerdos-tutoria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "registro-salida",
    "title": "Registrar una salida de documentación en el Registro electrónico",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Comunicaciones",
      "Registro electrónico",
      "Libro de salida"
    ],
    "description": "Localiza la operación de registro de salida para documentar un envío oficial.",
    "tip": "Contrastada documentalmente: Manual de rutas Séneca, apartado «Registro Electrónico. Entrada y Salida de Documentos». Perfil Dirección o Responsable de Gestión Económica. Ruta: Comunicaciones > Registro electrónico > Libro de salida. La disponibilidad depende del perfil y permisos.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "registro salida",
      "registrar envío",
      "salida documento"
    ],
    "related": []
  },
  {
    "id": "registro-consulta",
    "title": "Consultar asientos del Registro electrónico del centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Comunicaciones",
      "Registro electrónico",
      "Libro de entrada"
    ],
    "description": "Consulta los asientos registrales disponibles para el centro.",
    "tip": "Contrastada documentalmente: Manual de rutas Séneca, apartado «Registro Electrónico. Entrada y Salida de Documentos». Perfil Dirección o Responsable de Gestión Económica. Ruta de entrada: Comunicaciones > Registro electrónico > Libro de entrada. La disponibilidad depende del perfil y permisos.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "buscar registro",
      "asiento entrada",
      "registro salida"
    ],
    "related": []
  },
  {
    "id": "repositorio-buscar",
    "title": "Buscar un documento en el Repositorio Documental",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Repositorio documental"
    ],
    "description": "Localiza documentos archivados en el repositorio mediante los filtros disponibles.",
    "tip": "Manual «Cuaderno de Clase de Séneca para la Evaluación Competencial», apartado 8.3: identifica expresamente Utilidades > Repositorio documental.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "buscar acta",
      "documento archivado",
      "repositorio buscar"
    ],
    "related": []
  },
  {
    "id": "firma-rechazar",
    "title": "Rechazar un documento recibido para firma",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Bandeja de firmas",
      "Documentos rechazados"
    ],
    "description": "Revisa los datos del documento y utiliza la opción de rechazo si detectas errores, siguiendo el procedimiento del centro.",
    "tip": "Contrastada documentalmente: Manual de rutas Séneca, apartado «Bandeja de Firmas», que identifica Utilidades > Bandeja de firmas y la opción de documentos rechazados. El manual describe el acceso a documentos rechazados; la acción concreta y sus permisos deben respetar el procedimiento del centro.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "rechazar documento",
      "no firmar",
      "devolver firma"
    ],
    "related": []
  },
  {
    "id": "firma-consulta-firmados",
    "title": "Consultar documentos ya firmados",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Bandeja de firmas",
      "Documentos firmados"
    ],
    "description": "Consulta el histórico de documentos firmados disponibles.",
    "tip": "Contrastada documentalmente: Manual de rutas Séneca, apartado «Bandeja de Firmas»: Utilidades > Bandeja de firmas; identifica expresamente «Documentos Firmados». La disponibilidad depende del perfil.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "documentos firmados",
      "historial firmas",
      "firmas realizadas"
    ],
    "related": []
  },
  {
    "id": "firma-consulta-pendientes",
    "title": "Consultar documentos pendientes de firma",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Bandeja de firmas",
      "Pendientes de firma"
    ],
    "description": "Filtra los documentos pendientes de firma asociados al usuario.",
    "tip": "Contrastada documentalmente: Manual de rutas Séneca, apartado «Bandeja de Firmas»: Utilidades > Bandeja de firmas, donde se consultan las firmas pendientes. La disponibilidad depende del perfil.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "pendientes firma",
      "documentos por firmar",
      "firmas pendientes"
    ],
    "related": []
  },
  {
    "id": "documentos-favoritos",
    "title": "Localizar documentos frecuentes en Documentos que se pueden pedir",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir"
    ],
    "description": "Busca documentos disponibles por ámbito y categoría para solicitarlos.",
    "tip": "La ruta «Documentos > Documentos que se pueden pedir» aparece en materiales de formación de Séneca para la solicitud de documentos. Se confirma el acceso al catálogo, no la existencia de favoritos personales.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "documentos frecuentes",
      "buscar documento",
      "catálogo documentos"
    ],
    "related": []
  },
  {
    "id": "horarios-aula",
    "title": "Consultar el horario de un aula o espacio",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Organización del centro",
      "Calendario y Jornada"
    ],
    "description": "Consulta la ocupación horaria de aulas o espacios cuando esté registrada.",
    "tip": "Manual de rutas Séneca: Centro > Organización del centro > Calendario y Jornada, y documentación de gestión de horarios. Se confirma el módulo horario, pero no la vista específica de horario de cada aula; queda limitada a consulta de calendario/jornada.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "horario aula",
      "ocupación aula",
      "espacios"
    ],
    "related": []
  },
  {
    "id": "horarios-grupo",
    "title": "Consultar el horario de una unidad o grupo",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Horario",
      "Regular"
    ],
    "description": "Consulta el horario asignado a una unidad o grupo.",
    "tip": "La documentación de Séneca identifica Personal > Horario > Regular y la consulta del horario regular del profesorado. No se confirma desde esta fuente una pantalla específica de horarios de grupo; se limita el título/alcance a horario regular.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "horario clase",
      "horario grupo",
      "horario unidad"
    ],
    "related": []
  },
  {
    "id": "espacios-consulta",
    "title": "Consultar espacios y dependencias del centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Organización del centro",
      "Espacios y dependencias"
    ],
    "description": "Localiza la información de espacios del centro si el módulo está disponible.",
    "tip": "Manual abreviado de gestión académica con Séneca: la configuración del centro incluye la definición de dependencias. El manual de rutas documenta la reorganización de Centro > Organización del centro. Se confirma la función de gestión de espacios, aunque la etiqueta puede variar.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "espacios centro",
      "dependencias",
      "aulas"
    ],
    "related": []
  },
  {
    "id": "unidades-consulta",
    "title": "Consultar la relación de unidades del centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Unidades",
      "Relación de unidades"
    ],
    "description": "Consulta las unidades y grupos configurados en el centro.",
    "tip": "Manual de rutas Séneca: Alumnado > Unidades > Relación de unidades. La pantalla permite consultar la relación de unidades del centro.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "unidades centro",
      "grupos clase",
      "relación unidades"
    ],
    "related": []
  },
  {
    "id": "personal-coordinaciones",
    "title": "Consultar coordinaciones y responsabilidades del personal",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Personal del centro",
      "Asignación de perfiles"
    ],
    "description": "Consulta las responsabilidades y coordinaciones asignadas al personal.",
    "tip": "La Consejería documenta esta ruta para consultar el profesorado del centro y asignar o comprobar perfiles de coordinación de programas educativos. No se acredita un submenú literal «Cargos / Coordinaciones»; por eso se corrige al acceso documentado.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "coordinadores",
      "cargos",
      "responsables centro"
    ],
    "related": []
  },
  {
    "id": "personal-datos-contacto",
    "title": "Consultar los datos profesionales del personal del centro",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Personal del centro"
    ],
    "description": "Consulta la información profesional del personal accesible desde el perfil de gestión.",
    "tip": "La documentación de Séneca muestra Personal > Personal del centro y describe la pantalla como relación ordenada de todo el personal del centro.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "datos maestros",
      "personal centro",
      "plantilla"
    ],
    "related": []
  },
  {
    "id": "ausencia-personal-consulta",
    "title": "Consultar las ausencias registradas del personal del centro",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Ausencias",
      "Relación de ausencias"
    ],
    "description": "Consulta las ausencias del personal registradas en el centro.",
    "tip": "El manual de registro de ausencias identifica Personal > Ausencias y las opciones «Relación de ausencias» y «Ausencias en cada puesto de trabajo». Se ajusta el recorrido a la opción documentada.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "ausencias personal",
      "faltas docentes",
      "consulta ausencias"
    ],
    "related": []
  },
  {
    "id": "control-presencia-registro",
    "title": "Consultar el registro horario de entradas y salidas del personal",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Control de presencia",
      "Registro de fichajes"
    ],
    "description": "Consulta los registros horarios del personal conforme a los permisos del perfil.",
    "tip": "Contrastada documentalmente: Hoja de ruta para la gestión en los centros educativos, «He tenido un problema al fichar. ¿Y ahora, qué hago?» (23/10/2024). Ruta: Personal > Control de presencia > Registro de fichajes. La consulta de registros requiere permisos de gestión.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "registro horario",
      "fichajes personal",
      "entradas salidas profesorado"
    ],
    "related": []
  },
  {
    "id": "control-presencia-incidencia",
    "title": "Registrar o consultar una incidencia en el control de presencia",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Control de presencia",
      "Registro de fichajes",
      "Nueva incidencia"
    ],
    "description": "Localiza la gestión de incidencias relacionadas con el registro horario de entradas y salidas.",
    "tip": "Contrastada documentalmente: Hoja de ruta para la gestión en los centros educativos, «He tenido un problema al fichar. ¿Y ahora, qué hago?» (23/10/2024). Ruta: Personal > Control de presencia > Registro de fichajes > Nueva incidencia. La incidencia la valida posteriormente el equipo directivo.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "incidencia fichaje",
      "error control presencia",
      "fichaje incorrecto"
    ],
    "related": []
  },
  {
    "id": "documento-horario",
    "title": "Solicitar un documento con el horario de una unidad o grupo",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Documentos",
      "Alumnado",
      "Unidades del centro",
      "Horario de unidades"
    ],
    "description": "Genera un documento de horario desde el catálogo de documentos disponibles.",
    "tip": "La documentación de Séneca identifica expresamente «Horario de unidades» entre los informes que se solicitan desde Utilidades > Documentos > Alumnado > Unidades del centro. Esta evidencia confirma el horario de una unidad/grupo. No acredita que desde esta misma ruta se genere el horario individual de un docente; para consultar el horario del profesorado, la documentación describe Personal > Horario.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "imprimir horario",
      "pdf horario",
      "horario grupo"
    ],
    "related": []
  },
  {
    "id": "evolucion-no-tutor",
    "title": "Consultar la evolución educativa de alumnado al que no se tutoriza",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos/as"
    ],
    "description": "Consulta la información de evolución educativa de alumnado al que se imparte docencia, según permisos.",
    "tip": "La documentación de generación de documentos confirma que el profesorado no tutor puede acceder a Mis alumnos/as y consultar datos del alumno, actividades evaluables, observaciones y notas. Se ajusta la ruta al acceso documentado; no se presupone una pantalla independiente llamada «Evolución educativa».",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "evolución educativa",
      "alumno no tutor",
      "seguimiento no tutor"
    ],
    "related": []
  },
  {
    "id": "evaluacion-inicial-datos",
    "title": "Cumplimentar datos informativos de la evaluación inicial",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Datos informativos de evaluación inicial"
    ],
    "description": "Registra la información inicial del alumnado para la evaluación inicial del curso.",
    "tip": "Respaldada por el repositorio de manuales Séneca para profesorado del IES Lauretum, que identifica la pantalla «Datos informativos Evaluación Inicial». La denominación y acceso pueden variar según perfil y versión.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "evaluación inicial",
      "datos iniciales",
      "información inicial"
    ],
    "related": []
  },
  {
    "id": "neae-seguimiento",
    "title": "Consultar el seguimiento de medidas específicas de un alumno",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la Orientación",
      "Medidas Específicas (alumnado NEAE)"
    ],
    "description": "Localiza el seguimiento de las medidas específicas registradas para el alumnado.",
    "tip": "La documentación de Séneca y materiales de orientación describen el seguimiento de medidas específicas dentro de Gestión de la Orientación > Medidas Específicas (alumnado NEAE). La opción concreta que aparece después depende del tipo de medida (ACS, programas específicos, etc.); no se afirma que exista una pantalla única llamada «Seguimiento de medidas específicas».",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "seguimiento medidas",
      "valoración medidas",
      "informe seguimiento"
    ],
    "related": []
  },
  {
    "id": "neae-medidas",
    "title": "Consultar las medidas educativas registradas para un alumno NEAE",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Gestión de la orientación",
      "Medidas específicas"
    ],
    "description": "Consulta las medidas educativas registradas y disponibles para el perfil del usuario.",
    "tip": "El Manual del Módulo de Gestión de la Orientación y los materiales oficiales de orientación identifican el apartado Medidas Específicas para alumnado NEAE.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "medidas neae",
      "apoyos alumno",
      "adaptaciones"
    ],
    "related": []
  },
  {
    "id": "neae-deteccion",
    "title": "Consultar el procedimiento de detección de alumnado NEAE",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Gestión de la orientación",
      "Detección",
      "Detección de indicios de NEAE"
    ],
    "description": "Localiza las actuaciones de detección y registro inicial de necesidades específicas de apoyo educativo.",
    "tip": "Contrastada con la actualización del módulo de Gestión de la Orientación: Alumnado > Gestión de la orientación > Detección > Detección de indicios de NEAE. El procedimiento vigente debe seguir el manual alojado en Documentos > Alumnado > Gestión de la orientación > Manuales.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "detección neae",
      "protocolo detección",
      "alumno necesidades"
    ],
    "related": []
  },
  {
    "id": "beca-consulta",
    "title": "Consultar el estado de una solicitud de ayuda NEAE registrada",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Ayudas al Estudio",
      "Convocatoria de Becas y Ayudas ME",
      "Ayudas NEAE"
    ],
    "description": "Consulta los datos y el estado de tramitación de solicitudes de ayudas NEAE accesibles al perfil.",
    "tip": "El manual de uso de Séneca para la tramitación de ayudas NEAE muestra esta ruta y el listado de solicitudes grabadas por el centro. La consulta de certificados y estado disponible depende de la fase del procedimiento y del perfil.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "estado beca neae",
      "solicitud ayuda",
      "beca alumno"
    ],
    "related": []
  },
  {
    "id": "transito-informacion",
    "title": "Consultar documentación de tránsito del alumnado",
    "category": "Asistencia y Alumnado",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Información sobre la evolución educativa",
      "Informes oficiales de evaluación"
    ],
    "description": "Consulta la información de tránsito disponible para el alumnado que cambia de etapa.",
    "tip": "La documentación de orientación de la Junta describe esta ruta para que el tutor/a de 1.º ESO consulte el Informe Individualizado de Etapa del alumnado procedente de Primaria. Se trata de consulta de documentación de tránsito ya cumplimentada.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "documentos tránsito",
      "información tránsito",
      "cambio etapa"
    ],
    "related": []
  },
  {
    "id": "transito-centros",
    "title": "Gestionar información del proceso de tránsito entre etapas",
    "category": "Asistencia y Alumnado",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Informe personal",
      "Cumplimentar informe",
      "Informe Final de Etapa"
    ],
    "description": "Localiza la información y actuaciones del proceso de tránsito entre etapas educativas cuando estén habilitadas.",
    "tip": "La documentación de orientación de la Junta describe esta ruta para que el tutor/a de 6.º de Primaria cumplimente el Informe Final de Etapa. Esta ruta acredita la elaboración del informe, no la gestión integral de todas las actuaciones de coordinación entre centros.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "tránsito",
      "transición primaria eso",
      "coordinación centros"
    ],
    "related": []
  },
  {
    "id": "programa-memoria",
    "title": "Localizar la memoria final de un plan o programa educativo",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Vigente",
      "Seleccionar programa",
      "Memorias anuales"
    ],
    "description": "Accede al apartado de memoria o valoración final del programa cuando se encuentre habilitado.",
    "tip": "La Consejería publica la ruta de Séneca para cumplimentar la Memoria anual de un programa educativo (ejemplo documentado: Organización y Funcionamiento de Bibliotecas Escolares). El subapartado y los plazos dependen del programa y del curso.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "memoria final programa",
      "memoria planes",
      "evaluación programa"
    ],
    "related": []
  },
  {
    "id": "programa-participantes",
    "title": "Consultar el profesorado participante en un plan o programa educativo",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos"
    ],
    "description": "Comprueba la relación de participantes y coordinaciones registradas en un programa.",
    "tip": "La documentación de gestión de centros identifica Centro > Planes y Programas Educativos y la grabación del profesorado participante en planes/programas. La consulta concreta depende del perfil coordinador o directivo.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "participantes programa",
      "profesorado programa",
      "coordinadores"
    ],
    "related": []
  },
  {
    "id": "programa-coordinador",
    "title": "Consultar programas educativos asignados a una coordinación",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Programas en el centro"
    ],
    "description": "Consulta los programas educativos vinculados al perfil de coordinación.",
    "tip": "La documentación oficial indica que, al acceder con perfil de gestión, se muestran los programas vigentes de los que se ejerce la coordinación. Se confirma la consulta de programas en el centro; la visibilidad depende del perfil y de las asignaciones.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "programas asignados",
      "coordinación programa",
      "planes centro"
    ],
    "related": []
  },
  {
    "id": "pad-seguimiento",
    "title": "Registrar el seguimiento de actuaciones del Plan de Actuación Digital",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Participación de oficio",
      "TDE (Plan de Actuación Digital – Código Escuela 4.0)",
      "Plan de Actuación Digital"
    ],
    "description": "Registra el seguimiento de las actuaciones previstas en el PAD.",
    "tip": "Ruta publicada expresamente por la Consejería para acceder al Plan de Actuación Digital. La documentación consultada confirma el acceso y la actualización del PAD, pero no describe una pantalla independiente llamada «Seguimiento».",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "seguimiento pad",
      "actuaciones tde",
      "evaluación pad"
    ],
    "related": []
  },
  {
    "id": "pad-consultar",
    "title": "Consultar el Plan de Actuación Digital del centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Plan de Centro"
    ],
    "description": "Consulta el Plan de Actuación Digital y sus líneas de actuación registradas.",
    "tip": "El manual de rutas identifica Centro > Organización del centro > Plan de Centro tras la reorganización de menús. El Plan de Actuación Digital se integra en la documentación de planificación digital del centro; se corrige la ruta al menú de Plan de Centro solo para consulta documental.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "pad",
      "plan actuación digital",
      "tde"
    ],
    "related": []
  },
  {
    "id": "biblioweb-lectores",
    "title": "Consultar o gestionar lectores de la biblioteca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Organización y funcionamiento de la biblioteca",
      "Gestión de bibliotecas",
      "Lectores"
    ],
    "description": "Consulta los lectores y los datos necesarios para la gestión de préstamos.",
    "tip": "El manual de Gestión de Bibliotecas Escolares de Séneca confirma la gestión de lectores y la asignación de perfiles bibliotecario/ayudante. La disponibilidad concreta depende del perfil asignado.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "lectores biblioteca",
      "usuarios biblioteca"
    ],
    "related": []
  },
  {
    "id": "biblioweb-catalogo",
    "title": "Consultar el catálogo de fondos de BiblioWeb Séneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Organización y funcionamiento de la biblioteca",
      "Gestión de bibliotecas",
      "Fondos / Catálogo"
    ],
    "description": "Busca ejemplares y consulta los datos bibliográficos disponibles.",
    "tip": "El manual de Gestión de Bibliotecas Escolares de Séneca confirma la gestión de fondos y ejemplares; el módulo permite la consulta del catálogo.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "catálogo biblioteca",
      "buscar libro",
      "fondos biblioteca"
    ],
    "related": []
  },
  {
    "id": "biblioweb-devolucion",
    "title": "Registrar la devolución de un ejemplar en BiblioWeb Séneca",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Organización y funcionamiento de la biblioteca",
      "Gestión de bibliotecas",
      "Préstamos"
    ],
    "description": "Registra la devolución de un libro o recurso prestado.",
    "tip": "El manual de Gestión de Bibliotecas Escolares de Séneca confirma la gestión de préstamos y devoluciones. La operación se realiza desde el módulo de préstamos.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "devolver libro",
      "devolución biblioteca",
      "biblioweb"
    ],
    "related": []
  },
  {
    "id": "biblioweb-prestamo",
    "title": "Registrar un préstamo de ejemplar en BiblioWeb Séneca",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Organización y funcionamiento de la biblioteca",
      "Gestión de bibliotecas",
      "Préstamos"
    ],
    "description": "Registra el préstamo de un ejemplar a un lector desde el módulo de biblioteca.",
    "tip": "El manual de Gestión de Bibliotecas Escolares de Séneca confirma la gestión de préstamos, lectores y ejemplares. La disponibilidad depende del perfil bibliotecario.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "préstamo biblioteca",
      "prestar libro",
      "biblioweb"
    ],
    "related": []
  },
  {
    "id": "formularios-respuestas",
    "title": "Consultar y descargar respuestas de un formulario",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Formularios"
    ],
    "description": "Consulta las respuestas recibidas y utiliza las opciones de descarga disponibles.",
    "tip": "El tutorial específico «Formularios en Séneca» describe la descarga de respuestas en un documento. Se confirma la consulta/descarga desde el módulo general, no una pantalla separada denominada «Respuestas».",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "descargar respuestas",
      "respuestas formulario",
      "exportar encuesta"
    ],
    "related": []
  },
  {
    "id": "formularios-enviar",
    "title": "Enviar un formulario y seleccionar destinatarios",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Formularios"
    ],
    "description": "Selecciona destinatarios y distribuye un formulario creado previamente.",
    "tip": "El tutorial específico «Formularios en Séneca» describe el diseño y envío de formularios. Se confirma la función general de distribución, pero no se certifica un submenú independiente de destinatarios.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "enviar formulario",
      "destinatarios formulario",
      "encuesta"
    ],
    "related": []
  },
  {
    "id": "formularios-crear",
    "title": "Crear un formulario para recoger información del profesorado o familias",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Formularios"
    ],
    "description": "Crea un formulario dentro del módulo disponible para recoger respuestas de los destinatarios autorizados.",
    "tip": "El repositorio de manuales TDE del IES Lauretum incluye un tutorial específico «Formularios en Séneca» para diseñar formularios con perfil docente. Se confirma el módulo y la creación; la posición exacta del menú puede variar por perfil.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "crear formulario",
      "encuesta familias",
      "recoger respuestas"
    ],
    "related": []
  },
  {
    "id": "formacion-grupos",
    "title": "Solicitar la creación o participación en un grupo de trabajo",
    "category": "Personal y Formación",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Actividad formativa",
      "Grupos de trabajo"
    ],
    "description": "Localiza el procedimiento de solicitud de grupos de trabajo en la oferta formativa disponible.",
    "tip": "Contrastada con manuales de rutas Séneca: Personal > Actividad Formativa > Grupos de Trabajo. La propuesta/solicitud puede estar sujeta a plazos y disponibilidad de la convocatoria.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "grupo trabajo",
      "solicitar grupo",
      "formación cep"
    ],
    "related": []
  },
  {
    "id": "formacion-historial",
    "title": "Consultar el historial de formación y participación en proyectos",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Actividad formativa"
    ],
    "description": "Consulta las actividades formativas y participaciones registradas en el historial profesional.",
    "tip": "El anexo de reorganización de menús de Séneca indica que toda la información sobre Formación del Profesorado se incluye en Personal > Actividad Formativa. Se confirma el módulo, no todas las vistas internas de historial.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "historial formación",
      "cursos realizados",
      "proyectos formación"
    ],
    "related": []
  },
  {
    "id": "moodle-baja-aula",
    "title": "Consultar opciones de desactivación de un aula virtual vinculada",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Área personal",
      "Mis categorías",
      "Categoría del centro",
      "Más",
      "Gestionar cursos"
    ],
    "description": "Localiza las opciones de gestión de aulas virtuales y consulta los efectos antes de desactivar una sincronización.",
    "tip": "La guía oficial de Moodle Centros para el rol Gestor documenta Gestionar cursos y las acciones de editar, eliminar u ocultar cursos. Se corrige la ruta: esta operación se hace en Moodle Centros, no en Utilidades de Séneca. El efecto concreto depende de si se oculta o elimina el aula.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "desactivar moodle",
      "baja aula virtual"
    ],
    "related": []
  },
  {
    "id": "moodle-activar-aula",
    "title": "Activar un aula virtual de Moodle Centros desde Séneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Área personal",
      "Bloque Gestión de Aulas",
      "Creación de aulas"
    ],
    "description": "Activa el aula virtual asociada a los grupos docentes cuando la función esté disponible.",
    "tip": "La guía oficial de Moodle Centros confirma la creación/activación de aulas desde Área personal > Bloque Gestión de Aulas > Creación de aulas. Para el curso 2026-2027, cada docente activa las aulas que vaya a utilizar; el rol gestor no puede activarlas masivamente para todo el profesorado.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "activar moodle",
      "crear aula virtual",
      "moodle centros"
    ],
    "related": []
  },
  {
    "id": "moodle-sincronizacion",
    "title": "Consultar la sincronización de grupos de Séneca con Moodle Centros",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Área personal",
      "Bloque Gestión de Aulas",
      "Sincronizar usuarios PASEN"
    ],
    "description": "Comprueba el estado de las aulas virtuales vinculadas a los grupos de Séneca.",
    "tip": "La FAQ oficial de Moodle Centros confirma la opción «Sincronizar usuarios PASEN» en el módulo Gestión de Aulas para usuarios gestores. Esta operación sincroniza alumnado con usuario IdEA activo en Séneca; no es una ruta dentro del menú principal de Séneca.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "sincronizar moodle",
      "grupos moodle",
      "aulas virtuales"
    ],
    "related": []
  },
  {
    "id": "observacion-personal",
    "title": "Registrar una observación de uso personal sobre un alumno",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos/as",
      "Observaciones"
    ],
    "description": "Registra una observación de carácter personal cuando el sistema permita distinguir su ámbito de visibilidad.",
    "tip": "La documentación oficial de iSéneca confirma la creación de observaciones personales para alumnado al que se imparte clase. La visibilidad depende de la modalidad elegida.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "observación privada",
      "nota personal alumno",
      "seguimiento individual"
    ],
    "related": []
  },
  {
    "id": "observacion-equipo",
    "title": "Compartir observaciones con el equipo educativo",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos/as",
      "Observaciones compartidas"
    ],
    "description": "Registra información de seguimiento que pueda consultar el equipo educativo autorizado.",
    "tip": "Contrastada documentalmente: material «Generación de documentos - Séneca para el profesorado» del portal de formación Séneca, que identifica Alumnado > Alumnado > Seguimiento académico > Mis alumnos/as y las observaciones compartidas. El acceso a cada alumno depende de la asignación docente.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "equipo educativo",
      "observación compartida",
      "seguimiento interno"
    ],
    "related": []
  },
  {
    "id": "observacion-familias",
    "title": "Compartir observaciones del alumnado con los tutores legales",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos/as",
      "Observaciones"
    ],
    "description": "Configura o registra observaciones destinadas a los tutores legales, diferenciándolas de las observaciones internas.",
    "tip": "La documentación oficial de iSéneca confirma que las observaciones pueden compartirse con las familias. Debe seleccionarse expresamente el ámbito de difusión.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "observaciones familias",
      "compartir observación",
      "comentario familia"
    ],
    "related": []
  },
  {
    "id": "cuaderno-pruebas",
    "title": "Comunicar fechas de pruebas y trabajos mediante el Cuaderno",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Cuaderno de clase",
      "Actividades evaluables"
    ],
    "description": "Configura la información de una actividad para que sus fechas y datos puedan comunicarse a las familias según los parámetros de publicación.",
    "tip": "La documentación formativa oficial de iSéneca incluye la comunicación de pruebas y trabajos a las familias desde el Cuaderno. La publicación depende de la configuración de cada actividad y de los parámetros de comunicación.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "fecha examen",
      "comunicar trabajo",
      "agenda pruebas"
    ],
    "related": []
  },
  {
    "id": "cuaderno-copiar",
    "title": "Copiar o clonar una actividad evaluable a otros grupos",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Cuaderno de clase",
      "Actividades"
    ],
    "description": "Reutiliza una actividad creada para otro grupo mediante la función de copia disponible.",
    "tip": "Guía Cuaderno de Séneca para Evaluación 25/26: Alumnado > Alumnado > Cuaderno de clase > Actividades; describe la opción «Clonar actividad» y «Clonar actividad al año actual».",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "clonar actividad",
      "copiar actividad",
      "varios grupos"
    ],
    "related": []
  },
  {
    "id": "cuaderno-rubrica",
    "title": "Configurar una actividad evaluable con rúbrica",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Cuaderno de clase",
      "Actividades",
      "Calificación",
      "Rúbrica de criterios"
    ],
    "description": "Configura un sistema de calificación mediante rúbrica cuando esté disponible en la actividad.",
    "tip": "La guía de uso del Cuaderno de Séneca describe la calificación de los criterios de una actividad mediante una rúbrica holística. Se confirma el uso de rúbrica al calificar criterios; no se presupone que todas las actividades o categorías tengan idéntica configuración.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "rúbrica",
      "calificar rúbrica",
      "rúbrica holística"
    ],
    "related": []
  },
  {
    "id": "cuaderno-criterios",
    "title": "Consultar criterios de evaluación vinculados a una actividad",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Cuaderno de clase",
      "Actividades evaluables"
    ],
    "description": "Revisa los criterios de evaluación asociados a una actividad evaluable.",
    "tip": "La formación oficial de Séneca para evaluación competencial confirma la creación de actividades asociadas a competencias específicas y criterios de evaluación.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "criterios actividad",
      "criterios vinculados",
      "evaluación criterios"
    ],
    "related": []
  },
  {
    "id": "cuaderno-vincular-programacion",
    "title": "Vincular la programación didáctica con el Cuaderno de clase",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias LOMLOE",
      "Programaciones didácticas"
    ],
    "description": "Comprueba la conexión entre la programación didáctica y las actividades del Cuaderno.",
    "tip": "La formación oficial de Séneca confirma la elaboración de programaciones didácticas en el módulo de Currículo por Competencias y su relación con el Cuaderno de Clase.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "programación cuaderno",
      "vincular currículo",
      "criterios cuaderno"
    ],
    "related": []
  },
  {
    "id": "cuaderno-vincular-sda",
    "title": "Vincular una Situación de Aprendizaje con actividades del Cuaderno",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias LOMLOE",
      "Situaciones de aprendizaje"
    ],
    "description": "Relaciona una Situación de Aprendizaje con actividades evaluables del Cuaderno cuando la configuración curricular lo permite.",
    "tip": "La formación oficial de Séneca confirma la creación de Situaciones de Aprendizaje y su relación con actividades evaluables del Cuaderno de Clase.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "vincular sda cuaderno",
      "situación aprendizaje actividad",
      "lomloe cuaderno"
    ],
    "related": []
  },
  {
    "id": "tutoria-familia-ipasen",
    "title": "Consultar desde iPasen la información del módulo de tutorías",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "iPasen",
      "Seleccionar alumno/a",
      "Tutoría"
    ],
    "description": "Orienta a las familias sobre la consulta de la información de tutoría disponible en iPasen.",
    "tip": "El manual de iPasen para familias documenta que, al seleccionar al alumno/a y entrar en Tutoría, se muestran los datos del tutor/a y los horarios de atención a las familias. Esta ruta es de consulta familiar.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "tutoría ipasen",
      "familias tutor",
      "información tutoría"
    ],
    "related": []
  },
  {
    "id": "tutoria-relacion",
    "title": "Consultar la relación de tutorías del centro",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Tutoría",
      "Gestión de tutorías"
    ],
    "description": "Consulta la relación de tutorías asignadas en el centro.",
    "tip": "Los tutoriales Séneca para tutores identifican el módulo Gestión de tutorías, incluyendo actas de asistencia y seguimiento del profesorado. Se confirma el módulo general, no una pantalla separada denominada «Relación de tutorías».",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "relación tutorías",
      "tutores grupos",
      "asignación tutor"
    ],
    "related": []
  },
  {
    "id": "tutoria-acta-asistencia",
    "title": "Generar un acta de asistencia de una reunión de tutoría",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Tutoría",
      "Gestión de tutorías",
      "Acta de asistencia"
    ],
    "description": "Genera el acta de asistencia asociada a una reunión de tutoría cuando el módulo esté habilitado.",
    "tip": "Los tutoriales de Séneca para tutores incluyen expresamente «Gestión de tutorías: Generar Acta de Asistencia». iPasen permite a las familias consultar y firmar el acta.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "acta asistencia tutoría",
      "asistentes reunión",
      "acta familias"
    ],
    "related": []
  },
  {
    "id": "tutoria-seguimiento",
    "title": "Realizar el seguimiento de una tutoría",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Tutoría",
      "Gestión de tutorías",
      "Seguimiento"
    ],
    "description": "Registra o consulta actuaciones de seguimiento tutorial disponibles en el módulo.",
    "tip": "Los tutoriales de Séneca para tutores identifican «Gestión de tutorías: Seguimiento del Profesorado».",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "seguimiento tutoría",
      "actuaciones tutor",
      "seguimiento familias"
    ],
    "related": []
  },
  {
    "id": "tutoria-ajustes",
    "title": "Configurar el módulo de gestión de tutorías",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Gestión de tutorías",
      "Ajustes de tutorías"
    ],
    "description": "Configura los parámetros iniciales del módulo de gestión de tutorías para su uso en el centro.",
    "tip": "La documentación formativa de la Junta confirma los ajustes iniciales del módulo de gestión de tutorías y los ajustes de tutorías. Se confirma también la ruta Alumnado > Gestión de tutorías > Ajustes de tutorías en manuales docentes. La configuración de disponibilidad puede variar según el perfil.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "configurar tutorías",
      "ajustes tutoría",
      "módulo tutorías"
    ],
    "related": []
  },
  {
    "id": "justificacion-ipasen",
    "title": "Consultar la justificación de una falta enviada por iPasen",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia",
      "En una fecha"
    ],
    "description": "Localiza y revisa las justificaciones remitidas por los tutores legales desde iPasen.",
    "tip": "La ficha oficial de iSéneca confirma la recepción y confirmación de justificaciones de ausencias enviadas por tutores legales. En la web, el profesorado gestiona las faltas desde Alumnado > Alumnado > Faltas de asistencia.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "justificación ipasen",
      "falta enviada familia",
      "validar justificante"
    ],
    "related": []
  },
  {
    "id": "falta-por-tramo",
    "title": "Registrar una ausencia por tramo horario",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia"
    ],
    "description": "Registra la ausencia en una sesión o tramo horario concreto.",
    "tip": "El manual de usuario del perfil profesorado identifica Alumnado > Alumnado > Faltas de asistencia y el registro de faltas por tramos horarios.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "falta por sesión",
      "ausencia tramo",
      "pasar lista"
    ],
    "related": []
  },
  {
    "id": "falta-retraso",
    "title": "Registrar un retraso del alumnado",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia"
    ],
    "description": "Registra un retraso en el tramo o sesión correspondiente.",
    "tip": "El manual de usuario del perfil profesorado identifica el registro de faltas y retrasos; los retrasos se consignan como tipo R.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "retraso alumno",
      "llegada tarde",
      "retardo"
    ],
    "related": []
  },
  {
    "id": "falta-dia-completo",
    "title": "Registrar una ausencia de día completo",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia",
      "En una fecha"
    ],
    "description": "Registra una ausencia que afecta a la jornada completa, cuando el perfil y la pantalla lo permitan.",
    "tip": "El manual de usuario del perfil profesorado contempla el registro de ausencias a día completo y distingue estas de las faltas por tramos horarios.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "falta día completo",
      "ausencia jornada completa"
    ],
    "related": []
  },
  {
    "id": "falta-comunicacion-previa",
    "title": "Consultar comunicaciones anticipadas de ausencia enviadas por las familias",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia"
    ],
    "description": "Revisa avisos de ausencias comunicadas por las familias antes de la fecha prevista.",
    "tip": "La documentación oficial de iSéneca confirma la consulta de comunicaciones previas de ausencia enviadas por tutores legales.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "aviso ausencia futura",
      "comunicación previa falta",
      "familia avisa"
    ],
    "related": []
  },
  {
    "id": "autorizacion-ipasen-familia",
    "title": "Consultar el proceso de firma de autorizaciones desde iPasen",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "iPasen",
      "Alumnado",
      "Trámites",
      "Autorizaciones / Firma"
    ],
    "description": "Ayuda a localizar la autorización enviada para que los tutores legales puedan consultarla y firmarla desde iPasen.",
    "tip": "El manual de iPasen para familias identifica Alumnado > Trámites > Autorizaciones/Firma y Autorizaciones de recogida. La disponibilidad depende de la actividad y de los trámites habilitados por el centro.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "firmar autorización ipasen",
      "autorizar excursión",
      "firma familia"
    ],
    "related": []
  },
  {
    "id": "autorizacion-gasto",
    "title": "Consultar el control económico asociado a una autorización",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de autorizaciones/firmas"
    ],
    "description": "Consulta el estado de los importes asociados a una autorización cuando se haya configurado un gasto.",
    "tip": "La formación oficial incluye expresamente la gestión económica de las autorizaciones cuando tienen gasto asociado. La consulta se realiza dentro de la autorización; no se acredita un submenú independiente de control económico.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "pago excursión",
      "gasto autorización",
      "control pagos"
    ],
    "related": []
  },
  {
    "id": "autorizacion-listado-alumnos",
    "title": "Generar o consultar el listado de alumnado autorizado para una actividad",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de autorizaciones/firmas"
    ],
    "description": "Comprueba el alumnado autorizado antes de realizar una actividad complementaria o extraescolar.",
    "tip": "La formación oficial incluye el control de firmas y la generación/consulta de listados de alumnado autorizado. No se acredita un submenú separado denominado «Firmas / Listados».",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "listado autorizados",
      "alumnos autorizados",
      "excursión"
    ],
    "related": []
  },
  {
    "id": "autorizacion-firmas-listado",
    "title": "Consultar firmas y autorizaciones pendientes de una actividad",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de autorizaciones/firmas"
    ],
    "description": "Revisa qué tutores legales han firmado una autorización y quiénes siguen pendientes.",
    "tip": "Contrastada documentalmente: recursos Séneca del IES Ponce de León, que identifican Alumnado > Alumnado > Gestión de autorizaciones/firmas y permiten consultar quién ha firmado y quién no, además de exportar los datos. El listado puede variar según la actividad y permisos.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "firmas pendientes",
      "quién ha autorizado",
      "listado firmas"
    ],
    "related": []
  },
  {
    "id": "usuarios-pasen-autologin",
    "title": "Gestionar el procedimiento de autologin de PASEN",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Panel de Control PASEN",
      "Gestión de Usuarios PASEN"
    ],
    "description": "Consulta o gestiona el procedimiento de autologin cuando esté habilitado.",
    "tip": "La formación oficial contempla el procedimiento autologin dentro de la gestión de credenciales PASEN. La ruta original «Autologin» como submenú independiente no queda acreditada; se deja en el módulo general.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "autologin",
      "acceso sin clave",
      "alta pasen"
    ],
    "related": []
  },
  {
    "id": "usuarios-pasen-clave",
    "title": "Generar o reasignar claves de acceso PASEN",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Gestión de Usuarios PASEN",
      "Alumnado",
      "Activar y generar claves"
    ],
    "description": "Gestiona la generación o reasignación de credenciales de acceso a PASEN.",
    "tip": "La formación oficial de Séneca incluye generación manual, autologin y reasignación de claves desde el Panel de Control PASEN. Se corrige la ruta original, que no distinguía las opciones del módulo.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "generar clave pasen",
      "reasignar contraseña",
      "clave familia"
    ],
    "related": []
  },
  {
    "id": "usuarios-pasen-movil",
    "title": "Cargar o actualizar teléfonos móviles para avisos PASEN",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Panel de Control PASEN",
      "Configuración",
      "Carga de móviles/email para avisos"
    ],
    "description": "Revisa y actualiza los teléfonos y correos necesarios para el envío de avisos.",
    "tip": "La formación oficial para perfiles Dirección/gestor PASEN contempla expresamente la carga de móviles y correos para avisos. El nombre exacto de la opción puede variar con la versión.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "cargar móviles",
      "teléfonos avisos",
      "email pasen"
    ],
    "related": []
  },
  {
    "id": "usuarios-pasen-activar",
    "title": "Activar usuarios de PASEN desde el panel de gestión",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Gestión de Usuarios PASEN",
      "Alumnado"
    ],
    "description": "Activa usuarios de PASEN desde el panel correspondiente, según los permisos del perfil gestor.",
    "tip": "El manual de perfil Dirección describe la activación del alumnado desde Gestión de Usuarios PASEN > Alumnado. La disponibilidad depende del perfil y de los permisos de gestión.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "activar pasen",
      "alta usuario pasen",
      "usuarios familias"
    ],
    "related": []
  },
  {
    "id": "mensajes-adjuntar",
    "title": "Adjuntar un archivo a una comunicación de salida",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Mensajes de salida",
      "Nuevo mensaje"
    ],
    "description": "Adjunta documentación a un mensaje antes de seleccionar destinatarios y enviarlo.",
    "tip": "El tutorial de Séneca/iSéneca para comunicaciones documenta la creación de mensajes de salida y la opción «Añadir un documento/adjuntos».",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "adjuntar archivo",
      "enviar pdf",
      "documento mensaje"
    ],
    "related": []
  },
  {
    "id": "mensaje-responder",
    "title": "Responder a un mensaje recibido de una familia",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Mensajes de entrada"
    ],
    "description": "Abre una comunicación recibida y responde manteniendo el hilo cuando la función esté disponible.",
    "tip": "El Manual de Usuario de PASEN para perfil Dirección identifica Utilidades > Comunicaciones > Mensajes de entrada y mensajes de salida. La posibilidad de respuesta depende de la configuración del mensaje.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "responder familia",
      "contestar mensaje",
      "respuesta mensaje"
    ],
    "related": []
  },
  {
    "id": "mensaje-lectura",
    "title": "Consultar el estado de lectura de un mensaje enviado",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Comunicaciones",
      "Mensajes de salida",
      "Lista destinatarios"
    ],
    "description": "Comprueba las confirmaciones de lectura disponibles para una comunicación enviada.",
    "tip": "El manual de usuario PASEN documenta que, desde Mensajes de salida, la opción Lista destinatarios permite consultar qué destinatarios han leído el mensaje. La confirmación depende de que se haya solicitado notificación de lectura.",
    "status": "verified",
    "verifiedAt": "2026-12-18",
    "keywords": [
      "quién ha leído",
      "lectura mensaje",
      "acuse lectura"
    ],
    "related": []
  },
  {
    "id": "mensaje-programado",
    "title": "Programar el envío de un mensaje a familias",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Mensajes de salida",
      "Nuevo mensaje"
    ],
    "description": "Prepara una comunicación y utiliza las opciones de programación si están habilitadas en tu perfil.",
    "tip": "El tutorial de Séneca/iSéneca para comunicaciones documenta Comunicaciones > Mensajes de salida > Nuevo mensaje y el campo «Envío programado».",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "programar mensaje",
      "mensaje futuro",
      "envío programado"
    ],
    "related": []
  },
  {
    "id": "tablón-consulta",
    "title": "Consultar noticias y avisos publicados en el tablón",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Tablón de anuncios"
    ],
    "description": "Consulta las noticias y avisos publicados para los colectivos destinatarios.",
    "tip": "El Manual de Usuario de PASEN para perfil Dirección incluye la sección Tablón de anuncios dentro de Comunicaciones y describe su gestión/publicación.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "ver tablón",
      "avisos publicados",
      "noticias centro"
    ],
    "related": []
  },
  {
    "id": "proponer-noticia",
    "title": "Proponer una noticia para el tablón de anuncios del centro",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Tablón de anuncios"
    ],
    "description": "Prepara una propuesta de noticia para su revisión y publicación por el perfil autorizado.",
    "tip": "La documentación oficial de iSéneca confirma el tablón de anuncios y su consulta. La publicación/propuesta depende de permisos de edición y del perfil del centro; se limita a la función documentada.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "proponer noticia",
      "tablón",
      "anuncio centro"
    ],
    "related": []
  },
  {
    "id": "agenda-festivos",
    "title": "Consultar días festivos y no lectivos del calendario escolar",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Centro",
      "Organización del centro",
      "Calendario y Jornada"
    ],
    "description": "Consulta los días no lectivos y festivos incorporados al calendario del centro.",
    "tip": "Anexo de reorganización de menús de Séneca: Centro > Organización del centro incluye Calendario y Jornada. El manual de rutas desarrolla la jornada escolar y calendario del centro.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "festivos",
      "no lectivos",
      "calendario"
    ],
    "related": []
  },
  {
    "id": "agenda-consultar-eventos",
    "title": "Consultar eventos de agenda por fecha",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Agenda personal"
    ],
    "description": "Localiza reuniones, actividades y eventos registrados en la agenda.",
    "tip": "La ficha oficial de iSéneca confirma la consulta de la agenda personal. Se limita la ruta a agenda personal; no se atribuye una agenda de centro compartida sin evidencia adicional.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "buscar evento",
      "agenda fecha",
      "próximas reuniones"
    ],
    "related": []
  },
  {
    "id": "agenda-crear-evento",
    "title": "Crear un evento en la agenda del centro o personal",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Agenda personal"
    ],
    "description": "Registra un evento con fecha, hora y descripción en la agenda disponible para tu perfil.",
    "tip": "La documentación formativa de iSéneca incluye el módulo Agenda y su uso por el profesorado. La creación de eventos se mantiene dentro de la agenda personal; la agenda de centro requiere permisos específicos.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "crear evento",
      "añadir agenda",
      "reunión agenda"
    ],
    "related": []
  },
  {
    "id": "agenda-compartir-evento",
    "title": "Compartir un evento de agenda con otros usuarios",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Utilidades",
      "Agenda personal"
    ],
    "description": "Comparte un evento de agenda con los destinatarios disponibles en el centro.",
    "tip": "La formación oficial de iSéneca/iPasen incluye el uso de la agenda y la opción de compartir eventos. Se conserva el módulo general, sin asegurar una pantalla interna distinta.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "compartir agenda",
      "evento compartido",
      "invitar reunión"
    ],
    "related": []
  },
  {
    "id": "ise-noticia-direccion",
    "title": "Publicar una noticia en el tablón desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Tablón de anuncios",
      "Alta de noticias (perfil Dirección)"
    ],
    "description": "Permite al perfil Dirección crear noticias para el tablón desde la aplicación.",
    "tip": "La ficha oficial de iSéneca especifica que el perfil Dirección puede dar de alta noticias en el Tablón de anuncios. La opción depende del perfil.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "publicar noticia",
      "tablón dirección",
      "crear anuncio"
    ],
    "related": []
  },
  {
    "id": "ise-consulta-centro",
    "title": "Consultar datos del centro desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Consultas de los datos del centro educativo"
    ],
    "description": "Consulta la información del centro accesible desde la aplicación.",
    "tip": "La ficha oficial de iSéneca incluye expresamente la consulta de los datos del centro educativo. Se conserva como función de la app; el nombre exacto del botón puede variar según la versión.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "datos centro",
      "información centro"
    ],
    "related": []
  },
  {
    "id": "ise-calificar",
    "title": "Calificar una actividad desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Cuaderno de clase",
      "Calificar actividades evaluables"
    ],
    "description": "Introduce una calificación en una actividad evaluable del Cuaderno.",
    "tip": "La ficha oficial de iSéneca confirma actividades evaluables y calificación desde el Cuaderno. La documentación de Séneca para el profesorado confirma que se puede calificar tanto en web como en iSéneca.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "calificar móvil",
      "nota actividad",
      "evaluar actividad"
    ],
    "related": []
  },
  {
    "id": "ise-comentario-diario",
    "title": "Añadir un comentario diario desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Cuaderno de clase",
      "Actividades evaluables",
      "Comentario diario"
    ],
    "description": "Añade un comentario diario asociado al seguimiento del alumno.",
    "tip": "La ficha oficial de iSéneca enumera las actividades evaluables de tipo comentario diario.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "comentario diario",
      "observación diaria",
      "nota diaria"
    ],
    "related": []
  },
  {
    "id": "ise-check",
    "title": "Registrar una actividad evaluable tipo check desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Cuaderno de clase",
      "Actividades evaluables",
      "Check"
    ],
    "description": "Marca el estado de una actividad configurada con sistema tipo check.",
    "tip": "La ficha oficial de iSéneca enumera las actividades evaluables de tipo check.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "check",
      "lista control",
      "actividad check"
    ],
    "related": []
  },
  {
    "id": "ise-actividad-negativa",
    "title": "Registrar una actividad evaluable negativa desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Cuaderno de clase",
      "Actividades evaluables",
      "Negativa"
    ],
    "description": "Registra una valoración negativa cuando proceda según los parámetros del Cuaderno.",
    "tip": "La ficha oficial de iSéneca enumera las actividades evaluables de tipo negativo.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "negativo",
      "actividad negativa",
      "incidencia cuaderno"
    ],
    "related": []
  },
  {
    "id": "ise-actividad-positiva",
    "title": "Registrar una actividad evaluable positiva desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Cuaderno de clase",
      "Actividades evaluables",
      "Positiva"
    ],
    "description": "Registra una actividad de valoración positiva en el seguimiento del alumnado.",
    "tip": "La ficha oficial de iSéneca enumera las actividades evaluables de tipo positivo.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "positivo",
      "actividad positiva",
      "refuerzo positivo"
    ],
    "related": []
  },
  {
    "id": "ise-parametros-cuaderno",
    "title": "Consultar y ajustar parámetros del Cuaderno en iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Cuaderno de clase",
      "Parámetros"
    ],
    "description": "Accede a los parámetros del Cuaderno integrados en la aplicación móvil.",
    "tip": "La ficha oficial de iSéneca confirma que los parámetros del Cuaderno están integrados en la app.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "parámetros cuaderno",
      "configurar cuaderno móvil"
    ],
    "related": []
  },
  {
    "id": "ise-nota-cuaderno",
    "title": "Trasladar la nota propuesta del Cuaderno desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Cuaderno de clase",
      "Traslado de la nota propuesta"
    ],
    "description": "Utiliza la función de traslado de la nota propuesta por el Cuaderno a la evaluación, si está habilitada para el grupo.",
    "tip": "La ficha oficial de iSéneca confirma el traslado automático de la nota propuesta del Cuaderno a la evaluación trimestral.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "trasladar nota",
      "nota cuaderno",
      "evaluación móvil"
    ],
    "related": []
  },
  {
    "id": "ise-mis-datos",
    "title": "Consultar Mis datos desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Configuración de usuario",
      "Mis datos"
    ],
    "description": "Consulta los datos de usuario disponibles en la aplicación móvil.",
    "tip": "La ficha oficial de iSéneca confirma el acceso a «Mis datos» con la información relevante del usuario.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "mis datos",
      "datos usuario",
      "perfil"
    ],
    "related": []
  },
  {
    "id": "ise-pin",
    "title": "Configurar protección de acceso de iSéneca mediante PIN o biometría",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Configuración de usuario",
      "Protección de acceso"
    ],
    "description": "Configura el bloqueo local de la aplicación mediante PIN o autenticación biométrica, si el dispositivo lo admite.",
    "tip": "La ficha oficial de iSéneca confirma la protección de la aplicación mediante PIN/huella.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "pin iséneca",
      "huella",
      "face id",
      "bloqueo app"
    ],
    "related": []
  },
  {
    "id": "ise-foto-alumno",
    "title": "Actualizar la fotografía del alumnado desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Alumnado",
      "Ficha del alumno"
    ],
    "description": "Permite incorporar o actualizar la fotografía del alumno cuando el perfil y permisos lo permiten.",
    "tip": "La ficha oficial de iSéneca confirma la subida de la fotografía del alumnado a su ficha.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "foto alumno",
      "fotografía",
      "imagen ficha"
    ],
    "related": []
  },
  {
    "id": "ise-noticias",
    "title": "Consultar noticias del Portal Séneca desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Comunicaciones y PASEN",
      "Noticias"
    ],
    "description": "Accede a las noticias informativas del Portal Séneca disponibles en la app.",
    "tip": "La ficha oficial de iSéneca confirma la consulta de noticias del Portal Séneca.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "noticias",
      "portal séneca",
      "novedades"
    ],
    "related": []
  },
  {
    "id": "ise-tablon",
    "title": "Consultar el tablón de anuncios desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Comunicaciones y PASEN",
      "Tablón de anuncios"
    ],
    "description": "Consulta los anuncios publicados para la comunidad educativa.",
    "tip": "La ficha oficial de iSéneca confirma la consulta del tablón de anuncios.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "tablón",
      "anuncios",
      "avisos centro"
    ],
    "related": []
  },
  {
    "id": "ise-agenda",
    "title": "Consultar la agenda del profesorado en iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Agenda personal"
    ],
    "description": "Consulta los eventos y anotaciones de agenda disponibles.",
    "tip": "La ficha oficial de iSéneca confirma el acceso a la agenda personal del profesorado.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "agenda",
      "eventos",
      "reuniones"
    ],
    "related": []
  },
  {
    "id": "ise-calendario",
    "title": "Consultar el calendario escolar desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Centro",
      "Calendario escolar"
    ],
    "description": "Visualiza el calendario escolar disponible en la aplicación móvil.",
    "tip": "La ficha oficial de iSéneca confirma la consulta del calendario escolar oficial.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "calendario escolar",
      "festivos",
      "días no lectivos"
    ],
    "related": []
  },
  {
    "id": "ise-historico-ausencias",
    "title": "Consultar el histórico de ausencias del alumnado en iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Alumnado",
      "Ficha del alumno",
      "Ausencias"
    ],
    "description": "Consulta el histórico de ausencias del alumno en el periodo disponible.",
    "tip": "La ficha oficial de iSéneca confirma la consulta del histórico de ausencias del alumnado en el trimestre.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "histórico faltas",
      "faltas trimestre",
      "ausencias anteriores"
    ],
    "related": []
  },
  {
    "id": "ise-ausencias-dia",
    "title": "Consultar las ausencias del día de un alumno en iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Alumnado",
      "Ficha del alumno",
      "Ausencias"
    ],
    "description": "Consulta las ausencias registradas durante la jornada.",
    "tip": "La ficha oficial de iSéneca confirma la consulta de ausencias del día del alumnado.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "faltas hoy",
      "ausencias del día",
      "quién ha faltado"
    ],
    "related": []
  },
  {
    "id": "ise-contactos",
    "title": "Consultar contactos de tutores legales desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Alumnado",
      "Ficha del alumno",
      "Contactos"
    ],
    "description": "Consulta los datos de contacto de los tutores legales asociados al alumno.",
    "tip": "La ficha oficial de iSéneca confirma la consulta de los datos de contacto de los tutores legales.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "telefono familia",
      "contacto padres",
      "tutores legales"
    ],
    "related": []
  },
  {
    "id": "ise-ficha",
    "title": "Consultar la ficha de un alumno desde iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Alumnado",
      "Ficha del alumno"
    ],
    "description": "Abre la ficha del alumno para consultar sus datos disponibles según permisos.",
    "tip": "La ficha oficial de iSéneca confirma la consulta de la ficha del alumno.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "ficha alumno",
      "datos alumno",
      "contactos"
    ],
    "related": []
  },
  {
    "id": "ise-grupos",
    "title": "Consultar los grupos asignados en iSéneca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "iSéneca",
      "Alumnado",
      "Mis alumnos y alumnas"
    ],
    "description": "Consulta los grupos y alumnado asociados a tu horario docente.",
    "tip": "La ficha oficial de iSéneca confirma la consulta del alumnado asignado al profesorado a partir de sus tramos horarios.",
    "status": "verified",
    "verifiedAt": "2026-12-17",
    "keywords": [
      "grupos",
      "clases",
      "alumnos asignados",
      "mis grupos"
    ],
    "related": []
  },
  {
    "id": "tde-designar-coordinacion-steam40",
    "title": "Designar la Coordinación TDE y la Coordinación STEAM 4.0 (Código Escuela 4.0)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Participación de oficio",
      "TDE (Plan de Actuación Digital – Código Escuela 4.0)",
      "Coord. TDE / Coord. STEAM 4.0"
    ],
    "description": "Designar a los docentes del claustro responsables de la Coordinación TDE y de la Coordinación STEAM 4.0 en centros de Infantil (2.º ciclo), Primaria y ESO.",
    "tip": "Ruta confirmada en el portal oficial eAprendizaje (Resolución de 1 de agosto de 2025 del PCT Código Escuela 4.0). Recuerda asignar también el perfil correspondiente en Personal > Personal del centro > Asignación de perfiles.",
    "keywords": [
      "coordinacion tde",
      "coordinador steam 4.0",
      "codigo escuela 4.0",
      "designar coordinador tde",
      "nombrar coordinador steam",
      "transformacion digital educativa",
      "robotica",
      "pensamiento computacional"
    ],
    "related": [
      "tde-inscribir-profesorado",
      "tde-proyecto-steam40",
      "programas-asignar-perfil-coordinacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "tde-inscribir-profesorado",
    "title": "Inscribir al profesorado participante en TDE y Proyecto STEAM 4.0",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Participación de oficio",
      "TDE (Plan de Actuación Digital – Código Escuela 4.0)",
      "Profesorado participante",
      "Añadir"
    ],
    "description": "Dar de alta a los miembros del claustro que participan en el proceso de Transformación Digital Educativa y en las tareas del Proyecto STEAM 4.0 del centro.",
    "tip": "Ruta confirmada en eAprendizaje. En el desplegable elige Sector al que pertenece el participante: Profesorado y pulsa Añadir. No se certifica participación por periodos inferiores a seis meses.",
    "keywords": [
      "inscribir profesorado tde",
      "profesorado participante tde",
      "participantes steam 4.0",
      "equipo tde",
      "alta docentes transformacion digital",
      "codigo escuela 4.0"
    ],
    "related": [
      "tde-designar-coordinacion-steam40",
      "pad-seguimiento",
      "programas-descargar-certificacion-individual"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "tde-rubrica-autodiagnostico",
    "title": "Cumplimentar la Rúbrica TDE y consultar el autodiagnóstico de competencia digital",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Participación de oficio",
      "TDE (Plan de Actuación Digital – Código Escuela 4.0)",
      "Rúbrica TDE"
    ],
    "description": "Realizar la autoevaluación de la competencia digital del centro conforme al Marco #DigCompOrg para detectar áreas de mejora e integrarlas en el Plan de Actuación Digital.",
    "tip": "Ruta confirmada en la guía oficial eAprendizaje y EDEA. Se cumplimenta conjuntamente entre Dirección, Coordinación TDE y Coordinación STEAM 4.0 tomando como base el Informe de Centro CDD.",
    "keywords": [
      "rubrica tde",
      "autodiagnostico competencia digital",
      "digcomporg",
      "test cdd centro",
      "autoevaluacion tde",
      "plan de actuacion digital"
    ],
    "related": [
      "pad-seguimiento",
      "tde-proyecto-steam40",
      "consultar-cdd"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "tde-proyecto-steam40",
    "title": "Elaborar y registrar evidencias trimestrales del Proyecto STEAM 4.0",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Participación de oficio",
      "TDE (Plan de Actuación Digital – Código Escuela 4.0)",
      "Proyecto STEAM 4.0"
    ],
    "description": "Crear el plan de trabajo del Proyecto STEAM 4.0 (robótica, programación, pensamiento computacional e IA) y subir cada trimestre las evidencias de actividades o Situaciones de Aprendizaje.",
    "tip": "Ruta confirmada en el portal eAprendizaje (PCT Código Escuela 4.0). Comprende dos fases: integración en el PAD e integración en los procesos de enseñanza y aprendizaje.",
    "keywords": [
      "proyecto steam 4.0",
      "seguimiento steam",
      "evidencias steam",
      "codigo escuela 4.0",
      "robotica educativa",
      "programacion",
      "inteligencia artificial"
    ],
    "related": [
      "tde-justificacion-steam40",
      "tde-designar-coordinacion-steam40",
      "pad-seguimiento"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "tde-justificacion-steam40",
    "title": "Grabar el informe mensual y validar el trimestral de Coordinación STEAM 4.0",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Participación de oficio",
      "TDE (Plan de Actuación Digital – Código Escuela 4.0)",
      "Justificación de tareas STEAM 4.0 (mensual y trimestral)"
    ],
    "description": "Registrar durante la primera semana de cada mes las tareas realizadas por la Coordinación STEAM 4.0 para que Dirección valide y firme el informe trimestral generado automáticamente.",
    "tip": "Ruta confirmada en el portal oficial eAprendizaje. El informe del mes de junio se puede justificar durante la última semana del propio mes de junio.",
    "keywords": [
      "justificacion tareas steam 4.0",
      "informe mensual steam",
      "informe trimestral steam",
      "validar tareas steam",
      "horas coordinacion steam",
      "codigo escuela 4.0"
    ],
    "related": [
      "tde-proyecto-steam40",
      "tde-compdigedu",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "tde-prestamo-dispositivos",
    "title": "Gestionar Chromebooks y préstamos de dispositivos TDE al alumnado vulnerable",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Equipamiento",
      "Gestión de dispositivos TDE"
    ],
    "description": "Consultar los dispositivos de dotación TDE (Chromebooks, portátiles o tabletas), asignarlos en régimen de préstamo al alumnado vulnerable y generar el documento oficial de préstamo.",
    "tip": "Ruta confirmada en las FAQ oficiales de GSuite en eAprendizaje. Los Chromebooks de dotación aparecen automáticamente en el inventario del centro; desde esta pantalla se genera el compromiso de préstamo por alumno.",
    "keywords": [
      "gestion dispositivos tde",
      "prestamo chromebooks",
      "portatiles alumnado vulnerable",
      "brecha digital",
      "documento prestamo ordenador",
      "equipamiento tde"
    ],
    "related": [
      "conciliacion-inventario",
      "gestion-economica-adi-ecodigedu"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gsuite-crear-classroom-seneca",
    "title": "Crear aulas de Google Classroom desde Séneca con el alumnado ya enrolado",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Seguimiento Académico",
      "Mis Alumnos y Alumnas",
      "Seleccionar grupo",
      "Icono G (Crear aulas Classroom)"
    ],
    "description": "Crear automáticamente aulas en Google Classroom vinculadas a tus grupos de Séneca con el alumnado ya incorporado en cada clase.",
    "tip": "Ruta confirmada en el portal oficial eAprendizaje («Crear grupos y Aulas Classroom desde Séneca»). Es necesario tener cuenta @g.educaand.es activa y el horario grabado en Séneca.",
    "keywords": [
      "crear classroom desde seneca",
      "google classroom",
      "aulas classroom",
      "icono g seneca",
      "enrolar alumnos classroom",
      "g.educaand.es"
    ],
    "related": [
      "correo-educaand",
      "gsuite-grupos-correo",
      "grupos-alumnos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gsuite-cuentas-centro",
    "title": "Crear la cuenta principal y cuentas secundarias del centro en Google Workspace",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Plataforma Virtual Aprendizaje",
      "Cuentas Corporativas"
    ],
    "description": "Dar de alta la cuenta oficial del centro (cod_centro@g.educaand.es) y cuentas secundarias (secretaría, departamentos, biblioteca), actualizar contraseñas o suspender cuentas.",
    "tip": "Ruta confirmada en la guía oficial eAprendizaje («Cuentas corporativas para G Suite»). Disponible exclusivamente para Dirección y personas administradoras de Google Workspace.",
    "keywords": [
      "cuenta centro g.educaand.es",
      "cuentas secundarias google",
      "correo secretaria educaand",
      "crear correo departamento",
      "cuentas corporativas gsuite",
      "suspender cuenta google"
    ],
    "related": [
      "gsuite-grupos-correo",
      "gsuite-cambiar-administradores",
      "correo-educaand"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gsuite-grupos-correo",
    "title": "Crear y eliminar grupos de correo corporativo en Google Workspace (@g.educaand.es)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Plataforma Virtual Aprendizaje",
      "Admin GSuite",
      "Grupos"
    ],
    "description": "Crear o eliminar listas y grupos personalizados de correo del centro (por ejemplo, ciclos, departamentos o formación) dentro del dominio educativo @g.educaand.es.",
    "tip": "Ruta confirmada en la guía oficial eAprendizaje y en la Guía g.educaand.es de EDEA. Los cuatro grupos generales (admin, alumnado, profesorado y PAS) se crean y sincronizan automáticamente.",
    "keywords": [
      "grupos gsuite",
      "grupos google workspace",
      "admin gsuite",
      "lista correo departamento",
      "crear grupo educaand",
      "google groups centro"
    ],
    "related": [
      "gsuite-cuentas-centro",
      "gsuite-cambiar-administradores",
      "gsuite-servicios-adicionales-centro"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gsuite-cambiar-administradores",
    "title": "Activar plataformas virtuales o cambiar personas administradoras de Google / Microsoft 365",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Utilidades",
      "Plat. Virtual Aprendizaje"
    ],
    "description": "Solicitar la activación de Google Workspace, Microsoft 365 o Moodle Centros para el centro y designar o cambiar a los docentes con rol administrador de la plataforma.",
    "tip": "Ruta confirmada en las FAQ oficiales de GSuite y Microsoft 365 en eAprendizaje. Los cambios de personas administradoras surten efecto al día siguiente tras la sincronización nocturna.",
    "keywords": [
      "cambiar administrador google workspace",
      "administrador gsuite",
      "activar microsoft 365 centro",
      "activar gsuite centro",
      "plataforma virtual aprendizaje",
      "activar moodle centros"
    ],
    "related": [
      "gsuite-cuentas-centro",
      "microsoft365-activar-cuenta",
      "moodle-activar-aula"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gsuite-servicios-adicionales-docente",
    "title": "Habilitar servicios adicionales de Google (YouTube, Earth, Maps) en tu cuenta docente",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Configuración del usuario",
      "Cuentas corporativas",
      "Cuenta GSuite",
      "Habilitación de servicios adicionales"
    ],
    "description": "Activar servicios adicionales de Google como YouTube, Google Earth, Blogger o Maps en tu cuenta personal corporativa @g.educaand.es.",
    "tip": "Ruta confirmada en la documentación oficial de eAprendizaje sobre Google Workspace Educativo. Cada docente gestiona sus servicios adicionales directamente desde su perfil en Séneca.",
    "keywords": [
      "habilitar youtube educaand",
      "servicios adicionales gsuite",
      "activar google maps educaand",
      "google earth cuenta docente",
      "cuenta gsuite servicios",
      "youtube bloqueado g.educaand.es"
    ],
    "related": [
      "correo-educaand",
      "gsuite-servicios-adicionales-centro",
      "microsoft365-activar-cuenta"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gsuite-servicios-adicionales-centro",
    "title": "Habilitar servicios adicionales de Google Workspace para el alumnado y profesorado del centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Plataformas Virtual Aprendizaje",
      "Admin G Suite",
      "Habilitación de Servicios"
    ],
    "description": "Permitir o restringir el uso de servicios adicionales de Google Workspace (como YouTube o Earth) para las unidades organizativas del centro educativo.",
    "tip": "Ruta confirmada en la documentación oficial de eAprendizaje. Esta gestión no se realiza desde la consola de Google Admin sino desde el panel Admin G Suite integrado en Séneca.",
    "keywords": [
      "habilitar servicios alumnado gsuite",
      "youtube alumnos educaand",
      "admin gsuite servicios",
      "activar aplicaciones google centro",
      "permisos google workspace"
    ],
    "related": [
      "gsuite-servicios-adicionales-docente",
      "gsuite-grupos-correo",
      "gsuite-cambiar-administradores"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "microsoft365-activar-cuenta",
    "title": "Activar tu cuenta educativa personal de Microsoft 365 (@m.educaand.es)",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Cuentas corporativas",
      "Cuenta Office 365"
    ],
    "description": "Solicitar y activar tu cuenta educativa personal de Microsoft 365 (IdEA@m.educaand.es) para acceder gratis a Word, Excel, PowerPoint, OneDrive, Teams, OneNote y Forms online.",
    "tip": "Ruta confirmada en la guía oficial eAprendizaje («Activación de cuenta educativa personal de Microsoft 365 desde Séneca»). Disponible aunque tu centro use Google Workspace; se inicia sesión en office.com con IdEA@m.educaand.es.",
    "keywords": [
      "activar microsoft 365",
      "cuenta office 365",
      "m.educaand.es",
      "word excel powerpoint gratis docente",
      "onedrive teams junta andalucia",
      "correo microsoft educaand"
    ],
    "related": [
      "correo-educaand",
      "gsuite-cambiar-administradores",
      "datos-personales"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-exportar-notas-seneca",
    "title": "Exportar calificaciones del calificador de Moodle Centros a Séneca",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Curso",
      "Calificaciones",
      "Exportar",
      "Exportación Séneca"
    ],
    "description": "Generar el archivo o sincronización de calificaciones desde el libro de calificaciones de Moodle Centros para volcarlas en el Cuaderno o en la evaluación de Séneca.",
    "tip": "Procedimiento recogido en la Guía Básica oficial de Moodle Centros Rol Docente (EDEA, apdo. 6.13) y en el Manual de sincronización de notas a Séneca. El alumnado debe estar matriculado en Séneca en la materia correspondiente.",
    "keywords": [
      "exportar notas moodle a seneca",
      "exportacion seneca moodle",
      "sincronizar calificaciones moodle",
      "pasar notas moodle cuaderno",
      "calificador moodle centros"
    ],
    "related": [
      "moodle-activar-aula",
      "poner-notas",
      "cuaderno-trasladar-notas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-revisar-enrolamiento",
    "title": "Comprobar enrolamiento y visibilidad de aulas de un alumno en Moodle Centros",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Punto de encuentro",
      "Participantes",
      "Perfil del alumno/a"
    ],
    "description": "Verificar si un alumno recién matriculado en Séneca ya está sincronizado en Moodle Centros y comprobar qué aulas tiene visibles u ocultas (en gris).",
    "tip": "Procedimiento confirmado en la Guía Básica oficial de Moodle Centros (EDEA, apdo. 5 y 6). Las matrículas nuevas tardan 24 h en sincronizar (las familias pueden adelantarlo desde iPasen > Credenciales). Si un aula aparece en gris, está oculta en Configuración del curso.",
    "keywords": [
      "alumno no aparece en moodle",
      "enrolamiento moodle centros",
      "punto de encuentro moodle",
      "curso oculto gris moodle",
      "sincronizacion matricula moodle",
      "suspender alumno moodle"
    ],
    "related": [
      "moodle-sincronizacion",
      "moodle-activar-aula",
      "credenciales-pasen"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-convenios-ffeoe",
    "title": "Cumplimentar y gestionar convenios de colaboración de Formación en Empresa (FFEOE)",
    "category": "FP y Empresa",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "FCT, FP Dual, FE y movilidad",
      "Formación en empresa",
      "Convenios de colaboración"
    ],
    "description": "Crear, editar y tramitar los convenios de colaboración con empresas u organismos equiparados para el desarrollo de la nueva Fase de Formación en Empresa u Organismo Equiparado (FFEOE).",
    "tip": "Ruta confirmada en el Manual oficial de Convenios y Adendas FFEOE (25/02/2025) y portal FP Andaluza. Los planes de formación iniciales deben estar en estado «finalizado» (no borrador) para poder crear el convenio.",
    "keywords": [
      "convenios ffeoe",
      "formacion en empresa convenio",
      "convenio colaboracion fp",
      "empresas colaboradoras fp",
      "nueva fp dual convenios",
      "organismo equiparado"
    ],
    "related": [
      "fp-formacion-empresa",
      "fp-adenda-convenio-ffeoe",
      "secretaria-virtual-firma-convenio-empresa"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-adenda-convenio-ffeoe",
    "title": "Generar y firmar una adenda de modificación o rescisión de convenio FFEOE",
    "category": "FP y Empresa",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "FCT, FP Dual, FE y movilidad",
      "Formación en empresa",
      "Adenda del convenio de colaboración"
    ],
    "phases": [
      {
        "title": "Paso 1 · Aplicar primero el cambio en el convenio en Séneca",
        "path": [
          "Alumnado",
          "FCT, FP Dual, FE y movilidad",
          "Formación en empresa",
          "Convenios de colaboración"
        ],
        "note": "Modifica primero el calendario, beca, tutor laboral o elimina los días sobrantes y alumnado afectado; si no se borran los días sobrantes del calendario, Séneca impedirá generar la adenda."
      },
      {
        "title": "Paso 2 · Generar la adenda para firma digital",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Alumnado",
          "FCT, FP Dual, FE y movilidad",
          "Formación en empresa",
          "Adenda del convenio de colaboración"
        ],
        "note": "Selecciona el convenio modificado y genera el documento; viajará a la Bandeja de firmas de Dirección."
      },
      {
        "title": "Paso 3 · Firma de Dirección y envío a la empresa por Secretaría Virtual",
        "path": [
          "Utilidades",
          "Bandeja de firmas"
        ],
        "note": "Tras la firma de Dirección (certificado digital o DIPA), el documento pasa a Secretaría Virtual para la firma de la empresa. Una vez firmado por ambas partes se consulta en «Documentos firmados digitalmente»."
      }
    ],
    "description": "Tramitar la adenda oficial necesaria para modificar calendario, importe de beca, tutor de empresa, dar de baja a un alumno o rescindir un convenio FFEOE ya firmado por ambas partes.",
    "tip": "Ruta confirmada en el Manual oficial de Adendas Convenios FFEOE (2025). Si el convenio solo lo firmó el centro y aún no la empresa, no se hace adenda: se elimina y se vuelve a generar.",
    "keywords": [
      "adenda convenio ffeoe",
      "rescindir convenio fp",
      "modificar convenio empresa",
      "eliminar alumno convenio fp",
      "cambiar calendario ffeoe",
      "anexo modificacion convenio"
    ],
    "related": [
      "fp-convenios-ffeoe",
      "secretaria-virtual-firma-convenio-empresa",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-registro-actividad-ffeoe",
    "title": "Registrar y consultar el seguimiento diario del alumnado en Formación en Empresa (FFEOE)",
    "category": "FP y Empresa",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Formación en empresa",
      "Seguimiento del alumnado",
      "Registro de actividad"
    ],
    "description": "Acceder al registro oficial de seguimiento y actividades desarrolladas por el alumnado durante su estancia en la empresa u organismo equiparado.",
    "tip": "Ruta confirmada en el Documento oficial de Preguntas Frecuentes sobre Normativa de FP en Andalucía (Dirección General de FP, 23/03/2026).",
    "keywords": [
      "registro actividad ffeoe",
      "seguimiento alumnado empresa",
      "diario practicas fp",
      "seguimiento formacion en empresa",
      "actividades formativas empresa",
      "valoracion tutor empresa"
    ],
    "related": [
      "fp-formacion-empresa",
      "fp-convenios-ffeoe",
      "fp-curriculo-competencias"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-documento-proyecto-dual",
    "title": "Generar y firmar digitalmente el documento oficial de un proyecto de FP Dual",
    "category": "FP y Empresa",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "FP Dual y FCT",
      "FP Dual",
      "Relación de proyectos"
    ],
    "description": "Generar el documento oficial del proyecto de FP Dual tras validarlo y proceder a su firma digital y presentación adjuntando la documentación preceptiva.",
    "tip": "Ruta confirmada en la Guía oficial para presentar proyectos de FP Dual en Séneca. Elige año académico, etapa, modalidad y firmante (Director/a); luego firma con certificado digital o DIPA en Documentos solicitados.",
    "keywords": [
      "generar documento fp dual",
      "firmar proyecto fp dual",
      "presentar fp dual",
      "relacion proyectos fp dual",
      "solicitud proyecto dual"
    ],
    "related": [
      "fp-dual-proyectos",
      "documentos-solicitados",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-movilidad-alumnado",
    "title": "Solicitar Movilidades de alumnado de Formación Profesional dentro y fuera de España",
    "category": "FP y Empresa",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Formación Profesional",
      "Solicitados",
      "Añadir convocatoria",
      "Movilidades de alumnado de Formación Profesional dentro y fuera de España"
    ],
    "phases": [
      {
        "title": "Paso 1 · Crear la solicitud y adjuntar Anexos I a VI en PDF",
        "path": [
          "Centro",
          "Planes y Programas Educativos",
          "Formación Profesional",
          "Solicitados",
          "Añadir convocatoria"
        ],
        "note": "Cumplimenta datos del proyecto, docente coordinador, acompañantes y alumnado, y sube los anexos obligatorios en PDF (si hay varios anexos III, unifícalos en un solo PDF)."
      },
      {
        "title": "Paso 2 · Generar la solicitud para firma electrónica",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Centro",
          "Planes y Programas Educativos",
          "Documentos de solicitud para firma electrónica"
        ],
        "note": "Genera el documento oficial desde el perfil Dirección."
      },
      {
        "title": "Paso 3 · Firmar digitalmente para finalizar la presentación",
        "path": [
          "Utilidades",
          "Documentos solicitados"
        ],
        "note": "Pulsa sobre la solicitud y firma con certificado digital o DIPA (o envíala a la Bandeja de firmas)."
      }
    ],
    "description": "Cumplimentar, adjuntar anexos y presentar con firma digital una convocatoria de estancias y movilidades de alumnado de Formación Profesional.",
    "tip": "Ruta confirmada en la Guía oficial de presentación de Movilidades del alumnado de FP (Dirección General de FP). Todos los anexos PDF son obligatorios para poder generar la solicitud.",
    "keywords": [
      "movilidad alumnado fp",
      "estancias fp españa extranjero",
      "erasmus fp convocatoria",
      "solicitar movilidad fp",
      "planes programas formacion profesional"
    ],
    "related": [
      "fp-proyectos-digitalizacion",
      "programas-solicitud-firma-electronica",
      "documentos-solicitados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-proyectos-digitalizacion",
    "title": "Solicitar Proyectos Colaborativos de Digitalización Aplicada y Transferencia en FP",
    "category": "FP y Empresa",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Formación Profesional",
      "Solicitados",
      "Añadir",
      "Proyectos colaborativos de digitalización aplicada y transferencia del conocimiento"
    ],
    "description": "Presentar proyectos colaborativos de digitalización aplicada, transferencia del conocimiento o emprendimiento para alumnado de Grados D de Formación Profesional.",
    "tip": "Ruta confirmada en la Guía oficial 2026/2027 de la Dirección General de FP. Recuerda añadir todos los centros participantes y presupuestos antes de generar la solicitud en Documentos que se pueden pedir.",
    "keywords": [
      "proyectos colaborativos digitalizacion fp",
      "transferencia conocimiento fp",
      "emprendimiento fp convocatoria",
      "grados d proyectos fp",
      "solicitar proyecto fp seneca"
    ],
    "related": [
      "fp-movilidad-alumnado",
      "programas-solicitud-firma-electronica",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "fp-comunicacion-oferta-modular-privados",
    "title": "Presentar la comunicación inicial de enseñanzas de FP en centros privados (Oferta Modular)",
    "category": "FP y Empresa",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Autorización de Oferta Modular",
      "Añadir"
    ],
    "description": "Cumplimentar y presentar en Séneca la comunicación inicial de inicio de curso de enseñanzas de Grados D y E de FP en centros privados no sostenidos con fondos públicos.",
    "tip": "Ruta confirmada en la Circular informativa oficial de la DGFP de 17/07/2026 (art. 38 del Decreto 147/2025 y art. 63.3 de la Orden de 11 de febrero de 2026).",
    "keywords": [
      "autorizacion oferta modular",
      "comunicacion inicial fp centros privados",
      "fp privado seneca",
      "decreto 147/2025",
      "grados d y e fp"
    ],
    "related": [
      "fp-convenios-ffeoe",
      "fp-dual-proyectos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "secretaria-virtual-firma-convenio-empresa",
    "title": "Firmar electrónicamente un convenio o adenda de Formación en Empresa (Secretaría Virtual)",
    "category": "FP y Empresa",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Secretaría Virtual de los Centros Educativos",
      "Firma convenio de formación en empresas"
    ],
    "description": "Canal oficial de la Secretaría Virtual donde la empresa u organismo equiparado accede con Certificado Digital o Cl@ve para firmar electrónicamente el convenio o adenda FFEOE previamente firmado por la Dirección en Séneca.",
    "tip": "Trámite oficial de Secretaría Virtual (accesoTramite/429) documentado en el Manual de Adendas Convenios FFEOE 2025. Tras firmarlo la empresa, el PDF final aparece automáticamente en Séneca.",
    "keywords": [
      "firma convenio empresa secretaria virtual",
      "como firma la empresa convenio fp",
      "firma adenda empresa",
      "secretaria virtual ffeoe",
      "enlace firma convenio empresa"
    ],
    "related": [
      "fp-convenios-ffeoe",
      "fp-adenda-convenio-ffeoe"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "bilingue-validar-alumnado",
    "title": "Comprobar y validar el listado de alumnado bilingüe antes de certificar",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Plurilingüismo",
      "Alumnado bilingüe"
    ],
    "description": "Revisar que todo el alumnado participante en enseñanza bilingüe o plurilingüe aparece correctamente vinculado antes de emitir sus certificados de final de etapa.",
    "tip": "Ruta confirmada en la Guía de cierre de curso 2025/2026 para Centros Bilingües (Servicio de Programas Educativos Internacionales). El listado depende de la marca «docencia bilingüe» en el horario regular del profesorado (los cambios se reflejan al día siguiente).",
    "keywords": [
      "alumnado bilingue",
      "plurilinguismo seneca",
      "validar alumnos bilingues",
      "comprobar listado bilingue",
      "anl docencia bilingue"
    ],
    "related": [
      "bilingue-certificado-alumnado",
      "bilingue-memoria-anual",
      "bilingue-certificar-profesorado"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "bilingue-certificado-alumnado",
    "title": "Generar el Certificado de enseñanzas cursadas en centros bilingües para el alumnado",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Certificados",
      "Certificado de enseñanzas cursadas en centros bilingües"
    ],
    "description": "Emitir al finalizar la etapa el certificado oficial que acredita los cursos realizados por el alumnado en el programa de enseñanza bilingüe o plurilingüe.",
    "tip": "Ruta confirmada en la Guía de cierre de curso 2025/2026 para Centros Bilingües. Solo aparecen los cursos en los que el alumnado constó grabado como participante en enseñanza bilingüe.",
    "keywords": [
      "certificado bilingue alumno",
      "certificado enseñanzas bilingues",
      "acreditar bilinguismo alumnado",
      "diploma bilingue 6 primaria eso bachillerato",
      "certificados matriculacion"
    ],
    "related": [
      "bilingue-validar-alumnado",
      "bilingue-memoria-anual",
      "historial-academico-6ep"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "bilingue-memoria-anual",
    "title": "Cumplimentar la Memoria Anual de Enseñanza Bilingüe o Plurilingüe",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Programas Internacionales",
      "Seleccionar programa bilingüe",
      "Memorias anuales",
      "Memoria final"
    ],
    "description": "Rellenar y grabar entre el 1 y el 30 de junio la Memoria Final obligatoria del programa bilingüe o plurilingüe del centro.",
    "tip": "Ruta confirmada en la Guía de cierre de curso 2025/2026 y Cronograma 2026-2027 para Centros Bilingües. Cumplimentar esta memoria es requisito imprescindible para poder certificar al profesorado.",
    "keywords": [
      "memoria bilinguismo",
      "memoria anual centro bilingue",
      "programas internacionales memoria",
      "coordinacion bilingue memoria final",
      "plurilinguismo junio"
    ],
    "related": [
      "bilingue-certificar-profesorado",
      "bilingue-validar-alumnado",
      "programa-memoria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "bilingue-certificar-profesorado",
    "title": "Solicitar la certificación con firma digital del profesorado y coordinación bilingüe",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Centro",
      "Planes y Proyectos Educativos",
      "Programa de centro bilingüe",
      "Certificación con firma digital de la participación"
    ],
    "phases": [
      {
        "title": "Paso 1 · Cumplimentar la Memoria Anual de Bilingüismo",
        "path": [
          "Centro",
          "Planes y Programas Educativos",
          "Programas Internacionales",
          "Memorias anuales"
        ],
        "note": "Obligatorio entre el 1 y el 30 de junio antes de pedir certificados."
      },
      {
        "title": "Paso 2 · Solicitar la certificación con firma digital (Dirección)",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Centro",
          "Planes y Proyectos Educativos",
          "Programa de centro bilingüe",
          "Certificación con firma digital de la participación"
        ],
        "note": "Tras aceptarse por la Dirección, los documentos viajan automáticamente a la bandeja de firmas de la Dirección General competente."
      },
      {
        "title": "Paso 3 · Descarga individual por cada docente",
        "path": [
          "Centro",
          "Premios y Proyectos educativos",
          "Certificaciones de participación"
        ],
        "note": "Una vez firmados por la Dirección General, cada docente descarga su certificado individual desde su perfil Profesorado."
      }
    ],
    "description": "Tramitar al final de curso los certificados oficiales de participación del profesorado ANL, L2 y coordinación del programa bilingüe del centro.",
    "tip": "Ruta confirmada en el Cronograma oficial de actuaciones para Centros Bilingües y Plurilingües 2026-2027. El profesorado sustituto incorporado antes del 30 de octubre certifica si permanece hasta final de curso.",
    "keywords": [
      "certificar profesorado bilingue",
      "certificado participacion bilingue",
      "firma digital bilinguismo",
      "certificado coordinador bilingue",
      "sustituto bilingue certificado"
    ],
    "related": [
      "bilingue-memoria-anual",
      "programas-descargar-certificacion-individual",
      "certificados-planes-programas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "programas-descargar-certificacion-individual",
    "title": "Descargar tu certificación individual de Programas Educativos (CIMA, Bilingüismo, Biblioteca)",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Premios y Proyectos educativos",
      "Certificaciones de participación"
    ],
    "description": "Consultar y descargar en PDF con código seguro de verificación tus certificados individuales de participación o coordinación en Programa CIMA, Enseñanza Bilingüe, Biblioteca Escolar u otros proyectos.",
    "tip": "Ruta confirmada en los tutoriales oficiales de Programa CIMA (2025), Instrucciones de Bibliotecas Escolares (2024/25) y Cronograma Bilingüe 2026-2027. La firma por la Dirección General no es inmediata tras el acta del centro.",
    "keywords": [
      "descargar certificado cima",
      "certificaciones de participacion",
      "certificado biblioteca escolar",
      "certificado programa educativo",
      "meritos planes y proyectos",
      "descargar diploma bilingue docente"
    ],
    "related": [
      "cima-acta-certificacion-firma",
      "bilingue-certificar-profesorado",
      "certificados-planes-programas",
      "biblioteca-acta-certificacion-participacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cima-acta-certificacion-firma",
    "title": "Firmar y ratificar el Acta de certificación del profesorado participante en Programa CIMA",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Bandeja de firmas",
      "Acta de certificación del profesorado participante CIMA"
    ],
    "description": "Ratificar mediante firma electrónica desde Dirección el Acta de certificación generada por la Coordinación CIMA para que la Consejería expida los certificados individuales del claustro.",
    "tip": "Procedimiento confirmado en el Tutorial oficial de certificación Programa CIMA (eAprendizaje, junio 2025). Una vez firmada, puede revisarse en Bandeja de firmas > Firmados > Ver documento firmado.",
    "keywords": [
      "acta certificacion cima",
      "firmar acta cima",
      "ratificar cima direccion",
      "programa cima certificados",
      "certificar participantes cima"
    ],
    "related": [
      "programas-descargar-certificacion-individual",
      "bandeja-firmas",
      "firma-consulta-firmados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "programas-asignar-perfil-coordinacion",
    "title": "Asignar el perfil de Coordinación de Programa Educativo o TDE a un docente",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Personal del centro",
      "Asignación de perfiles",
      "Coordinación de Programa Educativo"
    ],
    "description": "Otorgar permisos en Séneca al docente designado como coordinador de un programa educativo (CIMA, TDE, STEAM 4.0, Bilingüismo, etc.) cuando el sistema no le asigna el perfil automáticamente.",
    "tip": "Ruta confirmada en el Tutorial oficial de Solicitud de Programas Educativos 2026/2027 y en la Guía PAD de EDEA. Pulsa el icono «Asignación de perfiles», elige el perfil deseado, marca al docente y acepta.",
    "keywords": [
      "asignar perfil coordinacion programa",
      "no me sale el perfil coordinador",
      "permisos coordinador tde",
      "dar acceso programa educativo",
      "asignacion de perfiles personal"
    ],
    "related": [
      "personal-coordinaciones",
      "tde-designar-coordinacion-steam40",
      "planes-programas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "programas-finalizar-solicitud",
    "title": "Finalizar y registrar la solicitud de participación en Programas Educativos",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Seleccionar programa",
      "Menú contextual",
      "Finalizar solicitud"
    ],
    "description": "Completar el registro oficial de la solicitud de participación del centro en programas de convocatoria general o específica (procedimientos tipo B y C).",
    "tip": "Paso crítico confirmado en el Tutorial oficial de Solicitud de Programas Educativos 2026/2027 (eAprendizaje). Si realizas cualquier modificación antes de cerrar el plazo, debes volver a pulsar «Finalizar solicitud».",
    "keywords": [
      "finalizar solicitud programa educativo",
      "enviar solicitud cima",
      "registrar programa educativo",
      "solicitud no presentada programas",
      "procedimiento tipo b c programas"
    ],
    "related": [
      "planes-programas",
      "programas-solicitud-firma-electronica",
      "solicitar-periodo-estival"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "programas-solicitud-firma-electronica",
    "title": "Generar el documento de solicitud para firma electrónica de un Plan o Programa Educativo",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Centro",
      "Planes y Programas Educativos",
      "Documentos de solicitud para firma electrónica"
    ],
    "description": "Emitir el documento oficial de solicitud de un proyecto o programa educativo para firmarlo electrónicamente desde Documentos solicitados o Bandeja de firmas.",
    "tip": "Ruta confirmada en los tutoriales oficiales 2025/2026 de tramitación de solicitudes en Séneca (Innovación Educativa y Formación Profesional).",
    "keywords": [
      "documento solicitud firma electronica programa",
      "firmar solicitud proyecto educativo",
      "generar solicitud plan educativo",
      "planes y proyectos documentos pedir"
    ],
    "related": [
      "programas-finalizar-solicitud",
      "documentos-solicitados",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "programas-toma-conocimiento",
    "title": "Generar el documento de Toma de Conocimiento de Planes y Proyectos Educativos",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Centro",
      "Planes y Proyectos Educativos",
      "Toma de conocimiento"
    ],
    "description": "Obtener el documento oficial de Toma de Conocimiento requerido en determinados programas educativos (como Competencia Comunicativa en Enseñanza Bilingüe) para su firma y archivo.",
    "tip": "Ruta confirmada en la Resolución oficial de 3 de septiembre de 2026 del Programa de Competencia Comunicativa en Enseñanza Bilingüe.",
    "keywords": [
      "toma de conocimiento",
      "documento toma conocimiento programa",
      "competencia comunicativa bilingue",
      "planes y proyectos educativos documentos"
    ],
    "related": [
      "programas-solicitud-firma-electronica",
      "bilingue-memoria-anual"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "proa-transformate-modelos",
    "title": "Descargar los modelos oficiales del programa PROA+ Transfórmate 2024-2028",
    "category": "Documentos y Firmas",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Documentos",
      "Centro",
      "Planes y Programas",
      "PROA+ Transfórmate 2024-2028"
    ],
    "description": "Acceder y descargar las plantillas y modelos oficiales necesarios para la planificación, seguimiento y justificación de actuaciones palanca del programa PROA+ Transfórmate.",
    "tip": "Ruta confirmada en el portal oficial de Planes y Programas (Gestión Séneca PROA+ Transfórmate 2024-2028).",
    "keywords": [
      "proa+ transformate",
      "modelos proa plus",
      "actividades palanca",
      "documentos proa 2024 2028",
      "plantillas proa seneca"
    ],
    "related": [
      "planes-programas",
      "pedir-documentos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "refuerzo-estival-memoria-final",
    "title": "Cumplimentar la Memoria Final del Programa de Refuerzo Educativo en Periodo Estival",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios Ofertados",
      "Servicios del centro",
      "Programa de Refuerzo estival",
      "Memoria Final"
    ],
    "description": "Rellenar la memoria de cierre y seguimiento del Programa de Refuerzo Educativo en Periodo Estival (verano) tras finalizar el mes de julio.",
    "tip": "Ruta confirmada en la sección Gestión Séneca del portal oficial de Planes y Programas para el Programa de Refuerzo Educativo en Periodo Estival.",
    "keywords": [
      "memoria refuerzo estival",
      "programa verano memoria final",
      "refuerzo educativo julio",
      "cierre programa estival",
      "servicios del centro refuerzo estival"
    ],
    "related": [
      "solicitar-periodo-estival",
      "programa-memoria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "premios-guichot-ado-solicitud",
    "title": "Presentar solicitud a los Premios Joaquín Guichot y Antonio Domínguez Ortiz",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Premios y Proyectos educativos",
      "Premios",
      "Premio Joaquín Guichot y Antonio Domínguez Ortiz"
    ],
    "phases": [
      {
        "title": "Paso 1 · Grabar la solicitud (Anexo I) y adjuntar el trabajo",
        "path": [
          "Centro",
          "Premios y Proyectos educativos",
          "Premios",
          "Premio Joaquín Guichot y Antonio Domínguez Ortiz",
          "Nuevo"
        ],
        "note": "Elige modalidad (Guichot o ADO) y adjunta el trabajo en PDF o ZIP (máximo 250 MB; si pesa más usa el servicio Consigna de la Junta)."
      },
      {
        "title": "Paso 2 · Firmar primero la Declaración responsable (Anexo II) por todos los participantes",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Centro",
          "Premios y Concurso",
          "Premio Joaquín Guichot-ADO",
          "Anexo II. Declaración responsable"
        ],
        "note": "Cada miembro del equipo debe entrar con su clave IdEA, generar y firmar su Anexo II antes de generar el Anexo I."
      },
      {
        "title": "Paso 3 · Generar el Anexo I y enviarlo a la Bandeja de firmas",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Centro",
          "Premios y Concurso",
          "Premio Joaquín Guichot-ADO",
          "Anexo I. Documento de solicitud"
        ],
        "note": "Desde Documentos solicitados pulsa «Enviar a la bandeja de firmas» para que todos los participantes lo firmen con DIPA o certificado digital."
      }
    ],
    "description": "Cumplimentar la solicitud, adjuntar el trabajo de investigación o innovación educativa y recabar las firmas digitales de los participantes en los Premios Joaquín Guichot y Antonio Domínguez Ortiz.",
    "tip": "Ruta y orden de firma confirmados en el Tutorial oficial de solicitud Guichot-ADO Séneca 2025. Es imprescindible firmar primero todos los Anexos II antes de generar el Anexo I.",
    "keywords": [
      "premio joaquin guichot",
      "premio antonio dominguez ortiz",
      "premios innovacion educativa",
      "concurso investigacion seneca",
      "premios profesorado andalucia"
    ],
    "related": [
      "premios-guichot-anexos-firma",
      "bandeja-firmas",
      "programas-descargar-certificacion-individual"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gestion-economica-subcuentas",
    "title": "Consultar y configurar la estructura de subcuentas de ingresos y gastos",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Configuración",
      "Estructura de subcuentas"
    ],
    "description": "Revisar el árbol de subcuentas contables del centro (funcionamiento ordinario, gastos específicos, programas e inversiones) para imputar correctamente ingresos y facturas.",
    "tip": "Ruta confirmada en la documentación oficial de Normativa y Gestión Económica de Centros Educativos (DT Educación Cádiz / CEP Jerez).",
    "keywords": [
      "estructura subcuentas",
      "subcuentas gastos ingresos",
      "plan contable centro",
      "configuracion gestion economica",
      "partidas presupuestarias seneca"
    ],
    "related": [
      "gestion-economica-facturas",
      "gestion-economica-asiento-no-predefinido",
      "conciliacion-bancaria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gestion-economica-asiento-no-predefinido",
    "title": "Registrar un asiento no predefinido de ingresos al centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Asientos",
      "Asientos no predefinidos",
      "Tipo de asiento: Ingresos al centro"
    ],
    "description": "Contabilizar ingresos recibidos por el centro que no correspondan a un asiento automatizado o predefinido del ejercicio económico.",
    "tip": "Ruta confirmada en los materiales oficiales de Gestión Económica en Séneca (DT Educación Cádiz, Sesión 2). Recuerda que el ejercicio económico escolar va del 1 de octubre al 30 de septiembre.",
    "keywords": [
      "asientos no predefinidos",
      "registrar ingreso centro",
      "contabilizar ingreso seneca",
      "asiento de ingreso",
      "gestion economica asientos"
    ],
    "related": [
      "gestion-economica-facturas",
      "gestion-economica-subcuentas",
      "arqueo-caja"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "gestion-economica-adi-ecodigedu",
    "title": "Consultar cuantía y gestionar la actuación económica de Aulas Digitales Interactivas (#EcoDigEdu)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Actuaciones Económicas",
      "Aulas Digitales Interactivas PCT #EcoDigEdu"
    ],
    "description": "Ver la dotación económica asignada al centro (IVA incluido) y gestionar la documentación y justificación de la adquisición de equipamiento de Aulas Digitales Interactivas.",
    "tip": "Ruta confirmada en el portal oficial eAprendizaje (Justificación económica Actuación 2 Aulas Digitales Interactivas). El importe adjudicado incluye IVA y el contrato no puede superar dicha cuantía.",
    "keywords": [
      "aulas digitales interactivas",
      "ecodigedu",
      "paneles interactivos justificacion",
      "actuaciones economicas seneca",
      "dotacion adi",
      "contratacion equipamiento digital"
    ],
    "related": [
      "tde-prestamo-dispositivos",
      "gestion-economica-facturas",
      "proveedores-contratacion-pedidos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "unidades-mixtas-sedes-dispersas",
    "title": "Crear unidades mixtas o de sedes/aulas dispersas (CEPER, SEPER o CPR)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Unidades",
      "Relación de unidades",
      "Unidad nueva"
    ],
    "description": "Dar de alta unidades correspondientes a distintas localidades, sedes, aulas dispersas o grupos mixtos de varios cursos o planes educativos.",
    "tip": "Procedimiento confirmado en el Manual oficial de registro de itinerancias en Séneca (Servicio de Educación Permanente). Si la sede es distinta a la principal, el nombre debe empezar por las 3 primeras letras o abreviatura de la localidad.",
    "keywords": [
      "unidad mixta",
      "aulas dispersas",
      "sedes ceper seper cpr",
      "crear unidad localidad",
      "unidades sujetas a convenio",
      "relacion de unidades"
    ],
    "related": [
      "personal-horario-itinerancias",
      "crear-unidades-asignar",
      "unidades-consulta"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "personal-horario-itinerancias",
    "title": "Registrar tramos de itinerancia y docencia en sedes dispersas en el horario regular",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Horario regular",
      "Nueva actividad"
    ],
    "description": "Grabar en el horario regular del profesorado itinerante tanto la docencia en cada sede/edificio como los tramos de «Itinerancia para impartir docencia» que computan para reducción horaria e indemnización.",
    "tip": "Ruta confirmada en el Manual oficial de registro en Séneca de horarios del profesorado que realiza itinerancias. Cuando el desplazamiento sea a día completo no se graba tramo de itinerancia (aunque sí computa para indemnización).",
    "keywords": [
      "itinerancias horario",
      "profesorado itinerante",
      "desplazamiento entre sedes",
      "reduccion lectiva itinerancia",
      "cpr ceper seper horario",
      "nueva actividad horario regular"
    ],
    "related": [
      "unidades-mixtas-sedes-dispersas",
      "horario-personal",
      "elaboracion-gestion-horarios"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "evaluacion-diagnostico-adaptaciones",
    "title": "Consignar alumnado con adaptaciones de acceso para la Evaluación de Diagnóstico",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Evaluación de diagnóstico",
      "Alumnado con adaptaciones de acceso"
    ],
    "description": "Registrar al alumnado con discapacidad visual, motórica o auditiva que requiere cuadernillos en Braille, formato ampliado, formato digital adaptado o transcripción de audios en la Evaluación de Diagnóstico.",
    "tip": "Ruta confirmada en el portal oficial de Evaluación Educativa de la Junta de Andalucía. Se cumplimenta con perfil Dirección dentro del plazo habilitado en marzo.",
    "keywords": [
      "adaptaciones acceso evaluacion diagnostico",
      "braille evaluacion diagnostico",
      "formato ampliado pruebas diagnostico",
      "alumnado nee diagnostico",
      "transcripcion audios diagnostico"
    ],
    "related": [
      "evaluacion-diagnostico",
      "censo-neae"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "premios-guichot-anexos-firma",
    "title": "Generar los Anexos I y II (Solicitud y Declaración responsable) de Premios Educativos",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Centro",
      "Premios y Concurso",
      "Premio Joaquín Guichot-ADO"
    ],
    "description": "Generar el Anexo II (Declaración responsable individual de cada participante) y el Anexo I (Documento oficial de solicitud) para su firma electrónica en Séneca.",
    "tip": "Ruta confirmada en el Tutorial oficial de Solicitud Guichot-ADO Séneca 2025. Primero deben firmar todos el Anexo II; solo entonces se genera el Anexo I y se envía a la Bandeja de firmas.",
    "keywords": [
      "anexo ii declaracion responsable guichot",
      "anexo i solicitud premios",
      "premios y concurso documentos",
      "firmar declaracion responsable ado"
    ],
    "related": [
      "premios-guichot-ado-solicitud",
      "bandeja-firmas",
      "documentos-solicitados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "evaluacion-informe-individualizado",
    "title": "Cumplimentar el Informe de Evaluación Individualizado del alumnado",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Informe personal",
      "Informe de evaluación individualizado"
    ],
    "description": "Redactar el informe personal de evaluación individualizado del alumnado para dejar constancia de su progreso, dificultades detectadas y medidas de refuerzo o tránsito.",
    "tip": "Ruta confirmada en las Aclaraciones oficiales de la Consejería de Educación para Educación Infantil y Primaria.",
    "keywords": [
      "informe evaluacion individualizado",
      "informe personal evaluacion",
      "informe individualizado alumno",
      "informes alumnado seneca"
    ],
    "related": [
      "informe-final-etapa-6ep",
      "informe-traslado",
      "boletines-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cheque-libro-seguimiento-entrega",
    "title": "Comprobar la descarga del Cheque-Libro o marcar entrega presencial al alumnado",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Ayuda al Estudio",
      "Gratuidad en Libros de Texto",
      "Alumnado beneficiario"
    ],
    "description": "Verificar la fecha de descarga del cheque-libro por las familias en el Punto de Recogida, consultar la librería/proveedor asignado o marcar la casilla «Cheque-Libro recogido» si se entregó en papel.",
    "tip": "Ruta confirmada en el Manual oficial «Punto de recogida del cheque-libro» de la Junta de Andalucía. Muestra tres estados: Descargado en el Punto de recogida, Recogido presencialmente o Entregado (Reservado en un proveedor).",
    "keywords": [
      "seguimiento cheque libro",
      "quien ha descargado cheque libro",
      "cheque libro recogido presencialmente",
      "alumnado beneficiario gratuidad",
      "proveedor libreria cheque libro",
      "punto de recogida cheque libro"
    ],
    "related": [
      "cheque-libro",
      "seguimiento-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "secretaria-virtual-expedicion-titulos",
    "title": "Solicitar la expedición de títulos académicos del alumnado (Secretaría Virtual)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Secretaría Virtual de los Centros Educativos",
      "Solicitudes",
      "Solicitud de expedición de títulos del alumnado"
    ],
    "description": "Trámite telemático oficial para que el alumnado o sus familias soliciten la expedición de títulos académicos no universitarios (Bachillerato, FP, Enseñanzas de Régimen Especial) con clave iANDE, Cl@ve o Certificado Digital.",
    "tip": "Trámite oficial de Secretaría Virtual (accesoTramite/302). Las familias o alumnado mayor de edad se autentican con clave iANDE (disponible en iPasen), Cl@ve o Certificado Digital con AutoFirma.",
    "keywords": [
      "solicitud expedicion titulos",
      "pedir titulo bachillerato fp",
      "secretaria virtual titulos",
      "tramite 302 titulos",
      "recoger titulo oficial"
    ],
    "related": [
      "clave-iande",
      "promocion-titulacion",
      "certificados-informes-inspeccion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "secretaria-virtual-pago-seguro-escolar",
    "title": "Realizar el pago telemático del Seguro Escolar obligatorio (3.º ESO, Bachillerato y FP)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Secretaría Virtual de los Centros Educativos",
      "Pago Seguro Escolar"
    ],
    "description": "Pasarela oficial de la Secretaría Virtual para que el alumnado a partir de 3.º de ESO, Bachillerato y Formación Profesional (menor de 28 años) abone la cuota anual del Seguro Escolar.",
    "tip": "Trámite oficial en Secretaría Virtual (/seguroEscolar/pagoSeguroEscolar/). Se selecciona provincia, municipio, centro docente y NIF/NIE del alumno o alumna.",
    "keywords": [
      "pago seguro escolar",
      "abonar seguro escolar",
      "seguro escolar 3 eso bachillerato fp",
      "cuota seguro escolar",
      "secretaria virtual seguro"
    ],
    "related": [
      "admision-matriculacion",
      "secretaria-virtual-expedicion-titulos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "secretaria-virtual-ayuda-transporte",
    "title": "Solicitar o consultar las Ayudas Individualizadas para el Transporte Escolar",
    "category": "Asistencia y Alumnado",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Secretaría Virtual de los Centros Educativos",
      "Solicitudes / Consultas",
      "Ayudas Individualizadas para el Transporte Escolar"
    ],
    "description": "Tramitar o consultar el estado de concesión de las ayudas individualizadas de transporte escolar para alumnado que debe desplazarse fuera de su localidad o reside en núcleos dispersos.",
    "tip": "Trámite oficial del portal Becas y Ayudas y Secretaría Virtual (accesoConsultas/1615). Se accede mediante clave iANDE, Certificado Digital o Cl@ve.",
    "keywords": [
      "ayuda transporte escolar",
      "beca transporte",
      "transporte escolar nucleos dispersos",
      "consultar ayuda transporte",
      "secretaria virtual transporte"
    ],
    "related": [
      "secretaria-virtual-beca-6000",
      "clave-iande"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "secretaria-virtual-beca-6000",
    "title": "Tramitar o consultar la Beca 6000 (Bachillerato y Ciclos Formativos de Grado Medio)",
    "category": "Asistencia y Alumnado",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Secretaría Virtual de los Centros Educativos",
      "Solicitudes",
      "Beca 6000"
    ],
    "description": "Cumplimentar la solicitud, consultar el estado o presentar alegaciones y recursos de la Beca 6000 destinada a facilitar la permanencia en el sistema educativo tras la ESO.",
    "tip": "Trámite oficial confirmado en el portal Becas y Ayudas de la Junta de Andalucía. Es requisito participar también en la convocatoria general de becas del Ministerio.",
    "keywords": [
      "beca 6000",
      "solicitar beca 6000",
      "becas bachillerato grado medio",
      "permanencia sistema educativo",
      "secretaria virtual beca"
    ],
    "related": [
      "becas-neae",
      "secretaria-virtual-ayuda-transporte",
      "clave-iande"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "secretaria-virtual-consulta-cep",
    "title": "Consultar e inscribirse en actividades formativas del CEP desde Secretaría Virtual",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Secretaría Virtual de los Centros Educativos",
      "Consultas",
      "Actividades Formativas CEP"
    ],
    "description": "Buscar cursos, jornadas y talleres de los Centros del Profesorado (CEP) de Andalucía por provincia, código o modalidad e inscribirse online con usuario IdEA.",
    "tip": "Portal oficial de consulta CEP en Secretaría Virtual (/consultaCEP/) complementario a Personal > Actividad Formativa en Séneca. Permite ver plazas, sesiones, fechas y asesoría responsable.",
    "keywords": [
      "cursos cep secretaria virtual",
      "inscribirse curso cep",
      "actividades formativas cep",
      "formacion profesorado andalucia",
      "buscar cursos cep"
    ],
    "related": [
      "formacion-cep",
      "formacion-grupos",
      "formacion-historial"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "lomloe-elaboradores-programaciones",
    "title": "Asignar permisos para elaborar Programaciones Didácticas LOMLOE",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias R.G. LOMLOE",
      "Configuración",
      "Elaboradores de programaciones didácticas"
    ],
    "description": "Autorizar a jefaturas de departamento, coordinaciones de ciclo o profesorado del claustro para editar y validar las Programaciones Didácticas LOMLOE en Séneca.",
    "tip": "Ruta confirmada en la documentación formativa CEP de Andalucía sobre Currículo por Competencias LOMLOE. Sin esta asignación previa desde el perfil Dirección, los docentes solo podrán consultar las programaciones en modo lectura.",
    "keywords": [
      "elaboradores programaciones didacticas",
      "permisos programaciones lomloe",
      "no puedo editar programacion didactica",
      "dar permiso programacion seneca",
      "configuracion curriculo lomloe",
      "jefe departamento programaciones"
    ],
    "related": [
      "programaciones-lomloe",
      "sda-lomloe",
      "lomloe-trazabilidad-tecnicas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "lomloe-trazabilidad-tecnicas",
    "title": "Configurar la trazabilidad y técnicas de evaluación del centro en LOMLOE",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias R.G. LOMLOE",
      "Situaciones de aprendizaje",
      "Trazabilidad"
    ],
    "description": "Consultar y vincular la trazabilidad curricular entre competencias específicas, criterios de evaluación, saberes básicos y técnicas e instrumentos de evaluación en las Situaciones de Aprendizaje.",
    "tip": "Ruta confirmada en los cursos oficiales CEP de Currículo por Competencias LOMLOE. Permite verificar que todos los criterios de la materia quedan cubiertos a lo largo del curso.",
    "keywords": [
      "trazabilidad lomloe",
      "tecnicas de evaluacion seneca",
      "trazabilidad situaciones de aprendizaje",
      "comprobar criterios evaluados lomloe",
      "instrumentos evaluacion curriculo",
      "saberes basicos criterios"
    ],
    "related": [
      "sda-lomloe",
      "programaciones-lomloe",
      "lomloe-elaboradores-programaciones"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cuaderno-modelo-calificacion",
    "title": "Configurar el Modelo de Calificación (Aritmética, Ponderada o Continua) en el Cuaderno",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Cuaderno de clase",
      "Parámetros",
      "Modelo de calificación"
    ],
    "description": "Elegir cómo calcula automáticamente Séneca la calificación de cada criterio de evaluación: media aritmética de todas las actividades, ponderada o evaluación continua (última calificación).",
    "tip": "Ruta confirmada en la Guía oficial del Cuaderno de Séneca. Conviene revisarlo al inicio de curso antes de trasladar la nota propuesta a las evaluaciones oficiales.",
    "keywords": [
      "modelo de calificacion cuaderno",
      "evaluacion continua cuaderno seneca",
      "media aritmetica criterios",
      "media ponderada cuaderno",
      "como calcula la nota el cuaderno",
      "parametros cuaderno calificacion"
    ],
    "related": [
      "cuaderno-config",
      "cuaderno-trasladar-notas",
      "cuaderno-calificar"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "evaluacion-diagnostico-actas-neae",
    "title": "Subir actas de medidas y adaptaciones NEAE para la Evaluación de Diagnóstico",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Evaluación de diagnóstico",
      "Actas"
    ],
    "description": "Adjuntar en Séneca las actas justificativas de las medidas de acceso, adaptaciones o exenciones aplicadas al alumnado NEAE participante en las pruebas de Evaluación de Diagnóstico.",
    "tip": "Ruta confirmada en las Instrucciones de la Consejería sobre Evaluación de Diagnóstico (Portal de Evaluación Educativa). Debe realizarse junto al registro en Alumnado con adaptaciones de acceso.",
    "keywords": [
      "actas evaluacion diagnostico",
      "subir acta neae diagnostico",
      "justificar adaptaciones prueba diagnostico",
      "evaluacion diagnostico 4 primaria 2 eso",
      "actas medidas evaluacion diagnostico"
    ],
    "related": [
      "evaluacion-diagnostico",
      "evaluacion-diagnostico-adaptaciones",
      "evaluacion-diagnostico-cambio-fecha"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "evaluacion-diagnostico-cambio-fecha",
    "title": "Solicitar cambio de fecha de las pruebas de Evaluación de Diagnóstico",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Evaluación de diagnóstico",
      "Solicitud de cambio de fecha"
    ],
    "description": "Solicitar autorización para modificar el día de aplicación de las pruebas de Evaluación de Diagnóstico (4.º de Primaria o 2.º de ESO) por coincidencia con festivo local o causa justificada.",
    "tip": "Ruta confirmada en el Portal de Evaluación Educativa de la Junta de Andalucía. Requiere indicar el motivo oficial y respetar las fechas alternativas habilitadas por la Consejería.",
    "keywords": [
      "cambio de fecha evaluacion diagnostico",
      "cambiar dia pruebas diagnostico",
      "festivo local evaluacion diagnostico",
      "aplazar prueba diagnostico",
      "solicitud fecha diagnostico"
    ],
    "related": [
      "evaluacion-diagnostico",
      "evaluacion-diagnostico-actas-neae",
      "evaluacion-diagnostico-cuadernillos-adaptados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "evaluacion-diagnostico-cuadernillos-adaptados",
    "title": "Descargar cuadernillos adaptados y audios de la Evaluación de Diagnóstico",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Repositorio documental",
      "Evaluación de diagnóstico"
    ],
    "description": "Descargar los cuadernillos oficiales, archivos de audio de comprensión oral, transcripciones para discapacidad auditiva, PDFs editables y ampliaciones tipográficas de la Evaluación de Diagnóstico.",
    "tip": "Ruta confirmada en el Portal de Evaluación Educativa. Los materiales se habilitan en el Repositorio Documental días antes de la aplicación de las pruebas para su custodia confidencial.",
    "keywords": [
      "descargar cuadernillos evaluacion diagnostico",
      "audios evaluacion diagnostico",
      "cuadernillos adaptados acs diagnostico",
      "pdf editable diagnostico",
      "repositorio evaluacion diagnostico",
      "pruebas diagnostico descargar"
    ],
    "related": [
      "evaluacion-diagnostico",
      "evaluacion-diagnostico-adaptaciones",
      "repositorio-documental"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "admision-anexo-ix-grabar",
    "title": "Grabar solicitud de admisión fuera de plazo durante el curso (Anexo IX)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Admisión",
      "Admisión (Anexo IX)"
    ],
    "description": "Registrar solicitudes extraordinarias de escolarización o cambio de centro una vez iniciado el curso escolar (Anexo IX) y adjuntar la documentación acreditativa (empadronamiento, libro de familia, etc.).",
    "tip": "Ruta confirmada en Webcretaría y manuales de Escolarización. El impreso en blanco se obtiene en Documentos > Alumnado > Admisión > Impreso de solicitud de plaza en el procedimiento extraordinario (Anexo IX). De marzo a septiembre requiere autorización de la Oficina de Escolarización.",
    "keywords": [
      "anexo ix admision",
      "admision fuera de plazo",
      "escolarizacion durante el curso",
      "nuevo alumno curso empezado",
      "cambio de colegio a mitad de curso",
      "solicitud extraordinaria admision",
      "grabar anexo 9"
    ],
    "related": [
      "admision-matriculacion",
      "matricula-solicitar-traslado-andalucia",
      "admision-adscripcion-ies-anexos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "admision-adscripcion-ies-anexos",
    "title": "Generar y comunicar a las familias la adscripción al IES del alumnado de 6.º (Anexos A, I y II)",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Séneca Web · iPasen",
    "path": [
      "Documentos",
      "Alumnado",
      "Admisión",
      "Enseñanzas de 2.º ciclo de Ed. Infantil a Bachillerato",
      "Comunicación PASEN de la adscripción autorizada (Anexo I o II)"
    ],
    "description": "Emitir y enviar por iPasen o en papel la convocatoria (Anexo A) y la comunicación oficial del instituto adscrito (Anexo I adscripción única o Anexo II múltiple) al alumnado que termina etapa.",
    "tip": "Ruta confirmada en la Orden de 20 de febrero de 2020 y Webcretaría. Se tramita en la segunda quincena de febrero; el envío vía PASEN requiere firma digital de Dirección para dejar constancia de recepción.",
    "keywords": [
      "adscripcion al ies",
      "anexo i adscripcion",
      "anexo ii adscripcion multiple",
      "anexo a convocatoria adscripcion",
      "comunicar instituto adscrito 6 primaria",
      "paso al instituto familias pasen"
    ],
    "related": [
      "admision-anexo-ix-grabar",
      "transito-centros",
      "avisos-pasen"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "admision-infantil-0-3-reservas",
    "title": "Gestionar reservas de plaza y plazas escolares en Primer Ciclo de Educación Infantil (0-3 años)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Admisión",
      "Relación de reservas de plazas"
    ],
    "description": "Consultar las plazas ofertadas, grabar y validar las solicitudes de reserva de plaza del alumnado ya matriculado en Escuelas Infantiles y Centros de Educación Infantil de primer ciclo (0-3 años).",
    "tip": "Ruta confirmada en el Manual oficial de Reserva de Plazas y Admisión del Primer Ciclo de Ed. Infantil. La planificación de puestos escolares del centro se consulta en Alumnado > Admisión > Plazas escolares del centro infantil.",
    "keywords": [
      "reserva de plaza infantil 0-3",
      "primer ciclo educacion infantil admision",
      "escuela infantil plazas escolares",
      "guarderia junta andalucia seneca",
      "relacion de reservas de plazas"
    ],
    "related": [
      "admision-matriculacion",
      "admision-anexo-ix-grabar",
      "crear-unidades-asignar"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "matricula-eliminar-pendientes-superadas",
    "title": "Eliminar materias pendientes ya superadas mediante cambios masivos en matrículas",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Relación de matrículas",
      "Cambios masivos en las matrículas",
      "Eliminar materias pendientes ya superadas"
    ],
    "description": "Corregir el error por el cual aparecen asignaturas del curso anterior como pendientes de calificación al promocionar antes de cerrar la evaluación ordinaria en junio.",
    "tip": "Ruta confirmada en Webcretaría. Selecciona \"Sido presentadas en\" > elige el curso > Cambios masivos en las matrículas > elige la unidad y aplica \"Eliminar materias pendientes ya superadas\".",
    "keywords": [
      "eliminar materias pendientes ya superadas",
      "cambios masivos matriculas",
      "salen todas las asignaturas pendientes",
      "error materias pendientes 1 evaluacion",
      "quitar asignaturas pendientes superadas"
    ],
    "related": [
      "pendientes-extraordinaria",
      "admision-matriculacion",
      "cambio-unidad-optatividad"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "matricula-solicitar-traslado-andalucia",
    "title": "Solicitar el traslado de matrícula de un alumno desde otro centro de Andalucía",
    "category": "Asistencia y Alumnado",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Relación de matrículas",
      "Nueva matrícula",
      "Solicitar el Traslado de Matrícula"
    ],
    "description": "Pedir formalmente el traslado del expediente y matrícula de un alumno procedente de otro centro andaluz una vez admitido su Anexo IX o solicitud de plaza.",
    "tip": "Ruta confirmada en Webcretaría. Cuando el centro de origen confirme el traslado, entra en las materias de la matrícula del curso actual para verificar inglés, religión/valores o segundo idioma.",
    "keywords": [
      "solicitar traslado de matricula",
      "pedir traslado alumno otro colegio",
      "traer alumno de otro centro andalucia",
      "nueva matricula traslado",
      "traslado expediente entrada"
    ],
    "related": [
      "matricula-confirmar-traslado-andalucia",
      "admision-anexo-ix-grabar",
      "admision-matriculacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "matricula-confirmar-traslado-andalucia",
    "title": "Confirmar el traslado de matrícula de un alumno que se marcha a otro centro andaluz",
    "category": "Asistencia y Alumnado",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Relación de expedientes",
      "Ha solicitado su traslado a otro centro",
      "Confirmar traslado"
    ],
    "description": "Aceptar y hacer efectivo el traslado de matrícula solicitado por el nuevo centro andaluz al que se cambia un alumno o alumna del colegio o instituto.",
    "tip": "Ruta confirmada en Webcretaría. ANTES de confirmar, cumplimenta el Informe Personal por Traslado y el Anexo IV de gratuidad de libros; DESPUÉS, deja en blanco su Unidad en Detalle de matrícula para que no salga en las actas de notas.",
    "keywords": [
      "confirmar traslado de matricula",
      "alumno se va a otro colegio",
      "aceptar traslado expediente andalucia",
      "dar de baja alumno traslado",
      "desasignar unidad alumno trasladado"
    ],
    "related": [
      "informe-traslado",
      "matricula-solicitar-traslado-andalucia",
      "matricula-traslado-fuera-andalucia"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "matricula-traslado-fuera-andalucia",
    "title": "Tramitar el traslado de expediente y matrícula de un alumno fuera de Andalucía",
    "category": "Asistencia y Alumnado",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Relación de expedientes",
      "Cursa",
      "Trasladar matrícula a un centro externo"
    ],
    "description": "Registrar la baja por traslado de un alumno o alumna que cambia de residencia y se matricula en un centro educativo de otra Comunidad Autónoma o del extranjero.",
    "tip": "Ruta confirmada en Webcretaría. Tras ejecutar \"Trasladar matrícula a un centro externo\", accede a Relación de matrículas > Detalle de matrícula y deja el campo Unidad en blanco para evitar que figure en evaluaciones.",
    "keywords": [
      "traslado fuera de andalucia",
      "trasladar matricula centro externo",
      "alumno se muda otra comunidad autonoma",
      "baja alumno se va extranjero",
      "traslado expediente fuera andalucia"
    ],
    "related": [
      "matricula-confirmar-traslado-andalucia",
      "informe-traslado",
      "admision-matriculacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "matricula-cambio-aula-especifica-fbo",
    "title": "Activar F.B.O. y tramitar el cambio de modalidad a Aula Específica",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes de estudios",
      "Cursos impartidos en el centro",
      "Activar F.B.O. > Alumnado > Unidades > Anular matrícula ordinaria y matricular en F.B.O."
    ],
    "description": "Activar el curso de Formación Básica Obligatoria (F.B.O.) correspondiente a la edad del alumno, añadirlo a la unidad de Aula Específica, anular (sin borrar) su matrícula ordinaria y matricularlo en F.B.O.",
    "tip": "Ruta confirmada en Webcretaría. IMPORTANTE: anula la matrícula de Primaria/ESO sin borrarla; además, el cambio da de baja automáticamente los Servicios Complementarios (comedor/aula matinal), por lo que deberás reactivarlos si los usa.",
    "keywords": [
      "matricular en aula especifica",
      "cambio modalidad aula especifica",
      "activar fbo formacion basica obligatoria",
      "anular matricula primaria aula especifica",
      "modalidad c escolarizacion neae"
    ],
    "related": [
      "evaluacion-psicopedagogica-dictamen",
      "censo-neae",
      "admision-matriculacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "sscc-bonificaciones-incidencias",
    "title": "Consultar incidencias en bonificaciones provisionales de Servicios Complementarios",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios Complementarios del Plan de Ayuda a las Familias Andaluzas",
      "Listado de personas solicitantes con alguna incidencia (NO PUBLICABLE)"
    ],
    "description": "Revisar qué familias presentan discrepancias fiscales o de datos en el cálculo de bonificaciones de Comedor, Aula Matinal o Extraescolares (que quedarían al 0 % si no subsanan).",
    "tip": "Ruta confirmada en Webcretaría. Este listado es de uso interno (NO PUBLICABLE) y sirve para contactar con las familias durante el plazo de alegaciones de octubre.",
    "keywords": [
      "incidencias bonificaciones comedor",
      "bonificacion 0 por ciento error",
      "bonificaciones provisionales servicios complementarios",
      "listado incidencias bonificaciones no publicable",
      "alegaciones bonificacion comedor aula matinal"
    ],
    "related": [
      "servicios-complementarios",
      "sscc-solicitudes-conjuntas",
      "sscc-listados-certificados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-establecer-anio-ejercicio",
    "title": "Establecer o cambiar el año del ejercicio económico activo en Séneca",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Establecer año del ejercicio económico"
    ],
    "description": "Seleccionar el ejercicio económico sobre el que se va a trabajar (del 1 de octubre al 30 de septiembre) para abrir el nuevo curso contable o consultar y cerrar el ejercicio anterior.",
    "tip": "Ruta confirmada en Webcretaría. El campo \"Ejercicio económico activo\" aparece bloqueado en el resto de pantallas y solo puede modificarse desde esta opción.",
    "keywords": [
      "establecer anio ejercicio economico",
      "cambiar ejercicio economico seneca",
      "pasar al nuevo ejercicio contable",
      "1 de octubre gestion economica",
      "ejercicio economico activo"
    ],
    "related": [
      "ge-asiento-apertura-ejercicio",
      "ge-copiar-informacion-ejercicio-anterior",
      "gestion-economica-facturas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-asiento-apertura-ejercicio",
    "title": "Realizar el Asiento de Apertura del nuevo ejercicio económico (1 de octubre)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Apertura del ejercicio económico",
      "Asiento de apertura"
    ],
    "description": "Grabar los saldos iniciales de banco, caja y remanentes (gastos corrientes e inversiones) al inicio del nuevo ejercicio económico y trasladar automáticamente los asientos no materializados.",
    "tip": "Ruta confirmada en Webcretaría. La suma de remanentes (Consejería, Recursos Propios y Otras Entidades) debe coincidir con el saldo de banco más caja. Si se hace antes de cerrar el Anexo XI, se actualizará automáticamente al firmarlo.",
    "keywords": [
      "asiento de apertura ejercicio economico",
      "abrir ejercicio economico 1 octubre",
      "remanentes inicio ejercicio",
      "saldos iniciales gestion economica",
      "apertura contabilidad seneca"
    ],
    "related": [
      "ge-establecer-anio-ejercicio",
      "ge-copiar-informacion-ejercicio-anterior",
      "ge-anexo-xi-cierre-ejercicio"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-copiar-informacion-ejercicio-anterior",
    "title": "Copiar subcuentas, presupuestos y facturas pendientes del ejercicio económico anterior",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Apertura del ejercicio económico",
      "Información del ejercicio anterior"
    ],
    "description": "Importar al nuevo ejercicio la estructura de subcuentas, proveedores, presupuestos, plantillas de asientos predefinidos, centros de gasto, cuadernos Q34/Q19 y facturas pendientes de pago.",
    "tip": "Ruta confirmada en Webcretaría. Permite incluso replicar el presupuesto del curso pasado aplicando un porcentaje estimado de incremento y vincular facturas pendientes para pagarlas en el nuevo ejercicio.",
    "keywords": [
      "copiar informacion ejercicio anterior",
      "importar subcuentas ejercicio anterior",
      "arrastrar facturas sin pagar nuevo ejercicio",
      "copiar presupuesto curso pasado",
      "copiar cuadernos q34 q19"
    ],
    "related": [
      "ge-asiento-apertura-ejercicio",
      "ge-presupuesto-anexo-i-ii",
      "gestion-economica-subcuentas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-presupuesto-anexo-i-ii",
    "title": "Elaborar y generar los Presupuestos de Ingresos (Anexo I) y Gastos (Anexo II)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Presupuesto",
      "Por subcuenta",
      "Documentos > Gestión económica > Anexos > Presupuesto de Ingresos (Anexo I) / Gastos (Anexo II)"
    ],
    "description": "Planificar la previsión equilibrada de ingresos y gastos por subcuentas (hasta 4.º o 5.º nivel) y generar los Anexos I y II para su aprobación en Consejo Escolar antes del 31 de octubre y posterior ajuste.",
    "tip": "Ruta confirmada en la Orden de 10 de mayo de 2006 y Webcretaría. La diferencia \"Total Ingresos + Remanentes - Gastos\" debe quedar en 0,00 € antes de validar. Una vez firmados por los dos claveros se archivan solos en el Repositorio Documental.",
    "keywords": [
      "presupuesto de ingresos anexo i",
      "presupuesto de gastos anexo ii",
      "elaborar presupuesto centro seneca",
      "ajuste presupuestario consejo escolar",
      "diferencia cero presupuesto",
      "anexo 1 y anexo 2 gestion economica"
    ],
    "related": [
      "ge-copiar-informacion-ejercicio-anterior",
      "ge-estado-cuentas-limite-inventario-caja",
      "ge-anexo-x-estado-cuentas-rendidas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-estado-cuentas-limite-inventario-caja",
    "title": "Consultar saldo de caja y límite del 10 % en material inventariable (Estado de cuentas)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Actividad económica",
      "Estado de cuentas",
      "Al nivel de subcuentas"
    ],
    "description": "Comprobar en tiempo real el saldo disponible por subcuenta, verificar que el efectivo en caja (Grupo: Cuentas financieras) no supera el límite legal de 600 € y vigilar el tope del 10 % en adquisiciones inventariables.",
    "tip": "Ruta confirmada en Webcretaría. Recuerda que está prohibido el saldo negativo en caja y que los libros de biblioteca (Anexo IX) no computan en el límite del 10 % de material inventariable.",
    "keywords": [
      "estado de cuentas subcuentas",
      "limite 10 por ciento material inventariable",
      "cuanto dinero hay en caja seneca",
      "saldo caja 600 euros",
      "comprobar presupuesto gastado subcuenta",
      "cuentas financieras gestion economica"
    ],
    "related": [
      "arqueo-caja",
      "ge-presupuesto-anexo-i-ii",
      "ge-anexo-viii-ix-inventario-biblioteca"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-anexo-iv-vii-registros-ingresos-gastos",
    "title": "Generar los libros de Registro de Ingresos (Anexo IV) y Registro de Gastos (Anexo VII)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Gestión económica",
      "Anexos",
      "Registro de Ingresos (Anexo IV) / Registro de Gastos (Anexo VII)"
    ],
    "description": "Obtener los libros contables cronológicos con todos los ingresos recibidos (libramientos GIRO, recursos propios, otras entidades) y los gastos desglosados por base imponible, IVA y subcuenta.",
    "tip": "Ruta confirmada en Webcretaría. Son documentos consultivos de cierre y custodia en el centro (no se envían a Delegación ni se guardan automáticamente en el Repositorio Documental).",
    "keywords": [
      "anexo iv registro de ingresos",
      "anexo vii registro de gastos",
      "anexo 4 ingresos seneca",
      "anexo 7 gastos seneca",
      "libro contable ingresos gastos centro",
      "dossier cierre contabilidad"
    ],
    "related": [
      "ge-anexo-v-vi-movimientos-banco-caja",
      "ge-anexo-x-estado-cuentas-rendidas",
      "gestion-economica-facturas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-anexo-v-vi-movimientos-banco-caja",
    "title": "Generar los registros de Movimientos en Cuenta Corriente (Anexo V) y Caja (Anexo VI)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Gestión económica",
      "Anexos",
      "Registro de Movimientos en Cuenta Corriente (Anexo V) / Caja (Anexo VI)"
    ],
    "description": "Imprimir o exportar el registro cronológico de entradas y salidas de la cuenta corriente bancaria del centro (Anexo V) y de los movimientos en efectivo de caja (Anexo VI).",
    "tip": "Ruta confirmada en Webcretaría. Sus saldos al 30 de septiembre deben cuadrar con las actas de Conciliación Bancaria (Anexo XII) y Arqueo de Caja (Anexo XIII) y pasan al asiento de apertura siguiente.",
    "keywords": [
      "anexo v cuenta corriente",
      "anexo vi movimientos de caja",
      "anexo 5 banco seneca",
      "anexo 6 caja efectivo seneca",
      "libro banco y caja centro",
      "movimientos cuenta bancaria centro"
    ],
    "related": [
      "conciliacion-bancaria",
      "arqueo-caja",
      "ge-anexo-iv-vii-registros-ingresos-gastos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-anexo-viii-ix-inventario-biblioteca",
    "title": "Generar los registros de Inventario Altas/Bajas (Anexos VIII y VIII bis) y Biblioteca (Anexo IX)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Gestión económica",
      "Anexos",
      "Registro de Inventario (Anexos VIII, VIII bis y IX)"
    ],
    "description": "Emitir los libros oficiales de patrimonio del centro: altas de bienes inventariables (Anexo VIII), bajas de inventario (Anexo VIII bis) y registro de inventario de biblioteca (Anexo IX).",
    "tip": "Ruta confirmada en Webcretaría (Instrucción 1/2021). Es obligatorio inventariar todo equipamiento tecnológico (salvo ratones, teclados y USB), todo bien ≥ 300,50 € IVA incluido y los libros asentados en la subcuenta LIBROS.",
    "keywords": [
      "anexo viii inventario altas",
      "anexo viii bis bajas inventario",
      "anexo ix inventario biblioteca",
      "anexo 8 y 9 gestion economica",
      "vincular factura inventario 300 euros",
      "registro patrimonio centro"
    ],
    "related": [
      "conciliacion-inventario",
      "ge-estado-cuentas-limite-inventario-caja",
      "biblioweb-catalogo"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-asientos-desglose-erroneos",
    "title": "Detectar errores contables antes del cierre (Asientos con desglose erróneo)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Gestión económica",
      "Asientos con desglose erróneos"
    ],
    "description": "Ejecutar el informe de control contable que detecta asientos o facturas cuyo importe no ha sido repartido completamente entre las subcuentas de gasto antes de emitir el Anexo X.",
    "tip": "Ruta confirmada en Webcretaría. Conviene lanzarlo antes de llevar el Anexo X al Consejo Escolar para evitar descuadres al intentar cerrar el Anexo XI.",
    "keywords": [
      "asientos con desglose erroneo",
      "errores contabilidad seneca",
      "comprobar asientos antes cierre",
      "descuadre anexo x",
      "error subcuenta factura seneca"
    ],
    "related": [
      "ge-anexo-x-estado-cuentas-rendidas",
      "ge-anexo-xi-cierre-ejercicio",
      "gestion-economica-facturas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-anexo-x-estado-cuentas-rendidas",
    "title": "Generar el Anexo X (Estado de cuentas rendidas por el centro para el Consejo Escolar)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Gestión económica",
      "Anexos",
      "Anexo X"
    ],
    "description": "Obtener la rendición de cuentas anual del ejercicio cerrado a 30 de septiembre (remanentes, ingresos, gastos y saldos finales) para presentar al Consejo Escolar antes del 31 de octubre.",
    "tip": "Ruta confirmada en Webcretaría. Sale con marca BORRADOR hasta que se genera y cierra el Anexo XI; después se regenera sin marca de agua y se firma digitalmente por Secretaría y Dirección, quedando archivado en el Repositorio Documental.",
    "keywords": [
      "anexo x estado de cuentas",
      "anexo 10 rendicion de cuentas",
      "cuentas consejo escolar octubre",
      "quitar marca borrador anexo x",
      "resumen anual ingresos gastos centro"
    ],
    "related": [
      "ge-anexo-xi-cierre-ejercicio",
      "ge-asientos-desglose-erroneos",
      "ge-presupuesto-anexo-i-ii"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-anexo-xi-cierre-ejercicio",
    "title": "Generar y firmar el Anexo XI / XI Bis para cerrar el ejercicio económico",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Generación de Anexos",
      "Generación Anexo XI"
    ],
    "description": "Certificar la aprobación del estado de cuentas por el Consejo Escolar (fecha de sesión, miembros constituidos, actuales, asistentes y votos) y cerrar oficialmente el ejercicio económico en Séneca.",
    "tip": "Ruta confirmada en Webcretaría. Recuerda seleccionar el ejercicio económico que se cierra y grabar la fecha real del Consejo Escolar (≥ 1 de octubre). Mientras esté en borrador, pendiente de firma o validación se puede borrar y rehacer sin llamar a CAUCE.",
    "keywords": [
      "generacion anexo xi",
      "anexo 11 cierre ejercicio economico",
      "anexo xi bis",
      "cerrar ejercicio economico seneca",
      "certificado aprobacion cuentas consejo escolar",
      "firmar anexo 11 claveros"
    ],
    "related": [
      "ge-anexo-x-estado-cuentas-rendidas",
      "ge-anexo-xi-especifico-justificaciones",
      "ge-asiento-apertura-ejercicio"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-anexo-xi-especifico-justificaciones",
    "title": "Generar el Anexo XI / XI Bis Específico de justificaciones de fondos finalistas",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Gestión Económica",
      "Justificaciones específicas",
      "Anexo XI / XI Bis Específico"
    ],
    "description": "Emitir y enviar a firma digital el certificado de justificación económica específica de programas con financiación finalista (gastos de ciclos formativos FP, Pacto de Estado, ACREDITA, ZTS, etc.).",
    "tip": "Ruta confirmada en Webcretaría. A diferencia del resto de anexos contables, el Anexo XI/XI Bis Específico no está en Anexos generales sino dentro de Justificaciones específicas.",
    "keywords": [
      "anexo xi especifico",
      "anexo 11 bis especifico",
      "justificacion especifica fondos finalistas",
      "justificacion pacto de estado seneca",
      "justificacion gastos ciclos formativos",
      "justificacion programa zts acredita"
    ],
    "related": [
      "ge-anexo-xi-cierre-ejercicio",
      "gestion-economica-adi-ecodigedu",
      "ge-anexo-x-estado-cuentas-rendidas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-cuentas-corrientes-comunidad",
    "title": "Grabar y copiar cuentas corrientes de personal, alumnado y familias para dietas o becas",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Actividad económica",
      "Generación de Ficheros",
      "Ficheros Bancarios",
      "Gestión de Cuentas Corrientes"
    ],
    "description": "Registrar los IBAN de personal del centro, alumnado o tutores legales para agilizar asientos de dietas, desplazamientos, pagos Erasmus, becas AITE o anticipos de caja, y copiarlos al nuevo ejercicio.",
    "tip": "Ruta confirmada en Webcretaría. Esta pantalla no se usa para proveedores comerciales (cuyo IBAN va en la ficha de Proveedores); permite copiar todas las cuentas bancarias del ejercicio anterior en un clic.",
    "keywords": [
      "gestion de cuentas corrientes",
      "iban profesores dietas seneca",
      "cuentas bancarias alumnado erasmus",
      "copiar cuentas corrientes ejercicio anterior",
      "pagos miembros comunidad educativa"
    ],
    "related": [
      "ge-cuaderno-transferencias-q34",
      "ge-copiar-informacion-ejercicio-anterior",
      "proveedores-contratacion-pedidos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-cuaderno-transferencias-q34",
    "title": "Crear, añadir facturas y enviar al banco un Cuaderno de Transferencias Q34 (Editrán / Manual)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Actividad económica",
      "Generación de Ficheros",
      "Ficheros Bancarios",
      "Órdenes de pago Q34"
    ],
    "description": "Agrupar facturas pendientes en una remesa bancaria Q34, enviarla automáticamente al banco vía Editrán (tras la firma de los dos claveros) o descargar el fichero manual y confirmar el abono masivo.",
    "tip": "Ruta confirmada en Webcretaría. Al pulsar Confirmación del abono, Séneca marca como pagadas automáticamente todas las facturas incluidas. Si no usas Editrán, descarga también el PDF en Documentos > Gestión económica > Ficheros bancarios > Órdenes de pago (Q34).",
    "keywords": [
      "cuaderno transferencias q34",
      "ordenes de pago q34",
      "remesa facturas banco editran",
      "pagar varias facturas a la vez seneca",
      "confirmar abono q34",
      "fichero bancario transferencias"
    ],
    "related": [
      "ge-cuentas-corrientes-comunidad",
      "gestion-economica-facturas",
      "conciliacion-bancaria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-fichero-aeat-modelo-190",
    "title": "Generar, cerrar y registrar el fichero AEAT Modelo 190 (Retenciones de IRPF)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Actividad económica",
      "Generación de ficheros",
      "Ficheros AEAT",
      "Retenciones de IRPF (190)"
    ],
    "description": "Crear el lote anual (año natural enero-diciembre) de perceptores con retención de IRPF, cerrar el candado y generar el documento para firma y registro telemático automático antes del 15 de enero.",
    "tip": "Ruta confirmada en Webcretaría. Tras cerrar el candado, el documento a firmar se genera en Documentos > Gestión económica > Ficheros AEAT > Retenciones IRPF (190). El centro nunca lo presenta en Hacienda; lo tramita la Consejería.",
    "keywords": [
      "modelo 190 irpf seneca",
      "retenciones irpf fichero aeat",
      "declaracion anual irpf centro enero",
      "cerrar candado modelo 190",
      "ficheros aeat 190"
    ],
    "related": [
      "ge-fichero-aeat-modelo-347",
      "gestion-economica-facturas",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ge-fichero-aeat-modelo-347",
    "title": "Generar, cerrar y registrar el fichero AEAT Modelo 347 (Pagos a Proveedores)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Actividad económica",
      "Generación de ficheros",
      "Ficheros AEAT",
      "Pagos a Proveedores (347)"
    ],
    "description": "Cargar los pagos a proveedores realizados durante el año natural anterior (enero a diciembre), revisar importes trimestrales, cerrar el candado y firmar electrónicamente antes del 31 de enero.",
    "tip": "Ruta confirmada en Webcretaría. Es obligatorio para todos los centros públicos. Una vez cerrado el candado, genera y firma el PDF en Documentos > Gestión económica > Ficheros AEAT > Pagos a Proveedores (347) y comprueba que aparece el Código de registro telemático.",
    "keywords": [
      "modelo 347 pagos proveedores seneca",
      "fichero aeat 347",
      "operaciones terceras personas centro",
      "presentar 347 enero secretaria",
      "cerrar candado modelo 347"
    ],
    "related": [
      "ge-fichero-aeat-modelo-190",
      "proveedores-contratacion-pedidos",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-solicitar-espacio-centro",
    "title": "Activar el espacio Moodle Centros del centro educativo (Dirección)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Solicitar espacio Moodle"
    ],
    "description": "Solicitar cada curso escolar la creación y activación de la plataforma Moodle Centros del colegio o instituto para habilitar la Sala de Profesorado, el Punto de Encuentro y la creación de aulas.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros (apdo. 2.1). Debe realizarlo un miembro del equipo directivo al inicio de curso con sus credenciales IdEA.",
    "keywords": [
      "activar moodle centros colegio",
      "solicitar espacio moodle centro",
      "habilitar moodle principio de curso",
      "no aparece mi centro en moodle",
      "moodle centros direccion"
    ],
    "related": [
      "moodle-centros",
      "moodle-asignar-rol-gestor",
      "moodle-solicitar-espacio-personal"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-solicitar-espacio-personal",
    "title": "Activar el espacio personal docente en Moodle Centros",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Solicitar espacio personal"
    ],
    "description": "Habilitar tu espacio de pruebas y repositorio personal en Moodle Centros para diseñar actividades, guardar bancos de preguntas y preparar aulas antes de llevarlas al alumnado.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros (apdo. 2.1). Además, durante el primer trimestre suele mantenerse abierta la URL del curso anterior (centrosXX) para descargar copias de seguridad.",
    "keywords": [
      "solicitar espacio personal moodle",
      "activar aula personal docente moodle",
      "moodle personal pruebas",
      "entrar moodle curso anterior",
      "habilitar mi moodle centros"
    ],
    "related": [
      "moodle-solicitar-espacio-centro",
      "moodle-copia-seguridad-curso",
      "moodle-centros"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-asignar-rol-gestor",
    "title": "Asignar el rol Gestor o Creador de cursos en Moodle Centros",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Categoría del centro",
      "Más",
      "Permisos",
      "Asignar Roles",
      "Gestor"
    ],
    "description": "Conceder permisos de Gestor en Moodle Centros a la coordinación TDE o a docentes del equipo para que puedan crear cursos manuales, gestionar libros digitales y configurar el bloque de reservas MRBS.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros Rol Gestor (apdo. 4). Por defecto solo el equipo directivo entra con rol Gestor al inicio de cada curso.",
    "keywords": [
      "asignar rol gestor moodle",
      "dar permisos gestor moodle centros",
      "hacer administrador moodle coordinador tde",
      "creador de cursos moodle",
      "permisos categoria centro moodle"
    ],
    "related": [
      "moodle-solicitar-espacio-centro",
      "moodle-mrbs-configurar-salas",
      "moodle-libros-digitales-gestor"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-copia-seguridad-curso",
    "title": "Realizar una copia de seguridad (.mbz) de un aula virtual en Moodle Centros",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Curso",
      "Más",
      "Reutilización de curso",
      "Copia de seguridad"
    ],
    "description": "Exportar y descargar el archivo .mbz con los temas, tareas, cuestionarios y calificador de tu aula virtual antes del reinicio anual de Moodle Centros para reutilizarlo el próximo curso.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros (apdo. 8). Para conservar intacta la configuración del calificador haz una copia completa pulsando \"Saltar al último paso\" (límite máximo: 2 GB).",
    "keywords": [
      "copia de seguridad moodle",
      "descargar curso moodle mbz",
      "guardar aula virtual para el ano que viene",
      "reutilizacion de curso moodle",
      "backup moodle centros"
    ],
    "related": [
      "moodle-restaurar-importar-curso",
      "moodle-solicitar-espacio-personal",
      "moodle-centros"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-restaurar-importar-curso",
    "title": "Restaurar una copia de seguridad o importar contenidos en un aula de Moodle Centros",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Curso",
      "Más",
      "Reutilización de curso",
      "Restaurar / Importar"
    ],
    "description": "Subir un archivo .mbz a un aula virtual nueva creada con Gestión de Aulas (fusionando sin datos de usuarios) o importar actividades y calificador desde otro curso donde tengas permiso de edición.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros (apdo. 9). Elige siempre \"Restaurar en este curso\" (sobre el aula ya creada con Gestión de Aulas) para mantener la sincronización de alumnado y notas con Séneca.",
    "keywords": [
      "restaurar curso moodle",
      "subir archivo mbz moodle centros",
      "importar contenidos otro curso moodle",
      "recuperar curso del ano pasado moodle",
      "importar calificador moodle"
    ],
    "related": [
      "moodle-copia-seguridad-curso",
      "moodle-activar-aula",
      "moodle-exportar-notas-seneca"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-dividir-curso-grupos",
    "title": "Configurar Grupos separados o dividir un curso en varias aulas de Moodle Centros",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Curso",
      "Configuración",
      "Grupos",
      "Grupos separados"
    ],
    "description": "Trabajar con varias unidades del mismo nivel (por ejemplo 1.º A y 1.º B) dentro de un único curso sincronizado con Séneca separando entregas, foros y calificaciones por grupo.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros (apdo. 4.1). Se recomienda usar Grupos separados en el aula de Gestión de Aulas; si un gestor crea cursos manuales por separado, se pierde la sincronización automática y la exportación de notas a Séneca.",
    "keywords": [
      "dividir curso varios grupos moodle",
      "grupos separados moodle centros",
      "separar 1 a y 1 b en moodle",
      "dos clases mismo curso moodle",
      "configurar grupos aula virtual"
    ],
    "related": [
      "moodle-centros",
      "moodle-sincronizacion",
      "moodle-exportar-notas-seneca"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-mrbs-configurar-salas",
    "title": "Configurar áreas, salas y periodos en el bloque Reserva de Salas (MRBS) de Moodle Centros",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Sala de profesorado",
      "Bloque Reserva de Salas (MRBS)",
      "Administrador",
      "Áreas / Salas / Períodos"
    ],
    "description": "Dar de alta edificios o categorías (Áreas), aulas específicas, bibliotecas o carros de Chromebooks (Salas) y definir los tramos horarios del centro para que el claustro pueda reservarlos online.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros Rol Gestor (apdo. 11.1). Solo usuarios con rol Gestor ven el panel Administrador del bloque MRBS en la Sala de Profesorado.",
    "keywords": [
      "configurar mrbs moodle",
      "crear salas reserva moodle centros",
      "dar de alta carros chromebooks mrbs",
      "bloque reserva de salas administrador",
      "configurar tramos horarios mrbs"
    ],
    "related": [
      "moodle-mrbs-reservar-espacio",
      "moodle-asignar-rol-gestor",
      "espacios-consulta"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-mrbs-reservar-espacio",
    "title": "Reservar un aula, carro de portátiles o espacio común en Moodle Centros (MRBS)",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Sala de profesorado",
      "Bloque Reserva de Salas (MRBS)",
      "Seleccionar área y fecha",
      "Pulsar ⊕"
    ],
    "description": "Reservar el aula de informática, salón de actos, biblioteca, carro de tablets o cualquier recurso compartido del centro para una o varias horas, incluso con repetición semanal.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros Rol Docente (apdo. 10.1). Elige el Área y el día en el calendario, pulsa el icono ⊕ en la franja libre y completa descripción y duración.",
    "keywords": [
      "reservar aula informatica moodle",
      "reservar carro portatiles mrbs",
      "reserva de salas sala profesorado",
      "reservar biblioteca salon actos",
      "mrbs moodle centros"
    ],
    "related": [
      "moodle-mrbs-configurar-salas",
      "espacios-consulta",
      "moodle-centros"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-libros-digitales-gestor",
    "title": "Actualizar catálogo editorial e importar licencias CSV de libros digitales en Moodle Centros",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Área personal",
      "Bloque Gestión de Libros Digitales",
      "Comprobar catálogo / Importar credenciales"
    ],
    "description": "Sincronizar manualmente el catálogo Marsupial de cada editorial, cargar de forma masiva las licencias digitales mediante archivo CSV y asignar o editar claves en Gestionar credenciales.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros Rol Gestor (apdo. 12). Evita que cada alumno tenga que teclear su licencia individualmente al entrar a los contenidos editoriales.",
    "keywords": [
      "gestion de libros digitales moodle",
      "importar licencias libros csv moodle",
      "actualizar catalogo editorial marsupial",
      "gestionar credenciales libros digitales",
      "cargar claves editoriales moodle"
    ],
    "related": [
      "moodle-libros-digitales-docente",
      "moodle-asignar-rol-gestor",
      "cheque-libro"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-libros-digitales-docente",
    "title": "Añadir libros digitales editoriales (Mis libros) y Contenido Remoto a un curso Moodle",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Área personal",
      "Bloque Mis Libros > Añadir",
      "Curso > Añadir actividad o recurso > Contenido Remoto"
    ],
    "description": "Vincular tu licencia editorial por ISBN en el bloque Mis Libros e insertar unidades o actividades interactivas de la editorial dentro de tus aulas virtuales usando el recurso Contenido Remoto.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros Rol Docente (apdo. 6.12). Si el bloque Mis Libros no aparece en el lateral derecho, activa Edición y pulsa Agregar un Bloque > Mis Libros.",
    "keywords": [
      "anadir libro digital moodle",
      "bloque mis libros moodle",
      "contenido remoto editorial moodle",
      "meter licencia isbn libro moodle",
      "actividades libro editorial aula virtual"
    ],
    "related": [
      "moodle-libros-digitales-gestor",
      "moodle-centros",
      "moodle-exportar-notas-seneca"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "moodle-webex-videoconferencia",
    "title": "Crear una sala de videoconferencia Webex educativa desde Moodle Centros",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Moodle Centros",
      "Curso",
      "Activar edición",
      "Añadir actividad o recurso",
      "Herramienta externa (Webex) > New Meeting"
    ],
    "description": "Habilitar tu licencia corporativa Webex (IdEA@educaand.es sin la \"g\") y programar sesiones de videoconferencia o tutorías online dentro de un curso, la Sala de Profesorado o el Punto de Encuentro.",
    "tip": "Ruta confirmada en la Guía Básica oficial EDEA Moodle Centros Rol Docente (apdo. 7.1). Webex viene preinstalado en Sala de Profesorado y Punto de Encuentro; en el resto de aulas se añade como Herramienta externa.",
    "keywords": [
      "videoconferencia webex moodle",
      "crear reunion webex educaand",
      "sala videoconferencia tutoria online",
      "herramienta externa webex moodle",
      "licencia webex junta andalucia"
    ],
    "related": [
      "moodle-centros",
      "citas-tutoria",
      "correo-educaand"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "auxiliares-conversacion-incorporacion",
    "title": "Grabar la incorporación y fecha de llegada de Auxiliares de Conversación en Séneca",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Incorporaciones",
      "Seleccionar Auxiliar de Conversación",
      "Sí (fecha de llegada)"
    ],
    "description": "Registrar oficialmente en Séneca la fecha efectiva de incorporación de la persona Auxiliar de Conversación al centro para activar su alta administrativa y tramitación de pagos.",
    "tip": "Ruta confirmada en las FAQs oficiales de Auxiliares de Conversación (Portal de Programas Internacionales). Es un trámite imprescindible el mismo día en que la persona auxiliar se presenta en el centro.",
    "keywords": [
      "incorporacion auxiliar de conversacion",
      "fecha llegada auxiliar conversacion seneca",
      "dar de alta auxiliar conversacion",
      "personal incorporaciones auxiliar",
      "bilinguismo auxiliar conversacion"
    ],
    "related": [
      "auxiliares-conversacion-cargar-cupo",
      "bilingue-memoria-anual",
      "personal-datos-contacto"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "auxiliares-conversacion-cargar-cupo",
    "title": "Consultar financiación y cargar Auxiliares de Conversación en el centro",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Personal del centro",
      "Auxiliares de Conversación",
      "Adjudicación Provisional",
      "Cargar Auxiliares"
    ],
    "description": "Comprobar la adjudicación provisional y el cupo de financiación asignado al centro para Auxiliares de Conversación y cargarlos en el listado de personal del curso.",
    "tip": "Ruta confirmada en las FAQs oficiales de Auxiliares de Conversación (Programas Internacionales). Para abonarles desde Gestión Económica crea la subcuenta en Gastos diversos > Transferencias a familias e instituciones sin ánimo de lucro.",
    "keywords": [
      "cargar auxiliares de conversacion",
      "adjudicacion provisional auxiliares",
      "cupo financiacion auxiliares conversacion",
      "subcuenta pago auxiliar conversacion",
      "ver auxiliar asignado al centro"
    ],
    "related": [
      "auxiliares-conversacion-incorporacion",
      "gestion-economica-subcuentas",
      "bilingue-memoria-anual"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "biblioweb-lector-reservas-desideratas",
    "title": "Gestionar préstamos propios, reservas y desideratas en BiblioWeb desde Séneca o PASEN",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Séneca Web · iPasen",
    "path": [
      "BiblioWeb Séneca (Séneca Profesorado / PASEN Alumnado y Familias)",
      "Biblioteca",
      "Reservas / Desideratas / Mis préstamos"
    ],
    "description": "Consultar tus préstamos activos e historial lector, reservar ejemplares del catálogo escolar, valorar libros y proponer nuevas adquisiciones (desideratas) a la biblioteca del centro.",
    "tip": "Ruta confirmada en el Portal oficial de Lectura y Bibliotecas Escolares (Junta de Andalucía). El equipo directivo asigna además los perfiles Bibliotecario/a y Ayudante bibliotecario/a en Personal > Personal del centro > Asignación de perfiles.",
    "keywords": [
      "desideratas biblioweb",
      "reservar libro biblioteca pasen",
      "mis prestamos biblioweb seneca",
      "portal publico biblioteca escolar",
      "perfil bibliotecario ayudante bibliotecario"
    ],
    "related": [
      "biblioweb-catalogo",
      "biblioweb-prestamo",
      "biblioweb-lectores"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ipasen-recuperar-clave-idea-alumnado",
    "title": "Recuperar la contraseña IdEA del alumnado para Moodle Centros desde iPasen",
    "category": "Comunicaciones y PASEN",
    "profile": "Tutoría",
    "platform": "Séneca Web · iPasen",
    "path": [
      "iPasen",
      "Comunicaciones",
      "Mensaje Administrador PASEN (Usuarios y contraseñas del alumnado)",
      "Restablecer contraseña"
    ],
    "description": "Indicar a las familias cómo consultar el usuario IdEA de sus hijos/as en el mensaje automático fijado por el Administrador PASEN o restablecer la clave olvidada para acceder a Moodle Centros.",
    "tip": "Ruta confirmada en el Manual oficial de Credenciales del alumnado en PASEN/iPasen. La clave IdEA del alumnado sirve tanto para iPasen alumnado como para Moodle Centros y el correo @g.educaand.es.",
    "keywords": [
      "recuperar contrasena idea alumno",
      "clave moodle alumno ipasen",
      "donde ver usuario idea hijo pasen",
      "administrador pasen usuarios y contrasenas",
      "alumno no puede entrar moodle centros"
    ],
    "related": [
      "credenciales-pasen",
      "usuarios-pasen-clave",
      "moodle-revisar-enrolamiento"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "portal-docente-solicitud-sexenios",
    "title": "Pedir y solicitar el reconocimiento de sexenios en Portal Docente",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Portal Docente",
    "path": [
      "Portal Docente",
      "Trámites",
      "Solicitud de sexenios"
    ],
    "description": "Tramitar telemáticamente el reconocimiento y cobro del complemento de formación permanente (sexenios) en el Portal Docente tras cumplir 6 años de servicio y las 60 horas de formación homologada requeridas.",
    "tip": "Ruta confirmada en el Portal del Profesorado de la Junta de Andalucía. Requiere identificación con certificado digital, Cl@ve o usuario IdEA + DIPA, y comprueba antes tus horas en Personal > Actividad formativa.",
    "keywords": [
      "pedir sexenio en portal docente",
      "solicitar sexenio andalucia",
      "pedir sexenios portal docente",
      "complemento formacion permanente 60 horas",
      "reconocimiento sexenio profesorado",
      "tramite sexenios junta andalucia"
    ],
    "related": [
      "portal-docente",
      "formacion-historial",
      "tarjeta-dipa"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "portal-docente-jubilacion-voluntaria",
    "title": "Tramitar la solicitud de jubilación voluntaria anticipada (Clases Pasivas)",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Portal Docente",
    "path": [
      "Portal Docente",
      "Trámites",
      "Jubilación voluntaria"
    ],
    "description": "Presentar de forma electrónica la solicitud de jubilación voluntaria anticipada del personal funcionario docente (régimen de Clases Pasivas) dentro del plazo oficial establecido cada curso.",
    "tip": "Ruta confirmada en el Portal del Profesorado de la Junta de Andalucía. El plazo ordinario suele abrirse entre enero y febrero para jubilarse a 31 de agosto del curso escolar en vigor.",
    "keywords": [
      "jubilacion voluntaria docente andalucia",
      "pedir jubilacion anticipada clases pasivas",
      "solicitud jubilacion portal docente",
      "jubilarse a los 60 maestro profesor",
      "tramite jubilacion voluntaria"
    ],
    "related": [
      "portal-docente",
      "portal-docente-solicitud-sexenios",
      "datos-personales"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "secretaria-virtual-beca-adriano",
    "title": "Solicitar o presentar alegaciones a la Beca Adriano (Bachillerato y FP)",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Secretaría Virtual de los Centros Educativos",
      "Solicitudes",
      "Beca Adriano"
    ],
    "description": "Cumplimentar la solicitud, consultar el estado o presentar alegaciones y recursos de la Beca Adriano dirigida a alumnado de Bachillerato, FP de Grado Medio/Superior o Enseñanzas Artísticas que no alcanza la nota de la beca general.",
    "tip": "Ruta confirmada en el Portal de Becas y Ayudas de la Consejería de Desarrollo Educativo. Se tramita online con clave iANDe, certificado digital o Cl@ve en la Secretaría Virtual.",
    "keywords": [
      "beca adriano andalucia",
      "solicitar beca adriano secretaria virtual",
      "alegaciones beca adriano",
      "ayuda bachillerato grado medio superior",
      "consultar estado beca adriano"
    ],
    "related": [
      "secretaria-virtual-beca-6000",
      "secretaria-virtual-ayuda-transporte",
      "clave-iande"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "secretaria-virtual-acredita",
    "title": "Inscribirse o presentar alegaciones en el procedimiento ACREDITA (FP)",
    "category": "FP y Empresa",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Secretaría Virtual de los Centros Educativos",
      "Solicitudes",
      "ACREDITA"
    ],
    "description": "Orientar e inscribir a personas adultas en el procedimiento permanente de evaluación y acreditación de competencias profesionales adquiridas por experiencia laboral o formación no formal (Andalucía Acredita).",
    "tip": "Ruta confirmada en la Secretaría Virtual de los Centros Educativos (procedimiento permanente abierto todo el año). Permite también presentar documentación de subsanación y alegaciones.",
    "keywords": [
      "procedimiento acredita andalucia",
      "acreditar competencias profesionales experiencia laboral",
      "inscripcion acredita secretaria virtual",
      "alegaciones acredita fp",
      "convalidar experiencia laboral fp"
    ],
    "related": [
      "fp-curriculo-competencias",
      "fp-dual-proyectos",
      "consejo-orientador"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "biblioweb-tipos-fondos",
    "title": "Consultar y gestionar los tipos de fondos de la biblioteca",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Biblioteca",
      "Gestión del catálogo",
      "Tipos de fondos"
    ],
    "description": "Consulta, filtra, añade y modifica los tipos utilizados para clasificar los fondos bibliográficos de la biblioteca.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 3.2.1, página 17. El manual describe la consulta y gestión de los tipos de fondos. La disponibilidad depende del perfil bibliotecario asignado.",
    "keywords": [
      "biblioteca",
      "tipos de fondos",
      "catalogación",
      "clasificación bibliográfica"
    ],
    "related": [
      "biblioweb-catalogo-ejemplares",
      "biblioweb-catalogo"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "biblioweb-catalogo-ejemplares",
    "title": "Consultar el catálogo de ejemplares de la biblioteca",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Biblioteca",
      "Gestión del catálogo",
      "Catálogo"
    ],
    "description": "Consulta y filtra los ejemplares registrados en la biblioteca por código, título, ISBN, autor, tipo, estado, ubicación y disponibilidad.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 4.1, página 36. La pantalla Catálogo muestra el listado de ejemplares y sus filtros. La disponibilidad depende del perfil bibliotecario asignado.",
    "keywords": [
      "biblioteca",
      "catálogo",
      "ejemplares",
      "buscar libros",
      "ISBN",
      "disponibilidad"
    ],
    "related": [
      "biblioweb-tipos-fondos",
      "biblioweb-gestion-prestamos",
      "biblioweb-catalogo"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "biblioweb-gestion-prestamos",
    "title": "Consultar y gestionar los préstamos de la biblioteca",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Biblioteca",
      "Gestión de préstamos"
    ],
    "description": "Accede al listado de préstamos activos, aplica filtros y consulta el detalle y el estado de cada préstamo. La pantalla permite incluir el histórico.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 6.2, página 75. El manual describe el listado de préstamos y sus filtros. La disponibilidad depende del perfil bibliotecario asignado.",
    "keywords": [
      "biblioteca",
      "préstamos",
      "devoluciones",
      "préstamos activos",
      "histórico"
    ],
    "related": [
      "biblioweb-prestamo",
      "biblioweb-devolucion",
      "biblioweb-gestion-reservas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "biblioweb-gestion-reservas",
    "title": "Consultar y gestionar las reservas de la biblioteca",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Biblioteca",
      "Gestión de reservas"
    ],
    "description": "Consulta las reservas activas, filtra por fecha, ejemplar o lector y accede al detalle y estado de cada reserva.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 7.2, página 88. El manual describe el listado de reservas y sus filtros. La disponibilidad depende del perfil bibliotecario asignado.",
    "keywords": [
      "biblioteca",
      "reservas",
      "reservar libros",
      "gestión de reservas"
    ],
    "related": [
      "biblioweb-gestion-prestamos",
      "biblioweb-mis-reservas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "biblioweb-gestion-desideratas",
    "title": "Consultar y gestionar las desideratas de la biblioteca",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Biblioteca",
      "Gestión de desideratas"
    ],
    "description": "Consulta las solicitudes de compra realizadas por los lectores, filtra por fecha, estado, título o ISBN y accede a su detalle.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 8.1, página 97. El manual describe la consulta, filtrado y gestión de desideratas. La disponibilidad depende del perfil bibliotecario asignado.",
    "keywords": [
      "biblioteca",
      "desideratas",
      "solicitudes de compra",
      "propuestas de libros"
    ],
    "related": [
      "biblioweb-mis-desideratas",
      "biblioweb-catalogo-ejemplares"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "biblioweb-mis-prestamos",
    "title": "Consultar mi historial de préstamos de biblioteca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iPasen",
    "path": [
      "Biblioteca",
      "Mis préstamos"
    ],
    "description": "Consulta el listado de préstamos propios realizados en la biblioteca.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 14.3, página 149. El manual identifica esta opción para los perfiles Profesorado y Lector/a. En Pasen existe una opción equivalente para alumnado y tutores legales.",
    "keywords": [
      "biblioteca",
      "mis préstamos",
      "historial de préstamos",
      "libros prestados"
    ],
    "related": [
      "biblioweb-mis-reservas",
      "biblioweb-mis-desideratas",
      "biblioweb-lector-reservas-desideratas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "biblioweb-mis-reservas",
    "title": "Consultar y gestionar mis reservas de biblioteca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iPasen",
    "path": [
      "Biblioteca",
      "Mis reservas"
    ],
    "description": "Consulta el historial de reservas propias y filtra las reservas registradas.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 14.2, página 144. El manual identifica esta opción para los perfiles Profesorado y Lector/a. En Pasen existe una opción equivalente para alumnado y tutores legales.",
    "keywords": [
      "biblioteca",
      "mis reservas",
      "historial de reservas",
      "reserva de libros"
    ],
    "related": [
      "biblioweb-mis-prestamos",
      "biblioweb-gestion-reservas",
      "biblioweb-lector-reservas-desideratas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "biblioweb-mis-desideratas",
    "title": "Consultar y gestionar mis desideratas de biblioteca",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Séneca Web · iPasen",
    "path": [
      "Biblioteca",
      "Mis desideratas"
    ],
    "description": "Consulta y gestiona las propias solicitudes de compra de libros o fondos realizadas a la biblioteca.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 14.5, página 154. El manual identifica esta opción para los perfiles Profesorado y Lector/a. En Pasen existe una opción equivalente para alumnado y tutores legales.",
    "keywords": [
      "biblioteca",
      "mis desideratas",
      "solicitudes de compra",
      "proponer libros"
    ],
    "related": [
      "biblioweb-gestion-desideratas",
      "biblioweb-mis-prestamos",
      "biblioweb-lector-reservas-desideratas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "biblioweb-traspasos-enviados",
    "title": "Consultar solicitudes de traspaso interbibliotecario enviadas",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Biblioteca",
      "Traspasos interbibliotecarios",
      "Solicitudes enviadas"
    ],
    "description": "Consulta los traspasos interbibliotecarios de ejemplares solicitados a otras bibliotecas.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 12.2, página 117. El manual identifica la consulta de solicitudes enviadas. La disponibilidad depende del perfil bibliotecario y del ámbito de visión asignado.",
    "keywords": [
      "biblioteca",
      "traspaso interbibliotecario",
      "solicitudes enviadas",
      "préstamo entre bibliotecas"
    ],
    "related": [
      "biblioweb-traspasos-recibidos",
      "biblioweb-catalogo-ejemplares"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "biblioweb-traspasos-recibidos",
    "title": "Consultar solicitudes de traspaso interbibliotecario recibidas",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Biblioteca",
      "Traspasos interbibliotecarios",
      "Solicitudes recibidas"
    ],
    "description": "Consulta los traspasos interbibliotecarios de ejemplares recibidos de otras bibliotecas.",
    "tip": "Ruta expresamente indicada en el Manual de Gestión de Bibliotecas Escolares de Séneca, versión 1.4, apartado 12.3, página 118. El manual identifica la consulta de solicitudes recibidas. La disponibilidad depende del perfil bibliotecario y del ámbito de visión asignado.",
    "keywords": [
      "biblioteca",
      "traspaso interbibliotecario",
      "solicitudes recibidas",
      "préstamo entre bibliotecas"
    ],
    "related": [
      "biblioweb-traspasos-enviados",
      "biblioweb-catalogo-ejemplares"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://www.ipepsevilla.es/pub/guiaprofesorado/Manual_gestion_bibliotecas_escolares_V4.pdf"
    ]
  },
  {
    "id": "fp-vision-global-modulo",
    "title": "Consultar la visión global de evaluación de un módulo profesional",
    "category": "FP y Empresa",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Evaluación",
      "Currículo por competencias FP",
      "Evaluación del alumnado",
      "Visión global por módulo"
    ],
    "description": "Consulta la valoración global, la nota propuesta y las calificaciones de los resultados de aprendizaje y criterios de un módulo profesional. Permite revisar la propuesta de evaluación y, según permisos y configuración, trasladarla a la evaluación.",
    "tip": "Ruta descrita expresamente en el material «Cuaderno de clase y herramientas de Séneca para la evaluación en FP» (IES Luis Vélez de Guevara, junio de 2023), páginas 18 y 26. La guía muestra la pantalla y sus filtros. Es una verificación documental; debe comprobarse la disponibilidad actual y el perfil en la instalación del centro.",
    "keywords": [
      "fp",
      "evaluación fp",
      "módulo profesional",
      "visión global módulo",
      "nota propuesta",
      "resultados aprendizaje"
    ],
    "related": [
      "fp-vision-global-ra",
      "fp-curriculo-competencias"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/iesluisvelezdeguevara/files/2023/06/Apuntes-cuaderno-S%C3%A9neca-FP.pdf"
    ]
  },
  {
    "id": "fp-vision-global-ra",
    "title": "Consultar la visión global por resultado de aprendizaje (FP)",
    "category": "FP y Empresa",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Evaluación",
      "Currículo por competencias FP",
      "Evaluación del alumnado",
      "Visión global por resultado de aprendizaje"
    ],
    "description": "Consulta la evaluación del alumnado desglosada por resultados de aprendizaje, con la valoración global y la propuesta de evaluación del módulo.",
    "tip": "La ruta «Evaluación > Currículo por competencias FP > Evaluación del alumnado > Visión global por RA» aparece expresamente en el material «Cuaderno de clase y herramientas de Séneca para la evaluación en FP» (junio de 2023), página 26, junto con la descripción de la pantalla. Es verificación documental, no una prueba de acceso en directo; confirmar permisos y vigencia en el centro.",
    "keywords": [
      "fp",
      "resultado aprendizaje",
      "ra",
      "evaluación por ra",
      "nota por resultado aprendizaje"
    ],
    "related": [
      "fp-vision-global-modulo",
      "fp-curriculo-competencias"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/iesluisvelezdeguevara/files/2023/06/Apuntes-cuaderno-S%C3%A9neca-FP.pdf"
    ]
  },
  {
    "id": "utilidades-gestionar-accesos-directos",
    "title": "Configurar y ordenar los accesos directos del usuario",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Configuración del usuario",
      "Accesos directos del usuario"
    ],
    "description": "Gestiona el panel de accesos directos personales: añade opciones del menú de Séneca, selecciona su icono y establece el orden de presentación.",
    "tip": "La ruta «Utilidades > Configuración del usuario > Accesos directos del usuario» aparece identificada en la guía rápida del IES Odiel (febrero de 2026). La guía de Hoja de ruta de Séneca (1 de noviembre de 2024) documenta el acceso mediante el icono del rayo, la configuración con el engranaje, la opción «Nuevo», la selección del menú, el icono y el orden. Verificación documental; la visibilidad puede variar por perfil o versión.",
    "keywords": [
      "accesos directos",
      "favoritos",
      "rayo",
      "configurar menú",
      "atajos",
      "personalizar seneca"
    ],
    "related": [
      "perfil-defecto",
      "datos-personales",
      "documentos-favoritos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-19",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/iesodiel/files/2026/02/Guia-de-uso-PDI-IES-Odiel.pdf",
      "https://blogsaverroes.juntadeandalucia.es/hojaderuta/2024/11/01/los-accesos-directos-en-seneca/"
    ]
  },
  {
    "id": "competencia-digital-test",
    "title": "Realizar el test de Competencia Digital Docente",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Competencia Digital Docente",
      "Test CDD"
    ],
    "description": "Accede al test de Competencia Digital Docente para cumplimentarlo y consultar el resultado individual disponible en Séneca.",
    "tip": "La página de recursos del IES Lauretum identifica expresamente la ruta Personal > Competencia Digital Docente > Test CDD. La fuente describe el acceso al test; no acredita que el menú siga visible para todos los perfiles o convocatorias.",
    "keywords": [
      "competencia digital docente",
      "CDD",
      "test CDD",
      "resultado individual"
    ],
    "related": [
      "consultar-cdd",
      "tde-rubrica-autodiagnostico",
      "formacion-cep"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/ieslauretum/tde-formacion-para-turtores-ras/"
    ]
  },
  {
    "id": "informe-personal-cumplimentar",
    "title": "Cumplimentar el informe personal del alumnado",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Informes personales",
      "Cumplimentar informes"
    ],
    "description": "Accede a los informes personales, selecciona curso, unidad e informe, actualiza el listado y cumplimenta la información correspondiente a cada alumno o alumna.",
    "tip": "La página del IES Lauretum detalla esta secuencia para cumplimentar informes personales y observaciones del alumnado. La ruta se incorpora como documented; confirmar la denominación exacta del menú en la versión activa.",
    "keywords": [
      "informe personal",
      "observaciones",
      "tutoría",
      "cumplimentar informe"
    ],
    "related": [
      "evaluacion-informe-individualizado",
      "informe-traslado",
      "informe-final-etapa-6ep"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/ieslauretum/tde-formacion-para-turtores-ras/"
    ]
  },
  {
    "id": "informe-oficial-expediente-electronico",
    "title": "Consultar el informe oficial de evaluación y el expediente electrónico",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Información sobre la evolución educativa"
    ],
    "description": "Accede a la información oficial de evaluación y al expediente electrónico del alumnado desde el módulo de evolución educativa.",
    "tip": "La guía de Séneca para el profesorado identifica esta ruta y señala que el acceso corresponde al perfil directivo y al profesorado que ejerce la tutoría. No se crea una subruta no descrita por la fuente.",
    "keywords": [
      "informe oficial de evaluación",
      "expediente electrónico",
      "evolución educativa"
    ],
    "related": [
      "transito-informacion",
      "expediente-academico-6ep",
      "historial-academico-6ep"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/senecaprofesorado/generacion-de-documentos/"
    ]
  },
  {
    "id": "cuaderno-cargar-grupos-alumnado",
    "title": "Cargar o actualizar los grupos de alumnado del Cuaderno de clase",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Mis alumnos y alumnas",
      "Grupo de alumnos/as"
    ],
    "description": "Carga los grupos de alumnado en el Cuaderno de clase o actualiza la selección cuando hayan cambiado el horario o los grupos asignados.",
    "tip": "El documento Cuaderno Séneca (enero de 2026) indica expresamente esta ruta desde el perfil Profesorado y describe la acción de aceptar para cargar o actualizar los grupos.",
    "keywords": [
      "cargar grupos",
      "actualizar grupos",
      "cuaderno de clase",
      "mis alumnos"
    ],
    "related": [
      "grupos-alumnos",
      "cuaderno-parametros-configuracion",
      "cuaderno-actividades"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/ceipsanjoseartesano/files/2026/01/Cuaderno-Seneca.docx.pdf"
    ]
  },
  {
    "id": "cuaderno-parametros-configuracion",
    "title": "Configurar los parámetros del Cuaderno de clase",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Cuaderno de clase",
      "Parámetros"
    ],
    "description": "Accede a la configuración de parámetros del Cuaderno de clase, donde se gestionan categorías evaluables y opciones de actitud y comentarios.",
    "tip": "El documento Cuaderno Séneca (enero de 2026) identifica expresamente la ruta Parámetros y describe las categorías evaluables, actitud y comentarios. La configuración concreta puede variar según etapa y currículo cargado.",
    "keywords": [
      "parámetros",
      "configuración cuaderno",
      "categorías evaluables",
      "actitud",
      "comentarios"
    ],
    "related": [
      "cuaderno-crear-categorias",
      "cuaderno-modelo-calificacion",
      "cuaderno-visibilidad-familias"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/ceipsanjoseartesano/files/2026/01/Cuaderno-Seneca.docx.pdf"
    ]
  },
  {
    "id": "cuaderno-crear-categorias",
    "title": "Crear categorías evaluables en el Cuaderno de clase",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Cuaderno de clase",
      "Parámetros"
    ],
    "description": "Crea categorías evaluables indicando descripción, abreviatura, orden de presentación y si la categoría es diaria o no diaria.",
    "tip": "El documento Cuaderno Séneca (enero de 2026) detalla la opción Parámetros/+ y los campos de creación de categorías. Es una acción dentro de la pantalla Parámetros, no un menú independiente.",
    "keywords": [
      "crear categoría",
      "categorías evaluables",
      "parámetros",
      "diaria",
      "no diaria"
    ],
    "related": [
      "cuaderno-parametros-configuracion",
      "cuaderno-config",
      "cuaderno-actividades"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/ceipsanjoseartesano/files/2026/01/Cuaderno-Seneca.docx.pdf"
    ]
  },
  {
    "id": "cuaderno-resumen-vision-global",
    "title": "Consultar el resumen del Cuaderno y la visión global por área o materia",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Cuaderno de clase",
      "Cuaderno"
    ],
    "description": "Selecciona curso y trimestre y abre la opción Resumen para consultar el ajuste y la propuesta de nota; la visión global por área o materia permite revisar los criterios evaluados.",
    "tip": "El documento Cuaderno Séneca (enero de 2026) indica la ruta hasta Cuaderno y la acción de abrir Resumen en la parte superior derecha. También describe la consulta de la visión global por área/materia.",
    "keywords": [
      "resumen cuaderno",
      "visión global",
      "área",
      "materia",
      "criterios evaluados",
      "propuesta de nota"
    ],
    "related": [
      "cuaderno-trasladar-notas",
      "informe-anual-vision-global",
      "cuaderno-calificar"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/ceipsanjoseartesano/files/2026/01/Cuaderno-Seneca.docx.pdf"
    ]
  },
  {
    "id": "cuaderno-documentos-profesor",
    "title": "Generar documentos del Cuaderno de clase",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Documentos",
      "Alumnado",
      "Seguimiento académico",
      "Cuaderno del profesor"
    ],
    "description": "Accede al árbol de documentos para generar documentos relacionados con el Cuaderno del profesor, como actividades evaluables y resumen del cuaderno.",
    "tip": "El documento Cuaderno Séneca (enero de 2026) cita expresamente esta ruta para descargar documentos en PDF. La guía de Séneca para el profesorado confirma además el árbol Utilidades > Documentos > Alumnado > Seguimiento académico para informes del Cuaderno.",
    "keywords": [
      "documentos cuaderno",
      "cuaderno del profesor",
      "descargar pdf",
      "actividades evaluables",
      "resumen cuaderno"
    ],
    "related": [
      "informes-cuaderno",
      "cuaderno-resumen-vision-global",
      "pedir-documentos"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20",
    "sources": [
      "https://blogsaverroes.juntadeandalucia.es/ceipsanjoseartesano/files/2026/01/Cuaderno-Seneca.docx.pdf",
      "https://blogsaverroes.juntadeandalucia.es/senecaprofesorado/generacion-de-documentos/"
    ]
  },
  {
    "id": "delegados-familias-unidad",
    "title": "Registrar delegados y delegadas de familias (madres y padres) por unidad",
    "category": "Comunicaciones y PASEN",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Unidades",
      "Delegadas o Delegados de madres y padres"
    ],
    "description": "Dar de alta y mantener el registro oficial de las madres y padres delegados de cada unidad/clase del centro para facilitar la coordinación y comunicación con las familias.",
    "tip": "Puede registrarlo tanto el equipo directivo (perfil Dirección) como el tutor o tutora de la unidad.",
    "keywords": [
      "delegados de padres y madres",
      "delegadas de familias",
      "delegado de clase familias",
      "registrar delegado padres unidad",
      "delegados madres padres seneca"
    ],
    "related": [
      "unidades-consulta",
      "tutoria-relacion",
      "avisos-pasen"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20"
  },
  {
    "id": "convivencia-equipo-trabajo",
    "title": "Registrar el equipo de trabajo y coordinación del Plan de Convivencia",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Proyectos Educativos",
      "Convivencia Escolar",
      "Equipo de trabajo"
    ],
    "description": "Incorporar al profesorado miembro del equipo de trabajo y a la persona coordinadora de Convivencia Escolar (y Bienestar) del centro para su reconocimiento y posterior certificación.",
    "tip": "Es imprescindible registrar aquí a la persona coordinadora y al equipo de trabajo para que puedan descargar su certificación oficial al finalizar el curso.",
    "keywords": [
      "equipo de trabajo plan de convivencia",
      "coordinador convivencia escolar seneca",
      "certificacion convivencia escolar",
      "coordinacion bienestar proteccion convivencia",
      "alta equipo convivencia"
    ],
    "related": [
      "memoria-escuela-paz",
      "programas-descargar-certificacion-individual",
      "certificados-planes-programas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20"
  },
  {
    "id": "personal-estadillo-mensual-ausencias",
    "title": "Generar el estadillo mensual de ausencias del personal y Libro de registro",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Ausencias",
      "Relación partes mensuales"
    ],
    "description": "Generar el parte o estadillo mensual con todas las ausencias del personal del centro (justificadas e injustificadas) y tramitarlo para su firma digital y puesta a disposición de Inspección.",
    "tip": "Para descargar el documento oficial en PDF accede a: Documentos que se pueden pedir > Personal del centro > Ausencias > Libro de registro. Recuerda no reflejar diagnósticos médicos en el estadillo.",
    "keywords": [
      "estadillo mensual de ausencias",
      "relacion partes mensuales personal",
      "libro de registro ausencias profesorado",
      "parte mensual faltas docentes",
      "firmar estadillo ausencias inspeccion"
    ],
    "related": [
      "ausencia-personal-consulta",
      "resolver-permisos-direccion",
      "personal-anexo-c-acta-presencia"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20"
  },
  {
    "id": "personal-anexo-c-acta-presencia",
    "title": "Generar el Anexo C: Acta de presencia horaria del personal",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos que se pueden pedir",
      "Personal",
      "Control de Presencia",
      "Anexo C: Acta Presencia Horaria"
    ],
    "description": "Obtener el documento oficial Anexo C para recoger y controlar la presencia horaria del personal del centro distribuida por tramos horarios.",
    "tip": "Complementa el módulo de control de presencia (Personal > Control de presencia > Registro de fichajes) y permite generar el soporte documental oficial de firmas por tramos horarios.",
    "keywords": [
      "anexo c acta presencia horaria",
      "control de presencia por tramos",
      "acta presencia horaria profesorado",
      "hoja firmas asistencia personal seneca",
      "documento anexo c control presencia"
    ],
    "related": [
      "control-presencia",
      "control-presencia-registro",
      "personal-estadillo-mensual-ausencias"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20"
  },
  {
    "id": "biblioteca-acta-certificacion-participacion",
    "title": "Generar el Acta de certificación de la participación en Biblioteca Escolar",
    "category": "Documentos y Firmas",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Documentos",
      "Centro",
      "Organización y funcionamiento de bibliotecas",
      "Acta de certificación de la participación"
    ],
    "description": "Generar el acta oficial de participación de la persona responsable de la biblioteca escolar y del profesorado miembro del equipo de apoyo tras validar la memoria anual, para su envío a la bandeja de firmas de Dirección.",
    "tip": "La genera la persona responsable de la biblioteca (perfil Coordinación). Una vez firmada en la bandeja de firmas de Dirección, cada participante podrá descargar su certificado individual en Centro > Premios y Proyectos educativos > Certificaciones de participación.",
    "keywords": [
      "acta certificacion participacion biblioteca",
      "certificar equipo de apoyo biblioteca escolar",
      "certificado responsable biblioteca seneca",
      "organizacion y funcionamiento de bibliotecas acta",
      "firmar acta biblioteca direccion"
    ],
    "related": [
      "memoria-biblioteca",
      "programas-descargar-certificacion-individual",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-20"
  },
  {
    "id": "admision-documentacion-inicial-marzo",
    "title": "Generar la documentación inicial y certificado de publicación del proceso de admisión (antes del 1 de marzo)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Admisión",
      "Enseñanzas de segundo ciclo infantil a bachillerato",
      "Documento para la publicación de la documentación inicial"
    ],
    "phases": [
      {
        "title": "Paso 1 · Consultar la Autorización de la Oferta Educativa enviada por Delegación",
        "path": [
          "Comunicaciones",
          "Registro Electrónico",
          "Libro de entrada"
        ]
      },
      {
        "title": "Paso 2 · Generar y firmar el Documento para la publicación de la documentación inicial",
        "path": [
          "Documentos",
          "Alumnado",
          "Admisión",
          "Enseñanzas de segundo ciclo infantil a bachillerato",
          "Documento para la publicación de la documentación inicial"
        ]
      },
      {
        "title": "Paso 3 · Generar y firmar el Certificado de publicación de la documentación inicial",
        "path": [
          "Documentos",
          "Alumnado",
          "Admisión",
          "Enseñanzas de segundo ciclo infantil a bachillerato",
          "Certificado de publicación de la documentación inicial"
        ]
      }
    ],
    "description": "Genera, firma desde Dirección y expone en el tablón de anuncios la oferta educativa y los documentos obligatorios previos al inicio del plazo ordinario de escolarización del 1 de marzo.",
    "keywords": [
      "escolarización",
      "admisión",
      "marzo",
      "oferta educativa",
      "plazas vacantes",
      "vacantes",
      "documentación inicial",
      "tablón de anuncios",
      "certificado publicación"
    ],
    "tip": "Pasan unos días desde que llega la Autorización de la oferta educativa al Libro de entrada hasta que Séneca habilita la generación de estos documentos.",
    "status": "verified",
    "verifiedAt": "2026-12-23"
  },
  {
    "id": "admision-mapa-callejero-influencia",
    "title": "Descargar el Mapa y el Callejero del área de influencia del centro (escolarización)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Admisión",
      "Enseñanzas de segundo ciclo infantil a bachillerato",
      "Mapa del área de influencia"
    ],
    "phases": [
      {
        "title": "Mapa del área de influencia",
        "path": [
          "Documentos",
          "Alumnado",
          "Admisión",
          "Enseñanzas de segundo ciclo infantil a bachillerato",
          "Mapa del área de influencia"
        ]
      },
      {
        "title": "Callejero del área de influencia",
        "path": [
          "Documentos",
          "Alumnado",
          "Admisión",
          "Enseñanzas de segundo ciclo infantil a bachillerato",
          "Callejero del área de influencia"
        ]
      }
    ],
    "description": "Descarga los planos y la relación de calles del área de influencia y áreas limítrofes para su exposición obligatoria en el tablón de anuncios durante el proceso de admisión.",
    "keywords": [
      "mapa",
      "callejero",
      "área de influencia",
      "zonas",
      "escolarización",
      "admisión",
      "calles",
      "direcciones catastrales",
      "baremación domicilio"
    ],
    "tip": "El mapa y el callejero no requieren firma electrónica de Dirección; basta con descargarlos y exponerlos junto a la documentación inicial.",
    "status": "verified",
    "verifiedAt": "2026-12-23"
  },
  {
    "id": "admision-grabar-solicitudes-baremacion",
    "title": "Grabar solicitudes de admisión (Anexo III), consolidar teletramitadas y baremar (del 1 al 31 de marzo)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Admisión",
      "Relación de solicitudes",
      "Año académico (próximo curso)",
      "Admisión Régimen General",
      "Añadir"
    ],
    "description": "Registra solicitudes de escolarización presentadas en papel, consolida las recibidas por Secretaría Virtual y revisa los cruces y puntos de baremación de cada solicitante.",
    "keywords": [
      "escolarización",
      "admisión",
      "marzo",
      "anexo iii",
      "grabar solicitudes",
      "teletramitadas",
      "consolidar",
      "baremación",
      "baremo",
      "puntos",
      "hermanos",
      "renta",
      "trámite de audiencia",
      "alegaciones"
    ],
    "tip": "Si una familia presenta dos solicitudes teletramitadas, marca primero la ya consolidada como errónea antes de consolidar la nueva; si no, pasará a estado NO PROCEDE.",
    "status": "verified",
    "verifiedAt": "2026-12-23"
  },
  {
    "id": "informe-personal-traslado-cumplimentar",
    "title": "Cumplimentar el Informe personal por traslado antes de confirmar un cambio de centro",
    "category": "Documentos y Firmas",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Informe personal",
      "Cumplimentar informe"
    ],
    "description": "Elabora el informe personal oficial del alumnado que se traslada a otro centro durante el curso para firmarlo y remitirlo por Ventanilla Electrónica Intercentros.",
    "keywords": [
      "informe personal",
      "traslado",
      "cambio de centro",
      "expediente",
      "ventanilla electrónica intercentros",
      "baja alumno"
    ],
    "tip": "Cumplimenta, genera y firma siempre este informe ANTES de confirmar el traslado de matrícula en Séneca.",
    "status": "verified",
    "verifiedAt": "2026-12-23"
  },
  {
    "id": "solicitud-proa-prex-masdeporte",
    "title": "Solicitar servicios no PAC: PROA Andalucía, PREX o Más Deporte",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios ofertados",
      "Resto de servicios",
      "Solicitud de servicios no PAC"
    ],
    "description": "Cumplimenta la solicitud anual del centro para participar en programas y servicios educativos no PAC como PROA Andalucía, Programa de Refuerzo de Lengua Extranjera (PREX) o Más Deporte.",
    "keywords": [
      "proa",
      "prex",
      "más deporte",
      "servicios no pac",
      "acompañamiento escolar",
      "mentores",
      "refuerzo lengua extranjera",
      "solicitar programa"
    ],
    "tip": "Al terminar de rellenar grupos, mentores o usuarios estimados, recuerda siempre pulsar Validar y cerrar el candado.",
    "status": "verified",
    "verifiedAt": "2026-12-23"
  },
  {
    "id": "proa-certificacion-participacion",
    "title": "Generar la certificación de participación en PROA Andalucía (coordinación, mentores y profesorado)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Centro",
      "Planes y Proyectos Educativos",
      "PROA",
      "Certificación"
    ],
    "description": "Genera los certificados oficiales de coordinación, mentores acompañantes y profesorado participante en PROA Andalucía para enviarlos a la bandeja de firmas de Dirección.",
    "keywords": [
      "proa",
      "certificación",
      "certificado proa",
      "mentores",
      "coordinador proa",
      "acompañamiento escolar",
      "bandeja de firmas"
    ],
    "tip": "Una vez generado el documento en PDF, envíalo a la bandeja de firmas de Dirección para que tenga validez oficial.",
    "status": "verified",
    "verifiedAt": "2026-12-23"
  },
  {
    "id": "sobres-matricula-secretaria-virtual",
    "title": "Consolidar sobres de matrícula definitiva y provisional de Secretaría Virtual",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Sobre de Matrícula",
      "Relación de sobres presentados"
    ],
    "phases": [
      {
        "title": "Paso 1 · Revisar estado y consolidar los sobres presentados",
        "path": [
          "Alumnado",
          "Matriculación",
          "Sobre de Matrícula",
          "Relación de sobres presentados"
        ],
        "note": "Consulta los sobres en estado FINALIZADO, PRESENTADO o ANULADO y consolida los presentados para que pasen a la relación de matrículas del centro."
      },
      {
        "title": "Paso 2 · Revisar matrículas teletramitadas y provisionales",
        "path": [
          "Alumnado",
          "Matriculación",
          "Relación de Matrículas",
          "Considerar matrículas que han: sido presentadas por teletramitación"
        ],
        "note": "Si el alumnado queda pendiente de la evaluación extraordinaria, podrás validar su matrícula provisional desde esta misma relación."
      },
      {
        "title": "Paso 3 · Consolidar la matrícula definitiva tras la evaluación extraordinaria",
        "path": [
          "Alumnado",
          "Matriculación",
          "Relación de matrículas"
        ],
        "note": "Una vez celebrada la evaluación extraordinaria y grabada la promoción del alumnado, consolida la matrícula definitiva en el curso que corresponda."
      }
    ],
    "description": "Revisa el estado de los sobres electrónicos enviados por las familias desde la Secretaría Virtual y consolida las matrículas definitivas o provisionales en Séneca.",
    "tip": "Consolida siempre los sobres presentados antes de emitir la Certificación de Matrículas de julio o septiembre para que el recuento de alumnado sea exacto.",
    "keywords": [
      "sobre de matricula",
      "sobres de matricula",
      "sobres presentados",
      "secretaria virtual",
      "consolidar sobres",
      "teletramitacion",
      "matricula telematica",
      "matricula definitiva",
      "matricula provisional",
      "finalizado",
      "presentado",
      "anulado"
    ],
    "related": [
      "matriculacion-provisional-teletramitacion",
      "matriculacion-provisional-manual-masiva",
      "admision-matriculacion",
      "certificacion-matriculas-centro"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "matriculacion-provisional-teletramitacion",
    "title": "Registrar matrícula provisional procedente de Secretaría Virtual (teletramitación)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Relación de Matrículas",
      "Considerar matrículas que han: sido presentadas por teletramitación"
    ],
    "phases": [
      {
        "title": "Paso 1 · Filtrar las matrículas teletramitadas del próximo curso",
        "path": [
          "Alumnado",
          "Matriculación",
          "Relación de Matrículas",
          "Considerar matrículas que han: sido presentadas por teletramitación"
        ],
        "note": "Selecciona el año académico del próximo curso y la enseñanza; Séneca mostrará la situación académica actual, el total de materias pendientes y dos filas por alumno (los dos cursos posibles)."
      },
      {
        "title": "Paso 2 · Marcar «Matrícula Provisional» en el curso previsto y validar",
        "path": [
          "Alumnado",
          "Matriculación",
          "Relación de Matrículas",
          "Marcar «Matrícula Provisional»",
          "Validar"
        ],
        "note": "Marca la casilla «Matrícula Provisional» en la fila del curso en el que previsiblemente se matriculará el alumno/a y pulsa Validar."
      }
    ],
    "description": "Valida en Séneca las matrículas provisionales enviadas por teletramitación para alumnado que promociona o repite en función de la evaluación extraordinaria.",
    "tip": "Fíjate bien en las dos filas que muestra Séneca por cada alumno pendiente de extraordinaria y marca el check «Matrícula Provisional» únicamente en el curso estimado antes de validar.",
    "keywords": [
      "matricula provisional",
      "matriculacion provisional",
      "teletramitacion",
      "secretaria virtual",
      "materias pendientes",
      "evaluacion extraordinaria",
      "validar matricula provisional",
      "dos filas",
      "curso siguiente"
    ],
    "related": [
      "sobres-matricula-secretaria-virtual",
      "matriculacion-provisional-manual-masiva",
      "certificacion-matriculas-centro",
      "admision-matriculacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "matriculacion-provisional-manual-masiva",
    "title": "Grabar matrícula provisional manual o masiva (y borrar errores)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Matriculación provisional",
      "Añadir matrículas de forma masiva"
    ],
    "phases": [
      {
        "title": "Paso 1 · Grabar antes las matrículas definitivas de ventanilla",
        "path": [
          "Alumnado",
          "Matriculación",
          "Relación de Matrículas",
          "Considerar matrículas que han: sido presentadas en"
        ],
        "note": "Graba primero las matrículas definitivas presentadas en el centro (y consolida las teletramitadas) para que no queden duplicadas al lanzar el proceso masivo."
      },
      {
        "title": "Paso 2 · Añadir matrículas provisionales de forma masiva",
        "path": [
          "Alumnado",
          "Matriculación",
          "Matriculación provisional",
          "Añadir matrículas de forma masiva"
        ],
        "note": "Séneca propone automáticamente el mismo curso si el alumno tiene 5 o más materias pendientes y el curso siguiente si tiene 4 o menos, pudiendo ajustarlo si procede."
      },
      {
        "title": "Paso 3 · Borrar errores o formalizar la definitiva tras la extraordinaria",
        "path": [
          "Alumnado",
          "Matriculación",
          "Matriculación provisional",
          "Menú emergente → Borrar"
        ],
        "note": "Para eliminar una matrícula provisional errónea usa el menú emergente «Borrar». Tras la evaluación extraordinaria, formaliza la matrícula definitiva en Alumnado > Matriculación > Relación de matrículas."
      }
    ],
    "description": "Genera de forma manual o masiva las matrículas provisionales del alumnado pendiente de evaluación extraordinaria, o elimina registros provisionales incorrectos.",
    "tip": "Recuerda que la carga masiva clasifica por defecto según el número de materias pendientes (5 o más → mismo curso; 4 o menos → curso siguiente), pero conviene revisarla antes de certificar matrículas en julio.",
    "keywords": [
      "matriculacion provisional",
      "matricula provisional masiva",
      "anadir matriculas de forma masiva",
      "borrar matricula provisional",
      "ventanilla",
      "materias pendientes",
      "julio",
      "septiembre",
      "evaluacion extraordinaria"
    ],
    "related": [
      "matriculacion-provisional-teletramitacion",
      "sobres-matricula-secretaria-virtual",
      "certificacion-matriculas-centro",
      "promocion-titulacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "certificacion-matriculas-centro",
    "title": "Generar y firmar la Certificación de Matrículas del centro (julio, septiembre y noviembre)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Centro",
      "Certificación de matrícula"
    ],
    "phases": [
      {
        "title": "Paso 1 · Seleccionar el año académico y solicitar el documento",
        "path": [
          "Documentos",
          "Centro",
          "Certificación de matrícula"
        ],
        "note": "Documento único oficial válido para todos los centros y niveles: en julio incluye matrícula definitiva + provisional, en septiembre la definitiva tras la extraordinaria y en noviembre el cierre final para planificación."
      },
      {
        "title": "Paso 2 · Revisar el recuento y firmar digitalmente",
        "path": [
          "Utilidades",
          "Bandeja de firmas"
        ],
        "note": "Comprueba que las cifras de alumnado definitivo y provisional coinciden con los grupos del centro antes de firmar digitalmente la certificación."
      }
    ],
    "description": "Emite y firma digitalmente la Certificación oficial de Matrículas del centro en las fases de julio, septiembre y noviembre para la planificación de unidades y cupo docente.",
    "tip": "¡Ojo al año académico! Antes de generar la certificación de julio o septiembre, cambia el año académico en Séneca al del próximo curso escolar.",
    "keywords": [
      "certificacion de matricula",
      "certificacion de matriculas",
      "certificar matriculas",
      "julio",
      "septiembre",
      "noviembre",
      "cupo",
      "planificacion",
      "matricula provisional",
      "documento unico",
      "firma digital"
    ],
    "related": [
      "certificacion-matricula-religion",
      "matriculacion-provisional-manual-masiva",
      "sobres-matricula-secretaria-virtual",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "desbloquear-usuario-seneca-clave",
    "title": "Desbloquear a un docente en Séneca y reasignar su clave inicial",
    "category": "Personal y Formación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Personal del centro",
      "Seleccionar docente",
      "Desbloquear usuario / Reasignar clave usuario"
    ],
    "phases": [
      {
        "title": "Paso 1 · Desbloquear la cuenta del docente",
        "path": [
          "Personal",
          "Personal del centro",
          "Seleccionar docente",
          "Desbloquear usuario"
        ],
        "note": "Cuando un docente falla 3 veces la contraseña, su cuenta se bloquea automáticamente. Desde el perfil Dirección puedes desbloquearla desde el menú emergente del profesor/a."
      },
      {
        "title": "Paso 2 · Reasignar la clave inicial si olvidó su contraseña",
        "path": [
          "Personal",
          "Personal del centro",
          "Seleccionar docente",
          "Reasignar clave usuario"
        ],
        "note": "Restablece la clave inicial de acceso (DNI sin letra ni ceros iniciales); el sistema pedirá al docente establecer una nueva contraseña personal al iniciar sesión."
      }
    ],
    "description": "Desbloquea el acceso a Séneca de un miembro del claustro tras varios intentos fallidos y restablece su clave inicial sin necesidad de esperar al CAU.",
    "tip": "Si el docente además olvidó su contraseña, ejecuta primero «Desbloquear usuario» y después «Reasignar clave usuario» para que pueda volver a entrar de inmediato.",
    "keywords": [
      "desbloquear usuario",
      "usuario bloqueado",
      "docente bloqueado",
      "profesor bloqueado",
      "maestro bloqueado",
      "reasignar clave",
      "reasignar clave usuario",
      "clave inicial",
      "olvido contrasena",
      "intentos fallidos",
      "acceso seneca"
    ],
    "related": [
      "usuarios-pasen-clave",
      "cau-seneca"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "convocatorias-cursos-y-bloqueo-evaluacion",
    "title": "Crear convocatoria parcial, activar cursos y bloquear la evaluación",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Convocatorias",
      "Cursos que usan esa convocatoria"
    ],
    "phases": [
      {
        "title": "Paso 1 · Crear una convocatoria parcial (la Ordinaria ya viene predefinida)",
        "path": [
          "Alumnado",
          "Evaluación",
          "Convocatorias",
          "Nueva"
        ],
        "note": "Introduce descripción, abreviatura y fechas de inicio y fin de cada convocatoria parcial (1ª, 2ª o 3ª evaluación) y pulsa Aceptar."
      },
      {
        "title": "Paso 2 · Activar los cursos que usan esa convocatoria",
        "path": [
          "Alumnado",
          "Evaluación",
          "Convocatorias",
          "Cursos que usan esa convocatoria"
        ],
        "note": "Marca la casilla «¿Usada?» en todos los cursos en los que el profesorado deba grabar calificaciones en esa convocatoria y pulsa Aceptar."
      },
      {
        "title": "Paso 3 · Bloquear la evaluación al finalizar las sesiones",
        "path": [
          "Alumnado",
          "Evaluación",
          "Convocatorias",
          "Cursos que usan esa convocatoria",
          "Evaluación bloqueada"
        ],
        "note": "Marca el check «Evaluación bloqueada» (a la derecha de Fecha final) para impedir cambios posteriores en las notas y habilitar la generación de estadísticas oficiales de aprobados."
      }
    ],
    "description": "Configura las convocatorias de evaluación del centro, asigna qué cursos las utilizan y bloquea el periodo tras las sesiones de evaluación.",
    "tip": "Si al profesorado no le aparece una convocatoria para poner notas, revisa siempre que el curso tiene marcada la casilla «¿Usada?» en «Cursos que usan esa convocatoria».",
    "keywords": [
      "convocatorias",
      "convocatoria parcial",
      "nueva convocatoria",
      "cursos que usan esa convocatoria",
      "evaluacion bloqueada",
      "bloquear evaluacion",
      "bloquear notas",
      "activar convocatoria",
      "no aparece convocatoria",
      "usada"
    ],
    "related": [
      "control-cierre-evaluaciones",
      "fechas-publicacion-notas",
      "estadisticas-aprobados-evaluacion",
      "actillas-evaluacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "materias-matricula-y-plan-estudios",
    "title": "Añadir materias a la matrícula de un alumno (o al plan de estudios del centro)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Matriculación",
      "Relación de matrículas",
      "Materias de la matrícula"
    ],
    "phases": [
      {
        "title": "Paso 1 · Comprobar unidad y añadir materias a la matrícula del alumno",
        "path": [
          "Alumnado",
          "Matriculación",
          "Relación de matrículas",
          "Materias de la matrícula"
        ],
        "note": "Verifica primero que el alumno tiene asignada su unidad en «Detalle de la matrícula» y luego añade las asignaturas que le falten desde «Materias de la matrícula» pulsando Aceptar."
      },
      {
        "title": "Paso 2 · Dar de alta la materia en el plan de estudios si no aparece",
        "path": [
          "Centro",
          "Planes de estudios",
          "Cursos impartidos en el centro",
          "Materias"
        ],
        "note": "Si una materia no figura disponible para matricular al alumnado, entra en el curso correspondiente dentro de «Cursos impartidos en el centro», selecciona «Materias», actívala y pulsa Aceptar."
      }
    ],
    "description": "Soluciona incidencias cuando un alumno no aparece en el listado de evaluación de una asignatura, añadiéndole la materia en su matrícula o activándola en el plan de estudios del centro.",
    "tip": "Si un docente no ve a un alumno para calificarlo en una materia, suele faltar uno de estos tres pasos: asignar la unidad en la matrícula, añadir la materia a su matrícula o darla de alta en Planes de estudios.",
    "keywords": [
      "materias de la matricula",
      "anadir materia",
      "falta asignatura",
      "alumno no aparece en notas",
      "planes de estudios",
      "cursos impartidos en el centro",
      "detalle de la matricula",
      "asignar unidad",
      "alta materia"
    ],
    "related": [
      "admision-matriculacion",
      "cambio-unidad-optatividad",
      "matricula-eliminar-pendientes-superadas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "estadisticas-aprobados-evaluacion",
    "title": "Generar estadísticas de aprobados en un curso (requiere evaluación bloqueada)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Evaluación",
      "Estadísticas de aprobados en un curso"
    ],
    "description": "Genera el informe oficial de estadísticas de aprobados y suspensos por curso y convocatoria para el análisis de resultados académicos en Claustro, ETCP o memoria de autoevaluación.",
    "tip": "Para poder generar estas estadísticas es imprescindible que Dirección haya marcado antes «Evaluación bloqueada» en Alumnado > Evaluación > Convocatorias > Cursos que usan esa convocatoria.",
    "keywords": [
      "estadisticas de aprobados",
      "estadisticas evaluacion",
      "aprobados y suspensos",
      "porcentaje aprobados",
      "resultados academicos",
      "informe resultados",
      "evaluacion bloqueada",
      "estadisticas curso"
    ],
    "related": [
      "convocatorias-cursos-y-bloqueo-evaluacion",
      "control-cierre-evaluaciones",
      "certificados-informes-inspeccion",
      "actillas-evaluacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "aite-pregrabacion-solicitudes",
    "title": "Pregrabar solicitudes de Ayuda Individualizada de Transporte Escolar (AITE)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Ayuda al Estudio",
      "Ayudas individualizadas transporte escolar",
      "Pregrabación de solicitudes"
    ],
    "phases": [
      {
        "title": "Paso 1 · Comprobar solicitudes teletramitadas en Secretaría Virtual",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Alumnado",
          "Ayudas al estudio",
          "Ayudas individualizadas para el transporte escolar"
        ],
        "note": "Genera el listado de solicitudes presentadas telemáticamente (cuidado con el año académico de la convocatoria) para verificar que no queda ningún alumno/a sin pregrabar."
      },
      {
        "title": "Paso 2 · Completar «Detalle de la solicitud» (telemáticas y en papel)",
        "path": [
          "Alumnado",
          "Ayuda al Estudio",
          "Ayudas individualizadas transporte escolar",
          "Pregrabación de solicitudes",
          "Detalle de la solicitud"
        ],
        "note": "En teletramitadas rellena «Datos a grabar por el centro» (km más cortos en coche según Google Maps, núcleo disperso/diseminado y observaciones). En papel deja el número en blanco, transcribe los datos, sube el PDF escaneado y elimina duplicados en «Consentimientos expresos» con la papelera."
      },
      {
        "title": "Paso 3 · Borrar una solicitud grabada por error",
        "path": [
          "Alumnado",
          "Ayuda al Estudio",
          "Ayudas individualizadas transporte escolar",
          "Pregrabación de solicitudes",
          "Borrar"
        ],
        "note": "Solo puede borrarse mientras no se haya enviado a la Delegación Territorial; si ya se envió, solicita primero su devolución a la Delegación para que se habilite la opción «Borrar»."
      }
    ],
    "description": "Realiza la pregrabación obligatoria en Séneca de las solicitudes de Ayudas Individualizadas para el Transporte Escolar (AITE), tanto presentadas por Secretaría Virtual como en papel en el centro.",
    "tip": "Calcula siempre los kilómetros en Google Maps usando la ruta en coche más corta (aunque no sea la más rápida) y elimina con la papelera cualquier familiar o alumno duplicado en «Consentimientos expresos» o no te dejará grabar.",
    "keywords": [
      "aite",
      "transporte escolar",
      "ayudas individualizadas transporte",
      "pregrabacion de solicitudes",
      "pregrabar aite",
      "nucleo disperso",
      "diseminado",
      "kilometros google maps",
      "consentimientos expresos",
      "borrar aite"
    ],
    "related": [
      "aite-envio-delegacion-informe-relacion",
      "aite-pago-asiento-contable",
      "aite-justificacion-pagos-recibi",
      "secretaria-virtual-ayuda-transporte"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "aite-envio-delegacion-informe-relacion",
    "title": "Generar, firmar y subir el Informe y Relación Nominal de AITE (envío a Delegación)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Ayudas al estudio",
      "Adjuntar documentación"
    ],
    "phases": [
      {
        "title": "Paso 1 · Generar y firmar primero el Informe de solicitudes AITE",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Alumnado",
          "Ayuda al Estudio",
          "Ayudas individualizadas para el transporte escolar",
          "Informe de las solicitudes de la Ayuda Individualizada para el Transporte Escolar"
        ],
        "note": "Filtra por «Pendiente generar informe», pasa el alumnado pregrabado a la derecha (no incluyas teletramitadas sin pregrabar o dará error), pulsa Aceptar y firma electrónicamente el PDF en Documentos Solicitados."
      },
      {
        "title": "Paso 2 · Generar y firmar después la Relación Nominal de solicitantes",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Alumnado",
          "Ayuda al Estudio",
          "Ayudas individualizadas para el transporte escolar",
          "Relación nominal de solicitantes de las ayudas individualizadas para el transporte escolar"
        ],
        "note": "Solo aparecerá el alumnado incluido en el Informe anterior. Filtra por «Pendiente envío a la DT», pulsa Aceptar y firma electrónicamente el PDF."
      },
      {
        "title": "Paso 3 · Adjuntar ambos documentos firmados en Séneca",
        "path": [
          "Alumnado",
          "Ayudas al estudio",
          "Adjuntar documentación",
          "Tipo de convocatoria: Ayudas individualizadas para el transporte escolar",
          "Nuevo"
        ],
        "note": "Selecciona el curso académico de la convocatoria y sube por separado cada documento en su tipo correspondiente. Las solicitudes en papel se custodian en el centro sin enviarlas."
      }
    ],
    "description": "Completa el envío telemático de las solicitudes de AITE a la Delegación Territorial generando en orden el Informe de solicitudes y la Relación Nominal, firmándolos digitalmente y subiéndolos a Séneca.",
    "tip": "Respeta estrictamente el orden: primero genera y firma el Informe de solicitudes y después la Relación nominal; si no, los alumnos no aparecerán en «Pendiente envío a la DT».",
    "keywords": [
      "aite",
      "envio delegacion",
      "informe de solicitudes aite",
      "relacion nominal aite",
      "adjuntar documentacion aite",
      "transporte escolar delegacion",
      "pendiente envio dt"
    ],
    "related": [
      "aite-pregrabacion-solicitudes",
      "aite-justificacion-pagos-recibi",
      "bandeja-firmas",
      "documentos-solicitados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "aite-pago-asiento-contable",
    "title": "Contabilizar el ingreso y asiento de pago de ayudas AITE (Gestión Económica)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión económica",
      "Actividad económica",
      "Gestión de asientos",
      "Asientos No predefinidos"
    ],
    "phases": [
      {
        "title": "Paso 1 · Generar el asiento desde el ingreso de la Consejería",
        "path": [
          "Gestión económica",
          "Ingresos por Cuenta de la CED al centro",
          "Documento contable",
          "Generar el asiento de Pago"
        ],
        "note": "Cada importe aparece identificado con la convocatoria y el nombre del perceptor (si el alumno no tiene DNI en Séneca figurará uno de sus tutores). Pulsa sobre la línea y selecciona «Generar el asiento de Pago»."
      },
      {
        "title": "Paso 2 · Alternativa manual: Asiento No predefinido «Pago de AITE y NEAE»",
        "path": [
          "Gestión económica",
          "Actividad económica",
          "Gestión de asientos",
          "Asientos No predefinidos",
          "Tipo de asiento: Pago de AITE y NEAE",
          "Nuevo"
        ],
        "note": "Graba los datos del abono al beneficiario y marca «NO» en la casilla de incluir la factura en justificación específica (AITE no usa el anexo específico contable, sino los 3 anexos de Ayudas al Estudio)."
      }
    ],
    "description": "Registra en Gestión Económica el ingreso enviado por la Consejería y el asiento contable de pago de las Ayudas Individualizadas de Transporte Escolar (AITE) a cada beneficiario.",
    "tip": "Antes de abonar en metálico, cheque o transferencia, verifica los importes en el listado oficial de admitidos de Documentos y recuerda que la justificación se sube después en Alumnado > Ayudas al estudio > Adjuntar documentación.",
    "keywords": [
      "pago aite",
      "asiento aite",
      "pago de aite y neae",
      "ingresos por cuenta de la ced",
      "asientos no predefinidos",
      "gestion economica transporte",
      "documento contable aite"
    ],
    "related": [
      "aite-justificacion-pagos-recibi",
      "aite-pregrabacion-solicitudes",
      "gestion-economica-asiento-no-predefinido",
      "ge-cuentas-corrientes-comunidad"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "aite-justificacion-pagos-recibi",
    "title": "Justificar el pago de AITE: Anexos, Modelo Recibí y subida a Séneca",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Ayudas al estudio",
      "Adjuntar documentación"
    ],
    "phases": [
      {
        "title": "Paso 1 · Descargar y rellenar los 3 anexos de justificación AITE",
        "path": [
          "Documentos",
          "Alumnado",
          "Ayudas al estudio",
          "Ayudas individualizadas para el transporte escolar"
        ],
        "note": "Descarga y cumplimenta: 1) Anexo del certificado de justificación (marca Ab = abonado o Re = reintegro indicando referencia y fecha del Modelo 046), 2) Modelo de recibí (ábrelo en Acrobat Reader porque lleva script; por transferencia adjunta recibí firmado + DNI), y 3) Certificado de justificación de cantidades recibidas."
      },
      {
        "title": "Paso 2 · Firmar digitalmente y subir los 3 documentos a Séneca",
        "path": [
          "Alumnado",
          "Ayudas al estudio",
          "Adjuntar documentación",
          "Tipo convocatoria: Ayudas individualizadas para el transporte escolar",
          "Nuevo"
        ],
        "note": "Adjunta un fichero por tipo: «Justificación de pagos», «Certificado de justificación de las cantidades recibidas» y «Modelo Recibí» (si hay varios recibís de transferencias, agrúpalos en un único .zip). Comprueba que figuran los 5 documentos totales en pantalla."
      }
    ],
    "description": "Cumplimenta, firma digitalmente y sube a Séneca la justificación completa de los pagos o reintegros de las Ayudas Individualizadas de Transporte Escolar (AITE).",
    "tip": "El Modelo de recibí contiene código script y no se abre bien en el navegador: descárgalo y ábrelo con Acrobat Reader. Al terminar debes ver 5 documentos subidos (Informe, Relación nominal, Justificación de pagos, Certificado y Modelo Recibí).",
    "keywords": [
      "justificar aite",
      "justificacion de pagos aite",
      "modelo recibi aite",
      "certificado justificacion cantidades recibidas",
      "modelo 046 reintegro aite",
      "adjuntar documentacion aite",
      "zip recibi transporte"
    ],
    "related": [
      "aite-pago-asiento-contable",
      "aite-envio-delegacion-informe-relacion",
      "aite-pregrabacion-solicitudes",
      "bandeja-firmas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "pra-crear-cumplimentar-bloquear",
    "title": "Crear, cumplimentar, bloquear y hacer seguimiento de un Programa de Refuerzo del Aprendizaje (PRA)",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Gestión de la orientación",
      "Organización de la respuesta educativa",
      "Programa de atención a la Diversidad",
      "Programa de Refuerzo del Aprendizaje"
    ],
    "phases": [
      {
        "title": "Paso 1 · Crear el PRA desde Tutoría (botón «Nuevo»)",
        "path": [
          "Alumnado",
          "Gestión de la orientación",
          "Organización de la respuesta educativa",
          "Programa de atención a la Diversidad",
          "Programa de Refuerzo del Aprendizaje",
          "Nuevo"
        ],
        "note": "Solo el tutor/a de la unidad tiene el botón «Nuevo». Selecciona curso, unidad, «Situación del alumno/a» (NEAE, materias pendientes, dificultades en Infantil...), fechas de inicio/fin de vigencia y áreas o materias a reforzar."
      },
      {
        "title": "Paso 2 · Asignar profesionales implicados y rellenar la Propuesta Curricular",
        "path": [
          "Menú emergente del PRA",
          "Apartados",
          "Profesionales implicados / Propuesta Curricular (Materia)",
          "Añadir elementos a reforzar"
        ],
        "note": "En «Profesionales implicados» asigna al docente de cada materia (usa «Ver todo el personal docente» si no aparece). Cada docente implicado entra en su materia para añadir competencias específicas, criterios y saberes básicos + «Propuestas de otros aspectos a trabajar» y aceptar."
      },
      {
        "title": "Paso 3 · Bloquear, registrar seguimiento o crear revisión trimestral",
        "path": [
          "Menú emergente del PRA",
          "Bloquear / Seguimiento / Crear revisión / Nuevo programa"
        ],
        "note": "Completados todos los apartados obligatorios (*), pulsa «Bloquear». Con el PRA bloqueado podrás registrar acuerdos y adjuntos en «Seguimiento», abrirlo con «Desbloquear», hacer ajustes trimestrales con «Crear revisión» o duplicarlo el curso siguiente con «Nuevo programa»."
      }
    ],
    "description": "Gestiona el módulo vigente de Programas de Refuerzo del Aprendizaje (PRA), que unifica e integra desde 2023/24 los antiguos programas de refuerzo ANEAE de Educación Básica y Bachillerato y el refuerzo de materias pendientes.",
    "tip": "El botón «Aceptar» dentro de la Propuesta Curricular de cada asignatura solo aparece al docente que haya sido añadido previamente en el apartado «Profesionales implicados».",
    "keywords": [
      "pra",
      "programa de refuerzo del aprendizaje",
      "programas de refuerzo",
      "crear pra",
      "bloquear pra",
      "seguimiento pra",
      "crear revision pra",
      "elementos curriculares a reforzar",
      "profesionales implicados pra",
      "atencion a la diversidad",
      "refuerzo pendientes"
    ],
    "related": [
      "pra-solicitar-documento-pdf",
      "medidas-diversidad",
      "seguimiento-refuerzo-aneae",
      "acns-pe"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "pra-solicitar-documento-pdf",
    "title": "Generar y descargar el documento PDF del Programa de Refuerzo del Aprendizaje (PRA)",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "Gestión de la orientación",
      "Organización de la respuesta educativa",
      "Programas de atención a la diversidad",
      "Programas de refuerzo del aprendizaje"
    ],
    "phases": [
      {
        "title": "Paso 1 · Solicitar el documento oficial del PRA",
        "path": [
          "Documentos",
          "Documentos que se pueden pedir",
          "Alumnado",
          "Gestión de la orientación",
          "Organización de la respuesta educativa",
          "Programas de atención a la diversidad",
          "Programas de refuerzo del aprendizaje"
        ],
        "note": "Selecciona los parámetros del curso, unidad y alumno/a y pulsa Aceptar. El documento se genera en segundo plano aunque cierres sesión."
      },
      {
        "title": "Paso 2 · Ver o descargar el PDF para firmas de familia y docentes",
        "path": [
          "Utilidades",
          "Documentos solicitados",
          "Ver documento / Descargar documento"
        ],
        "note": "Incluye datos del alumnado, profesorado implicado, propuesta curricular de cada materia, hoja de información y colaboración familiar y bloque de firmas de los profesionales."
      }
    ],
    "description": "Emite y descarga el informe oficial en PDF del Programa de Refuerzo del Aprendizaje (PRA) para entregar a las familias y recabar la firma del profesorado implicado.",
    "tip": "Si el documento tarda unos segundos en generarse, pulsa «Refrescar» en Utilidades > Documentos solicitados hasta que quede disponible para descargar.",
    "keywords": [
      "documento pra",
      "pdf pra",
      "imprimir pra",
      "descargar programa de refuerzo del aprendizaje",
      "firma familia pra",
      "programas de refuerzo del aprendizaje"
    ],
    "related": [
      "pra-crear-cumplimentar-bloquear",
      "documentos-solicitados",
      "medidas-diversidad"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "acs-valoracion-seguimiento-adjuntar-firmada",
    "title": "Valoración continua/final, seguimiento y subida de documento firmado en una ACS",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Gestión de la Orientación",
      "Medidas Específicas (alumnado NEAE)",
      "Adaptación Curricular Significativa (ACS)",
      "Valoración Continua/Final / Seguimiento / Adjuntar documento firmado"
    ],
    "phases": [
      {
        "title": "Paso 1 · Adjuntar el PDF escaneado de la ACS firmada",
        "path": [
          "Alumnado",
          "Gestión de la Orientación",
          "Medidas Específicas (alumnado NEAE)",
          "ACS",
          "Adjuntar documento firmado"
        ],
        "note": "Disponible en cuanto la ACS está bloqueada. Escanea en PDF la ACS firmada por todas las personas implicadas y súbela aquí (solo admite un fichero; puedes descargarlo o eliminarlo para sustituirlo)."
      },
      {
        "title": "Paso 2 · Registrar la Valoración Continua o Final (NI / EP / C)",
        "path": [
          "Alumnado",
          "Gestión de la Orientación",
          "Medidas Específicas (alumnado NEAE)",
          "ACS",
          "Valoración Continua/Final"
        ],
        "note": "Indica fecha y tipo (Continua o Final), marca el grado de consecución de cada criterio e indicador (NI = No iniciado, EP = En proceso, C = Conseguido), añade observaciones, acepta e imprime el PDF."
      },
      {
        "title": "Paso 3 · Registrar Seguimientos o crear revisión trimestral",
        "path": [
          "Alumnado",
          "Gestión de la Orientación",
          "Medidas Específicas (alumnado NEAE)",
          "ACS",
          "Seguimiento / Crear revisión"
        ],
        "note": "En «Seguimiento» anota acuerdos y puedes adjuntar el PDF de valoración continua/final. Para actualizar una ACS vigente por evolución del alumno usa «Crear revisión» (el desbloqueo por error solo pueden hacerlo los Coordinadores EOE DDPP/SSCC)."
      }
    ],
    "description": "Gestiona las opciones que se activan en una ACS una vez bloqueada: subir la copia firmada en PDF, valorar el grado de consecución de criterios (NI/EP/C) y registrar el seguimiento trimestral o final.",
    "tip": "Si al comenzar el curso siguiente necesitas continuar la ACS del alumno, usa la opción emergente «Nueva ACS» sobre la ACS bloqueada cuya vigencia haya finalizado para partir de los datos del curso anterior.",
    "keywords": [
      "valoracion continua acs",
      "valoracion final acs",
      "adjuntar acs firmada",
      "subir acs firmada",
      "seguimiento acs",
      "crear revision acs",
      "desbloquear acs",
      "nueva acs",
      "ni ep c acs",
      "pt al acs"
    ],
    "related": [
      "acs-neae",
      "acs-documentos-oficiales-borrador",
      "valoracion-final-pe",
      "informe-final-pt-al"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "acs-documentos-oficiales-borrador",
    "title": "Generar documentos de ACS: definitivo, borrador y seguimiento de progresos",
    "category": "Documentos y Firmas",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Gestión de la Orientación",
      "Medidas Específicas (alumnado NEAE)",
      "Adaptación Curricular Significativa (ACS)"
    ],
    "description": "Genera desde el árbol de Documentos los tres PDFs oficiales de una ACS: «Adaptación Curricular Significativa (ACS)» (una vez bloqueada, para firmas), «ACS (Borrador)» (mientras está abierta en elaboración) y «Seguimiento y Valoración de los Progresos Realizados».",
    "tip": "Pueden imprimir la ACS bloqueada el perfil PT-AL, Orientación/EOE, Dirección e Inspección. Usa el documento «Borrador» si quieres revisar la redacción con el equipo docente antes de cerrar el candado.",
    "keywords": [
      "imprimir acs",
      "documento acs",
      "borrador acs",
      "pdf acs",
      "seguimiento y valoracion de los progresos realizados",
      "adaptacion curricular significativa pdf"
    ],
    "related": [
      "acs-neae",
      "acs-valoracion-seguimiento-adjuntar-firmada",
      "documentos-solicitados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "eoee-solicitud-intervencion",
    "title": "Iniciar y tramitar una solicitud de intervención al EOE Especializado (Procedimiento EOE-E)",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Gestión de la Orientación",
      "Procedimiento EOE-E"
    ],
    "phases": [
      {
        "title": "Paso 1 · Dirección inicia la solicitud (Anexo I)",
        "path": [
          "Alumnado",
          "Gestión de la Orientación",
          "Procedimiento EOE-E",
          "Curso / Unidad / Alumno",
          "Refrescar → Nuevo"
        ],
        "note": "Desde perfil Dirección elige el orientador/a de referencia, la especialidad del EOE-E (Atención Temprana, AACCII, Motóricos, Auditivos, Conducta, TEA o DEA), el motivo de intervención y observaciones, y pulsa Aceptar."
      },
      {
        "title": "Paso 2 · Orientación rellena «Información Relevante» y adjunta Anexo II",
        "path": [
          "Alumnado",
          "Alumnado",
          "Gestión de la Orientación",
          "Procedimiento EOE-E",
          "Detalle",
          "Información Relevante"
        ],
        "note": "El orientador/a recibe aviso en Séneca, cumplimenta información del alumnado/contexto escolar y familiar, medidas aplicadas (o revisa lo cargado del Censo NEAE) y adjunta obligatoriamente el Anexo II firmado por la familia."
      },
      {
        "title": "Paso 3 · Dirección firma digitalmente la solicitud para derivarla al EOE-E",
        "path": [
          "Utilidades",
          "Bandeja de firmas"
        ],
        "note": "Generada la «Solicitud de Intervención del EOE-E», Dirección la firma con DIPA o Certificado Digital; automáticamente se deriva con aviso al Orientador Especialista y al Coordinador/a del EOE-E."
      }
    ],
    "description": "Tramita paso a paso la solicitud oficial de intervención del Equipo de Orientación Educativa Especializado (EOE-E) coordinando el inicio desde Dirección, la información relevante de Orientación y la firma digital.",
    "tip": "La solicitud siempre debe iniciarla el perfil Dirección (incluso cuando la promueva Inspección o el ETPOEP, indicándolo en el motivo), pero no se envía al EOE-E hasta que Orientación adjunta el Anexo II y Dirección la firma.",
    "keywords": [
      "eoe especializado",
      "eoee",
      "eoe-e",
      "procedimiento eoe-e",
      "solicitud intervencion eoe especializado",
      "tea",
      "motoricos",
      "auditivos",
      "trastornos graves de conducta",
      "atencion temprana",
      "altas capacidades",
      "ayudas tecnicas"
    ],
    "related": [
      "eoee-anexo-ii-informacion-familia",
      "eoee-valoracion-informes-especializados",
      "evaluacion-psicopedagogica-dictamen",
      "censo-neae"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "eoee-anexo-ii-informacion-familia",
    "title": "Descargar el Anexo II de información a la familia para intervención del EOE Especializado",
    "category": "Documentos y Firmas",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Gestión de la Orientación",
      "Procedimiento EOE-E",
      "Anexo II Información a la familia o tutores legales"
    ],
    "description": "Descarga el documento oficial Anexo II para recoger la firma de información del padre, madre o representante legal autorizando la intervención del especialista del EOE-E y la coordinación interinstitucional.",
    "tip": "Es obligatorio adjuntar este Anexo II firmado por el representante legal 1 dentro de la pestaña «Información Relevante» en todos los casos antes de enviar la solicitud a firma de Dirección.",
    "keywords": [
      "anexo ii eoe",
      "anexo 2 eoe especializado",
      "informacion a la familia eoee",
      "autorizacion familia eoe especializado",
      "procedimiento eoe-e documentos"
    ],
    "related": [
      "eoee-solicitud-intervencion",
      "eoee-valoracion-informes-especializados",
      "documentos-solicitados"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "eoee-valoracion-informes-especializados",
    "title": "Valoración (Anexos III/IIIa/IIIb), Registro de Intervención (Anexo IV) e Informes del EOE Especializado (Va y Vb)",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Gestión de la Orientación",
      "Procedimiento EOE-E"
    ],
    "phases": [
      {
        "title": "Paso 1 · Valoración del Especialista y respuesta del centro (Anexos III, IIIa y IIIb)",
        "path": [
          "Alumnado",
          "Gestión de la Orientación",
          "Procedimiento EOE-E",
          "Valoración de la Información Aportada (Anexo III)"
        ],
        "note": "El especialista marca PROCEDE o NO PROCEDE (pidiendo información complementaria → Anexo IIIa, o medidas previas hasta 3 meses → Anexo IIIb). Si pide subsanación, el orientador del centro cumplimenta el Anexo IIIa/IIIb y Dirección lo firma digitalmente."
      },
      {
        "title": "Paso 2 · Registro de Intervención del EOE-E (Anexo IV)",
        "path": [
          "Alumnado",
          "Gestión de la Orientación",
          "Procedimiento EOE-E",
          "Informe de Intervención del EOE-E (Anexo IV)"
        ],
        "note": "El especialista registra visitas, actuaciones, orientaciones y seguimiento (o derivación a otro perfil). Al marcar «No procede seguimiento» se habilita su firma digital y llega aviso al centro y orientación para consultarlo e imprimirlo."
      },
      {
        "title": "Paso 3 · Informes Especializados: Cambio de modalidad (Anexo Va) y Recursos técnicos (Anexo Vb)",
        "path": [
          "Alumnado",
          "Gestión de la Orientación",
          "Procedimiento EOE-E",
          "Anexo Va / Anexo Vb"
        ],
        "note": "Se habilitan obligatoriamente tras firmar el Anexo IV cuando el motivo es cambio de modalidad (Aula Específica C o Centro Específico D) o valoración de ayudas técnicas homologadas / accesibilidad. Dirección y Orientación solo pueden verlos e imprimirlos cuando estén firmados."
      }
    ],
    "description": "Sigue todo el ciclo posterior a la solicitud del EOE Especializado: valoración de la demanda, subsanación de información o medidas previas, registro de visitas e informes oficiales de cambio de modalidad o ayudas técnicas.",
    "tip": "Los informes especializados (Anexo Va de cambio de modalidad y Anexo Vb funcional de recursos técnicos) no son visibles para el centro mientras están en borrador: aparecen en cuanto el especialista los firma digitalmente.",
    "keywords": [
      "anexo iii eoee",
      "anexo iiia",
      "anexo iiib",
      "anexo iv eoe especializado",
      "anexo va cambio de modalidad",
      "anexo vb ayudas tecnicas",
      "informe funcional recursos tecnicos",
      "informe cambio modalidad aula especifica",
      "registro intervencion eoee",
      "ayudas tecnicas homologadas"
    ],
    "related": [
      "eoee-solicitud-intervencion",
      "eoee-anexo-ii-informacion-familia",
      "matricula-cambio-aula-especifica-fbo",
      "recursos-atencion-diversidad"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "comprobar-evaluacion-bloqueada-profesor",
    "title": "Comprobar como docente si una convocatoria de evaluación ya está bloqueada",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Convocatorias",
      "Seleccionar convocatoria",
      "Cursos que usan esa convocatoria"
    ],
    "description": "Permite al profesorado y tutores comprobar rápidamente desde su perfil si el equipo directivo ya ha bloqueado la introducción o modificación de calificaciones en una convocatoria y curso concretos.",
    "tip": "Si no te deja guardar o modificar notas, revisa aquí si aparece marcada la casilla «Evaluación bloqueada». Recuerda además que las materias pendientes de cursos anteriores solo puede evaluarlas el tutor/a actual, Dirección o PAS.",
    "keywords": [
      "evaluacion bloqueada",
      "comprobar bloqueo notas",
      "no puedo modificar notas",
      "no me deja poner notas",
      "convocatoria bloqueada profesor",
      "hasta cuando puedo poner notas",
      "cursos que usan esa convocatoria"
    ],
    "related": [
      "convocatorias-cursos-y-bloqueo-evaluacion",
      "control-cierre-evaluaciones",
      "poner-notas",
      "pendientes-extraordinaria"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "prl-informacion-preventiva-personal",
    "title": "Entregar y registrar la información en Prevención de Riesgos Laborales al personal",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Prevención de Riesgos Laborales",
      "Información prevención de riesgos"
    ],
    "phases": [
      {
        "title": "Paso 1 · Enviar la documentación preventiva al personal del centro",
        "path": [
          "Centro",
          "Prevención de Riesgos Laborales",
          "Información prevención de riesgos"
        ],
        "note": "En cumplimiento del art. 18 de la Ley 31/1995 (LPRL), el equipo directivo entrega desde aquí los procedimientos de información preventiva según el puesto de trabajo de cada empleado."
      },
      {
        "title": "Paso 2 · Firma digital de aceptación o subida manual con fecha de recibo",
        "path": [
          "Centro",
          "Prevención de Riesgos Laborales",
          "Información prevención de riesgos",
          "Ver solicitud firmada / Fecha de recibo"
        ],
        "note": "Una vez firmado el Anexo II por Dirección, el personal marca aceptación o rechazo y firma en Séneca; si algún trabajador carece de firma digital, se adjunta la ficha firmada a mano consignando la Fecha de recibo."
      }
    ],
    "description": "Gestiona la entrega obligatoria y el acuse de recibo de la información en materia de Prevención de Riesgos Laborales (PRL) a todo el personal docente y no docente del centro.",
    "tip": "Recuerda entregar y registrar esta información preventiva a todo el personal que se incorpore nuevo al centro al inicio de curso o durante sustituciones.",
    "keywords": [
      "prl",
      "prevencion de riesgos laborales",
      "informacion preventiva",
      "riesgos laborales personal",
      "salud laboral",
      "anexo ii prl",
      "fecha de recibo prl"
    ],
    "related": [
      "prl-procedimientos-accidentes-simulacros",
      "bandeja-firmas",
      "plan-centro-proyecto-educativo"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "prl-procedimientos-accidentes-simulacros",
    "title": "Gestionar el Plan PRL: simulacros de evacuación, accidentes laborales, EPIs y vigilancia de la salud",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Prevención de Riesgos Laborales",
      "Procedimientos del Plan PRL"
    ],
    "phases": [
      {
        "title": "Paso 1 · Planificación preventiva y comunicaciones con la Unidad de PRL",
        "path": [
          "Centro",
          "Prevención de Riesgos Laborales",
          "Procedimientos del Plan PRL",
          "Comunicaciones PRL / Planificación de la actividad"
        ],
        "note": "Consulta los procedimientos abiertos con la Unidad de Prevención de Riesgos Laborales, responde comunicaciones y adjunta documentación."
      },
      {
        "title": "Paso 2 · Accidentes laborales, EPIs, adaptación del puesto y vigilancia de la salud",
        "path": [
          "Centro",
          "Prevención de Riesgos Laborales",
          "Procedimientos del Plan PRL"
        ],
        "note": "Desde este módulo se tramitan los accidentes e incidentes de trabajo, solicitudes de adaptación o limitación del puesto, entrega de EPIs y reconocimientos de vigilancia de la salud."
      },
      {
        "title": "Paso 3 · Registrar simulacros de evacuación de emergencia y deficiencias",
        "path": [
          "Centro",
          "Prevención de Riesgos Laborales",
          "Procedimientos del Plan PRL",
          "Simulacros de Evacuación de Emergencia y comunicación de deficiencias"
        ],
        "note": "Registra el informe del simulacro anual de evacuación y comunica al servicio de prevención cualquier deficiencia detectada en el centro."
      }
    ],
    "description": "Accede a todos los procedimientos oficiales del módulo de Prevención de Riesgos Laborales en Séneca: simulacros de evacuación, accidentes de trabajo, EPIs, adaptación del puesto y comunicaciones con la Unidad de PRL.",
    "tip": "El Plan de Autoprotección Escolar (PAE) dispone de su propio manual oficial descargable en Documentos > Manuales > Manuales y Utilidades de Séneca > Manuales > Centro > Gestión del PAE.",
    "keywords": [
      "plan prl",
      "simulacro",
      "simulacros de evacuacion",
      "plan de autoproteccion",
      "pae",
      "accidentes laborales",
      "accidentes e incidentes de trabajo",
      "epis",
      "vigilancia de la salud",
      "adaptacion puesto de trabajo",
      "comunicaciones prl"
    ],
    "related": [
      "prl-informacion-preventiva-personal",
      "plan-centro-proyecto-educativo",
      "manuales-seneca"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "registro-electronico-reiniciar-enero",
    "title": "Reiniciar el Registro Electrónico el 1 de enero y configurar catálogos",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Comunicaciones",
      "Registro electrónico",
      "Configuración"
    ],
    "phases": [
      {
        "title": "Paso 1 · Reiniciar la numeración del Registro al cambiar de año natural",
        "path": [
          "Comunicaciones",
          "Registro electrónico",
          "Configuración"
        ],
        "note": "Cada 1 de enero hay que reiniciar la numeración del Registro Electrónico del centro para abrir el nuevo año natural."
      },
      {
        "title": "Paso 2 · Configurar procedencias y clases de documentos",
        "path": [
          "Comunicaciones",
          "Registro electrónico",
          "Catálogos"
        ],
        "note": "Define las procedencias y clases personalizadas que luego utilizará el centro en el Libro de entrada, Libro de salida y en la importación de Registros auxiliares por CSV."
      }
    ],
    "description": "Configura el Registro Electrónico del centro, reinicia su numeración obligatoria cada 1 de enero y gestiona los catálogos de procedencias y clases documentales.",
    "tip": "En el Libro de salida solo se puede borrar el último registro generado; si necesitas corregir uno anterior deberás utilizar la opción «Anular».",
    "keywords": [
      "reiniciar registro",
      "registro electronico 1 de enero",
      "configuracion registro electronico",
      "catalogos registro",
      "procedencia y clase registro",
      "anular registro salida"
    ],
    "related": [
      "registro-auxiliar-importar-csv",
      "registro-electronico",
      "registro-consulta",
      "registro-salida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "registro-auxiliar-importar-csv",
    "title": "Importar matrículas o solicitudes por CSV en el Registro Auxiliar de Entrada",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Comunicaciones",
      "Registro electrónico",
      "Registros auxiliares",
      "Gestión de registros auxiliares"
    ],
    "phases": [
      {
        "title": "Paso 1 · Preparar el fichero CSV con las solicitudes presentadas",
        "path": [
          "Comunicaciones",
          "Registro electrónico",
          "Registros auxiliares",
          "Gestión de registros auxiliares"
        ],
        "note": "Rellena la plantilla Excel cuidando que las columnas PROCEDENCIA y CLASE coincidan exactamente con los catálogos grabados en Séneca y guárdala en formato .csv sin cambiar la extensión."
      },
      {
        "title": "Paso 2 · Importar el CSV y asentar en el Libro de Entrada del centro",
        "path": [
          "Comunicaciones",
          "Registro electrónico",
          "Registros auxiliares",
          "Gestión de registros auxiliares",
          "Asentar registros en libro del centro"
        ],
        "note": "Importa el archivo CSV en el registro auxiliar de entrada y pulsa finalmente «Asentar registros en libro del centro» para crear un único asiento oficial con todas las solicitudes."
      }
    ],
    "description": "Registra en bloque decenas de solicitudes de admisión, matriculación o servicios complementarios en un solo asiento de entrada importando un fichero CSV en el Registro Auxiliar de Séneca.",
    "tip": "Ahorra muchísimo tiempo en campañas de marzo y junio: el paso final imprescindible es pulsar «Asentar registros en libro del centro» para que pasen al Registro General.",
    "keywords": [
      "registro auxiliar",
      "importar csv registro",
      "asentar registros en libro del centro",
      "registro masivo matriculas",
      "registro masivo admision",
      "gestion de registros auxiliares"
    ],
    "related": [
      "registro-electronico-reiniciar-enero",
      "registro-consulta",
      "admision-matriculacion"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "inventario-dependencias-y-bajas",
    "title": "Crear dependencias, dar de baja material o solicitar retirada en el Inventario",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Equipamiento",
      "Inventario",
      "Dependencias de adscripción"
    ],
    "phases": [
      {
        "title": "Paso 1 · Configurar dependencias físicas y dependencias de adscripción",
        "path": [
          "Centro",
          "Dependencias"
        ],
        "note": "Es obligatorio tener creadas las dependencias del centro (con su planta correcta) para ubicar cada bien. En Centro > Equipamiento > Inventario > Dependencias de adscripción solo puedes añadir registros en los apartados con el candado abierto."
      },
      {
        "title": "Paso 2 · Dar de baja bienes, solicitar retirada o actualizar masivamente",
        "path": [
          "Centro",
          "Equipamiento",
          "Inventario",
          "Material inventariado",
          "Detalle"
        ],
        "note": "Usa «Búsqueda avanzada» para localizar el bien; entra en Detalle para indicar fecha y motivo de baja o marcar «Solicitud de retirada». Para cambios en lote utiliza «Actualización masiva» definiendo el alcance."
      }
    ],
    "description": "Administra las dependencias físicas de ubicación del inventario del centro, da de baja equipamiento obsoleto, marca solicitudes de retirada o actualiza varios bienes a la vez.",
    "tip": "Los bienes suministrados por APAE se cargan automáticamente en el inventario. Recuerda que para el resto de adquisiciones existe el límite del 10 % de los gastos de funcionamiento ordinario (salvo material bibliográfico).",
    "keywords": [
      "dependencias inventario",
      "dependencias de adscripcion",
      "baja material inventariado",
      "solicitud de retirada inventario",
      "actualizacion masiva inventario",
      "alta masiva inventario",
      "borrar elementos inventario"
    ],
    "related": [
      "conciliacion-inventario",
      "ge-anexo-viii-ix-inventario-biblioteca",
      "ge-estado-cuentas-limite-inventario-caja"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "ge-gestion-claveros",
    "title": "Dar de alta o modificar Claveros autorizados de la cuenta bancaria del centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Gestión de Claveros"
    ],
    "description": "Designa o actualiza desde el perfil Dirección a las personas autorizadas (claveros) para realizar operaciones bancarias y firmar órdenes de pago con la cuenta corriente oficial del centro.",
    "tip": "El alta y modificación de claveros solo puede realizarla la persona titular de la Dirección del centro desde su perfil Dirección.",
    "keywords": [
      "claveros",
      "gestion de claveros",
      "autorizados cuenta bancaria",
      "firmantes banco centro",
      "cambio de claveros",
      "cuenta corriente centro"
    ],
    "related": [
      "ge-responsables-gestion-cambio-secretario",
      "ge-cuaderno-transferencias-q34",
      "ge-cuentas-corrientes-comunidad"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "ge-responsables-gestion-cambio-secretario",
    "title": "Designar Responsable de Gestión Económica y actualizar cargos tras cambio de Secretaría",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Responsables de la gestión"
    ],
    "phases": [
      {
        "title": "Paso 1 · Habilitar el perfil de Responsable de Gestión Económica (Dirección)",
        "path": [
          "Gestión Económica",
          "Responsables de la gestión",
          "Seleccionar ejercicio económico",
          "Activos",
          "Nuevo"
        ],
        "note": "Por defecto este perfil corresponde a Secretaría y a quien designe Dirección para el ejercicio económico activo."
      },
      {
        "title": "Paso 2 · Actualizar nombres de certificación y visto bueno tras cambio de Secretaría",
        "path": [
          "Centro",
          "Organización del centro"
        ],
        "note": "Ante un cambio de secretario/a, actualiza primero la Configuración del Centro en Centro > Organización del centro (perfil Dirección) y después en Gestión Económica > Parámetros Generales (perfil Responsable) cambia la persona que certifica y la que da el visto bueno."
      }
    ],
    "description": "Asigna el perfil de Responsable de Gestión Económica en Séneca y actualiza correctamente los firmantes oficiales de certificados y anexos económicos cuando cambia el equipo directivo o la Secretaría.",
    "tip": "Si en los anexos económicos sigue apareciendo el nombre del secretario/a anterior, revisa siempre Gestión Económica > Parámetros Generales además de Centro > Organización del centro.",
    "keywords": [
      "responsables de la gestion",
      "perfil gestion economica",
      "cambio de secretario",
      "cambio de secretaria",
      "parametros generales gestion economica",
      "persona que certifica",
      "visto bueno gestion economica"
    ],
    "related": [
      "ge-gestion-claveros",
      "ge-anexo-xi-cierre-ejercicio",
      "ge-cuaderno-transferencias-q34"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "ge-estructura-cuentas-anexo-iii",
    "title": "Consultar o emitir la Estructura de Cuentas y Subcuentas (Anexo III)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Gestión económica",
      "Estructura de cuentas (Anexo III)"
    ],
    "description": "Genera el documento oficial Anexo III con la estructura de cuentas y subcuentas activas del centro (bienes corrientes, suministros, material inventariable...) configuradas en Gestión Económica.",
    "tip": "Las subcuentas creadas automáticamente por la aplicación no se pueden modificar ni borrar, pero el centro sí puede activar o desactivar subcuentas propias a partir del nivel permitido.",
    "keywords": [
      "anexo iii",
      "anexo 3 gestion economica",
      "estructura de cuentas",
      "subcuentas de gastos",
      "catalogo subcuentas seneca"
    ],
    "related": [
      "ge-estado-cuentas-limite-inventario-caja",
      "ge-anexo-iv-vii-registros-ingresos-gastos",
      "ge-anexo-xi-cierre-ejercicio"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "ge-asiento-dietas-desplazamientos",
    "title": "Grabar dietas y desplazamientos (itinerario, IRPF y Orden de viaje)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Actividad económica",
      "Gestión de asientos",
      "Dietas y desplazamientos"
    ],
    "phases": [
      {
        "title": "Paso 1 · Verificar la cuenta corriente del perceptor",
        "path": [
          "Gestión Económica",
          "Actividad económica",
          "Generación de Ficheros",
          "Ficheros Bancarios",
          "Gestión de Cuentas Corrientes"
        ],
        "note": "Solo se pueden abonar dietas y desplazamientos a personal de la Junta de Andalucía; asegúrate de tener grabada previamente su cuenta bancaria para que aparezca en el asiento."
      },
      {
        "title": "Paso 2 · Grabar itinerario, dietas, desglose y generar Orden de viaje",
        "path": [
          "Gestión Económica",
          "Actividad económica",
          "Gestión de asientos",
          "Dietas y desplazamientos"
        ],
        "note": "Busca al perceptor por DNI, rellena Itinerario y Dietas (Séneca calcula automáticamente importe exento L.01 y sujeto a IRPF A.00), indica centro de gasto o justificación específica (ej. seguimiento FCT), forma de pago y marca la casilla final para generar la Orden de viaje y/o dieta para su firma."
      }
    ],
    "description": "Registra en Gestión Económica las indemnizaciones por razón del servicio (desplazamientos, manutención y alojamiento) del personal del centro y genera la Orden de viaje oficial para firmar.",
    "tip": "Los gastos de locomoción están exentos de IRPF (clave L.01); en alojamiento, si no se aporta factura se aplica la retención habitual de nómina (clave A.00). Marca siempre al final la casilla de generar Orden de viaje y/o dieta.",
    "keywords": [
      "dietas",
      "desplazamientos",
      "orden de viaje",
      "kilometraje",
      "itinerario dieta",
      "retencion irpf dietas",
      "clave l01 a00",
      "seguimiento fct dietas",
      "comision de servicios"
    ],
    "related": [
      "ge-cuentas-corrientes-comunidad",
      "gestion-economica-facturas",
      "ge-cuaderno-transferencias-q34"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "lomloe-copiar-programaciones-curso-anterior",
    "title": "Copiar las Programaciones Didácticas LOMLOE del curso anterior",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias R.G. LOMLOE",
      "Propuesta pedagógica / Programación didáctica",
      "Copiar programaciones didácticas del año anterior"
    ],
    "description": "Duplica al inicio de curso las Propuestas Pedagógicas o Programaciones Didácticas elaboradas el año académico anterior en el módulo LOMLOE sin tener que redactarlas desde cero.",
    "tip": "¡MUY IMPORTANTE! Copiar las programaciones del año anterior MACHACA lo que ya se haya escrito en el curso actual. Haz este proceso únicamente en los primeros días de septiembre antes de que el claustro empiece a editar.",
    "keywords": [
      "copiar programaciones didacticas",
      "copiar programacion ano anterior",
      "duplicar programacion lomloe",
      "propuesta pedagogica curso anterior",
      "curriculo por competencias copiar"
    ],
    "related": [
      "programaciones-lomloe",
      "lomloe-elaboradores-programaciones",
      "sda-lomloe"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "lomloe-vision-por-criterios",
    "title": "Consultar la Visión por Criterios de Evaluación del alumnado (LOMLOE)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias R.G. LOMLOE",
      "Evaluación del alumnado",
      "Visión por criterios"
    ],
    "description": "Visualiza de un vistazo todas las calificaciones registradas en cada criterio de evaluación del alumnado para una convocatoria o intervalo de fechas concreto.",
    "tip": "Por defecto muestra las fechas definidas para la convocatoria, pero puedes cambiar manualmente la fecha de inicio y fin en el calendario superior para obtener una visión parcial de un tramo o una visión global desde inicio de curso.",
    "keywords": [
      "vision por criterios",
      "criterios de evaluacion alumnado",
      "evaluacion del alumnado lomloe",
      "curriculo por competencias criterios",
      "notas por criterio",
      "vision global criterios"
    ],
    "related": [
      "informe-anual-vision-global",
      "cuaderno-resumen-vision-global",
      "perfil-competencial"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "lomloe-informes-coherencia-curricular-sda",
    "title": "Generar informes de coherencia curricular de criterios y saberes básicos por SdA",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "Seguimiento académico",
      "Cuaderno de clase"
    ],
    "description": "Solicita los informes oficiales que comprueban la cobertura curricular del curso: «Informe coherencia curricular de criterios de evaluación por situación de aprendizaje», «Informe coherencia curricular de saberes básicos por situación de aprendizaje» y «Resumen del cuaderno de clase».",
    "tip": "Muy útil antes de cerrar trimestre o al presentar la programación en ETCP/Inspección para comprobar que no ha quedado ningún criterio de evaluación ni saber básico sin trabajar en tus Situaciones de Aprendizaje.",
    "keywords": [
      "informe coherencia curricular",
      "coherencia curricular saberes basicos",
      "coherencia curricular criterios",
      "informe sda",
      "resumen del cuaderno de clase pdf",
      "informe evaluacion area materia"
    ],
    "related": [
      "informes-cuaderno",
      "sda-lomloe",
      "cuaderno-resumen-vision-global"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "fp-solicitud-exencion-ffeoe",
    "title": "Generar la solicitud de exención de la fase de Formación en Empresa (FFEOE / FCT)",
    "category": "FP y Empresa",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "FCT, FP Dual, FE y movilidad",
      "Formación en empresa",
      "Solicitud de exención"
    ],
    "description": "Emite el documento oficial de solicitud de exención total o parcial de la Fase de Formación en Empresa u Organismos Equiparados (FFEOE / FCT) para alumnado que acredita experiencia laboral previa relacionada con el ciclo formativo.",
    "tip": "Si finalmente se concede la exención total y el alumno no tiene convenio activo, recuerda vincularlo después en «Asociar plan individualizado» dentro del Plan de Formación Individual.",
    "keywords": [
      "exencion ffeoe",
      "exencion fct",
      "solicitud de exencion fp",
      "convalidar practicas fp",
      "experiencia laboral ffeoe",
      "formacion en empresa exencion"
    ],
    "related": [
      "fp-plan-formacion-individual-asociar",
      "fp-formacion-empresa",
      "fp-convenios-ffeoe"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "fp-plan-formacion-individual-asociar",
    "title": "Asociar un Plan de Formación Individual y medidas de apoyo en FFEOE (exentos o convalidados)",
    "category": "FP y Empresa",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "FCT, FP Dual, FE y movilidad",
      "Formación en empresa",
      "Plan de formación individual",
      "Asociar plan individualizado"
    ],
    "phases": [
      {
        "title": "Paso 1 · Asociar alumnado sin convenio activo a un plan de formación inicial",
        "path": [
          "Alumnado",
          "FCT, FP Dual, FE y movilidad",
          "Formación en empresa",
          "Plan de formación individual",
          "Asociar plan individualizado"
        ],
        "note": "Cuando un alumno no tiene convenio activo por exención de la FFEOE o convalidación/superación de módulos, usa «Asociar plan individualizado» para vincularlo a cualquiera de los planes de formación inicial del centro."
      },
      {
        "title": "Paso 2 · Registrar formación complementaria y medidas de apoyo/adaptaciones",
        "path": [
          "Alumnado",
          "FCT, FP Dual, FE y movilidad",
          "Formación en empresa",
          "Plan de formación individual",
          "Medidas de apoyo y adaptaciones / Formación específica o complementaria"
        ],
        "note": "Consigna las medidas de apoyo o adaptaciones que deba tener en cuenta la empresa u organismo equiparado y cualquier formación complementaria del alumno."
      }
    ],
    "description": "Vincula manualmente al alumnado de FP con exención o convalidación a un Plan de Formación Individual en Séneca y registra sus adaptaciones y formación específica para la fase de Formación en Empresa.",
    "tip": "Una vez asociado el plan individualizado, el alumno pasa a disponer de todas las funciones y documentos del plan de formación igual que el resto del grupo.",
    "keywords": [
      "plan de formacion individual",
      "asociar plan individualizado",
      "medidas de apoyo y adaptaciones fp",
      "formacion especifica o complementaria ffeoe",
      "alumno exento sin convenio fp",
      "convalidacion ffeoe"
    ],
    "related": [
      "fp-solicitud-exencion-ffeoe",
      "fp-formacion-empresa",
      "fp-registro-actividad-ffeoe"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "fp-seguridad-social-tgss-convenios",
    "title": "Indicar quién asume la Seguridad Social (TGSS) del alumnado en convenios de FCT y FP Dual",
    "category": "FP y Empresa",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "FCT, FP Dual, FE y movilidad",
      "Formación en empresa",
      "Convenios de colaboración",
      "Sedes-periodo del convenio"
    ],
    "phases": [
      {
        "title": "Paso 1 · En acuerdos de FCT: Datos del Acuerdo de Colaboración",
        "path": [
          "Alumnado",
          "FCT, FP Dual y movilidad",
          "Acuerdos de colaboración",
          "Datos del Acuerdo de Colaboración"
        ],
        "note": "Sobre el acuerdo previamente firmado y subido a Séneca, despliega el menú emergente «Datos del Acuerdo de Colaboración» para indicar quién asume las obligaciones con la TGSS."
      },
      {
        "title": "Paso 2 · En convenios de FP Dual / Formación en Empresa: Sedes-periodo del convenio",
        "path": [
          "Alumnado",
          "FCT, FP Dual, FE y movilidad",
          "Formación en empresa",
          "Convenios de colaboración",
          "Sedes-periodo del convenio"
        ],
        "note": "Selecciona el convenio, abre «Sedes-periodo del convenio» y registra si las obligaciones de cotización a la Seguridad Social (TGSS) corresponden a la Administración o a la empresa."
      }
    ],
    "description": "Consigna en Séneca qué entidad (empresa o Administración educativa) asume el alta y las obligaciones con la Tesorería General de la Seguridad Social (TGSS) del alumnado en prácticas de FCT, FP Dual o FFEOE.",
    "tip": "Es obligatorio dejar correctamente cumplimentado este dato antes del inicio de las estancias en empresa para evitar incidencias con el alta en la Seguridad Social del alumnado.",
    "keywords": [
      "tgss",
      "seguridad social fp",
      "seguridad social fct",
      "seguridad social dual",
      "sedes periodo del convenio",
      "datos del acuerdo de colaboracion",
      "cotizacion alumnos practicas"
    ],
    "related": [
      "fp-convenios-ffeoe",
      "fp-acuerdos-fct",
      "fp-formacion-empresa"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "sipri-declararse-inactivo-bolsa",
    "title": "Declararse inactivo voluntario en bolsas de trabajo docentes (Portal SIPRI)",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Portal Docente",
    "path": [
      "Portal SIPRI",
      "Acceso (IdEA / Certificado / Localizador)",
      "Procedimientos",
      "Declararse inactivo"
    ],
    "phases": [
      {
        "title": "Paso 1 · Acceder a SIPRI y abrir «Declararse inactivo»",
        "path": [
          "Portal SIPRI",
          "Acceso",
          "Procedimientos",
          "Declararse inactivo"
        ],
        "note": "Identifícate con usuario IdEA, Certificado Digital o Localizador y selecciona la bolsa o bolsas en las que deseas pasar a situación de inactivo voluntario."
      },
      {
        "title": "Paso 2 · Firmar y descargar el justificante sellado",
        "path": [
          "Portal SIPRI",
          "Ir a firma (Tarjeta DIPA / Certificado / SMS)",
          "Firmar y presentar"
        ],
        "note": "Al pulsar «Firmar y presentar» se genera un PDF registrado y sellado; guárdalo siempre como justificante."
      }
    ],
    "description": "Solicita el pase a situación de inactivo voluntario en las bolsas de interinidades docentes de Andalucía a través del portal SIPRI para no ser convocado de forma obligatoria.",
    "tip": "Debes pedirlo al menos 2 días hábiles antes de que te convoquen para plazas obligatorias (no puede aplicarse mientras ocupas vacante/sustitución). Como inactivo voluntario sí puedes pedir plazas voluntarias y podrás reactivarte una vez por curso antes de Navidad o Semana Santa.",
    "keywords": [
      "sipri",
      "declararse inactivo",
      "inactivo voluntario",
      "desactivarse bolsa",
      "bolsa interinos",
      "ponerse inactivo sipri",
      "activar bolsa sipri"
    ],
    "related": [
      "portal-docente",
      "tarjeta-dipa"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  },
  {
    "id": "documento-lista-clase-unidades",
    "title": "Descargar la lista de clase oficial del alumnado por unidad",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Unidades del centro",
      "Lista de clase por unidades"
    ],
    "description": "Genera en segundos el PDF oficial con el listado nominal de todo el alumnado matriculado en una o varias unidades del centro.",
    "tip": "Selecciona el curso y las unidades que necesites y pulsa Aceptar; podrás abrir o descargar el listado al instante desde Utilidades > Documentos solicitados.",
    "keywords": [
      "lista de clase",
      "listado alumnos clase",
      "lista de clase por unidades",
      "unidades del centro",
      "imprimir lista alumnos",
      "listado grupo pdf"
    ],
    "related": [
      "pedir-documentos",
      "ficha-alumnado",
      "resumen-faltas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-29"
  }
];
