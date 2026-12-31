/* ================= CREATE ACCOUNT — Continue with Google only =================
   No email/password signup, no password anywhere. Google Identity
   Services returns an ID token; the token is sent once to the sheet
   backend, which verifies it server-side (audience + verified email)
   before saving the account to the Accounts tab. The token is never
   stored or shown. Profile lives in memory only — nothing is saved
   in the browser. Sign out clears it. */
(function () {
  "use strict";
  var overlay = document.getElementById("acctOverlay");
  if (!overlay) return;
  var msg = document.getElementById("acctMsg");
  var signedOut = document.getElementById("acctSignedOut");
  var signedIn = document.getElementById("acctSignedIn");
  var profile = null;
  window.WD_PROFILE = null;
  var gisLoading = false, gisReady = false;

  function clientId() {
    var id = (typeof CONFIG !== "undefined" && CONFIG.googleClientId) ? String(CONFIG.googleClientId).trim() : "";
    return /^[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(id) ? id : "";
  }
  function showMsg(text) { msg.textContent = text; msg.classList.add("show"); }
  function clearMsg() { msg.textContent = ""; msg.classList.remove("show"); }

  function paintNav() {
    ["acctBtn", "acctBtnMobile"].forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn) return;
      while (btn.firstChild) btn.removeChild(btn.firstChild);
      if (profile) {
        if (profile.picture) {
          var im = document.createElement("img");
          im.src = profile.picture; im.alt = ""; im.width = 26; im.height = 26;
          im.referrerPolicy = "no-referrer";
          btn.appendChild(im);
        } else {
          var ini = document.createElement("span");
          ini.className = "acct-initial";
          ini.textContent = profile.name.charAt(0).toUpperCase();
          btn.appendChild(ini);
        }
        btn.appendChild(document.createTextNode(profile.name.split(" ")[0]));
        btn.setAttribute("aria-label", "Account — " + profile.name);
      } else {
        btn.textContent = "Create Account";
        btn.setAttribute("aria-label", "Create account with Google");
      }
    });
  }

  function paintPanel() {
    signedOut.hidden = !!profile;
    var af = document.getElementById("acctFirst");
    if (af) af.hidden = !!profile;
    signedIn.hidden = !profile;
    if (!profile) return;
    var wrap = document.getElementById("acctPhotoWrap");
    while (wrap.firstChild) wrap.removeChild(wrap.firstChild);
    if (profile.picture) {
      var im = document.createElement("img");
      im.className = "acct-photo"; im.src = profile.picture;
      im.alt = profile.name; im.width = 84; im.height = 84;
      im.referrerPolicy = "no-referrer";
      wrap.appendChild(im);
    } else {
      var ini = document.createElement("div");
      ini.className = "acct-initial-lg";
      ini.textContent = profile.name.charAt(0).toUpperCase();
      wrap.appendChild(ini);
    }
    document.getElementById("acctName").textContent = profile.name;
    document.getElementById("acctEmail").textContent = profile.email;
  }

  function openPanel() {
    clearMsg(); paintPanel();
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("acctClose").focus();
    if (!profile) initGoogle();
  }
  function closePanel() {
    overlay.hidden = true;
    document.body.style.overflow = "";
  }
  ["acctBtn", "acctBtnMobile", "orderAcctBtn"].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", function () {
      var menu = document.getElementById("mobileMenu");
      if (menu) menu.classList.remove("open");
      openPanel();
    });
  });
  document.getElementById("acctClose").addEventListener("click", closePanel);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closePanel(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) closePanel();
  });
  document.getElementById("acctOrderBtn").addEventListener("click", function () {
    closePanel();
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("acctSignOut").addEventListener("click", function () {
    profile = null; window.WD_PROFILE = null;
    try {
      if (window.google && google.accounts && google.accounts.id)
        google.accounts.id.disableAutoSelect();
    } catch (e) { /* nothing to clear */ }
    paintNav(); paintPanel(); clearMsg();
  });

  /* Display-only decode of the ID token payload (name/email/photo).
     Trust comes from the sheet backend verifying the token. */
  function decodeProfile(credential) {
    try {
      var part = String(credential).split(".")[1];
      if (!part) return null;
      part = part.replace(/-/g, "+").replace(/_/g, "/");
      while (part.length % 4) part += "=";
      var json = decodeURIComponent(atob(part).split("").map(function (c) {
        return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(""));
      var data = JSON.parse(json);
      var name = typeof data.name === "string" ? data.name.trim().slice(0, 80) : "";
      var email = typeof data.email === "string" ? data.email.trim().slice(0, 120) : "";
      if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return null;
      var picture = "";
      if (typeof data.picture === "string" &&
          /^https:\/\/[a-z0-9-]+\.googleusercontent\.com\//i.test(data.picture))
        picture = data.picture.slice(0, 500);
      return { name: name, email: email, picture: picture };
    } catch (e) { return null; }
  }

  function onCredential(response) {
    var credential = response && response.credential ? String(response.credential) : "";
    var decoded = credential ? decodeProfile(credential) : null;
    if (!decoded) {
      showMsg("Google sign-in could not be read. Please try again, or order with the form — it works without an account.");
      return;
    }
    /* Send the ID token once to the sheet backend for verification +
       saving the account. text/plain + no-cors, same as orders. */
    try {
      fetch(CONFIG.orderSheetUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "account", idToken: credential })
      }).catch(function () { /* profile still shows; sheet save is retried next sign-in */ });
    } catch (e) { /* ignore */ }
    credential = "";
    profile = decoded;
    window.WD_PROFILE = profile;
    var nameInput = document.getElementById("name");
    if (nameInput && !nameInput.value.trim()) nameInput.value = profile.name.slice(0, 60);
    paintNav(); paintPanel(); clearMsg();
  }

  function initGoogle() {
    var id = clientId();
    if (!id) return; /* fallback button explains setup is pending */
    if (gisReady) { renderGoogleButton(id); return; }
    if (gisLoading) return;
    gisLoading = true;
    var script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true; script.defer = true;
    script.onload = function () {
      gisLoading = false; gisReady = true;
      renderGoogleButton(id);
    };
    script.onerror = function () {
      gisLoading = false;
      showMsg("Google sign-in could not load. Check the internet connection and try again, or order with the form below.");
    };
    document.head.appendChild(script);
  }
  function renderGoogleButton(id) {
    try {
      google.accounts.id.initialize({ client_id: id, callback: onCredential });
      var wrap = document.getElementById("googleBtnWrap");
      var fallback = document.getElementById("googleFallbackBtn");
      while (wrap.firstChild) wrap.removeChild(wrap.firstChild);
      google.accounts.id.renderButton(wrap, {
        type: "standard", theme: "outline", size: "large",
        text: "continue_with", shape: "pill", logo_alignment: "left", width: 320
      });
      setTimeout(function () {
        if (!wrap.querySelector("iframe") && fallback && !profile) {
          while (wrap.firstChild) wrap.removeChild(wrap.firstChild);
          wrap.appendChild(fallback);
          showMsg("Google sign-in could not open here. Please order with the form — it works without an account.");
        }
      }, 2500);
    } catch (e) {
      showMsg("Google sign-in is not available right now. Please order with the form — it works without an account.");
    }
  }

  document.getElementById("googleFallbackBtn").addEventListener("click", function () {
    if (!clientId()) {
      showMsg("Google sign-in is being set up and will open very soon. Until then, order with the form below — it works without an account, and only Rs 500 is paid first.");
      return;
    }
    initGoogle();
  });

  paintNav();
})();
