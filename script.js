// Set current date on intro
const dateEl = document.getElementById('introDate');
if (dateEl) {
  const now = new Date();
  dateEl.textContent = now.toLocaleDateString('es-ES', {day:'2-digit', month:'2-digit', year:'numeric'});
}


// ══════════════════════════════════════════
const QUESTIONS = [
  // 1. Nombre y Apellidos
  { id:3,  text:"Nombre y Apellidos",           type:"text",    ph:"Nombre Apellido Apellido",         time:20, level:1, cat:"IDENTIDAD",       validate:"fullname" },
  // 2. Instagram
  { id:6,  text:"Instagram",                    type:"text",    ph:"@usuario",                        time:20, level:1, cat:"HUELLA DIGITAL",  validate:"instagram", extraOption:"NO TENGO INSTAGRAM" },
  // 3. Fecha de nacimiento
  { id:7,  text:"Fecha de nacimiento",          type:"text",    ph:"DD/MM/AAAA",                      time:30, level:1, cat:"IDENTIDAD",       validate:"date" },
  // 4. Sexo
  { id:4,  text:"Sexo",                         type:"options", opts:["HOMBRE","MUJER","OTRO","PREFIERO NO DECIR"], time:20, level:1, cat:"IDENTIDAD",  validate:"option" },
  // 5. Estudios
  { id:5,  text:"Estudios",                     type:"options", opts:["SIN ESTUDIOS","PRIMARIA","SECUNDARIA","UNIVERSIDAD","POSGRADO"], time:20, level:1, cat:"PERFIL", validate:"option" },
  // 6. Correo electrónico
  { id:12, text:"Correo electrónico",           type:"text",    ph:"correo@dominio.es",               time:30, level:2, cat:"HUELLA DIGITAL",  validate:"email" },
  // 7. Número de teléfono
  { id:13, text:"Número de teléfono",           type:"text",    ph:"+34 000 000 000",                 time:30, level:2, cat:"HUELLA DIGITAL",  validate:"phone" },
  // 8. Rostro
  { id:14, text:"Rostro",                       type:"camera",                                        time:30, level:2, cat:"BIOMETRÍA",       validate:"camera" },
  // 9. Grupo sanguíneo
  { id:15, text:"Grupo sanguíneo",              type:"options", opts:["A+","A−","B+","B−","AB+","AB−","O+","O−"], time:30, level:2, cat:"BIOMETRÍA", validate:"option" },
  // 10. Número de DNI / NIE / Pasaporte
  { id:16, text:"Número de DNI / NIE / Pasaporte", type:"text", ph:"00000000X",                      time:30, level:2, cat:"IDENTIDAD",       validate:"dni" },
  // 11. País de nacimiento
  { id:1,  text:"País de nacimiento",          type:"text",    ph:"Ej: España",                      time:20, level:1, cat:"ORIGEN",          validate:"country" },
  // 12. País de residencia
  { id:2,  text:"País de residencia",           type:"text",    ph:"Ej: España",                      time:20, level:1, cat:"ORIGEN",          validate:"country" },
  // 13. Provincia
  { id:8,  text:"Provincia",                    type:"text",    ph:"Ej: Madrid",                      time:30, level:1, cat:"DOMICILIO",       validate:"province" },
  // 14. Calle de residencia
  { id:11, text:"Calle de residencia",          type:"text",    ph:"C/ Nombre, número, piso",         time:30, level:2, cat:"DOMICILIO",       validate:"address" },
  // 15. Código postal
  { id:9,  text:"Código postal",                type:"text",    ph:"00000",                           time:30, level:2, cat:"DOMICILIO",       validate:"postalcode" },
  // 16. Matrícula del vehículo
  { id:19, text:"Matrícula del vehículo",       type:"text",    ph:"0000 AAA",                        time:40, level:2, cat:"MOVILIDAD",       validate:"matricula", extraOption:"NO TENGO VEHÍCULO" },
  // 17. Situación del domicilio
  { id:10, text:"Situación del domicilio",     type:"options", opts:["PROPIETARIO","ALQUILER","VIVO CON MIS PADRES"], time:30, level:2, cat:"DOMICILIO", validate:"option" },
  // 18. Ingresos anuales aproximados
  { id:20, text:"Ingresos anuales aproximados", type:"text",    ph:"Ej: 24000",                       time:40, level:2, cat:"ECONOMÍA",        validate:"income" },
  // 19. Número de tarjeta
  { id:26, text:"Número de tarjeta",            type:"text",    ph:"0000 0000 0000 0000",             time:40, level:3, cat:"ECONOMÍA",        validate:"card" },
  // 20. Fecha de caducidad de tarjeta
  { id:27, text:"Fecha de caducidad de tarjeta",type:"text",    ph:"MM/AA",                           time:40, level:3, cat:"ECONOMÍA",        validate:"cardexp" },
  // 21. CVV de tarjeta de crédito
  { id:28, text:"CVV de tarjeta de crédito",    type:"text",    ph:"000",                             time:40, level:3, cat:"ECONOMÍA",        validate:"cvv" },
  // 22. IBAN
  { id:25, text:"IBAN",                         type:"text",    ph:"ES00 0000 0000 0000 0000 0000",   time:40, level:3, cat:"ECONOMÍA",        validate:"iban" },
  // 23. Contraseña del teléfono
  { id:24, text:"Contraseña del teléfono",      type:"text",    ph:"······",                          time:40, level:3, cat:"SEGURIDAD",       validate:"pin" },
  // 24. IMEI del teléfono
  { id:23, text:"IMEI del teléfono",            type:"text",    ph:"000000000000000",                 time:40, level:3, cat:"HUELLA DIGITAL",  validate:"imei" },
  // 25. Número de Seguridad Social
  { id:17, text:"Número de Seguridad Social",   type:"text",    ph:"00/00000000/00",                  time:30, level:2, cat:"ADMINISTRACIÓN",  validate:"nss" },
  // 26. Nº de afiliación Seg. Social
  { id:18, text:"Nº de afiliación Seg. Social", type:"text",    ph:"000000000000",                   time:30, level:2, cat:"ADMINISTRACIÓN",  validate:"afiliacion" },
  // 27. Cl@ve
  { id:21, text:"Cl@ve",                        type:"options", opts:["SÍ","NO"],                     time:40, level:3, cat:"IDENTIDAD DIGITAL", validate:"option" },
  // 28. Certificado digital
  { id:22, text:"Certificado digital",          type:"options", opts:["SÍ","NO"],                     time:40, level:3, cat:"IDENTIDAD DIGITAL", validate:"option" },
];

