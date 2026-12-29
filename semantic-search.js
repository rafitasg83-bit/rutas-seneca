// =========================================================================
// Séneca Clic · Motor de Búsqueda Semántico en Lenguaje Natural (Español)
// 100% determinista sobre base de conocimiento estructurada (0 alucinaciones)
// © 2026 Rafael Sánchez Guzmán. Todos los derechos reservados.
// =========================================================================
(function () {
  const STOPWORDS = new Set([
    'a', 'al', 'algo', 'algun', 'alguna', 'algunas', 'alguno', 'algunos',
    'ante', 'aqui', 'asi', 'aun', 'bajo', 'bien', 'buscar', 'busco',
    'como', 'con', 'contra', 'cual', 'cuales', 'cuando', 'cuanto',
    'de', 'del', 'desde', 'donde', 'dos', 'el', 'ella', 'ellas', 'ello', 'ellos',
    'en', 'entre', 'era', 'es', 'esa', 'esas', 'ese', 'eso', 'esos', 'esta',
    'estado', 'estan', 'estar', 'estas', 'este', 'esto', 'estos', 'estoy',
    'fue', 'ha', 'haber', 'hace', 'hacer', 'hacia', 'hago', 'han', 'hasta', 'hay',
    'he', 'ir', 'la', 'las', 'le', 'les', 'lo', 'los', 'mas', 'me', 'menu',
    'mi', 'mis', 'mismo', 'mucho', 'muy', 'necesito', 'ni', 'no', 'nos', 'nuestra',
    'nuestro', 'o', 'otra', 'otro', 'pantalla', 'para', 'paso', 'pasos', 'pero',
    'plataforma', 'poder', 'poner', 'por', 'porque', 'puede', 'puedo', 'que',
    'quien', 'quiero', 'ruta', 'rutas', 'saber', 'se', 'segun', 'seneca', 'ser',
    'si', 'sin', 'sobre', 'solo', 'son', 'soy', 'su', 'sus', 'tambien', 'te',
    'tener', 'tengo', 'tiene', 'tienen', 'todo', 'todos', 'tu', 'tus',
    'un', 'una', 'unas', 'uno', 'unos', 'ver', 'voy', 'y', 'ya', 'yo'
  ]);

  // Diccionario semántico de sinónimos docentes de Andalucía
  // Cada grupo conecta el lenguaje natural del profesorado con los términos oficiales de Séneca
  const SYNONYM_GROUPS = [
    ['tutor', 'tutoria', 'tutorias', 'tutores', 'tutora', 'tutoras'],
    ['cambiar', 'cambio', 'modificar', 'mover', 'reasignar', 'asignar', 'asignacion', 'trasladar', 'traslado', 'sustituir', 'pasar'],
    ['alumno', 'alumna', 'alumnos', 'alumnas', 'alumnado', 'nino', 'nina', 'ninos', 'chico', 'chica', 'estudiante', 'estudiantes', 'escolar', 'hijo', 'hija'],
    ['clase', 'grupo', 'grupos', 'unidad', 'unidades', 'curso', 'aula', 'aulas'],
    ['nota', 'notas', 'calificacion', 'calificaciones', 'suspenso', 'suspensos', 'aprobado', 'evaluacion', 'evaluaciones'],
    ['boletin', 'boletines', 'informe', 'informes', 'acta', 'actas', 'actilla', 'actillas'],
    ['subir', 'publicar', 'entregar', 'enviar', 'colgar', 'mostrar', 'visar', 'visado', 'candado', 'punto', 'recogida'],
    ['familia', 'familias', 'padre', 'padres', 'madre', 'madres', 'papa', 'mama', 'tutorlegal', 'ipasen', 'pasen'],
    ['falta', 'faltas', 'ausencia', 'ausencias', 'asistencia', 'lista', 'retraso', 'retrasos', 'puntualidad', 'absentismo'],
    ['justificar', 'justificacion', 'justificante', 'justificantes', 'validar'],
    ['permiso', 'permisos', 'licencia', 'licencias', 'moscoso', 'moscosos', 'asuntos', 'propios', 'particulares', 'anexo', 'baja', 'medico', 'reduccion', 'jornada'],
    ['profesor', 'profesora', 'profesorado', 'docente', 'docentes', 'maestro', 'maestra', 'maestros', 'claustro', 'plantilla', 'personal', 'companero', 'companeros'],
    ['parte', 'partes', 'convivencia', 'conducta', 'conductas', 'disciplina', 'sancion', 'sanciones', 'castigo', 'expulsion', 'suspension', 'incidencia', 'incidencias', 'amonestacion', 'conflicto', 'pelea', 'grave', 'leve'],
    ['acoso', 'bullying', 'ciberacoso', 'agresion', 'violencia', 'protocolo'],
    ['entrevista', 'entrevistas', 'reunion', 'reuniones', 'cita', 'citas', 'visita', 'visitas', 'acuerdo', 'acuerdos'],
    ['telefono', 'telefonos', 'contacto', 'contactos', 'ficha', 'datos', 'alergia', 'alergias', 'alerta', 'medica', 'recoger', 'autorizada', 'autorizadas'],
    ['autorizacion', 'autorizaciones', 'excursion', 'excursiones', 'salida', 'salidas', 'imagen', 'imagenes', 'fotos', 'complementarias', 'extraescolares'],
    ['neae', 'nee', 'aneae', 'diversidad', 'orientacion', 'orientador', 'eoe', 'pt', 'al', 'ptis', 'psicopedagogico', 'psicopedagogica', 'dictamen', 'censo'],
    ['adaptacion', 'adaptaciones', 'acs', 'acns', 'aci', 'refuerzo', 'pra', 'especifico', 'especificos', 'enriquecimiento', 'profundizacion', 'altas', 'capacidades', 'aaccii', 'acai'],
    ['cuaderno', 'actividades', 'evaluables', 'rubrica', 'rubricas', 'criterio', 'criterios', 'actitud', 'comentarios', 'trasladar'],
    ['lomloe', 'curriculo', 'competencias', 'competencial', 'programacion', 'programaciones', 'sda', 'situaciones', 'aprendizaje', 'vision', 'global'],
    ['promocion', 'promocionar', 'repetir', 'repite', 'repetidor', 'repetidores', 'titulacion', 'titular', 'pendiente', 'pendientes', 'ordinaria', 'extraordinaria'],
    ['diagnostico', 'pruebas', 'externas', 'evaluacion'],
    ['mensaje', 'mensajes', 'mensajeria', 'correo', 'aviso', 'avisos', 'circular', 'circulares', 'tablon', 'comunicacion', 'comunicaciones'],
    ['clave', 'claves', 'contrasena', 'usuario', 'usuarios', 'credenciales', 'sms', 'iande', 'idea', 'pin', 'dipa', 'coordenadas'],
    ['horario', 'horarios', 'guardia', 'guardias', 'cuadrante', 'sustitucion', 'sustituciones', 'importar', 'xml', 'presencia', 'fichar', 'fichaje'],
    ['nomina', 'nominas', 'irpf', 'retenciones', 'sueldo', 'trienio', 'trienios', 'sexenio', 'sexenios', 'hoja', 'servicios', 'portal'],
    ['curso', 'cursos', 'cep', 'formacion', 'cdd', 'competencia', 'digital', 'tde', 'compdigedu'],
    ['firmar', 'firma', 'firmas', 'bandeja', 'portafirmas', 'firmante', 'firmantes', 'dni', 'rechazar', 'documento', 'documentos', 'certificado', 'certificados', 'listado', 'listados', 'orla', 'orlas', 'pdf', 'excel'],
    ['biblioteca', 'biblioweb', 'igualdad', 'paz', 'raepp', 'planes', 'programas', 'proyectos', 'proa', 'aldea'],
    ['claustro', 'consejo', 'escolar', 'etcp', 'organos', 'colegiados', 'elecciones', 'electoral', 'electorales', 'votaciones', 'escrutinio', 'candidaturas'],
    ['plan', 'centro', 'proyecto', 'educativo', 'rof', 'poat', 'autoevaluacion', 'memoria', 'indicadores', 'inspeccion'],
    ['comedor', 'matinal', 'tarde', 'bonificacion', 'bonificaciones', 'sscc', 'apertura', 'recibos', 'facturacion', 'estival', 'julio'],
    ['libros', 'libro', 'cheque', 'chequelibro', 'gratuidad', 'pglt', 'texto'],
    ['matricula', 'matriculas', 'matriculacion', 'admision', 'optativa', 'optativas', 'religion', 'alta', 'baja'],
    ['provisional', 'provisionales'],
    ['sobres', 'teletramitacion', 'teletramitadas', 'consolidar'],
    ['materia', 'materias', 'asignatura', 'asignaturas', 'area', 'areas'],
    ['economia', 'economica', 'presupuesto', 'factura', 'facturas', 'facturae', 'gastos', 'ingresos', 'proveedor', 'proveedores', 'contratacion', 'pedidos', 'banco', 'bancaria', 'conciliacion', 'caja', 'arqueo', 'inventario'],
    ['fp', 'fct', 'dual', 'empresa', 'empresas', 'resultados', 'ra', 'acuerdos', 'convenio'],
    ['moodle', 'aula', 'virtual', 'educaand', 'google', 'agenda', 'calendario', 'festivos', 'repositorio', 'registro', 'electronico', 'cau', 'soporte', 'incidencia'],
    ['servicios', 'sociales', 'absentismo', 'expediente', 'derivacion'],
    ['bloquear', 'bloqueo', 'bloqueada', 'bloqueado', 'desbloquear', 'desbloqueo', 'cierre', 'cerrar', 'pendientes', 'jefatura', 'direccion', 'secretaria', 'directivo'],
    ['expediente', 'historial', 'academico', 'media', 'beca', 'becas', 'ayudas', 'traslado', 'consejo', 'orientador', 'etapa', 'ciclo', 'infantil', 'primaria', 'eso'],
    ['descargar', 'descargo', 'descarga', 'bajar', 'bajo', 'obtener', 'sacar', 'emitir', 'generar', 'imprimir'],
    ['estadistica', 'estadisticas', 'aprobados', 'suspensos', 'porcentaje', 'rendimiento', 'resultados'],
    ['aite', 'transporte', 'pregrabacion', 'diseminado', 'recibi'],
    ['eoee', 'especializado', 'modalidad'],
    ['prl', 'prevencion', 'riesgos', 'laborales', 'autoproteccion', 'simulacro', 'simulacros', 'evacuacion', 'epis'],
    ['claveros', 'clavero'],
    ['dietas', 'dieta', 'desplazamiento', 'desplazamientos', 'itinerario', 'kilometraje'],
    ['sipri', 'interino', 'interinos', 'bolsa', 'bolsas', 'inactivo', 'inactiva'],
    ['tgss', 'cotizacion'],
    ['exencion', 'convalidacion', 'convalidaciones', 'ffeoe']
  ];

  // Reglas de intención compuesta para preguntas frecuentes en lenguaje natural
  const INTENT_BOOSTS = [
    {
      terms: ['cambiar', 'tutor'],
      boostIds: ['asignacion-tutorias-cargos', 'cambio-unidad-optatividad'],
      bonus: 34,
      label: 'Cambio de tutoría o unidad'
    },
    {
      terms: ['tutor', 'alumno'],
      boostIds: ['cambio-unidad-optatividad', 'asignacion-tutorias-cargos', 'ficha-alumnado'],
      bonus: 24,
      label: 'Tutoría / unidad del alumno'
    },
    {
      terms: ['subir', 'nota'],
      boostIds: ['boletines-punto-recogida', 'poner-notas', 'candado-punto-recogida'],
      bonus: 28,
      label: 'Subida y publicación de notas'
    },
    {
      terms: ['nota', 'familia'],
      boostIds: ['boletines-punto-recogida', 'candado-punto-recogida', 'fechas-publicacion-notas', 'seguimiento-punto-recogida'],
      bonus: 26,
      label: 'Publicación de notas a familias'
    },
    {
      terms: ['falta', 'social'],
      boostIds: ['expedientes-absentismo-escolar', 'resumen-faltas'],
      bonus: 34,
      label: 'Protocolo de absentismo escolar'
    },
    {
      terms: ['pedir', 'dia'],
      boostIds: ['permisos-licencias'],
      bonus: 28,
      label: 'Permisos y licencias (Anexo I)'
    },
    {
      terms: ['parte', 'familia'],
      boostIds: ['notificaciones-medidas-convivencia', 'conductas-contrarias', 'conductas-graves'],
      bonus: 28,
      label: 'Partes y notificación a familias'
    },
    {
      terms: ['recoger', 'alumno'],
      boostIds: ['personas-autorizadas', 'ficha-alumnado'],
      bonus: 30,
      label: 'Personas autorizadas de recogida'
    },
    {
      terms: ['firmar', 'acta'],
      boostIds: ['bandeja-firmas', 'anadir-firmantes-dni', 'sesiones-evaluacion', 'actillas-evaluacion'],
      bonus: 24,
      label: 'Firma digital de actas'
    },
    {
      terms: ['nota', 'cuaderno'],
      boostIds: ['cuaderno-trasladar-notas', 'cuaderno-calificar', 'cuaderno-config'],
      bonus: 26,
      label: 'Cuaderno de clase'
    },
    {
      terms: ['nomina'],
      boostIds: ['portal-docente'],
      bonus: 36,
      label: 'Portal Docente (Nóminas e IRPF)'
    },
    {
      terms: ['irpf'],
      boostIds: ['portal-docente'],
      bonus: 36,
      label: 'Portal Docente (Nóminas e IRPF)'
    },
    {
      terms: ['provisional', 'matricula'],
      boostIds: ['matriculacion-provisional-teletramitacion', 'matriculacion-provisional-manual-masiva', 'sobres-matricula-secretaria-virtual'],
      bonus: 32,
      label: 'Matriculación provisional'
    },
    {
      terms: ['desbloquear', 'profesor'],
      boostIds: ['desbloquear-usuario-seneca-clave', 'usuarios-pasen-clave'],
      bonus: 34,
      label: 'Desbloqueo y clave de docente en Séneca'
    },
    {
      terms: ['certificado', 'matricula'],
      boostIds: ['certificacion-matriculas-centro', 'certificacion-matricula-religion', 'certificados-informes-inspeccion'],
      bonus: 28,
      label: 'Certificación de matrículas del centro'
    },
    {
      terms: ['estadistica', 'aprobado'],
      boostIds: ['estadisticas-aprobados-evaluacion', 'indicadores-autoevaluacion'],
      bonus: 32,
      label: 'Estadísticas de aprobados por curso'
    },
    {
      terms: ['aite'],
      boostIds: ['aite-pregrabacion-solicitudes', 'aite-envio-delegacion-informe-relacion', 'aite-justificacion-pagos-recibi', 'aite-pago-asiento-contable'],
      bonus: 28,
      label: 'Ayudas Individualizadas de Transporte Escolar (AITE)'
    },
    {
      terms: ['refuerzo', 'aprendizaje'],
      boostIds: ['pra-crear-cumplimentar-bloquear', 'pra-solicitar-documento-pdf', 'medidas-diversidad'],
      bonus: 32,
      label: 'Programa de Refuerzo del Aprendizaje (PRA)'
    },
    {
      terms: ['eoe', 'especializado'],
      boostIds: ['eoee-solicitud-intervencion', 'eoee-valoracion-informes-especializados', 'eoee-anexo-ii-informacion-familia'],
      bonus: 34,
      label: 'Procedimiento EOE Especializado (EOE-E)'
    },
    {
      terms: ['prl'],
      boostIds: ['prl-procedimientos-accidentes-simulacros', 'prl-informacion-preventiva-personal'],
      bonus: 30,
      label: 'Prevención de Riesgos Laborales y Simulacros'
    },
    {
      terms: ['sipri'],
      boostIds: ['sipri-declararse-inactivo-bolsa'],
      bonus: 34,
      label: 'Portal SIPRI (Bolsas docentes)'
    },
    {
      terms: ['dieta'],
      boostIds: ['ge-asiento-dietas-desplazamientos', 'ge-cuentas-corrientes-comunidad'],
      bonus: 30,
      label: 'Dietas y desplazamientos'
    }
  ];

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9@.\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Lematizador ligero en español para unificar plurales y formas verbales comunes
  function stemEs(word) {
    if (!word || word.length <= 3) return word;
    let w = word;
    const suffixes = [
      'aciones', 'iciones', 'amiento', 'imiento', 'aciones',
      'acion', 'icion', 'adora', 'adores', 'anzas', 'ancias',
      'mente', 'idades', 'idad', 'ibles', 'ables', 'ando', 'iendo',
      'ados', 'adas', 'idos', 'idas', 'arias', 'arios', 'erias',
      'ces', 'es', 's'
    ];
    for (const suf of suffixes) {
      if (w.length - suf.length >= 4 && w.endsWith(suf)) {
        if (suf === 'ces') w = w.slice(0, -3) + 'z';
        else w = w.slice(0, -suf.length);
        break;
      }
    }
    // Infinitivos / flexiones verbales frecuentes (-ar, -er, -ir)
    if (w.length >= 5 && /(ar|er|ir)$/.test(w)) {
      w = w.slice(0, -2);
    }
    return w;
  }

  // Índice inverso de sinónimos (normalizado y lematizado)
  const synonymMap = new Map();
  SYNONYM_GROUPS.forEach((group) => {
    const cleanGroup = Array.from(new Set(group.map((w) => normalize(w)).filter(Boolean)));
    cleanGroup.forEach((word) => {
      const variants = [word, stemEs(word)];
      variants.forEach((key) => {
        if (!key) return;
        if (!synonymMap.has(key)) synonymMap.set(key, new Set());
        cleanGroup.forEach((syn) => synonymMap.get(key).add(syn));
      });
    });
  });

  function expandSynonyms(token) {
    const res = new Set([token]);
    const st = stemEs(token);
    if (st && st.length >= 3) res.add(st);
    const direct = synonymMap.get(token) || synonymMap.get(st);
    if (direct) {
      direct.forEach((s) => res.add(s));
    }
    return Array.from(res);
  }

  // Distancia de edición acotada (máx 1 error tipográfico para palabras >= 5 letras)
  function isFuzzyClose(a, b) {
    if (a.length < 5 || b.length < 5) return false;
    if (Math.abs(a.length - b.length) > 1) return false;
    if (a[0] !== b[0]) return false;
    let i = 0, j = 0, diffs = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) {
        i++; j++;
      } else {
        diffs++;
        if (diffs > 1) return false;
        // Transposición adyacente (ej: boeltines -> boletines)
        if (i + 1 < a.length && j + 1 < b.length && a[i + 1] === b[j] && a[i] === b[j + 1]) {
          i += 2; j += 2;
        } else if (a.length > b.length) {
          i++;
        } else if (b.length > a.length) {
          j++;
        } else {
          i++; j++;
        }
      }
    }
    if (i < a.length || j < b.length) diffs++;
    return diffs <= 1;
  }

  // Caché de índice por ruta para que la búsqueda sea instantánea (< 2ms en móvil)
  const indexCache = new WeakMap();

  function getRouteIndex(route) {
    const cached = indexCache.get(route);
    if (cached) return cached;

    const titleN = normalize(route.title);
    const phasesText = (route.phases || [])
      .map((p) => `${p.title || ''} ${(p.path || []).join(' ')} ${p.note || ''}`)
      .join(' ');
    const pathN = normalize((route.path || []).join(' ') + ' ' + phasesText);
    const kwN = normalize((route.keywords || []).join(' '));
    const descN = normalize((route.description || '') + ' ' + (route.tip || ''));
    const catN = normalize(`${route.category || ''} ${route.profile || ''} ${route.platform || ''}`);
    const fullText = `${titleN} ${kwN} ${pathN} ${descN} ${catN}`;

    const words = Array.from(new Set(fullText.split(/\s+/).filter((w) => w.length >= 2)));
    const stems = new Set(words.map(stemEs));

    const entry = { titleN, pathN, kwN, descN, catN, fullText, words, stems };
    indexCache.set(route, entry);
    return entry;
  }

  function parseQuery(rawQuery) {
    const norm = normalize(rawQuery);
    if (!norm) return { norm: '', rawTokens: [], concepts: [], isNatural: false };
    const rawTokens = norm.split(/\s+/).filter(Boolean);
    const meaningful = rawTokens.filter((t) => t.length >= 2 && !STOPWORDS.has(t));
    // Si el usuario escribió solo palabras vacías, conservamos los tokens originales
    const concepts = meaningful.length ? meaningful : rawTokens;
    const isNatural = rawTokens.length >= 3 && meaningful.length < rawTokens.length;
    return { norm, rawTokens, concepts, isNatural };
  }

  function evaluateRoute(route, rawQuery) {
    const parsed = parseQuery(rawQuery);
    if (!parsed.norm) return { score: 1, matchedTerms: [], viaSynonym: false };

    const idx = getRouteIndex(route);
    const { norm, concepts } = parsed;

    let score = 0;
    let matchedCount = 0;
    let viaSynonym = false;
    const matchedTerms = new Set();

    for (const token of concepts) {
      const st = stemEs(token);
      let best = 0;

      // 1. Coincidencia exacta / subcadena directa
      if (idx.titleN.includes(token)) best = Math.max(best, 16);
      if (idx.kwN.includes(token)) best = Math.max(best, 14);
      if (idx.pathN.includes(token)) best = Math.max(best, 11);
      if (idx.descN.includes(token)) best = Math.max(best, 6);
      if (idx.catN.includes(token)) best = Math.max(best, 5);

      if (best > 0) {
        matchedTerms.add(token);
      } else if (st.length >= 3) {
        // 2. Coincidencia por raíz / lema español
        if (idx.titleN.includes(st)) best = Math.max(best, 12);
        if (idx.kwN.includes(st)) best = Math.max(best, 11);
        if (idx.pathN.includes(st)) best = Math.max(best, 9);
        if (idx.descN.includes(st)) best = Math.max(best, 5);
        if (idx.stems.has(st)) best = Math.max(best, 8);
        if (best > 0) matchedTerms.add(st);
      }

      // 3. Expansión semántica por sinónimos docentes de Andalucía
      if (best === 0) {
        const syns = expandSynonyms(token);
        for (const syn of syns) {
          if (syn === token) continue;
          let synScore = 0;
          if (idx.titleN.includes(syn)) synScore = 9;
          else if (idx.kwN.includes(syn)) synScore = 8;
          else if (idx.pathN.includes(syn)) synScore = 6.5;
          else if (idx.descN.includes(syn)) synScore = 4;
          else if (idx.catN.includes(syn)) synScore = 3.5;
          if (synScore > best) {
            best = synScore;
            viaSynonym = true;
            matchedTerms.add(syn);
          }
        }
      }

      // 4. Tolerancia a erratas tipográficas (fuzzy)
      if (best === 0 && token.length >= 5) {
        for (const w of idx.words) {
          if (isFuzzyClose(token, w)) {
            best = 6;
            matchedTerms.add(w);
            break;
          }
        }
      }

      if (best > 0) {
        matchedCount++;
        score += best;
      }
    }

    // Requisito mínimo de cobertura según longitud de la consulta
    if (matchedCount === 0) return { score: 0, matchedTerms: [], viaSynonym: false };
    const ratio = matchedCount / concepts.length;
    if (concepts.length <= 2 && matchedCount < concepts.length) {
      // Para 2 palabras permitimos coincidencia parcial solo si hay un intent compuesto o alto peso en título/keywords
      if (score < 14) return { score: 0, matchedTerms: [], viaSynonym: false };
      score *= 0.45;
    } else if (concepts.length >= 3 && ratio < 0.5) {
      return { score: 0, matchedTerms: [], viaSynonym: false };
    }

    // Bonus fuerte si cubre TODOS los conceptos clave de la frase
    if (matchedCount === concepts.length) {
      score += 14 + concepts.length * 3;
    } else {
      score *= (0.65 + 0.35 * ratio);
    }

    // Bonus por frase exacta
    if (idx.titleN.includes(norm)) score += 26;
    if (idx.kwN.includes(norm)) score += 18;
    if (idx.pathN.includes(norm)) score += 12;

    // Bonus por intención docente compuesta
    const conceptStems = new Set(concepts.flatMap((c) => [c, stemEs(c), ...expandSynonyms(c)]));
    let intentLabel = '';
    for (const rule of INTENT_BOOSTS) {
      if (rule.terms.every((t) => conceptStems.has(t) || conceptStems.has(stemEs(t)))) {
        if (rule.boostIds.includes(route.id)) {
          const rankBonus = Math.max(10, rule.bonus - rule.boostIds.indexOf(route.id) * 4);
          score += rankBonus;
          intentLabel = rule.label;
        }
      }
    }

    return {
      score,
      matchedTerms: Array.from(matchedTerms),
      viaSynonym,
      intentLabel
    };
  }

  window.SenecaSemanticSearch = {
    normalize,
    stemEs,
    parseQuery,
    expandSynonyms,
    evaluateRoute
  };
})();
