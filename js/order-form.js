/* brand name from config everywhere (textContent — safe) */
document.querySelectorAll("[data-brand]").forEach(function (el) {
  el.textContent = CONFIG.brand;
});

/* right-click blocked */
document.addEventListener("contextmenu", function (e) { e.preventDefault(); });

/* F12 / Ctrl+Shift+I,J,C / Ctrl+U blocked (typing and paste still work) */
document.addEventListener("keydown", function (e) {
  var k = (e.key || "").toLowerCase();
  if (e.key === "F12") { e.preventDefault(); return; }
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && (k === "i" || k === "j" || k === "c")) {
    e.preventDefault(); return;
  }
  if ((e.ctrlKey || e.metaKey) && k === "u") { e.preventDefault(); }
});

/* ---------- order form ---------- */
var form = document.getElementById("orderForm");

function rs(n) { return "Rs " + n.toLocaleString("en-PK"); }

function setValid(fieldId, ok) {
  document.getElementById(fieldId).classList.toggle("invalid", !ok);
  return ok;
}

["name", "phone", "type"].forEach(function (id) {
  var el = document.getElementById(id);
  ["input", "change"].forEach(function (ev) {
    el.addEventListener(ev, function () {
      el.closest(".field").classList.remove("invalid");
    });
  });
});

/* confirmation rows are built with textContent only, so no script or HTML can run (XSS safe) */
function addRow(parent, label, value) {
  var row = document.createElement("div");
  row.className = "row";
  var s = document.createElement("span");
  s.textContent = label;
  var b = document.createElement("b");
  b.textContent = value;
  row.appendChild(s);
  row.appendChild(b);
  parent.appendChild(row);
}

var sendingOrder = false;
var lastSendFailed = false;

function showConfirmation(sentOk, timedOut) {
  var dict = T.en;
  lastSendFailed = !sentOk;
  var tick = document.getElementById("confirmTick");
  tick.textContent = sentOk ? "✓" : "!";
  tick.classList.toggle("failed", !sentOk);
  document.getElementById("confirmTitle").textContent =
    sentOk ? dict.confirmTitle : dict.errorTitle;
  var msg = document.getElementById("confirmMsg");
  msg.textContent = dict.confirmMsg;
  msg.style.display = sentOk ? "" : "none";
  var err = document.getElementById("confirmError");
  err.textContent = sentOk ? "" : (timedOut ? dict.timeoutMsg : dict.errorMsg);
  err.hidden = sentOk;
  document.getElementById("againBtn").textContent =
    sentOk ? dict.againBtn : dict.tryAgainBtn;
  form.style.display = "none";
  var confirm = document.getElementById("confirm");
  confirm.classList.add("show");
  confirm.scrollIntoView({ behavior: "smooth", block: "center" });
}

form.addEventListener("submit", function (ev) {
  ev.preventDefault();
  if (sendingOrder) return;
  var dict = T.en;

  var name = document.getElementById("name").value.trim().slice(0, 60);
  var phoneRaw = document.getElementById("phone").value.trim().slice(0, 20);
  var phoneDigits = phoneRaw.replace(/\D/g, "");
  var typeSelect = document.getElementById("type");
  var typeValue = typeSelect.value;
  var typeText = typeValue ? typeSelect.options[typeSelect.selectedIndex].textContent : "";
  var detail = document.getElementById("detail").value.trim().slice(0, 500);
  var honeypot = document.getElementById("companyWebsite");
  if (honeypot && honeypot.value.trim() !== "") { showConfirmation(true, false); return; }
  var accountEmail = (window.WD_PROFILE && window.WD_PROFILE.email) ? String(window.WD_PROFILE.email).slice(0, 120) : "";

  var ok = true, firstBad = null;
  function check(fieldId, inputId, valid) {
    if (!setValid(fieldId, valid)) { ok = false; if (!firstBad) firstBad = inputId; }
  }
  check("f-name", "name", name.length >= 3);
  check("f-phone", "phone", phoneDigits.length >= 10 && phoneDigits.length <= 13);
  check("f-type", "type", typeValue.length > 0);

  if (!ok) {
    var bad = document.getElementById(firstBad);
    bad.focus();
    bad.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  var advance = ADVANCE;
  var orderNo = "WEB-" + Math.floor(100000 + Math.random() * 900000);

  document.getElementById("orderNo").textContent = dict.orderNoLabel + ": " + orderNo;

  var sum = document.getElementById("confirmSum");
  while (sum.firstChild) sum.removeChild(sum.firstChild);
  addRow(sum, dict.cName, name);
  addRow(sum, dict.cPhone, phoneRaw);
  addRow(sum, dict.cType, typeText);
  addRow(sum, dict.cPrice, rs(PRICE));
  addRow(sum, dict.cAdvance, rs(advance));
  addRow(sum, dict.cLive, rs(REMAINING));
  if (detail) addRow(sum, dict.cDetail, detail);

  /* send the order straight to the sheet.
     text/plain + no-cors avoids the Apps Script CORS preflight;
     the body is still the JSON string the sheet script reads. */
  sendingOrder = true;
  var submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  submitBtn.textContent = dict.sendingBtn;
  form.setAttribute("aria-busy", "true");

  var timedOut = false;
  var controller = null;
  var timer = null;
  if (window.AbortController) {
    controller = new AbortController();
    timer = setTimeout(function () {
      timedOut = true;
      controller.abort();
    }, 25000);
  }

  var request;
  try {
    request = fetch(CONFIG.orderSheetUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        orderNo: orderNo,
        name: name,
        phone: phoneRaw,
        businessType: typeText,
        detail: detail,
        accountEmail: accountEmail
      }),
      signal: controller ? controller.signal : undefined
    });
  } catch (e) {
    request = Promise.reject(e);
  }

  request.then(function () {
    showConfirmation(true, false);
  }, function () {
    showConfirmation(false, timedOut);
  }).then(function () {
    if (timer) clearTimeout(timer);
    sendingOrder = false;
    submitBtn.disabled = false;
    submitBtn.textContent = dict.submitBtn;
    form.removeAttribute("aria-busy");
  });
});

document.getElementById("againBtn").addEventListener("click", function () {
  document.getElementById("confirm").classList.remove("show");
  form.style.display = "";
  /* after a failed send keep the typed details so trying again is easy */
  if (!lastSendFailed) form.reset();
  lastSendFailed = false;
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
});

/* sections fade in gently, once */
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