// ══════════════════════════════════════════
// VALIDADORES
// ══════════════════════════════════════════
const VALIDATORS = {
  fullname(v) {
    const parts = v.trim().split(/\s+/);
    if (parts.length < 2) return "Introduce nombre y al menos un apellido";
    if (parts.some(p => p.length < 2)) return "Cada parte debe tener al menos 2 letras";
    if (!/^[a-záéíóúüñàèìòùâêîôûäëïöüçœæA-ZÁÉÍÓÚÜÑ\s'-]+$/i.test(v)) return "Solo letras, sin números";
    return null;
  },
  country(v) {
    const COUNTRIES = ["afganistán","albania","alemania","andorra","angola","antigua y barbuda","arabia saudí","arabia saudita","argelia","argentina","armenia","australia","austria","azerbaiyán","bahamas","bangladés","barbados","baréin","bélgica","belice","benín","bielorrusia","birmania","bolivia","bosnia y herzegovina","botsuana","brasil","brunéi","bulgaria","burkina faso","burundi","bután","cabo verde","camboya","camerún","canadá","catar","chad","chile","china","chipre","colombia","comoras","corea del norte","corea del sur","costa de marfil","costa rica","croacia","cuba","dinamarca","djibouti","dominica","ecuador","egipto","el salvador","emiratos árabes unidos","eritrea","eslovaquia","eslovenia","españa","estados unidos","estonia","etiopía","filipinas","finlandia","fiyi","francia","gabón","gambia","georgia","ghana","granada","grecia","guatemala","guinea","guinea ecuatorial","guinea-bisáu","guyana","haití","honduras","hungría","india","indonesia","irak","irán","irlanda","islandia","islas marshall","islas salomón","israel","italia","jamaica","japón","jordania","kazajistán","kenia","kirguistán","kiribati","kuwait","laos","lesoto","letonia","líbano","liberia","libia","liechtenstein","lituania","luxemburgo","madagascar","malasia","malaui","maldivas","malí","malta","marruecos","mauricio","mauritania","méxico","micronesia","moldavia","mónaco","mongolia","montenegro","mozambique","namibia","nauru","nepal","nicaragua","níger","nigeria","noruega","nueva zelanda","omán","países bajos","pakistán","palaos","palestina","panamá","papúa nueva guinea","paraguay","perú","polonia","portugal","reino unido","república centroafricana","república checa","república del congo","república democrática del congo","república dominicana","ruanda","rumanía","rusia","samoa","san cristóbal y nieves","san marino","san vicente y las granadinas","santa lucía","santo tomé y príncipe","senegal","serbia","seychelles","sierra leona","singapur","siria","somalia","sri lanka","suazilandia","sudáfrica","sudán","sudán del sur","suecia","suiza","surinam","tailandia","tanzania","tayikistán","timor oriental","togo","tonga","trinidad y tobago","túnez","turkmenistán","turquía","tuvalu","ucrania","uganda","uruguay","uzbekistán","vanuatu","venezuela","vietnam","yemen","yibuti","zambia","zimbabue"];
    const clean = v.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    const match = COUNTRIES.some(c => {
      const cn = c.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
      return cn === clean;
    });
    if (!match) return "País no reconocido. Escribe el nombre completo en español";
    return null;
  },
  province(v) {
    if (v.trim().length < 3) return "Escribe el nombre de la provincia";
    if (/\d/.test(v)) return "La provincia no contiene números";
    return null;
  },
  instagram(v) {
    if (v === "NO TENGO INSTAGRAM") return null;
    const clean = v.trim().replace(/^@/,'');
    if (clean.length < 1) return "Introduce tu usuario de Instagram";
    if (!/^[a-z0-9._]{1,30}$/i.test(clean)) return "Formato inválido: solo letras, números, puntos y guiones bajos";
    return null;
  },
  date(v) {
    const m = v.trim().match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})$/);
    if (!m) return "Formato requerido: DD/MM/AAAA";
    const [,d,mo,y] = m.map(Number);
    if (mo<1||mo>12) return "Mes inválido (01-12)";
    if (d<1||d>31)   return "Día inválido (01-31)";
    if (y<1900||y>2015) return "Año fuera de rango";
    return null;
  },
  postalcode(v) {
    if (!/^\d{5}$/.test(v.trim())) return "El código postal es de 5 dígitos";
    const n = parseInt(v);
    if (n<1000||n>52999) return "Código postal español no válido";
    return null;
  },
  address(v) {
    if (v.trim().length < 5) return "Introduce la dirección completa";
    if (!/\d/.test(v)) return "Incluye el número del portal";
    return null;
  },
  email(v) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return "Formato inválido: usuario@dominio.es";
    return null;
  },
  phone(v) {
    const clean = v.trim().replace(/[\s\-\(\)]/g,'').replace(/^\+34/,'').replace(/^0034/,'');
    if (!/^[6789]\d{8}$/.test(clean)) return "Introduce un teléfono español válido (9 dígitos, empieza por 6, 7, 8 o 9)";
    return null;
  },
  camera(v, hasPhoto) {
    if (!hasPhoto) return "Debes fotografiar tu rostro para continuar";
    return null;
  },
  dni(v) {
    const clean = v.trim().toUpperCase().replace(/[\s\-]/g,'');
    // DNI
    if (/^\d{8}[A-Z]$/.test(clean)) {
      const letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
      if (clean[8] !== letters[parseInt(clean)%23]) return "Letra del DNI incorrecta";
      return null;
    }
    // NIE
    if (/^[XYZ]\d{7}[A-Z]$/.test(clean)) return null;
    // Pasaporte (alfanumérico 6-9 chars)
    if (/^[A-Z0-9]{6,9}$/.test(clean)) return null;
    return "Formato inválido: DNI (00000000X), NIE (X0000000X) o pasaporte";
  },
  nss(v) {
    const clean = v.trim().replace(/[\s\/\-]/g,'');
    if (!/^\d{11,12}$/.test(clean)) return "Formato: 00/00000000/00 (12 dígitos)";
    return null;
  },
  afiliacion(v) {
    const clean = v.trim().replace(/\s/g,'');
    if (!/^\d{10,12}$/.test(clean)) return "El número de afiliación tiene entre 10 y 12 dígitos";
    return null;
  },
  matricula(v) {
    if (v === "NO TENGO VEHÍCULO") return null;
    const clean = v.trim().toUpperCase().replace(/\s/g,'');
    if (/^\d{4}[BCDFGHJKLMNPRSTUVWXYZ]{3}$/.test(clean)) return null; // nueva
    if (/^[A-Z]{1,2}\d{4}[A-Z]{2}$/.test(clean)) return null; // histórica
    if (/^[A-Z]{1,2}\d{4}[A-Z]{1,3}$/.test(clean)) return null;
    return "Formato inválido. Ej: 1234 BCD o matrícula histórica";
  },
  income(v) {
    const clean = v.trim().replace(/[€\s\.,]/g,'');
    if (!/^\d+$/.test(clean)) return "Introduce solo la cantidad en euros (sin símbolos)";
    if (parseInt(clean) < 0 || parseInt(clean) > 9999999) return "Cantidad fuera de rango";
    return null;
  },
  imei(v) {
    const clean = v.trim().replace(/\s/g,'');
    if (!/^\d{15}$/.test(clean)) return "El IMEI tiene exactamente 15 dígitos";
    return null;
  },
  pin(v) {
    if (v.trim().length < 4) return "Mínimo 4 caracteres";
    return null;
  },
  iban(v) {
    const clean = v.trim().replace(/\s/g,'').toUpperCase();
    if (!/^ES\d{22}$/.test(clean)) return "Formato IBAN español: ES + 22 dígitos";
    return null;
  },
  card(v) {
    const clean = v.trim().replace(/\s/g,'');
    if (!/^\d{13,19}$/.test(clean)) return "Número de tarjeta inválido (13-19 dígitos)";
    return null;
  },
  cardexp(v) {
    const m = v.trim().match(/^(\d{2})\/(\d{2,4})$/);
    if (!m) return "Formato requerido: MM/AA";
    const mo = parseInt(m[1]);
    if (mo<1||mo>12) return "Mes inválido";
    return null;
  },
  cvv(v) {
    if (!/^\d{3,4}$/.test(v.trim())) return "El CVV tiene 3 o 4 dígitos";
    return null;
  },
  option() { return null; },
};

