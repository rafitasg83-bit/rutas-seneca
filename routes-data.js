// =========================================================================
// Catálogo base de Séneca Clic (231 rutas verificadas)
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
      "Documentos",
      "Alumnado",
      "Evaluación",
      "Boletines de calificaciones (Visado electrónico - punto de recogida)"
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
    "tip": "Los boletines no se imprimen en papel salvo que una familia tenga problemas con iPasen y solicite copia por escrito. En muchos centros el candado/Publicar lo activa Jefatura de Estudios para todo el centro a la vez.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "candado-punto-recogida",
    "title": "Abrir o cerrar el candado del Punto de Recogida (publicar notas a familias)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Punto de recogida",
      "Icono del candado / Publicar"
    ],
    "description": "Controla cuándo son visibles los boletines y documentos de evaluación para las familias de tu tutoría en iPasen.",
    "tip": "Si subes boletines antes del día de entrega, comprueba que el candado (esquina superior derecha) está cerrado para que las familias no los vean antes de tiempo.",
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
    "title": "Subir documentos manuales al Punto de Recogida (pendientes, PT/AL, otros PDF)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Punto de recogida",
      "Nuevo (Adjuntar PDF)"
    ],
    "description": "Deposita informes individualizados en PDF para un alumno/a concreto: informe de materias pendientes, informe final de PT/AL, plan de refuerzo u otros documentos de evaluación.",
    "tip": "Si eres tutor/a verás «Punto de recogida (tutoría)»; si eres profesor/a de materia verás «Punto de recogida (por materia)». Elige tipo de documento, alumno/a, adjunta el PDF y pulsa Aceptar.",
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
    "title": "Comprobar qué familias han descargado ya las notas (seguimiento de recogida)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Punto de recogida",
      "Columna Fecha de recepción (familia)"
    ],
    "description": "Verifica qué tutores legales han recogido telemáticamente el boletín o el Consejo Orientador y la fecha/hora exacta de su primera descarga.",
    "tip": "Si alguna familia no ha recogido el boletín tras varios días, puedes recordarles desde Comunicaciones que pueden descargarlo en iPasen o con su clave iANDe.",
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
      "Evaluación",
      "Calificaciones"
    ],
    "description": "Graba las notas oficiales de cada convocatoria en tus materias/áreas: selecciona Curso, Convocatorias oficiales, Unidad, Evaluación de un conjunto de materias, Convocatoria (Ordinaria), Refrescar y Materias a mostrar (Todas).",
    "tip": "¡Ojo! Ya no existe la 3ª Evaluación: al final de curso tanto tutores como especialistas rellenan directamente la Evaluación Ordinaria (final). Recuerda revisar materias pendientes y pulsar Aceptar antes de salir.",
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
    "verifiedAt": "2026-12-17"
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
    "title": "Añadir observaciones a las calificaciones del boletín",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Calificaciones",
      "Observaciones"
    ],
    "description": "Redacta comentarios personalizados por materia o globales de tutoría que se imprimen dentro del boletín de calificaciones.",
    "tip": "Requiere tener tus grupos cargados previamente en Mis alumnos y alumnas > Grupos de alumnos. Revisa que no sea excesivamente largo para no descuadrar el PDF del boletín.",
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
    "title": "Enviar observaciones compartidas de evaluación al Punto de Recogida",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos y alumnas",
      "Observaciones compartidas"
    ],
    "description": "Vincula observaciones del equipo docente a una sesión de evaluación concreta para generar su informe y compartirlo con las familias junto al boletín.",
    "tip": "Al crear la observación compartida, asóciala a la convocatoria (1ª, 2ª o final) para poder exportarla como documento conjunto para las familias.",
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
    "tip": "No olvides incluir a Dirección como firmante del acta. Al firmar con DIPA el acta generada en Séneca, también queda firmado digitalmente cualquier PDF que hayas adjuntado.",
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
    "verifiedAt": "2026-12-17"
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
    "tip": "Si no puedes editar la programación, pide a Jefatura/Dirección que te asigne el perfil de elaborador/a o coordinador/a dentro de Currículo por competencias.",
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
    "verifiedAt": "2026-12-17"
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
    "tip": "Desde cada Situación de Aprendizaje puedes generar automáticamente las actividades evaluables de tu Cuaderno de clase.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "perfil-competencial",
    "title": "Evaluar el Perfil Competencial y Competencias Clave (final de ciclo/etapa)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias R.G. LOMLOE",
      "Evaluación del alumnado",
      "Perfil competencial"
    ],
    "description": "Revisa y valida el nivel competencial (NAD, ADE, BUE, EXC) en los cursos de cierre de ciclo o etapa (Infantil 5 años, 2º, 4º, 6º Primaria, ESO).",
    "tip": "Si el equipo docente ha evaluado los criterios en el Cuaderno, pulsa el icono de dos flechas arriba a la derecha para trasladar automáticamente el nivel propuesto y ahorrar horas de trabajo.",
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
    "title": "Grabar medidas de atención a la diversidad y Programas de Refuerzo (PRA)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Medidas de atención a la diversidad"
    ],
    "description": "Registra programas de refuerzo del aprendizaje (PRA), programas de profundización, agrupamientos flexibles o adaptaciones aplicadas al alumnado.",
    "tip": "Es necesario tener grabadas estas medidas para que aparezcan en los informes oficiales y cuenten correctamente en los indicadores homologados del centro.",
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
      "Cuaderno de clase",
      "Parámetros",
      "Categorías evaluables"
    ],
    "description": "Crea tus propias categorías de evaluación (Pruebas escritas, Proyectos, Cuaderno, Exposiciones, Prácticas...) y decide cuáles son diarias.",
    "tip": "Antes de entrar al Cuaderno por primera vez en el curso, asegúrate de haber validado tus grupos en Alumnado > Seguimiento académico > Mis alumnos y alumnas > Grupos de alumnos.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cuaderno-visibilidad-familias",
    "title": "Configurar si las familias ven comentarios y actitud del Cuaderno en iPasen",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Cuaderno de clase",
      "Parámetros",
      "Información a familias"
    ],
    "description": "Decide de forma global o por materia si los registros diarios de Actitud y Comentarios del cuaderno se muestran automáticamente a las familias en iPasen.",
    "tip": "Puedes activar o desactivar la visibilidad de Comentarios y Actitud de forma independiente por cada grupo y asignatura.",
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
    "title": "Crear actividades evaluables y asociar criterios de evaluación",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Cuaderno de clase",
      "Actividades evaluables"
    ],
    "description": "Define exámenes, entregas, tareas o rúbricas, selecciona la categoría, el sistema de calificación, los criterios LOMLOE y si se publica fecha y nota en iPasen.",
    "tip": "Si impartes la misma materia en varios grupos (por ejemplo 2ºA, 2ºB y 2ºC), puedes clonar/copiar las actividades creadas a los demás grupos con el botón de copiar actividad.",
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
      "Cuaderno de clase",
      "Cuaderno"
    ],
    "description": "Introduce las calificaciones numéricas o por nivel de logro (rúbricas) de cada alumno/a y añade comentarios individuales por actividad.",
    "tip": "En la app móvil iSéneca puedes calificar actividades y añadir notas de voz o comentarios rápidos directamente desde el aula.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "cuaderno-actitud-diaria",
    "title": "Registrar actitud y comentarios diarios en clase",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Cuaderno de clase",
      "Cuaderno",
      "Actitud / Comentarios"
    ],
    "description": "Anota positivos, negativos, falta de material o incidencias diarias de trabajo por alumno/a y fecha.",
    "tip": "Recuerda revisar primero en Parámetros > Información a familias si quieres que estas anotaciones diarias lleguen o no a iPasen.",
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
      "Cuaderno de clase",
      "Resumen del cuaderno",
      "Trasladar calificaciones"
    ],
    "description": "Consulta la nota propuesta por criterios de evaluación de cada trimestre y pásala con un clic a la pantalla oficial de Calificaciones.",
    "tip": "Después de trasladar las notas, entra en Alumnado > Evaluación > Calificaciones para verificar redondeos y pulsar Aceptar.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "informes-cuaderno",
    "title": "Generar informe del Cuaderno y criterios evaluados (PDF/Excel)",
    "category": "Cuaderno de Clase",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "Evaluación / Cuaderno de clase"
    ],
    "description": "Descarga el resumen de calificaciones del cuaderno y el mapa de qué criterios se han evaluado y cuántas veces a lo largo del curso.",
    "tip": "Ideal antes de la evaluación final para detectar si te falta algún criterio de evaluación sin calificar.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "faltas-asistencia",
    "title": "Pasar lista y poner faltas de asistencia o retrasos",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Faltas de asistencia",
      "Faltas de asistencia"
    ],
    "description": "Registra ausencias injustificadas, justificadas o retrasos por día y sesión horaria en cada grupo.",
    "tip": "Desde la app iSéneca pasar lista lleva apenas segundos. En Séneca Web recuerda pulsar Aceptar (check verde arriba a la derecha) para guardar.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "justificar-faltas",
    "title": "Justificar faltas de asistencia y revisar avisos de familias (iPasen)",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Faltas de asistencia",
      "Justificación de faltas"
    ],
    "description": "Cambia faltas injustificadas a justificadas y revisa las comunicaciones de ausencia enviadas por madres/padres desde iPasen.",
    "tip": "Las familias pueden comunicar ausencias previas o justificar faltas directamente desde iPasen; el tutor/a las valida aquí.",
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
    "title": "Consultar resumen de faltas y control de absentismo escolar",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Faltas de asistencia",
      "Resumen de faltas"
    ],
    "description": "Obtén el recuento total de faltas justificadas, injustificadas y retrasos por alumno/a en cualquier periodo o mes.",
    "tip": "Imprescindible para el seguimiento mensual de absentismo y para que los datos de asistencia cuadren antes de generar boletines.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "grupos-alumnos",
    "title": "Cargar o actualizar mis grupos de alumnos y alumnas",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos y alumnas",
      "Grupos de alumnos"
    ],
    "description": "Asocia los grupos y materias de tu horario a tu perfil para activar el Cuaderno de clase, faltas, observaciones y listas.",
    "tip": "Si al inicio de curso o tras un cambio de horario no te sale una clase en iSéneca o en el Cuaderno, entra aquí y pulsa Validar arriba a la derecha.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "ficha-alumnado",
    "title": "Ver ficha del alumno/a, teléfonos, tutores legales y alertas médicas",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Alumnado del centro"
    ],
    "description": "Consulta datos identificativos, fotografía, teléfonos de padres/madres, dirección, alergias o circunstancias familiares relevantes.",
    "tip": "Al pulsar sobre el nombre del alumno/a se despliega el menú emergente con Ficha, Tutores legales, Personas autorizadas, Horario y Seguimiento.",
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
    "title": "Consultar o registrar personas autorizadas para recoger al alumnado",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Alumnado del centro",
      "Menú del alumno/a > Personas autorizadas"
    ],
    "description": "Comprueba quién está autorizado oficialmente por la familia (abuelos, tíos, etc., con DNI y teléfono) para recoger a un menor del centro.",
    "tip": "Las familias también pueden consultar y proponer personas autorizadas desde iPasen/matrícula, y en iSéneca el profesorado puede consultarlo rápidamente en la ficha del alumno.",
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
    "title": "Crear autorizaciones digitales para familias (excursiones, salidas, uso de imágenes)",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión autorizaciones/firmas",
      "Añadir (Crear autorización)"
    ],
    "description": "Envía autorizaciones a iPasen para salidas escolares, excursiones o derechos de imagen/voz y controla en tiempo real quién ha firmado e incluso quién ha pagado.",
    "tip": "Una vez creada, entra en el apartado «Firmas» de esa autorización para ver el listado actualizado de familias firmantes, pendientes y control de pagos.",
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
    "title": "Añadir o consultar observaciones compartidas entre el profesorado",
    "category": "Asistencia y Alumnado",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Mis alumnos y alumnas",
      "Observaciones compartidas"
    ],
    "description": "Registra anotaciones internas visibles para todo el equipo docente que imparte clase al alumno/a.",
    "tip": "También puedes añadirlas y leerlas desde la app iSéneca entrando en Alumnado > Grupo > Alumno/a > Observaciones.",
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
    "title": "Poner un parte leve (Conducta contraria a la convivencia)",
    "category": "Convivencia y Orientación",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la convivencia",
      "Conductas contrarias"
    ],
    "description": "Registra incidencias contrarias a las normas de convivencia, describe objetivamente los hechos, señala la medida correctora y comunica a la familia.",
    "tip": "Selecciona curso y unidad, pulsa Nuevo arriba a la derecha y redacta hechos concretos y objetivos. Desde iSéneca también se pueden grabar partes rápidos.",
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
    "title": "Registrar conducta gravemente perjudicial (parte grave / suspensión)",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la convivencia",
      "Conductas gravemente perjudiciales"
    ],
    "description": "Tramita conductas graves, trámite de audiencia a las familias, medidas disciplinarias y resoluciones de suspensión de asistencia.",
    "tip": "Aunque cualquier docente informa de los hechos, la imposición de medidas graves como la expulsión o suspensión corresponde a Dirección.",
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
    "title": "Gestionar derivaciones al Aula de Convivencia",
    "category": "Convivencia y Orientación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la convivencia",
      "Aula de convivencia"
    ],
    "description": "Registra la derivación de alumnado al Aula de Convivencia, las tareas asignadas y el seguimiento realizado por el profesorado de guardia/convivencia.",
    "tip": "Requiere que el centro tenga el Aula de Convivencia contemplada y activada en su Plan de Convivencia.",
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
    "title": "Abrir y seguir Protocolo de supuesto acoso escolar, ciberacoso o agresión",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la convivencia",
      "Protocolos de actuación (Supuesto acoso escolar / Violencia / Agresión)"
    ],
    "description": "Registra la apertura oficial de protocolos (acoso, ciberacoso, maltrato infantil, violencia de género, identidad de género o agresión al profesorado), actas de comisión y medidas.",
    "tip": "Todo protocolo activado queda vinculado al seguimiento de Inspección Educativa y el Gabinete Provincial de Convivencia.",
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
    "title": "Crear compromisos educativos o de convivencia con familias",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la convivencia",
      "Compromisos de convivencia"
    ],
    "description": "Da de alta compromisos educativos o de convivencia acordados con la familia y realiza el seguimiento de su grado de cumplimiento.",
    "tip": "Puedes imprimir el documento oficial del compromiso desde Documentos que se pueden pedir para recoger las firmas de familia y tutoría.",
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
    "title": "Programar cita o visita de tutoría con una familia",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Tutoría",
      "Visitas programadas"
    ],
    "description": "Concierta reuniones presenciales o telefónicas con los tutores legales indicando fecha, hora y motivo; la cita aparece automáticamente en iPasen.",
    "tip": "Desde aquí también puedes aceptar o responder las peticiones de tutoría solicitadas por las familias en iPasen y marcar la asistencia.",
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
    "title": "Consultar el Censo de alumnado NEAE e informes psicopedagógicos",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Censo de alumnado NEAE"
    ],
    "description": "Accede al censo oficial de Necesidades Específicas de Apoyo Educativo, dictámenes de escolarización, evaluaciones psicopedagógicas y atención recibida.",
    "tip": "El profesorado tutor puede consultar la ficha resumida del alumnado NEAE de su unidad para conocer las medidas recomendadas.",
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
      "Gestión de la orientación",
      "Medidas Específicas (alumnado NEAE)",
      "ACS"
    ],
    "description": "Cumplimenta la propuesta curricular por asignatura, profesionales implicados, criterios de promoción y seguimiento trimestral de las ACS.",
    "tip": "Disponible desde el perfil Profesorado Especialista EE (PT-AL). Recuerda cerrar el candado al finalizar el seguimiento y adjuntar el PDF firmado si el centro lo custodia escaneado.",
    "keywords": [
      "acs",
      "adaptacion curricular significativa",
      "pt",
      "al",
      "educacion especial",
      "medidas especificas",
      "bloquear acs",
      "seguimiento acs"
    ],
    "related": [
      "acns-pe",
      "censo-neae",
      "subir-manual-punto-recogida"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "acns-pe",
    "title": "Cumplimentar y valorar ACNS y Programas Específicos (PE)",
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
    "description": "Elabora Adaptaciones Curriculares No Significativas (ACNS), Adaptaciones de Altas Capacidades (ACAI) y Programas Específicos (PE), y registra su valoración trimestral.",
    "tip": "No olvides validar cada apartado obligatorio (marcados con asterisco rojo) y generar el informe de seguimiento al finalizar cada trimestre.",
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
    "title": "Cumplimentar cuestionario de detección de Altas Capacidades (AACCII)",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Protocolo detección alumnado con AACCII",
      "Cuestionario de detección"
    ],
    "description": "Rellena el cuestionario oficial de detección temprana de alumnado con altas capacidades en los cursos establecidos por protocolo.",
    "tip": "Selecciona curso (Infantil 5 años, 1º Primaria, 6º Primaria o 1º ESO) y unidad, cumplimenta alumno por alumno y valida arriba a la derecha.",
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
    "title": "Cumplimentar Consejo Orientador (ESO) y enviarlo al Punto de Recogida",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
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
    "description": "Elabora, firma electrónicamente y entrega a las familias el Consejo Orientador de ESO con propuesta de itinerario académico.",
    "tip": "Al seguir la firma digital integrada sin descargar y resubir el PDF, el documento viaja solo al Repositorio Documental y al Punto de Recogida.",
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
    "title": "Rellenar datos complementarios del expediente e informes de final de ciclo/etapa",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Datos complementarios del expediente",
      "Cumplimentar informe"
    ],
    "description": "Añade observaciones para el Expediente e Historial Académico, datos psicopedagógicos relevantes o cumplimenta informes de final de ciclo/etapa (Infantil 5 años, Primaria).",
    "tip": "En «Apartado» selecciona «Cualquiera» para ver todas las columnas editables del alumno/a y recuerda validar arriba a la derecha en Aceptar.",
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
    "title": "Cumplimentar Informe Personal por Traslado de centro",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Informe personal",
      "Cumplimentar informe"
    ],
    "description": "Elabora el informe oficial cuando un alumno/a cambia de centro educativo durante el curso escolar.",
    "tip": "Selecciona Curso, Unidad, «Informe personal por traslado» y pulsa Refrescar para que aparezca el listado del alumnado.",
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
    "title": "Tramitar y certificar solicitudes de Becas NEAE",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Solicitudes de ayudas NEAE"
    ],
    "description": "Cumplimenta los certificados del Equipo de Orientación y del centro para las ayudas de alumnado con necesidad específica de apoyo educativo.",
    "tip": "No hace falta enviar anexos en papel a Delegación una vez firmados digitalmente en Séneca. Si te equivocas tras firmar un certificado, recházalo en Utilidades > Bandeja de firmas > Documentos firmados antes de emitir uno nuevo.",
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
    "title": "Enviar mensaje a familias (iPasen) o a compañeros/as",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Mensajes de salida",
      "Nuevo mensaje"
    ],
    "description": "Envía comunicaciones privadas a tutores legales, alumnado o claustro, con opción de adjuntar archivos y solicitar confirmación de lectura.",
    "tip": "Activa «Con notificación de lectura» cuando necesites comprobar desde Lista de destinatarios quién ha leído el mensaje.",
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
    "title": "Leer mensajes recibidos de familias o del equipo directivo",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Mensajes de entrada"
    ],
    "description": "Consulta y responde todas las comunicaciones recibidas en tu buzón interno de Séneca y PASEN.",
    "tip": "Si ves el icono del sobre parpadeando en la barra superior de Séneca, al pulsarlo accedes directamente a tus mensajes sin leer.",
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
    "title": "Crear listas de contactos (todas las familias de mi grupo o clase)",
    "category": "Comunicaciones y PASEN",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Lista de contactos"
    ],
    "description": "Configura grupos de destinatarios frecuentes para escribir a todas las familias de tu tutoría o asignaturas sin seleccionarlas una a una.",
    "tip": "Pulsa Nuevo, elige ámbito «Profesorado, padres/madres y alumnado del centro» y añade «Padres/madres de mis alumnos/as».",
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
    "title": "Publicar avisos o circulares en el tablón de PASEN / iPasen",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Avisos PASEN"
    ],
    "description": "Publica anuncios en el tablón general de iPasen dirigidos a todo el centro o a enseñanzas/cursos específicos.",
    "tip": "También puedes configurar el mensaje e imagen de bienvenida de la portada de PASEN desde el menú Centro > Identificación del centro.",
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
    "title": "Gestionar usuarios y enviar credenciales PASEN / iPasen por SMS",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Gestión de usuarios PASEN"
    ],
    "description": "Activa cuentas de tutores legales o alumnado, consulta bloqueos y reenvía usuario y contraseña de acceso por SMS.",
    "tip": "Recuerda a las familias que pueden autogenerar o recuperar sus claves al instante pulsando «No tengo acceso» en iPasen (siempre que su móvil esté grabado en Séneca).",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "clave-iande",
    "title": "Consultar o facilitar la clave iANDe del alumnado (Punto de Recogida / Cheques-libro)",
    "category": "Comunicaciones y PASEN",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Comunicaciones",
      "Avisos / Clave iANDe (o en iPasen > Mensajes fijados)"
    ],
    "description": "La clave iANDe permite a las familias acceder sin usuario PASEN al Punto de Recogida Electrónico, cheques-libro y Secretaría Virtual.",
    "tip": "Las familias siempre la tienen fijada en un mensaje anclado en la bandeja de entrada de iPasen y también pueden obtenerla desde Secretaría Virtual.",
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
    "verifiedAt": "2026-12-17"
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
      "Solicitud de Permisos y Licencias (Anexo I)"
    ],
    "description": "Tramita online permisos retribuidos y no retribuidos (asuntos particulares, médico, fallecimiento/enfermedad familiar, exámenes, nacimiento...), adjunta justificantes y firma.",
    "tip": "Puedes guardar un borrador y revisarlo antes de firmar. Una vez firmado con DIPA o certificado crea registro de entrada automático y pasa a Dirección para resolver o tramitar a Delegación.",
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
    "verifiedAt": "2026-12-17"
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
      "Solicitud de Permisos y Licencias (Anexo I)"
    ],
    "description": "Resuelve los permisos competencia de Dirección (generando resolución y ausencia automática) o tramita hacia Delegación/Servicios Centrales.",
    "tip": "Al autorizar un permiso, marca la casilla «Generar la ausencia» para que se grabe automáticamente en el módulo de Ausencias del personal sin introducirlo dos veces.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "control-presencia",
    "title": "Control de presencia: consultar fichajes y cambiar mi PIN",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Control de presencia"
    ],
    "description": "Consulta tu registro de entradas/salidas en el centro y cambia el código PIN personal utilizado en el terminal o lector de fichaje.",
    "tip": "Si olvidas tu PIN de fichaje en el centro, puedes establecer uno nuevo aquí al instante con tu perfil de Profesorado.",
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
    "title": "Consultar mi horario docente, guardias o el horario de un grupo",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Personal",
      "Personal del centro",
      "Horarios"
    ],
    "description": "Visualiza tu horario lectivo y no lectivo semanal, aulas y guardias asignadas.",
    "tip": "Para consultar el horario de cualquier grupo o aula del centro, accede también a Centro > Organización del centro > Horarios.",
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
    "title": "Inscribirme en cursos del CEP, hacer encuestas y bajar certificados",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Actividad formativa",
      "Actividades formativas / Mis actividades"
    ],
    "description": "Busca oferta formativa de los Centros del Profesorado (CEP), tramita solicitudes, rellena las encuestas obligatorias y descarga certificados de horas.",
    "tip": "Para que un curso finalizado emita certificado y sume para sexenios/CDD, recuerda rellenar la encuesta de valoración en plazo dentro de Mis actividades.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "consultar-cdd",
    "title": "Consultar mi nivel acreditado de Competencia Digital Docente (CDD)",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Actividad formativa",
      "Formación CDD"
    ],
    "description": "Comprueba tu nivel global acreditado (A1, A2, B1, B2, C1, C2) y el desglose alcanzado en cada una de las 6 áreas del marco de Competencia Digital Docente.",
    "tip": "Tu nivel global corresponde al nivel mínimo alcanzado en el conjunto de las seis áreas; aquí puedes ver exactamente qué áreas te faltan para subir de nivel.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "datos-personales",
    "title": "Actualizar mis datos personales, teléfono o correo de contacto",
    "category": "Personal y Formación",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Personal",
      "Personal del centro",
      "Mis datos personales"
    ],
    "description": "Actualiza tu teléfono móvil, correo electrónico y datos de contacto en Séneca.",
    "tip": "Mantener el teléfono actualizado te asegura recibir los SMS de recuperación de contraseña y avisos urgentes.",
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
    "verifiedAt": "2026-12-17"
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
    "title": "Firmar documentos oficiales o rechazar un documento ya firmado",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Séneca Web · iSéneca",
    "path": [
      "Utilidades",
      "Bandeja de firmas"
    ],
    "description": "Firma digitalmente actas de evaluación, permisos, consejos orientadores o certificados con tu tarjeta DIPA o certificado digital.",
    "tip": "¿Te equivocaste en un documento ya firmado? Cambia el filtro a «Mostrar documentos firmados», pulsa sobre el archivo y elige «Rechazar» para poder generar y firmar uno nuevo.",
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
    "title": "Generar listas de clase, orlas con fotos, horarios o boletines (PDF/Excel)",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado"
    ],
    "description": "Solicita listados de grupo (en PDF o Excel), orlas con fotografía, fichas de clase, boletines, horarios o informes de seguimiento.",
    "tip": "Todos los documentos pedidos tardan unos segundos en generarse y aparecen después listos para descargar en Documentos > Documentos solicitados.",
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
    "title": "Descargar los documentos PDF o Excel que acabo de generar",
    "category": "Documentos y Firmas",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos solicitados"
    ],
    "description": "Visualiza, descarga, borra o envía a Bandeja de firmas / Punto de Recogida todos los documentos generados.",
    "tip": "Si el estado figura «En proceso», pulsa el icono de refrescar tras unos segundos hasta que pase a «Generado».",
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
    "title": "Consultar o archivar actas en el Repositorio Documental del centro",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Repositorio documental"
    ],
    "description": "Archivo electrónico oficial donde se custodian documentos firmados de evaluación, certificados PROA/PALI, actas de Claustro/Consejo Escolar y gestión económica.",
    "tip": "No descargues documentos oficiales para subirlos como externos a firmar: si mantienes su flujo nativo en Séneca, «viajan solos» al Repositorio Documental al firmarse.",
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
    "title": "Gestionar Registro electrónico de entrada/salida y registro auxiliar (CSV)",
    "category": "Documentos y Firmas",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Registro electrónico / Ventanilla electrónica"
    ],
    "description": "Registra oficialmente entradas y salidas de documentación del centro, consultas de Secretaría Virtual e importaciones masivas en CSV (como matrículas).",
    "tip": "En campañas masivas como Matriculación en junio, utiliza el Registro Auxiliar mediante archivo CSV para registrar todas las solicitudes en un único asiento.",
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
    "title": "Gestionar Formación en Empresa (FE) y Plan de Formación Inicial (Nueva FP)",
    "category": "FP y Empresa",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "FCT, FP Dual, FE y movilidad",
      "Formación en empresa",
      "Plan de formación inicial"
    ],
    "description": "Configura y realiza el seguimiento de los planes formativos en empresa, empresas colaboradoras y resultados de aprendizaje asociados en la nueva FP Dual.",
    "tip": "El profesorado tutor de FP necesita tener asignado el perfil correspondiente por Dirección para cumplimentar el seguimiento en empresa.",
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
    "title": "Presentar, renovar y firmar proyectos de FP Dual",
    "category": "FP y Empresa",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "FCT, FP Dual, FE y movilidad",
      "FP Dual",
      "Relación de proyectos"
    ],
    "description": "Cumplimenta proyectos de FP Dual (perfil Tutor FP Dual o Dirección), valídalos y realiza su presentación con firma digital.",
    "tip": "El tutor FP Dual puede rellenar todos los apartados, pero la validación, generación del documento y firma final solo pueden realizarse con perfil Dirección.",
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
    "title": "Gestionar Acuerdos de colaboración y Adendas FCT con empresas",
    "category": "FP y Empresa",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "FCT, FP Dual, FE y movilidad",
      "FCT",
      "Acuerdos de colaboración / Calendarios"
    ],
    "description": "Da de alta acuerdos con empresas, calendarios de prácticas, adendas de alumnado y controla la firma digital vía Secretaría Virtual.",
    "tip": "Si adjuntas una nueva adenda con firma manual, recuerda descargar antes las anteriores y subirlas todas juntas en un único ZIP para que no se sobrescriba la documentación previa.",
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
    "title": "Evaluar Resultados de Aprendizaje (RA) en Currículo por Competencias FP",
    "category": "FP y Empresa",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias FP",
      "Evaluación del alumnado"
    ],
    "description": "Configura instrumentos de evaluación, pondera Resultados de Aprendizaje (RA) y Criterios de Evaluación (CE) de módulos profesionales de FP.",
    "tip": "Una vez configurados los RA/CE en el módulo FP, puedes vincularlos directamente con las actividades de tu Cuaderno de clase.",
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
    "title": "Activar aulas virtuales en Moodle Centros y gestionar plataformas",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Plat. Virtual Aprendizaje / Gestión de aulas virtuales (Moodle Centros)"
    ],
    "description": "Crea y sincroniza automáticamente tus aulas de Moodle Centros a partir de tus grupos de Séneca.",
    "tip": "Al activar un aula desde Séneca, el alumnado matriculado se sincroniza automáticamente en Moodle Centros en un plazo aproximado de 24 horas.",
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
    "title": "Consultar mi cuenta corporativa @g.educaand.es (Google Workspace)",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Correo corporativo"
    ],
    "description": "Consulta los detalles de tu cuenta corporativa @g.educaand.es y gestiona aulas de Google Classroom vinculadas al centro.",
    "tip": "Tu contraseña inicial de @g.educaand.es coincide con la de Séneca/IdEA. Para dar de alta el servicio en el centro, Dirección lo solicita en Utilidades > Plat. Virtual Aprendizaje.",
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
    "title": "Gestionar Planes y Programas Educativos (BiblioWeb, PAD, PROA+, Aldea, Código 4.0)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y programas educativos"
    ],
    "description": "Graba el profesorado participante, asigna responsables/coordinación y cumplimenta el Plan de Actuación Digital (PAD), adscripción a Biblioteca Escolar y memorias finales.",
    "tip": "Para que la persona coordinadora pueda editar el programa, Dirección debe asignarle el perfil «Coordinador/a de Programa Educativo» en Personal > Personal del centro.",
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
    "title": "Descargar Indicadores Homologados y elaborar Memoria de Autoevaluación / Plan de Centro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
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
    "description": "Obtén los indicadores estadísticos oficiales de la Agencia Andaluza de Evaluación Educativa y cumplimenta la Memoria de Autoevaluación anual.",
    "tip": "Los resultados de indicadores homologados se actualizan a partir de finales de junio en función de las notas, medidas de diversidad y partes grabados en Séneca.",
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
    "title": "Asignación de libros de texto (PGLT), listado oficial y Cheques-libro",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Ayuda al estudio",
      "Gratuidad en libros de texto",
      "Asignación de libros a materias"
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
    "description": "Configura la relación de libros del Programa de Gratuidad (PGLT), prepara los cheques-libro del curso siguiente y genera el listado oficial de libros usados en cada materia.",
    "tip": "Las familias descargan el cheque-libro directamente en iPasen o en el Punto de Recogida usando la fecha de nacimiento y clave iANDe del alumno/a.",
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
    "title": "Gestionar Admisión, Matriculación y Relación de Unidades / Planes de estudio",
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
    "description": "Tramita escolarización, configuración del sobre electrónico, consolidación masiva de matrículas telemáticas y grabación en papel.",
    "tip": "Antes de matricular al alumnado de Primaria para el curso siguiente, recuerda haber grabado las decisiones de promoción (Alumnado > Evaluación > Calificaciones > Promoción del alumnado).",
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
    "title": "Gestión Económica: Presupuesto, Facturas-e, Gastos e Ingresos",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Asientos / Facturas-e / Presupuesto por centro de gasto"
    ],
    "description": "Elabora el presupuesto anual (Anexos I-II), gestiona la bandeja de facturas electrónicas, graba ingresos externos, dietas, anticipos y cuadernos de transferencia.",
    "tip": "Si una factura imputa material inventariable o inversiones de más de 300,50 €, Séneca bloqueará el pago hasta que vincules el asiento con el módulo de Inventario.",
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
    "title": "Gestionar el Inventario del centro y Registro de Biblioteca (Anexo IX)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Inventario"
    ],
    "description": "Registra altas de material inventariable vinculadas a facturas (> 300,50 €), bajas de material (rotura, obsolescencia, robo) y el Registro de Inventario de Biblioteca.",
    "tip": "Al dar de baja cualquier bien del inventario indica siempre el motivo oficial; los ejemplares de biblioteca tienen su propio registro (Anexo IX).",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "seguimiento-refuerzo-aneae",
    "title": "Seguimiento del Programa de Refuerzo ANEAE (Educación Básica)",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Gestión de la orientación",
      "Organización de la respuesta educativa",
      "Programa de atención a la diversidad ANEAE",
      "Programa de refuerzo ANEAE Educación Básica"
    ],
    "description": "Cumplimenta el seguimiento trimestral y final de curso de los programas de refuerzo específicos para alumnado ANEAE en Educación Básica.",
    "tip": "¡Importante! Una vez cumplimentado el seguimiento del alumno/a, recuerda cerrar el candado para dejarlo validado y bloqueado.",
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
    "title": "Valoración final de Programas Específicos (PT y AL) y subida firmada",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado con NEAE",
      "Gestión de la orientación",
      "Medidas específicas",
      "Programa específico",
      "Valoración (continua/final)",
      "Finalizar"
    ],
    "description": "Realiza la valoración continua o final del Programa Específico, imprime el documento oficial y sube el PDF firmado por PT/AL y con VºBº de Dirección.",
    "tip": "Una vez pulsado «Finalizar», pincha sobre la valoración para elegir «Imprimir documentos», recaba firmas (PT/AL y Dirección) y súbelo al apartado de seguimiento.",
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
    "title": "Elaborar Informe Final de PT o AL (para adjuntar al Punto de Recogida)",
    "category": "Convivencia y Orientación",
    "profile": "Orientación / PT-AL",
    "platform": "Solo Web",
    "path": [
      "Alumnado con NEAE",
      "Gestión de la orientación",
      "Informe final PT o AL"
    ],
    "description": "Genera el informe final individualizado de Pedagogía Terapéutica (PT) o Audición y Lenguaje (AL) para entregar a las familias junto al boletín de notas.",
    "tip": "Ten listos los informes finales de PT y AL antes de la entrega de notas para poder subirlos al Punto de Recogida junto con el boletín del alumno/a.",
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
    "title": "Generar Cuestionarios de Detección AACCII para familias (y Punto de Recogida)",
    "category": "Convivencia y Orientación",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Documentos que se pueden pedir",
      "Alumnado",
      "Gestión de la orientación",
      "Cuestionario de detección de AACCII",
      "Cuestionario de detección de AACCII de la familia (Visado electrónico - punto de recogida)"
    ],
    "description": "Genera y envía al Punto de Recogida los cuestionarios oficiales de detección de Altas Capacidades dirigidos a las familias de 5 años Infantil y 6º de Primaria.",
    "tip": "Los cuestionarios cumplimentados en papel por las familias se entregan en Dirección para custodiarlos hasta septiembre y trasladarlos al orientador/a de referencia.",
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
    "title": "Cumplimentar Informe Anual de Evaluación e Informe Final de Ciclo (Visión global LOMLOE)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Currículo por competencias R.G. LOMLOE",
      "Evaluación del alumnado",
      "Visión global por área / materia"
    ],
    "description": "El Informe Anual de Evaluación se nutre automáticamente de «Visión global por área / materia» (ya no se rellena en Alumnado > Informes > Informe personal).",
    "tip": "En 5 años de Infantil hay que cumplimentar previamente «Perfil Competencial / Perfil de Salida» (seleccionando curso, unidad, competencia clave y entrando en Detalle de cada alumno). ¡Recuerda pulsar Aceptar!",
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
    "title": "Cumplimentar Informe Individualizado Final de Etapa (6º EP) / Informe Anual 5 años",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Informes",
      "Informe personal",
      "Cumplimentar informe"
    ],
    "description": "Rellena el Informe Individualizado Final de Etapa de 6º de Primaria (y los informes personales habilitados) para incorporarlo al Punto de Recogida.",
    "tip": "Truco: selecciona Curso, Unidad, Informe y pulsa Refrescar; en Apartado elige «Cualquiera». El botón Aceptar con icono de folio guarda los datos del alumno y pasa directamente al siguiente.",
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
    "title": "Generar Informes Anuales, Individualizado de Ciclo y Resumen de Escolaridad (2º Ciclo Infantil)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Evaluación",
      "Documentos oficiales de evaluación",
      "Expediente de 2º Ciclo de Ed. Infantil"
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
    "description": "Genera con firma digital los tres documentos oficiales de evaluación de Educación Infantil (3, 4 y 5 años) al cierre de curso y de etapa.",
    "tip": "Una vez generados en Documentos solicitados, envíalos a la Bandeja de firmas para que queden firmados y archivados automáticamente en el Repositorio Documental.",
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
    "title": "Generar Historial Académico de 6º de Primaria (con fecha de entrega previa)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Alumnado",
      "Evaluación",
      "Documentos oficiales de evaluación",
      "Documentos oficiales de Ed. Primaria",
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
    "description": "Emite el Historial Académico oficial al finalizar Educación Primaria (6º EP) para su entrega a la familia y archivo en el centro.",
    "tip": "Si generas el Historial sin haber rellenado antes la fecha de entrega en Datos complementarios del expediente, aparecerá incompleto.",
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
    "title": "Revisar faltas de asistencia a días completos (antes de emitir boletines)",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Alumnado",
      "Faltas de asistencia",
      "A días completos"
    ],
    "description": "Comprueba de un vistazo todas las faltas registradas por días completos para verificar que se reflejarán correctamente al generar el boletín.",
    "tip": "Haz esta comprobación un par de días antes de generar los boletines de evaluación para corregir posibles errores de justificación.",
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
    "title": "Añadir otros firmantes por DNI a un acta o documento en Bandeja de firmas",
    "category": "Documentos y Firmas",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Utilidades",
      "Bandeja de firmas",
      "Enviados a firmar (pendientes)",
      "Detalle de la transacción",
      "Otros firmantes (por DNI)"
    ],
    "description": "Incorpora a Dirección, Jefatura de Estudios, PT, AL u Orientación como firmantes adicionales de un acta o documento ya enviado a firma.",
    "tip": "Accede a «Enviados a firmar (pendientes)», pincha en el documento > «Detalle de la transacción» y utiliza la pestaña «Otros firmantes» buscando por su DNI.",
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
    "title": "Cumplimentar Memoria anual y acta de certificación de Biblioteca Escolar",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Planes y Proyectos educativos",
      "Organización y funcionamiento de la biblioteca"
    ],
    "description": "Registra el formulario de evaluación final, memoria anual y acta de certificación del equipo de apoyo de la Biblioteca Escolar.",
    "tip": "Accede con el perfil «Coordinador/a» (habitualmente del 15 de mayo al 30 de junio).",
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
      "planes-programas"
    ],
    "status": "verified",
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "memoria-escuela-paz",
    "title": "Memoria final Escuela Espacio de Paz (RAEEP) y solicitud Convivencia+",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Planes y Proyectos educativos",
      "Red Andaluza Escuela: Espacio de Paz"
    ],
    "description": "Cumplimenta la memoria final del curso del programa Escuela Espacio de Paz y tramita el reconocimiento de Centro Promotor de Convivencia Positiva (Convivencia+).",
    "tip": "Accede con perfil «Coordinador/a» antes del 31 de mayo para presentar la memoria y la solicitud de reconocimiento Convivencia+.",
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
      "Transf. Digital Educativa",
      "Justificación de tareas CompDigEdu"
    ],
    "description": "Registra actividades mensuales/trimestrales TDE, revisa el test CDD del claustro y genera el informe trimestral y el acta final de Transformación Digital Educativa.",
    "tip": "Accesible tanto con perfil «Coordinador/a» TDE como con perfil «Dirección» para generar el informe trimestral y las certificaciones antes del 30 de junio.",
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
    "verifiedAt": "2026-12-17"
  },
  {
    "id": "informe-plan-igualdad",
    "title": "Cumplimentar Informe de valoración del Plan de Igualdad",
    "category": "Centro y Secretaría",
    "profile": "Coordinación",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Planes y Programas Educativos",
      "Planes y Proyectos educativos",
      "Plan de Igualdad",
      "Datos Asociados",
      "Informe Valoración"
    ],
    "description": "Rellena la evaluación final y valoración anual de las actuaciones desarrolladas en el Plan de Igualdad de Género en Educación.",
    "tip": "Entra con perfil «Coordinador/a» antes de finales de junio (normalmente antes del 21/06).",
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
    "title": "Generar y firmar Certificados de participación en Planes y Programas",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Centro",
      "Planes y Proyectos educativos",
      "Certificación de la participación por el centro",
      "Certificación de la participación en Programa Educativo"
    ],
    "description": "Emite y firma digitalmente los certificados oficiales del profesorado participante en Biblioteca, CIMA, Escuela Espacio de Paz, PRL, TDE, Prácticum, Igualdad, PROA/PREX y Plan de Apertura.",
    "tip": "Selecciona el Proyecto y el Sector correspondiente para generar los certificados y envíalos a Bandeja de firmas antes del 30 de junio.",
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
    "title": "Cumplimentar Cuestionario de Satisfacción de Asesoramientos CEP",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Cuestionarios",
      "Asesoramientos CEP"
    ],
    "description": "Valora al final de curso el asesoramiento y apoyo recibido por el Centro del Profesorado (CEP) de referencia.",
    "tip": "Suele cumplimentarse desde el perfil Dirección durante la primera quincena de junio.",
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
    "title": "Grabar solicitudes de uso de instalaciones del centro (Plan de apoyo a familias)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios ofertados",
      "Plan de apoyo a las familias",
      "Autorización de proyectos"
    ],
    "description": "Registra las solicitudes de uso de instalaciones escolares para proyectos y actividades del curso siguiente.",
    "tip": "Requisito imprescindible: debe estar aprobado previamente en Claustro y Consejo Escolar (plazo habitual antes del 20 de mayo).",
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
    "title": "Solicitar Programa de Refuerzo Educativo en Periodo Estival (Julio)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios ofertados",
      "Resto de servicios",
      "Solicitud de servicios no PAC",
      "Programa de Refuerzo Educativo en periodo estival"
    ],
    "description": "Presenta la candidatura del centro para impartir el Programa de Refuerzo Educativo en verano (mes de julio).",
    "tip": "Selecciona el año académico actual, marca «El centro solicita ser candidato a impartir el Programa de Refuerzo Estival» y pulsa Validar. Requiere aprobación previa en Claustro y Consejo Escolar.",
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
    "title": "Generar Listados Provisionales/Definitivos de Admitidos SSCC y Certificados de publicación",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Documentos",
      "Centro",
      "Servicios Complementarios Del Plan De Ayuda a Las Familias Andaluzas",
      "Listado provisional / definitivo de alumnado (Admitidos y Suplentes)"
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
    "description": "Emite los listados oficiales de alumnado admitido y suplente en Aula Matinal, Comedor y Extraescolares y sus certificados legales de publicación.",
    "tip": "Respeta siempre el plazo de 10 días de alegaciones entre la publicación del listado provisional y la emisión del listado definitivo.",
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
    "title": "Grabar y certificar horas de colaboración docente y equipo directivo en Comedor",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Servicios ofertados",
      "Servicios del centro",
      "Comedor",
      "Empleados/as participantes en el servicio"
    ],
    "description": "Registra las horas mensuales de atención al alumnado de comedor prestadas por el profesorado y por el equipo directivo para emitir su certificación digital.",
    "tip": "Graba por separado seleccionando «Tipo de colaboración: como profesorado» y «como equipo directivo», pulsa Nuevo arriba a la derecha, busca al empleado e introduce las horas de cada mes.",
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
    "title": "Generar Certificación de Matrícula (Infantil/Primaria) y Certificación de Religión",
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
    "description": "Certifica el número de matrículas consolidadas para el próximo curso y las unidades/horas de enseñanza de Religión ante la Delegación.",
    "tip": "Se realiza en junio tras cerrar el plazo de matriculación (habitualmente antes del 12 de junio).",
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
    "title": "Crear unidades y asignar alumnado definitivamente a grupos (próximo curso)",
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
    "description": "Crea los grupos/unidades del próximo curso escolar y distribuye al alumnado matriculado de forma definitiva en cada clase.",
    "tip": "Tras cambiar al año siguiente y elegir curso, marca «Cualquier unidad o sin asignar» > Validar, elige la unidad destino, selecciona al alumnado y pulsa «Asignar definitivamente».",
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
    "title": "Hacer Conciliación Bancaria mensual (Anexo XII / XII bis)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Generación de Anexos",
      "Conciliación bancaria (Anexo XII/XII bis)",
      "Nuevo"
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
    "description": "Compara mensualmente (del 1 al 5 de cada mes) o de forma semestral los apuntes contables de Séneca con los movimientos bancarios reales.",
    "tip": "Recuerda acceder con el perfil «Responsable Gestión Económica». Es obligatorio hacer al menos dos conciliaciones oficiales en el ejercicio (hasta 31 de marzo y 30 de septiembre).",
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
    "title": "Realizar Arqueo de Caja mensual (Anexo XIII)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Gestión Económica",
      "Generación de Anexos",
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
    "description": "Documenta el control mensual de caja del centro educativo y genera el Acta oficial de Arqueo (Anexo XIII).",
    "tip": "Se realiza del 1 al 5 de cada mes desde el perfil «Responsable Gestión Económica».",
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
    "title": "Revisar comunicaciones de faltas y justificaciones enviadas desde iPasen",
    "category": "Asistencia y Alumnado",
    "profile": "Tutoría",
    "platform": "Web + iSéneca",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Faltas de asistencia",
      "Comunicaciones de faltas / Justificación de faltas"
    ],
    "description": "Permite consultar los avisos automáticos de ausencia remitidos a las familias y revisar, validar o rechazar las justificaciones enviadas por los tutores legales desde iPasen.",
    "tip": "Las justificaciones enviadas desde iPasen aparecen marcadas como pendientes hasta que la tutoría las revisa y confirma.",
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
    "title": "Registrar entrevistas con familias, asistentes y acuerdos de tutoría",
    "category": "Convivencia y Orientación",
    "profile": "Tutoría",
    "platform": "Web + iSéneca",
    "path": [
      "Alumnado",
      "Seguimiento académico",
      "Tutoría",
      "Entrevistas / Visitas con familias"
    ],
    "description": "Anota la fecha, personas asistentes, temas tratados y acuerdos alcanzados en las reuniones individuales o grupales de tutoría con las familias.",
    "tip": "Dejar constancia escrita de cada entrevista y sus acuerdos protege al profesorado y facilita el seguimiento compartido con el equipo docente y orientación.",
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
    "title": "Gestionar pruebas y resultados de Evaluación de Diagnóstico (4º EP / 2º ESO)",
    "category": "Evaluación y Punto de Recogida",
    "profile": "Tutoría",
    "platform": "Solo Web",
    "path": [
      "Alumnado",
      "Evaluación",
      "Pruebas de evaluación / Evaluación de Diagnóstico"
    ],
    "description": "Acceso al módulo de Evaluación de Diagnóstico para descargar materiales, introducir respuestas/cuestionarios de contexto y consultar los informes de resultados del centro y del alumnado.",
    "tip": "Disponible para los cursos evaluados (4º de Primaria y 2º de ESO) en las ventanas oficiales habilitadas por la Consejería.",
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
    "title": "Gestionar procesos electorales del Consejo Escolar (censos, candidaturas, escrutinio y actas)",
    "category": "Centro y Secretaría",
    "profile": "Dirección / Secretaría",
    "platform": "Solo Web",
    "path": [
      "Centro",
      "Órganos colegiados",
      "Procesos electorales (Consejo Escolar)"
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
    "description": "Módulo completo para organizar las elecciones y renovaciones bienales del Consejo Escolar: censos por sector, papeletas, candidaturas, escrutinio y actas oficiales.",
    "tip": "Respeta escrupulosamente el calendario oficial publicado en BOJA cada dos cursos (habitualmente entre octubre y diciembre) y conserva las actas en el Repositorio Documental.",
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
    "title": "Consultar o configurar la Agenda y Calendario escolar del centro",
    "category": "Centro y Secretaría",
    "profile": "Profesorado",
    "platform": "Web + iSéneca",
    "path": [
      "Utilidades",
      "Agenda / Calendario del centro"
    ],
    "description": "Permite consultar y registrar fechas clave del curso: sesiones de evaluación, reuniones de ciclo o departamento, claustros, salidas complementarias y días festivos locales o no lectivos.",
    "tip": "Los eventos y festivos locales grabados por Dirección en el calendario escolar se reflejan automáticamente en los módulos de faltas de asistencia y en iPasen.",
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
  }
];
