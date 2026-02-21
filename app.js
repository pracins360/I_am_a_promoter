const cfg = window.GDC_CONFIG;

const LANG = {
  en: {
    pidLabel:"Promotor ID",
    pidHint:"Tip: share your link like ?pid=YOURID",
    statusLabel:"Status",
    statusHint:"Your ID will be attached to forms automatically.",
    tJoin:"Become a Promotor (Free)",
    dJoin:"Instant signup → then join intro meeting.",
    tBiz:"Start Business 30-day Trial",
    dBiz:"Low friction onboarding for stores.",
    tDaily:"Daily Action Kit",
    dDaily:"10 posts/day + scripts + follow-ups.",
    tLucky:"Lucky Center / YTC",
    dLucky:"What it is + how to use it.",
    panelDailyTitle:"Daily Action Kit",
    panelDailyBody: `
      <p><b>Daily goal:</b> 10 outreach messages + 2 follow-ups + 1 store onboard.</p>
      <p><b>Copy/paste scripts:</b></p>
      <ol>
        <li><b>Message to a friend:</b><br>
          “Hi! I’m doing a simple side hustle. I can help small businesses try a digital service free for 30 days. If you know a restaurant, salon, or shop that wants more visibility, send me their WhatsApp.”</li>
        <li><b>Message to a business owner:</b><br>
          “Hi! Quick question: would you like to try a digital visibility package free for 30 days? No commitment. If you like it, you keep it. If not, you stop.”</li>
        <li><b>Follow-up:</b><br>
          “Just checking in—want me to activate the free trial for you? It takes 2 minutes.”</li>
      </ol>
      <p><b>Pro tip:</b> Keep it simple. Use WhatsApp. Don’t over-explain.</p>
    `,
    panelLuckyTitle:"Lucky Center / YTC",
    panelLuckyBody: `
      <p><b>Lucky Center</b> is a YTC-based tool in the ecosystem.</p>
      <p>Use it to create flow and engagement. Open the info link for details.</p>
      <p><a href="${cfg.luckyCenterInfoUrl}" target="_blank" rel="noreferrer">Open Lucky Center Info</a></p>
    `,
    needPid:"Please set your Promotor ID first (top of screen)."
  },
  es: {
    pidLabel:"ID del Promotor",
    pidHint:"Tip: comparte tu enlace con ?pid=TU_ID",
    statusLabel:"Estado",
    statusHint:"Tu ID se adjuntará automáticamente a los formularios.",
    tJoin:"Ser Promotor (Gratis)",
    dJoin:"Registro instantáneo → luego reunión de introducción.",
    tBiz:"Prueba de 30 días para Negocio",
    dBiz:"Onboarding rápido para tiendas.",
    tDaily:"Kit Diario",
    dDaily:"10 mensajes/día + guiones + seguimiento.",
    tLucky:"Lucky Center / YTC",
    dLucky:"Qué es + cómo usarlo.",
    panelDailyTitle:"Kit Diario",
    panelDailyBody: `
      <p><b>Meta diaria:</b> 10 mensajes + 2 seguimientos + 1 negocio activado.</p>
      <p><b>Guiones:</b></p>
      <ol>
        <li><b>A un amigo:</b><br>
          “Hola! Estoy haciendo un ingreso extra. Puedo ayudar negocios a probar un servicio digital gratis 30 días. ¿Conoces un restaurante, salón o tienda?”</li>
        <li><b>A un dueño:</b><br>
          “Hola! ¿Te interesa probar un paquete de visibilidad digital gratis 30 días? Sin compromiso.”</li>
        <li><b>Seguimiento:</b><br>
          “¿Quieres que te active la prueba? Toma 2 minutos.”</li>
      </ol>
    `,
    panelLuckyTitle:"Lucky Center / YTC",
    panelLuckyBody: `
      <p><b>Lucky Center</b> es una herramienta basada en YTC.</p>
      <p><a href="${cfg.luckyCenterInfoUrl}" target="_blank" rel="noreferrer">Abrir info</a></p>
    `,
    needPid:"Primero escribe tu ID de Promotor (arriba)."
  },
  pap: {
    pidLabel:"ID di Promotor",
    pidHint:"Tip: kompartí bo link ku ?pid=BO_ID",
    statusLabel:"Status",
    statusHint:"Bo ID lo bai automaticamente den e formnan.",
    tJoin:"Bira Promotor (Gratis)",
    dJoin:"Registrashon rápido → despues introdukshon.",
    tBiz:"Negoshi: 30 dia Prueba",
    dBiz:"Onboarding fasil pa tiendan.",
    tDaily:"Kit di Dia",
    dDaily:"10 mensahe/dia + skrip + follow-up.",
    tLucky:"Lucky Center / YTC",
    dLucky:"Kiko e ta + kon pa usa.",
    panelDailyTitle:"Kit di Dia",
    panelDailyBody: `
      <p><b>Meta di dia:</b> 10 mensahe + 2 follow-up + 1 negoshi activá.</p>
      <ol>
        <li><b>Mensahe pa un amigu:</b><br>
          “Bon dia! Mi ta hasi un sideline simpel. Mi por yuda negoshinan proba un servicio digital gratis 30 dia. Bo konosé un restaurant, salon òf tienda?”</li>
        <li><b>Mensahe pa dueñonan:</b><br>
          “Bon dia! Bo ke proba un pakete di visibilidat digital gratis 30 dia? Sin obligashon.”</li>
        <li><b>Follow-up:</b><br>
          “Bo ke mi activá e prueba? Ta tuma 2 minüt.”</li>
      </ol>
    `,
    panelLuckyTitle:"Lucky Center / YTC",
    panelLuckyBody: `
      <p><b>Lucky Center</b> ta un herramienta riba YTC.</p>
      <p><a href="${cfg.luckyCenterInfoUrl}" target="_blank" rel="noreferrer">Habri info</a></p>
    `,
    needPid:"Pone bo ID di Promotor promé (ariba)."
  }
};

