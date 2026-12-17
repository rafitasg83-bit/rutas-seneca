// =========================================================================
// Catálogo base de Séneca Clic (131 rutas verificadas)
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  }
];