// ══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {

// ══════════════════════════════════════════
// STATE
// ══════════════════════════════════════════
let current = 0, timer = null, timeLeft = 0;
let answered = 0, skipped = 0;
let selectedOption = null, hasPhoto = false;
let capturedName = '—';
let collectedData = []; // { label, value } for each answered question
const CIRC = 2 * Math.PI * 28;

// Elements
const intro       = document.getElementById('intro');
const stage       = document.getElementById('stage');
const startBtn    = document.getElementById('startBtn');
const progFill    = document.getElementById('progressFill');
const qcCode      = document.getElementById('qcCode');
const qcCat       = document.getElementById('qcCat');
const qText       = document.getElementById('questionText');
const inputWrap   = document.getElementById('inputWrap');
const validMsg    = document.getElementById('validMsg');
const submitBtn   = document.getElementById('submitBtn');
const countNum    = document.getElementById('countdownNum');
const ringFill    = document.getElementById('ringFill');
const denied      = document.getElementById('deniedScreen');
const finalScreen = document.getElementById('finalScreen');
const flash       = document.getElementById('flash');
const transition  = document.getElementById('transition');
const restartBtn  = document.getElementById('restartBtn');
const dotNav      = document.getElementById('dotNav');

// Build dots
QUESTIONS.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'dot';
  d.id = 'dot-' + i;
  d.textContent = String(i + 1).padStart(2, '0');
  dotNav.appendChild(d);
});