const els = {
  brandTitle: document.getElementById("brandTitle"),
  brandSubtitle: document.getElementById("brandSubtitle"),
  lang: document.getElementById("lang"),
  pidInput: document.getElementById("pidInput"),
  pidSave: document.getElementById("pidSave"),
  statusBox: document.getElementById("statusBox"),

  pidLabel: document.getElementById("pidLabel"),
  pidHint: document.getElementById("pidHint"),
  statusLabel: document.getElementById("statusLabel"),
  statusHint: document.getElementById("statusHint"),

  tJoin: document.getElementById("tJoin"),
  dJoin: document.getElementById("dJoin"),
  tBiz: document.getElementById("tBiz"),
  dBiz: document.getElementById("dBiz"),
  tDaily: document.getElementById("tDaily"),
  dDaily: document.getElementById("dDaily"),
  tLucky: document.getElementById("tLucky"),
  dLucky: document.getElementById("dLucky"),

  btnJoin: document.getElementById("btnJoin"),
  btnBusiness: document.getElementById("btnBusiness"),
  btnDaily: document.getElementById("btnDaily"),
  btnLucky: document.getElementById("btnLucky"),

  panel: document.getElementById("panel"),
  panelTitle: document.getElementById("panelTitle"),
  panelBody: document.getElementById("panelBody"),
  panelClose: document.getElementById("panelClose"),

  linkMeeting: document.getElementById("linkMeeting"),
  linkGroup: document.getElementById("linkGroup"),
  linkSupport: document.getElementById("linkSupport"),
};

function getQueryParam(name){
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function getPid(){
  return localStorage.getItem("gdc_pid") || "";
}

function setPid(pid){
  localStorage.setItem("gdc_pid", pid);
}

function setStatus(text, kind="ok"){
  els.statusBox.textContent = text;
  els.statusBox.style.color = kind === "ok" ? "var(--ok)" : "var(--warn)";
}

function currentLang(){
  return els.lang.value || "en";
}

function t(){
  return LANG[currentLang()];
}

function applyLang(){
  const L = t();
  els.pidLabel.textContent = L.pidLabel;
  els.pidHint.textContent = L.pidHint;
  els.statusLabel.textContent = L.statusLabel;
  els.statusHint.textContent = L.statusHint;

  els.tJoin.textContent = L.tJoin;
  els.dJoin.textContent = L.dJoin;
  els.tBiz.textContent = L.tBiz;
  els.dBiz.textContent = L.dBiz;
  els.tDaily.textContent = L.tDaily;
  els.dDaily.textContent = L.dDaily;
  els.tLucky.textContent = L.tLucky;
  els.dLucky.textContent = L.dLucky;
}

function openPanel(title, bodyHtml){
  els.panelTitle.textContent = title;
  els.panelBody.innerHTML = bodyHtml;
  els.panel.classList.remove("hidden");
  els.panel.scrollIntoView({behavior:"smooth", block:"start"});
}

function closePanel(){
  els.panel.classList.add("hidden");
}

function ensurePidOrWarn(){
  const pid = getPid().trim();
  if(!pid){
    setStatus(t().needPid, "warn");
    return null;
  }
  return pid;
}

// Simple form URL helper: append pid as query parameter (works even without prefill mapping)
function withPid(url, pid){
  const u = new URL(url);
  u.searchParams.set("pid", pid);
  u.searchParams.set("lang", currentLang());
  return u.toString();
}

function init(){
  els.brandTitle.textContent = cfg.brandTitle;
  els.brandSubtitle.textContent = cfg.brandSubtitle;

  // Footer links
  els.linkMeeting.href = cfg.introMeetingUrl;
  els.linkGroup.href = cfg.whatsappGroupUrl;
  els.linkSupport.href = cfg.supportUrl;

  // If link has ?pid=, auto-save it
  const pidFromUrl = getQueryParam("pid");
  if(pidFromUrl){
    setPid(pidFromUrl.trim());
  }

  const pid = getPid();
  els.pidInput.value = pid;

  applyLang();

  if(pid){
    setStatus(`ID set: ${pid}`);
  } else {
    setStatus("Set your Promotor ID above.", "warn");
  }

  els.lang.addEventListener("change", () => {
    applyLang();
    setStatus(getPid() ? `ID set: ${getPid()}` : t().needPid, getPid() ? "ok" : "warn");
  });

  els.pidSave.addEventListener("click", () => {
    const v = els.pidInput.value.trim();
    if(!v) return setStatus(t().needPid, "warn");
    setPid(v);
    setStatus(`ID set: ${v}`, "ok");
  });

  els.panelClose.addEventListener("click", closePanel);

  els.btnDaily.addEventListener("click", () => {
    openPanel(t().panelDailyTitle, t().panelDailyBody);
  });

  els.btnLucky.addEventListener("click", () => {
    openPanel(t().panelLuckyTitle, t().panelLuckyBody);
  });

  els.btnJoin.addEventListener("click", () => {
    const pid = ensurePidOrWarn();
    if(!pid) return;
    window.open(withPid(cfg.formPromotorJoinUrl, pid), "_blank");
  });

  els.btnBusiness.addEventListener("click", () => {
    const pid = ensurePidOrWarn();
    if(!pid) return;
    window.open(withPid(cfg.formBusinessTrialUrl, pid), "_blank");
  });
}

init();