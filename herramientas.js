/*
 * OvIAmigo · Herramientas gratis para pymes (herramientas.html)
 *  1. ¿Cuánto te cuesta responder tarde?  (calculadora)
 *  2. ¿Qué automatizo primero?              (test de 8 preguntas)
 *  3. Respuestas listas para WhatsApp       (generador de mensajes)
 * Todo corre en el navegador: no se guarda nada. Cada botón final abre el WhatsApp de config.js
 * con un texto que dice de qué herramienta viene la persona.
 */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var WA = (window.OVI && OVI.whatsapp) || "595987878487";
  function wa(texto) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(texto); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  /* ================= 1. CALCULADORA ================= */
  var num = function (v) { var x = parseFloat(String(v).replace(/\./g, "").replace(",", ".")); return isFinite(x) && x > 0 ? x : 0; };
  var fmt = function (n) { return $("c-cur").value + " " + Math.round(n).toLocaleString("es-PY"); };
  var cuenta = "";
  function calc() {
    var inq = num($("c-in").value), lost = num($("c-lost").value), price = num($("c-price").value), days = num($("c-days").value);
    var mes = lost * price * days;
    $("c-mes").textContent = fmt(mes);
    $("c-anio").textContent = "≈ " + fmt(mes * 12) + " al año";
    $("c-tasa").textContent = inq && lost ? "Perdés " + (Math.round(lost * 10) / 10).toLocaleString("es-PY") + " de cada " + Math.round(inq).toLocaleString("es-PY") + " consultas (" + Math.round(lost / inq * 100) + " %)." : "";
    cuenta = "pierdo " + $("c-lost").value + " de " + $("c-in").value + " consultas por día y me da " + fmt(mes) + " al mes en ventas";
    $("c-wa").href = wa("Hola Ovi, usé tu calculadora \"¿Cuánto te cuesta responder tarde?\": " + cuenta + ". Quiero ver cómo responder más rápido.");
  }
  if ($("c-in")) {
    ["c-in", "c-lost", "c-price", "c-days"].forEach(function (id) { $(id).addEventListener("input", calc); });
    $("c-price").addEventListener("blur", function () { var p = num(this.value); this.value = p ? Math.round(p).toLocaleString("es-PY") : ""; });
    var TIPICA = { "₲": 200000, "US$": 30, "€": 30, "$": 0, "R$": 150, "S/": 100, "Bs": 200 };
    $("c-cur").addEventListener("change", function () { var v = TIPICA[this.value]; $("c-price").value = v ? v.toLocaleString("es-PY") : ""; $("c-price").placeholder = v ? "" : "Tu precio"; calc(); });
    calc();
  }

  /* ================= 2. TEST "¿QUÉ AUTOMATIZO PRIMERO?" =================
   * Cada respuesta suma puntos a un área. Gana la que más suma. */
  var AREAS = {
    atencion: { t: "Atención por WhatsApp", serv: "Asistente con IA para WhatsApp", link: "servicios.html#asistente",
      por: "Tus clientes escriben más de lo que podés responder a tiempo. Cada demora es una venta que se puede ir.",
      paso: "Ordená tu WhatsApp Business: mensaje de bienvenida, respuestas rápidas y catálogo. Después, un asistente que responda lo repetido a cualquier hora." },
    agenda: { t: "Turnos y avisos", serv: "Turnos y reservas online", link: "servicios.html#turnos",
      por: "Gastás tiempo coordinando horarios y te fallan citas. Eso se automatiza fácil.",
      paso: "Que el cliente elija día y hora solo, y que le llegue un recordatorio antes del turno." },
    presencia: { t: "Presencia en internet", serv: "Página web para tu negocio", link: "servicios.html#web",
      por: "Si te buscan y no te encuentran, o tenés todo disperso, la gente duda antes de escribirte.",
      paso: "Arrancá por una página de enlaces o una web simple con tus servicios, precios de referencia y un botón a WhatsApp." },
    contenido: { t: "Contenido para redes", serv: "Edición de videos y plan de contenido", link: "servicios.html#videos",
      por: "Publicás poco o sin plan, y el contenido es lo que hace que te conozcan sin pagar publicidad.",
      paso: "Armá un plan simple: 3 videos cortos por semana con trucos o respuestas a las preguntas que más te hacen." },
    orden: { t: "Planillas y reportes", serv: "Planillas y reportes automáticos", link: "servicios.html#reportes",
      por: "La información de clientes y ventas está en cuadernos, chats o la cabeza. Así es difícil decidir.",
      paso: "Una planilla de clientes que se llene sola desde un formulario, con un resumen semanal." },
    aprender: { t: "Aprender a usar IA", serv: "Capacitación en IA", link: "servicios.html#capacitacion",
      por: "Querés usar IA pero no sabés por dónde empezar. Con una base clara, vos y tu equipo ahorran horas cada semana.",
      paso: "Una clase práctica con casos de tu negocio: textos, imágenes, respuestas y planillas con IA." }
  };
  var PREGUNTAS = [
    { q: "¿Por dónde te llegan la mayoría de las consultas?", o: [["WhatsApp", { atencion: 2 }], ["Instagram o Facebook", { atencion: 1, contenido: 1 }], ["En persona o por teléfono", { presencia: 2 }], ["Casi no me llegan", { presencia: 2, contenido: 2 }]] },
    { q: "¿Cuánto tardás, en promedio, en responder un mensaje?", o: [["Menos de 10 minutos", { orden: 1 }], ["Entre 10 minutos y 1 hora", { atencion: 1 }], ["Varias horas", { atencion: 3 }], ["A veces al día siguiente", { atencion: 4 }]] },
    { q: "¿Trabajás con turnos, citas o reservas?", o: [["Sí, todos los días", { agenda: 4 }], ["A veces", { agenda: 2 }], ["No", { presencia: 1 }]] },
    { q: "¿Te pasa que te repiten siempre las mismas preguntas?", o: [["Todo el tiempo", { atencion: 3 }], ["Bastante", { atencion: 2 }], ["Poco", { orden: 1 }]] },
    { q: "Si alguien te busca en Google, ¿qué encuentra?", o: [["Mi web", { contenido: 1 }], ["Solo mis redes", { presencia: 2 }], ["Nada o casi nada", { presencia: 4 }]] },
    { q: "¿Cada cuánto publicás en redes?", o: [["Varias veces por semana", { atencion: 1 }], ["Una vez por semana", { contenido: 2 }], ["Cuando me acuerdo", { contenido: 3 }], ["Casi nunca", { contenido: 4 }]] },
    { q: "¿Dónde anotás clientes, pedidos o ventas?", o: [["En un sistema o planilla", {}], ["En un cuaderno", { orden: 3 }], ["En los chats", { orden: 3, atencion: 1 }], ["No los anoto", { orden: 4 }]] },
    { q: "¿Cuánto usás hoy la IA (ChatGPT, Gemini, otras)?", o: [["Todos los días", { atencion: 1 }], ["La probé un par de veces", { aprender: 2 }], ["Nunca la usé", { aprender: 3 }]] }
  ];
  var tst = { i: 0, pts: {}, resp: [] };
  function testPintar() {
    var box = $("t-caja"); if (!box) return;
    box.innerHTML = "";
    if (tst.i >= PREGUNTAS.length) return testFinal(box);
    var p = PREGUNTAS[tst.i];
    var barra = el("div", "t-barra"); var r = el("i"); r.style.width = (tst.i / PREGUNTAS.length * 100) + "%"; barra.appendChild(r);
    box.appendChild(el("p", "t-num", "PREGUNTA " + (tst.i + 1) + " DE " + PREGUNTAS.length));
    box.appendChild(barra);
    box.appendChild(el("h3", "t-q", p.q));
    var ops = el("div", "t-ops");
    p.o.forEach(function (o) {
      var b = el("button", "t-op", o[0]); b.type = "button";
      b.addEventListener("click", function () {
        Object.keys(o[1]).forEach(function (k) { tst.pts[k] = (tst.pts[k] || 0) + o[1][k]; });
        tst.resp.push(o[0]); tst.i++; testPintar();
        var q = box.querySelector(".t-q, .t-res-t"); if (q) q.focus({ preventScroll: true });
      });
      ops.appendChild(b);
    });
    box.appendChild(ops);
    if (tst.i > 0) { var v = el("button", "t-volver", "← Volver"); v.type = "button"; v.addEventListener("click", testVolver); box.appendChild(v); }
  }
  function testVolver() {
    // recalcula desde cero sin la última respuesta
    var resp = tst.resp.slice(0, -1); tst = { i: 0, pts: {}, resp: [] };
    resp.forEach(function (txt, k) { var o = PREGUNTAS[k].o.filter(function (x) { return x[0] === txt; })[0]; Object.keys(o[1]).forEach(function (a) { tst.pts[a] = (tst.pts[a] || 0) + o[1][a]; }); tst.resp.push(txt); tst.i++; });
    testPintar();
  }
  function testFinal(box) {
    var orden = Object.keys(AREAS).sort(function (a, b) { return (tst.pts[b] || 0) - (tst.pts[a] || 0); });
    var g = AREAS[orden[0]], s = AREAS[orden[1]];
    box.appendChild(el("p", "t-num", "TU RESULTADO"));
    var h = el("h3", "t-res-t", "Empezá por: " + g.t); h.tabIndex = -1; box.appendChild(h);
    box.appendChild(el("p", "t-res-p", g.por));
    var paso = el("div", "t-paso"); paso.appendChild(el("strong", "", "Primer paso")); paso.appendChild(el("p", "", g.paso)); box.appendChild(paso);
    box.appendChild(el("p", "t-luego", "Después: " + s.t.toLowerCase() + "."));
    var acc = el("div", "t-acc");
    var a = el("a", "btn grande rosa", "Contarle mi resultado a Ovi"); a.target = "_blank"; a.rel = "noopener";
    a.href = wa("Hola Ovi, hice tu test \"¿Qué automatizo primero?\" y me salió: " + g.t + " (después: " + s.t + "). Quiero el diagnóstico gratis.");
    var d = el("a", "btn grande", "Ver el servicio"); d.href = g.link;
    var r = el("button", "t-volver", "Hacer el test de nuevo"); r.type = "button"; r.addEventListener("click", function () { tst = { i: 0, pts: {}, resp: [] }; testPintar(); });
    acc.appendChild(a); acc.appendChild(d); box.appendChild(acc); box.appendChild(r);
  }
  testPintar();

  /* ================= 3. RESPUESTAS LISTAS PARA WHATSAPP ================= */
  // Palabras de cada rubro para que los mensajes suenen naturales.
  var RUB = {
    comida: { n: "Gastronomía", cosa: "pedido", cosas: "pedidos", lista: "menú", hora: "horario de entrega" },
    salud: { n: "Salud", cosa: "turno", cosas: "turnos", lista: "lista de servicios", hora: "horario de atención" },
    estetica: { n: "Estética", cosa: "turno", cosas: "turnos", lista: "lista de servicios y precios", hora: "horario" },
    gimnasio: { n: "Gimnasio", cosa: "clase de prueba", cosas: "inscripciones", lista: "planes y horarios", hora: "horario" },
    instituto: { n: "Instituto", cosa: "inscripción", cosas: "inscripciones", lista: "cursos disponibles", hora: "horario de clases" },
    tienda: { n: "Tienda", cosa: "pedido", cosas: "pedidos", lista: "catálogo", hora: "horario de atención" },
    profesional: { n: "Servicios profesionales", cosa: "reunión", cosas: "consultas", lista: "servicios", hora: "horario de atención" },
    otro: { n: "Otro", cosa: "pedido", cosas: "consultas", lista: "lista de productos o servicios", hora: "horario de atención" }
  };
  var TIPOS = {
    saludo: { t: "Bienvenida", f: function (r, n) { return ["¡Hola! Gracias por escribir a " + n + ". ¿En qué te puedo ayudar?\n\n1. Ver " + r.lista + "\n2. Hacer un " + r.cosa + "\n3. Otra consulta\n\nRespondé con el número y te ayudo.", "Hola, soy de " + n + ". Te leo y te respondo en unos minutos. Si querés adelantar, contame qué necesitás y para cuándo."]; } },
    precios: { t: "Cuando preguntan precio", f: function (r, n) { return ["¡Gracias por consultar! Te paso nuestra " + r.lista + " con precios: [pegá acá el enlace o la foto].\n\nSi me contás qué necesitás, te recomiendo la mejor opción.", "Depende de lo que busques. Para pasarte un precio justo, decime: ¿qué necesitás y para cuándo? Te respondo con el valor exacto, sin compromiso."]; } },
    turnos: { t: "Turnos y pedidos", f: function (r, n) { return ["¡Perfecto! Para tu " + r.cosa + " necesito:\n- Nombre\n- Día y hora que te queda bien\n- [dato que necesites]\n\nApenas me lo pasás, te confirmo.", "Te confirmo tu " + r.cosa + " para el [día] a las [hora]. Si necesitás cambiarlo, avisame con tiempo por acá. ¡Gracias por elegir " + n + "!"]; } },
    fuera: { t: "Fuera de horario", f: function (r, n) { return ["¡Hola! Ahora estamos fuera de nuestro " + r.hora + " ([tu horario]). Dejanos tu consulta y te respondemos apenas abramos.", "Gracias por escribir a " + n + ". Te respondo a primera hora. Si es por un " + r.cosa + ", dejame los datos y lo dejo listo."]; } },
    seguimiento: { t: "Seguimiento", f: function (r, n) { return ["Hola, ¿cómo estás? Te escribo de " + n + " por tu consulta de hace unos días. ¿Te pudo servir la información? Si tenés alguna duda, te ayudo.", "¡Gracias por tu " + r.cosa + "! ¿Cómo te fue? Tu opinión nos ayuda a mejorar. Si te gustó, ¿nos dejarías una reseña? [enlace]"]; } }
  };
  var rSel = "comida", tSel = "saludo";
  function chipFila(id, datos, actual, cambiar) {
    var box = $(id); if (!box) return; box.innerHTML = "";
    Object.keys(datos).forEach(function (k) {
      var b = el("button", "rub", datos[k].n || datos[k].t); b.type = "button"; b.setAttribute("aria-pressed", k === actual() ? "true" : "false");
      b.addEventListener("click", function () { cambiar(k); chipFila(id, datos, actual, cambiar); respPintar(); });
      box.appendChild(b);
    });
  }
  function respPintar() {
    var box = $("r-lista"); if (!box) return;
    var nombre = ($("r-nombre").value || "").trim() || "[tu negocio]";
    box.innerHTML = "";
    TIPOS[tSel].f(RUB[rSel], nombre).forEach(function (txt, i) {
      var c = el("div", "r-msj");
      c.appendChild(el("p", "r-txt", txt));
      var b = el("button", "r-copiar", "Copiar"); b.type = "button";
      b.addEventListener("click", function () {
        var ok = function () { b.textContent = "Copiado ✓"; setTimeout(function () { b.textContent = "Copiar"; }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { copiarViejo(txt); ok(); });
        else { copiarViejo(txt); ok(); }
      });
      c.appendChild(b); box.appendChild(c);
    });
  }
  function copiarViejo(txt) { var t = el("textarea"); t.value = txt; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); }
  if ($("r-lista")) {
    chipFila("r-rubros", RUB, function () { return rSel; }, function (k) { rSel = k; });
    chipFila("r-tipos", TIPOS, function () { return tSel; }, function (k) { tSel = k; });
    $("r-nombre").addEventListener("input", respPintar);
    respPintar();
    $("r-wa").href = wa("Hola Ovi, usé tus respuestas listas para WhatsApp. Quiero que mi WhatsApp responda solo, con un asistente.");
  }
})();
