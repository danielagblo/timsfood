(function () {
  var SITE_NAME = 'Tims Foods';
  var LOGO = 'assets/skytech.png';
  var SKYTECH_URL = 'https://skytechghana.com';
  var CRM_URL = 'https://crm.skytechghana.com/api/v1/public/feedback';
  var SEEN_KEY = 'tims-survey-seen';
  var DONE_KEY = 'tims-survey-done';
  var SHOW_AT_KEY = 'tims-survey-show-at';
  var REMIND_KEY = 'tims-survey-remind';
  var MIN_DELAY = 8000;
  var MAX_DELAY = 45000;

  if (document.getElementById('skytech-survey-style')) return;
  var style = document.createElement('style');
  style.id = 'skytech-survey-style';
  style.textContent = [
    '.st-survey, .st-survey * { box-sizing: border-box; }',
    '.st-survey { position: fixed; inset: 0; z-index: 99999; display: flex; align-items: center; justify-content: center; padding: 16px; color: var(--st-ink, #1a1a1a); }',
    '.st-survey-shade { position: absolute; inset: 0; background: var(--st-shade, rgba(0,0,0,.55)); backdrop-filter: blur(2px); }',
    '.st-survey-card { position: relative; width: min(100%, 26rem); max-height: min(92vh, 40rem); overflow: auto; background: var(--st-card, #fff); border-radius: 8px; box-shadow: 0 24px 80px rgba(0,0,0,.22); }',
    '.st-survey-bar { height: 3px; background: var(--st-line, #e6e6e6); }',
    '.st-survey-bar > span { display: block; height: 3px; background: var(--st-accent, #333); transition: width .5s ease; }',
    '.st-survey-body { padding: 24px 24px 28px; }',
    '.st-kicker { margin: 0; font-size: 10px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: var(--st-accent, #333); }',
    '.st-survey h2 { margin: 20px 0 0; font-size: 1.35rem; font-weight: 600; line-height: 1.35; color: var(--st-ink, #1a1a1a); }',
    '.st-note { margin: 12px 0 0; font-size: 14px; line-height: 1.5; color: var(--st-muted, #555); }',
    '.st-lead { margin: 8px auto 0; max-width: 18rem; text-align: center; font-size: 14px; line-height: 1.5; color: var(--st-muted, #555); }',
    '.st-choice, .st-gold, .st-back, .st-skip, .st-close { font-family: inherit; cursor: pointer; border: 0; }',
    '.st-choice { width: 100%; text-align: left; border: 1px solid var(--st-line, #e6e6e6); background: var(--st-soft, #f6f6f6); border-radius: 4px; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; margin-top: 8px; font-size: 14px; font-weight: 500; }',
    '.st-choice.is-on { border-color: var(--st-accent, #333); background: var(--st-card, #fff); }',
    '.st-dot { width: 8px; height: 8px; border-radius: 99px; background: var(--st-line, #ccc); }',
    '.st-choice.is-on .st-dot { background: var(--st-accent, #333); }',
    '.st-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 20px; }',
    '.st-pair .st-choice { justify-content: center; padding: 24px 16px; margin: 0; }',
    '.st-field, .st-gold { width: 100%; border-radius: 4px; }',
    '.st-field { margin-top: 20px; border: 1px solid var(--st-line, #e6e6e6); background: var(--st-card, #fff); color: var(--st-ink, #1a1a1a); padding: 14px 16px; font: inherit; font-size: 14px; outline: none; }',
    '.st-field:focus { border-color: var(--st-accent, #333); }',
    'textarea.st-field { min-height: 110px; resize: none; }',
    '.st-gold { margin-top: 16px; background: var(--st-accent, #333); color: var(--st-on-accent, #fff); border-radius: 4px; padding: 14px 16px; font-size: 12px; font-weight: 650; letter-spacing: .045em; text-transform: uppercase; }',
    '.st-gold:hover { background: var(--st-accent-hover, #222); }',
    '.st-seconds { margin: 12px 0 0; text-align: center; font-size: 12px; color: var(--st-muted, #666); }',
    '.st-credit { margin-top: 20px; padding-top: 12px; border-top: 1px solid var(--st-line, #e6e6e6); text-align: center; text-decoration: none; color: var(--st-muted, #555); display: flex; flex-direction: column; align-items: center; justify-content: center; }',
    '.st-credit small { display: block; width: 100%; font-size: 8px; letter-spacing: .16em; text-transform: uppercase; text-align: center; }',
    '.st-credit img { display: block; height: 26px; width: auto; max-width: 140px; margin: 6px auto 0; }',
    '.st-back { display: block; margin-top: 16px; background: none; padding: 0; font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--st-muted, #666); }',
    '.st-skip { display: block; width: 100%; margin-top: 14px; background: none; border: 0; appearance: none; padding: 0; text-align: center; font-family: inherit; font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--st-muted, #666); cursor: pointer; }',
    '.st-close { position: absolute; top: 12px; right: 12px; z-index: 2; width: 28px; height: 28px; border: 0; border-radius: 99px; background: transparent; color: var(--st-muted, #666); font: inherit; font-size: 20px; line-height: 1; cursor: pointer; }',
    '.st-close:hover { color: var(--st-ink, #1a1a1a); }',
    '.st-error { margin: 12px 0 0; font-size: 12px; color: var(--st-accent, #333); }',
    '.st-done { text-align: center; }',
    '.st-done h2 { text-align: center; }',
    '.st-thanks { margin: 12px auto 0; max-width: 18rem; text-align: center; font-size: 14px; line-height: 1.5; color: var(--st-muted, #555); }'
  ].join('\n');
  document.head.appendChild(style);

  var QUESTIONS = [
    'What is the user experience like?',
    'How fast was the loading speed?',
    'What could we do better?'
  ];
  var NOTES = [
    'This helps us improve your experience on this site.',
    'This is about how quickly the site opened.',
    'One suggestion is plenty. You can skip this.'
  ];
  var EXPERIENCES = ['Easy to use', 'Mostly fine', 'Difficult'];
  var OFFERS = ['Very fast', 'Fast', 'Slow'];

  var step = 0;
  var experience = '';
  var offer = '';
  var improvement = '';
  var root = null;

  function doneAlready() {
    try { return localStorage.getItem(DONE_KEY) === '1' || sessionStorage.getItem(SEEN_KEY) === '1'; }
    catch (e) { return false; }
  }
  function markSeen() {
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch (e) {}
  }
  function markDone() {
    try { localStorage.setItem(DONE_KEY, '1'); sessionStorage.setItem(SEEN_KEY, '1'); } catch (e) {}
  }

  function schedule() {
    if (location.pathname.indexOf('/admin') === 0) return;
    if (doneAlready()) return;
    try {
      if (localStorage.getItem(REMIND_KEY) === '1') localStorage.removeItem(REMIND_KEY);
    } catch (e) {}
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
      if (location.pathname.indexOf('/admin') === 0) return;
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
    var link = el('a', 'st-credit');
    link.href = SKYTECH_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.appendChild(el('small', '', 'Site developed by'));
    var img = el('img');
    img.src = LOGO;
    img.alt = 'Skytech Ghana';
    link.appendChild(img);
    return link;
  }

  function gold(label, onClick) {
    var button = el('button', 'st-gold', label);
    button.type = 'button';
    button.addEventListener('click', onClick);
    return button;
  }

  function choices(list, current, onPick) {
    var wrap = el('div', '');
    list.forEach(function (choice) {
      var button = el('button', 'st-choice' + (choice === current ? ' is-on' : ''));
      button.type = 'button';
      button.appendChild(el('span', '', choice));
      button.appendChild(el('span', 'st-dot'));
      button.addEventListener('click', function () { onPick(choice); });
      wrap.appendChild(button);
    });
    return wrap;
  }

  function paint() {
    root.innerHTML = '';
    var shade = el('div', 'st-survey-shade');
    var card = el('div', 'st-survey-card');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    var close = el('button', 'st-close', '\u00d7');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.addEventListener('click', function () {
      markSeen();
      closeSurvey();
    });
    card.appendChild(close);
    var bar = el('div', 'st-survey-bar');
    var fill = el('span');
    fill.style.width = (step === 'done' ? 100 : ((step + 1) / 4) * 100) + '%';
    bar.appendChild(fill);
    var body = el('div', 'st-survey-body');
    body.appendChild(el('p', 'st-kicker', step === 'done' ? 'Survey received' : step === 0 ? 'Quick survey' : '0' + step + '  /  03'));

    if (step === 'done') {
      body.classList.add('st-done');
      body.appendChild(el('h2', '', 'Thank you.'));
      body.appendChild(el('p', 'st-thanks', 'Your answers help us make this site clearer and easier to use.'));
      body.appendChild(gold('Close', closeSurvey));
      body.appendChild(credit());
    } else if (step === 0) {
      var lead = el('p', 'st-lead', "We're conducting a quick survey to improve your experience on this site.");
      body.appendChild(lead);
      body.appendChild(el('p', 'st-seconds', 'This survey only takes a few seconds.'));
      body.appendChild(gold('Start survey', function () { step = 1; paint(); }));
      body.appendChild(remindButton());
      body.appendChild(credit());
    } else {
      body.appendChild(el('h2', '', QUESTIONS[step - 1]));
      body.appendChild(el('p', 'st-note', NOTES[step - 1]));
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
        var area = el('textarea', 'st-field');
        area.maxLength = 1000;
        area.placeholder = 'For example, make key details easier to find';
        area.value = improvement;
        area.addEventListener('input', function () { improvement = area.value; });
        body.appendChild(area);
        var send = gold('Send my answers', submitAnswers);
        body.appendChild(send);
      }
      body.appendChild(credit());
      if (step > 1) {
        body.appendChild(gold('', function () {}));
        var back = body.lastChild;
        back.className = 'st-back';
        back.textContent = 'Back';
        back.onclick = function () { step = Math.max(0, step - 1); paint(); };
      }
    }

    card.appendChild(bar);
    card.appendChild(body);
    root.appendChild(shade);
    root.appendChild(card);
    document.body.style.overflow = 'hidden';
  }

  function rgbOf(input) {
    if (!input) return null;
    var value = String(input).trim();
    var match = value.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i);
    if (match) return { r: +match[1], g: +match[2], b: +match[3], a: match[4] === undefined ? 1 : +match[4] };
    var hex = value;
    if (hex.charAt(0) === '#' && hex.length === 4) hex = '#' + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2) + hex.charAt(3) + hex.charAt(3);
    if (hex.charAt(0) === '#' && hex.length === 7) return { r: parseInt(hex.slice(1, 3), 16), g: parseInt(hex.slice(3, 5), 16), b: parseInt(hex.slice(5, 7), 16), a: 1 };
    return null;
  }
  function lum(c) { return (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255; }
  function sat(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    if (max === min) return 0;
    var light = (max + min) / 2;
    return (max - min) / (light > 0.5 ? (2 - max - min) : (max + min));
  }
  function toHex(c) {
    function part(n) { var s = Math.max(0, Math.min(255, Math.round(n))).toString(16); return s.length === 1 ? '0' + s : s; }
    return '#' + part(c.r) + part(c.g) + part(c.b);
  }
  function mix(c, toward, amount) {
    return { r: c.r + (toward.r - c.r) * amount, g: c.g + (toward.g - c.g) * amount, b: c.b + (toward.b - c.b) * amount, a: 1 };
  }
  function adoptColors(node) {
    var counts = {};
    var best = null;
    function add(color, weight) {
      var c = rgbOf(color);
      if (!c || c.a < 0.55 || sat(c) < 0.28 || lum(c) < 0.05 || lum(c) > 0.9) return;
      var key = Math.round(c.r / 10) + ',' + Math.round(c.g / 10) + ',' + Math.round(c.b / 10);
      if (!counts[key]) counts[key] = { c: c, n: 0 };
      counts[key].n += weight;
      if (!best || counts[key].n > best.n) best = counts[key];
    }
    var found = document.querySelectorAll('a, button, [role="button"], header, nav, footer');
    for (var i = 0; i < found.length && i < 300; i++) {
      if (node.contains(found[i])) continue;
      var view = getComputedStyle(found[i]);
      var tag = found[i].tagName;
      var classes = String(found[i].className || '');
      var strong = tag === 'BUTTON' || /button|btn|cta|action/i.test(classes);
      var bg = rgbOf(view.backgroundColor);
      if (bg && bg.a > 0.55) add(view.backgroundColor, strong ? 6 : 2);
      else if (strong) add(view.color, 4);
      if (tag === 'A') add(view.color, 1);
    }
    ['--accent', '--primary', '--brand', '--action', '--color-primary', '--theme-color'].forEach(function (name) {
      add(getComputedStyle(document.documentElement).getPropertyValue(name), 3);
    });
    var theme = document.querySelector('meta[name="theme-color"]');
    if (theme) add(theme.getAttribute('content'), 2);
    var accent = best ? best.c : { r: 32, g: 32, b: 32, a: 1 };
    var hover = mix(accent, { r: 0, g: 0, b: 0 }, lum(accent) > 0.72 ? 0.24 : 0.16);
    var bodyStyle = getComputedStyle(document.body);
    var ink = rgbOf(bodyStyle.color) || { r: 26, g: 26, b: 26, a: 1 };
    if (lum(ink) > 0.65) ink = { r: 22, g: 24, b: 32, a: 1 };
    var dark = null;
    var shells = document.querySelectorAll('header, footer, body');
    for (var s = 0; s < shells.length; s++) {
      var shell = rgbOf(getComputedStyle(shells[s]).backgroundColor);
      if (!shell || shell.a < 0.5) continue;
      if (!dark || lum(shell) < lum(dark)) dark = shell;
    }
    var shade = dark && lum(dark) < 0.4
      ? 'rgba(' + Math.round(dark.r) + ',' + Math.round(dark.g) + ',' + Math.round(dark.b) + ',.62)'
      : 'rgba(0,0,0,.55)';
    node.style.setProperty('--st-accent', toHex(accent));
    node.style.setProperty('--st-accent-hover', toHex(hover));
    node.style.setProperty('--st-on-accent', lum(accent) > 0.72 ? toHex(ink) : '#ffffff');
    node.style.setProperty('--st-ink', toHex(ink));
    node.style.setProperty('--st-muted', toHex(mix(ink, { r: 255, g: 255, b: 255 }, 0.38)));
    node.style.setProperty('--st-line', toHex(mix(ink, { r: 255, g: 255, b: 255 }, 0.82)));
    node.style.setProperty('--st-soft', toHex(mix(ink, { r: 255, g: 255, b: 255 }, 0.94)));
    node.style.setProperty('--st-card', '#ffffff');
    node.style.setProperty('--st-shade', shade);
    if (bodyStyle.fontFamily) node.style.fontFamily = bodyStyle.fontFamily;
  }

  function remindButton() {
    var button = el('button', 'st-skip', 'Remind me later');
    button.type = 'button';
    button.addEventListener('click', remindLater);
    return button;
  }

  function remindLater() {
    step = 0;
    experience = '';
    offer = '';
    improvement = '';
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
      sessionStorage.removeItem(SHOW_AT_KEY);
      localStorage.setItem(REMIND_KEY, '1');
    } catch (e) {}
    closeSurvey();
  }

  function submitAnswers() {
    var send = this;
    if (send && send.disabled !== undefined) {
      send.disabled = true;
      send.textContent = 'Sending';
    }
    var payload = {
      site: SITE_NAME,
      page_url: location.href,
      experience: experience,
      offer_clear: offer,
      improvement: improvement
    };
    fetch(CRM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(function () {}).then(function () {
      markDone();
      step = 'done';
      paint();
    });
  }

  function closeSurvey() {
    if (root && root.parentNode) root.parentNode.removeChild(root);
    root = null;
    document.body.style.overflow = '';
  }

  function open() {
    if (root) return;
    root = el('div', 'st-survey');
    document.body.appendChild(root);
    adoptColors(root);
    paint();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
})();