startBtn.addEventListener('click', () => {
  intro.classList.add('hidden');
  setTimeout(() => {
    intro.style.display = 'none';
    stage.classList.add('visible');
    loadQuestion(0);
  }, 550);
});

function startDeniedCountdown() {
  let secs = 20;
  const el = document.getElementById('deniedCountdown');
  const t = setInterval(() => {
    secs--;
    if (el) el.textContent = secs;
    if (secs <= 0) { clearInterval(t); location.reload(); }
  }, 1000);
  restartBtn.addEventListener('click', () => { clearInterval(t); location.reload(); });
}

// ══════════════════════════════════════════
// LOAD QUESTION
// ══════════════════════════════════════════
function loadQuestion(idx) {
  if (idx >= QUESTIONS.length) { showFinal(); return; }
  current = idx;
  const q = QUESTIONS[idx];

  // Progress
  progFill.style.width = (idx / QUESTIONS.length * 100) + '%';

  // Dots
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.className = 'dot' + (i < idx ? ' done' : '') + (i === idx ? ' current' : '');
  });

  // Card header
  qcCode.textContent = `CAMPO ${String(idx+1).padStart(2,'0')} / 28`;
  qcCat.textContent  = q.cat;
  qText.textContent  = q.text;



  // Build input
  buildInput(q);
  validMsg.textContent = '';
  validMsg.className   = '';

  // Timer
  startCountdown(q.time);
}

