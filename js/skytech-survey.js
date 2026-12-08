(function () {
  var SITE_NAME = "Tims Foods";
  var LOGO = "assets/skytech.png";
  var SKYTECH_URL = "https://skytechghana.com";
  var CRM_URL = "https://crm.skytechghana.com/api/v1/public/feedback";
  var SEEN_KEY = "tims-survey-seen";
  var DONE_KEY = "tims-survey-done";
  var SHOW_AT_KEY = "tims-survey-show-at";
  var MIN_DELAY = 8000;
  var MAX_DELAY = 45000;

  var QUESTIONS = [
    "What is the user experience like?",
    "Did the site launch fast?",
    "What should we improve?",
    "What is your email address?"
  ];
  var NOTES = [
    "This helps us improve your experience on this site.",
    "This is about site speed. Yes if it opened quickly.",
    "One thing is enough. You can leave this blank.",
    "We only use it to reply. We do not share it."
  ];
  var EXPERIENCES = ["Easy to use", "Mostly fine", "Difficult"];
  var OFFERS = ["Yes", "Not yet"];

  var step = 0;
  var experience = "";
  var offer = "";
  var improvement = "";
  var root = null;

  var css = [
    ".st-survey, .st-survey * { box-sizing: border-box; }",
    ".st-survey { position: fixed; inset: 0; z-index: 99999; display: flex; align-items: center; justify-content: center; padding: 16px; font-family: Poppins, system-ui, sans-serif; color: #1C140C; }",
    ".st-survey-shade { position: absolute; inset: 0; background: rgba(28,20,12,.4); backdrop-filter: blur(2px); }",
    ".st-survey-card { position: relative; width: min(100%, 26rem); max-height: min(92vh, 40rem); overflow: auto; background: #FBF7F1; border-radius: 1.6rem; box-shadow: 0 24px 80px rgba(28,20,12,.22); }",
    ".st-survey-bar { height: 1px; background: rgba(28,20,12,.1); }",
    ".st-survey-bar > span { display: block; height: 1px; background: #D4AF37; transition: width .5s ease; }",
    ".st-survey-body { padding: 24px 24px 28px; }",
    ".st-kicker { margin: 0; font-size: 10px; font-weight: 500; letter-spacing: .28em; text-transform: uppercase; color: rgba(28,20,12,.45); }",
    ".st-survey h2 { margin: 20px 0 0; font-size: 1.35rem; font-weight: 500; line-height: 1.35; }",
    ".st-note { margin: 12px 0 0; font-size: 14px; line-height: 1.5; color: rgba(28,20,12,.65); }",
    ".st-lead { margin: 8px auto 0; max-width: 18rem; text-align: center; font-size: 14px; line-height: 1.5; color: rgba(28,20,12,.75); }",
    ".st-choice, .st-gold, .st-back { font-family: inherit; cursor: pointer; border: 0; }",
    ".st-choice { width: 100%; text-align: left; border: 1px solid rgba(28,20,12,.1); background: rgba(255,255,255,.6); border-radius: 1rem; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; margin-top: 8px; font-size: 14px; font-weight: 500; }",
    ".st-choice.is-on { border-color: #D4AF37; background: #fff; }",
    ".st-dot { width: 8px; height: 8px; border-radius: 99px; background: rgba(28,20,12,.15); }",
    ".st-choice.is-on .st-dot { background: #D4AF37; }",
    ".st-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 20px; }",
    ".st-pair .st-choice { justify-content: center; padding: 24px 16px; margin: 0; }",
    ".st-field, .st-gold { width: 100%; border-radius: 1rem; }",
    ".st-field { margin-top: 20px; border: 1px solid rgba(28,20,12,.1); background: #fff; padding: 14px 16px; font: inherit; font-size: 14px; outline: none; }",
    ".st-field:focus { border-color: #D4AF37; }",
    "textarea.st-field { min-height: 110px; resize: none; }",
    ".st-gold { margin-top: 16px; background: #D4AF37; color: #1C140C; border-radius: 999px; padding: 14px 16px; font-size: 11px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; }",
    ".st-gold:hover { background: #C49B2A; }",
    ".st-seconds { margin: 12px 0 0; text-align: center; font-size: 12px; color: rgba(28,20,12,.55); }",
    ".st-credit { margin-top: 24px; padding-top: 16px; border-top: 1px solid rgba(28,20,12,.1); text-align: center; text-decoration: none; color: rgba(28,20,12,.7); display: block; }",
    ".st-credit small { display: block; font-size: 9px; letter-spacing: .18em; text-transform: uppercase; }",
    ".st-credit img { height: 44px; width: auto; margin: 10px auto 0; }",
    ".st-back { display: block; margin: 16px auto 0; background: none; padding: 0; font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: rgba(28,20,12,.45); }",
    ".st-error { margin: 12px 0 0; font-size: 12px; color: #8a3b32; }",
    ".st-thanks { margin-top: 16px; font-size: 14px; line-height: 1.5; color: rgba(28,20,12,.7); }"
  ].join("\n");

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap";
  document.head.appendChild(font);

  function doneAlready() {
    try { return localStorage.getItem(DONE_KEY) === "1" || sessionStorage.getItem(SEEN_KEY) === "1"; }
    catch (e) { return false; }
  }
  function markSeen() {
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch (e) {}
  }
  function markDone() {
    try { localStorage.setItem(DONE_KEY, "1"); sessionStorage.setItem(SEEN_KEY, "1"); } catch (e) {}
  }

  function schedule() {
    if (doneAlready()) return;
    var showAt = Date.now() + MIN_DELAY;
    try {
      var saved = Number(sessionStorage.getItem(SHOW_AT_KEY) || 0);
      if (saved) showAt = saved;
      else {
        var delay = MIN_DELAY + Math.floor(Math.random() * (MAX_DELAY - MIN_DELAY));
        showAt = Date.now() + delay;
        sessionStorage.setItem(SHOW_AT_KEY, String(showAt));
      }
    } catch (e) {}
    setTimeout(function () {
      markSeen();
      open();
    }, Math.max(0, showAt - Date.now()));
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function credit() {
    var link = el("a", "st-credit");
    link.href = SKYTECH_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.appendChild(el("small", "", "Site developed by"));
    var img = el("img");
    img.src = LOGO;
    img.alt = "Skytech Ghana";
    link.appendChild(img);
    return link;
  }

  function gold(label, onClick) {
    var button = el("button", "st-gold", label);
    button.type = "button";
    button.addEventListener("click", onClick);
    return button;
  }

  function choices(list, current, onPick) {
    var wrap = el("div", list === OFFERS ? "st-pair" : "");
    list.forEach(function (choice) {
      var button = el("button", "st-choice" + (choice === current ? " is-on" : ""));
      button.type = "button";
      button.appendChild(el("span", "", choice));
      if (list !== OFFERS) button.appendChild(el("span", "st-dot"));
      button.addEventListener("click", function () { onPick(choice); });
      wrap.appendChild(button);
    });
    return wrap;
  }

  function paint() {
    root.innerHTML = "";
    var shade = el("div", "st-survey-shade");
    var card = el("div", "st-survey-card");
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "true");
    var bar = el("div", "st-survey-bar");
    var fill = el("span");
    fill.style.width = (step === "done" ? 100 : ((step + 1) / 5) * 100) + "%";
    bar.appendChild(fill);
    var body = el("div", "st-survey-body");
    body.appendChild(el("p", "st-kicker", step === "done" ? "Survey received" : step === 0 ? "Quick survey" : "0" + step + "  /  04"));

    if (step === "done") {
      body.appendChild(el("p", "st-kicker", "Quick survey"));
      body.appendChild(el("h2", "", "Thank you."));
      body.appendChild(el("p", "st-thanks", "This survey is conducted by the developer, Skytech Ghana, to ensure optimal website performance and prompt client satisfaction."));
      body.appendChild(credit());
    } else if (step === 0) {
      body.appendChild(el("p", "st-lead", "We're conducting a quick survey to improve your experience on this site."));
      body.appendChild(gold("Start survey", function () { step = 1; paint(); }));
      body.appendChild(el("p", "st-seconds", "This survey only takes a few seconds."));
      body.appendChild(credit());
    } else {
      body.appendChild(el("h2", "", QUESTIONS[step - 1]));
      body.appendChild(el("p", "st-note", NOTES[step - 1]));
      if (step === 1) {
        body.appendChild(choices(EXPERIENCES, experience, function (choice) {
          experience = choice;
          setTimeout(function () { step = 2; paint(); }, 180);
        }));
      }
      if (step === 2) {
        body.appendChild(choices(OFFERS, offer, function (choice) {
          offer = choice;
          setTimeout(function () { step = 3; paint(); }, 180);
        }));
      }
      if (step === 3) {
        var area = el("textarea", "st-field");
        area.maxLength = 1000;
        area.placeholder = "For example, make the next step easier to find";
        area.value = improvement;
        area.addEventListener("input", function () { improvement = area.value; });
        body.appendChild(area);
        body.appendChild(gold("Continue", function () { step = 4; paint(); }));
      }
      if (step === 4) {
        var input = el("input", "st-field");
        input.type = "email";
        input.required = true;
        input.placeholder = "you@email.com";
        input.autocomplete = "email";
        var error = el("p", "st-error");
        body.appendChild(input);
        body.appendChild(error);
        var send = gold("Send my answers", function () {
          if (!input.value || input.value.indexOf("@") < 1) {
            error.textContent = "Enter a valid email address.";
            return;
          }
          send.disabled = true;
          send.textContent = "Sending";
          var payload = {
            site: SITE_NAME,
            page_url: location.href,
            email: input.value.trim(),
            experience: experience,
            offer_clear: offer,
            improvement: improvement
          };
          fetch(CRM_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          }).catch(function () {}).then(function () {
            markDone();
            step = "done";
            paint();
          });
        });
        body.appendChild(send);
      }
      body.appendChild(credit());
      if (step > 1) {
        var back = gold("", function () {});
        back.className = "st-back";
        back.textContent = "Back";
        back.onclick = function () { step = Math.max(0, step - 1); paint(); };
        body.appendChild(back);
      }
    }

    card.appendChild(bar);
    card.appendChild(body);
    root.appendChild(shade);
    root.appendChild(card);
    document.body.style.overflow = "hidden";
  }

  function open() {
    if (root) return;
    root = el("div", "st-survey");
    document.body.appendChild(root);
    paint();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule);
  else schedule();
})();