// ══════════════════════════════════════════
// BUILD INPUT
// ══════════════════════════════════════════
function buildInput(q) {
  inputWrap.innerHTML = '';
  selectedOption = null;
  hasPhoto = false;

  if (q.type === 'text') {
    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.flexDirection = 'column';
    wrapper.style.gap = '12px';

    const inp = document.createElement('input');
    inp.className   = 'q-input';
    inp.type        = q.id === 24 ? 'password' : 'text';
    inp.placeholder = q.ph || '';
    inp.setAttribute('autocomplete','off');
    inp.setAttribute('autocorrect','off');
    inp.setAttribute('spellcheck','false');
    inp.addEventListener('input', () => {
      validMsg.textContent = '';
      validMsg.className   = '';
      inp.classList.remove('error');
    });
    wrapper.appendChild(inp);

    // Add extra option button if exists
    if (q.extraOption) {
      const btnWrap = document.createElement('div');
      btnWrap.style.display = 'flex';
      btnWrap.style.gap = '6px';
      
      const optBtn = document.createElement('button');
      optBtn.className = 'q-option';
      optBtn.textContent = q.extraOption;
      optBtn.addEventListener('click', () => {
        inp.value = q.extraOption;
        selectedOption = q.extraOption;
        optBtn.classList.add('selected');
        validMsg.textContent = '';
        validMsg.className = '';
      });
      btnWrap.appendChild(optBtn);
      wrapper.appendChild(btnWrap);
    }

    inputWrap.appendChild(wrapper);
    setTimeout(() => inp.focus(), 150);

  } else if (q.type === 'options') {
    const wrap = document.createElement('div');
    wrap.className = 'q-options';
    q.opts.forEach(opt => {
      const btn = document.createElement('button');
      btn.className   = 'q-option';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        wrap.querySelectorAll('.q-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedOption = opt;
        validMsg.textContent = '';
        validMsg.className   = '';
      });
      wrap.appendChild(btn);
    });
    inputWrap.appendChild(wrap);

  } else if (q.type === 'camera') {
    const wrap = document.createElement('div');
    wrap.id = 'cameraWrap';

    const video = document.createElement('video');
    video.id = 'cameraVideo';
    video.autoplay = true;
    video.playsinline = true;
    video.muted = true;

    const canvas = document.createElement('canvas');
    canvas.id = 'cameraCanvas';

    const preview = document.createElement('img');
    preview.id = 'cameraPreview';
    preview.alt = 'Foto capturada';

    const status = document.createElement('div');
    status.id = 'cameraStatus';
    status.textContent = 'Iniciando cámara...';

    const camRow = document.createElement('div');
    camRow.className = 'cam-row';

    const captureBtn = document.createElement('button');
    captureBtn.id = 'captureBtnEl';
    captureBtn.textContent = 'CAPTURAR FOTO';
    captureBtn.disabled = true;

    const retakeBtn = document.createElement('button');
    retakeBtn.id = 'cameraBtn';
    retakeBtn.textContent = 'REPETIR';
    retakeBtn.style.display = 'none';

    let stream = null;

    // Start camera
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
      .then(s => {
        stream = s;
        video.srcObject = s;
        status.textContent = 'Encuadra tu rostro y pulsa capturar';
        captureBtn.disabled = false;
      })
      .catch(() => {
        status.textContent = 'No se pudo acceder a la cámara';
      });

    // Capture
    captureBtn.addEventListener('click', () => {
      canvas.width  = video.videoWidth  || 320;
      canvas.height = video.videoHeight || 240;
      canvas.getContext('2d').drawImage(video, 0, 0);
      preview.src = canvas.toDataURL('image/jpeg', 0.85);
      preview.style.display = 'block';
      video.style.display = 'none';
      captureBtn.style.display = 'none';
      retakeBtn.style.display = 'inline-block';
      status.textContent = 'Foto capturada';
      hasPhoto = true;
      validMsg.textContent = '';
      validMsg.className = '';
      // Stop stream to free camera
      if (stream) stream.getTracks().forEach(t => t.stop());
    });

    // Retake
    retakeBtn.addEventListener('click', () => {
      hasPhoto = false;
      preview.style.display = 'none';
      video.style.display = 'block';
      captureBtn.style.display = 'inline-block';
      retakeBtn.style.display = 'none';
      status.textContent = 'Iniciando cámara...';
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
        .then(s => {
          stream = s;
          video.srcObject = s;
          status.textContent = 'Encuadra tu rostro y pulsa capturar';
        });
    });

    camRow.appendChild(captureBtn);
    camRow.appendChild(retakeBtn);

    wrap.appendChild(video);
    wrap.appendChild(canvas);
    wrap.appendChild(preview);
    wrap.appendChild(status);
    wrap.appendChild(camRow);
    inputWrap.appendChild(wrap);

    // Stop camera when leaving question
    const origFadeNext = window._origFadeNext;
    inputWrap._stopCamera = () => { if (stream) stream.getTracks().forEach(t => t.stop()); };
  }
}

// ══════════════════════════════════════════
// VALIDATE
// ══════════════════════════════════════════
function validate() {
  const q = QUESTIONS[current];
  const fn = VALIDATORS[q.validate];
  if (!fn) return true;

  if (q.type === 'text') {
    const inp = inputWrap.querySelector('.q-input');
    const v = inp ? inp.value : '';
    if (!v.trim()) { showError("Este campo no puede estar vacío"); return false; }
    const err = fn(v, hasPhoto);
    if (err) { showError(err); inp.classList.add('error'); setTimeout(()=>inp.classList.remove('error'),600); return false; }
    return true;
  }
  if (q.type === 'options') {
    if (!selectedOption) { showError("Selecciona una opción para continuar"); return false; }
    return true;
  }
  if (q.type === 'camera') {
    const err = fn(null, hasPhoto);
    if (err) { showError(err); return false; }
    return true;
  }
  return true;
}

function showError(msg) {
  validMsg.textContent = '· ' + msg;
  validMsg.className   = 'error';
}

// ══════════════════════════════════════════
// SUBMIT
// ══════════════════════════════════════════
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && stage.classList.contains('visible')) {
    submitBtn.click();
  }
});

submitBtn.addEventListener('click', () => {
  if (!validate()) return;
  clearInterval(timer);
  const q = QUESTIONS[current];

  // Capture the answer value
  let val = '—';
  if (q.type === 'text') {
    const inp = inputWrap.querySelector('.q-input');
    if (inp) val = inp.value.trim();
  } else if (q.type === 'options') {
    val = selectedOption || '—';
  } else if (q.type === 'camera') {
    val = 'FOTOGRAFÍA REGISTRADA';
  }

  // Store name separately for denied screen header
  if (q.id === 3) capturedName = val;

  // Store in collected data (skip camera photo for display)
  collectedData.push({ label: q.text, value: val });

  answered++;
  fadeNext(current + 1);
});

function fadeNext(idx) {
  // Stop any active camera stream
  if (inputWrap._stopCamera) { inputWrap._stopCamera(); inputWrap._stopCamera = null; }
  transition.style.opacity = '0.7';
  transition.style.transition = 'opacity .12s';
  setTimeout(() => {
    transition.style.opacity = '0';
    loadQuestion(idx);
  }, 180);
}

// ══════════════════════════════════════════
// COUNTDOWN
// ══════════════════════════════════════════
function startCountdown(total) {
  clearInterval(timer);
  timeLeft = total;
  updateRing(total, total);
  countNum.textContent = total;
  countNum.className   = '';
  ringFill.classList.remove('urgent');

  timer = setInterval(() => {
    timeLeft--;
    countNum.textContent = timeLeft;
    const urgent = timeLeft <= 3;
    countNum.className = urgent ? 'urgent' : '';
    ringFill.classList.toggle('urgent', urgent);
    updateRing(total, timeLeft);
    if (timeLeft <= 0) { clearInterval(timer); onTimeout(); }
  }, 1000);
}

function updateRing(total, left) {
  const pct    = Math.max(0, left / total);
  const offset = CIRC * (1 - pct);
  ringFill.style.strokeDashoffset = offset;
}

function onTimeout() {
  flash.classList.add('show');
  setTimeout(() => {
    flash.classList.remove('show');
    setTimeout(() => {
      stage.style.display = 'none';
      document.getElementById('deniedName').textContent = capturedName;

      // Populate collected data list
      const list = document.getElementById('deniedDataList');
      if (collectedData.length === 0) {
        list.innerHTML = '<div class="denied-no-data">Sin datos registrados</div>';
      } else {
        list.innerHTML = collectedData.map(d =>
          `<div class="denied-data-row">
            <div class="denied-data-label">${d.label}</div>
            <div class="denied-data-val">${d.value}</div>
          </div>`
        ).join('');
      }

      denied.classList.add('show');
      startDeniedCountdown();
    }, 100);
  }, 650);
}

// ══════════════════════════════════════════
// FINAL
// ══════════════════════════════════════════
function showFinal() {
  clearInterval(timer);
  stage.style.display = 'none';
  finalScreen.classList.add('show');
  document.getElementById('finalAnswered').textContent = answered;
  document.getElementById('finalSkipped').textContent  = QUESTIONS.length - answered;
}

}); // end DOMContentLoaded