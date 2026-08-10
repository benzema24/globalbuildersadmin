/* Generated from ../globalbuilders/index.html. Run npm run import:legacy to refresh. */
(function(){var caps=["Passenger Terminal — Aerial View", "Cargo & Logistics Facilities", "Administration Building", "Aviation Training Centre", "Cargo Terminal", "Terminal at Dusk — Airside View", "Police Building"];var cur=0;window.biaGo=function(v,rel){var ths=document.querySelectorAll("#biaGal .bia-th");if(!ths.length)return;var n=rel?(cur+v+ths.length)%ths.length:v;if(n===cur&&!rel)return;cur=n;var main=document.getElementById("biaMain"),cap=document.getElementById("biaCap"),cnt=document.getElementById("biaCount");var src=ths[n].querySelector("img").src;main.style.opacity=0;setTimeout(function(){main.src=src;main.alt=caps[n];cap.textContent=caps[n];main.style.opacity=1;},200);cnt.textContent=("0"+(n+1)).slice(-2)+" / 0"+ths.length;ths.forEach(function(t,i){t.classList.toggle("on",i===n)});};})();

(function(){var caps=["Conference Centre — Aerial View", "Exterior — Main Approach", "Entrance Hall", "Great Congress Hall", "Banquet Hall", "VVIP & Presidential Areas", "Auditorium & Meeting Facilities"];var cur=0;window.sicGo=function(v,rel){var ths=document.querySelectorAll("#sicGal .bia-th");if(!ths.length)return;var n=rel?(cur+v+ths.length)%ths.length:v;if(n===cur&&!rel)return;cur=n;var main=document.getElementById("sicMain"),cap=document.getElementById("sicCap"),cnt=document.getElementById("sicCount");var src=ths[n].querySelector("img").src;main.style.opacity=0;setTimeout(function(){main.src=src;main.alt=caps[n];cap.textContent=caps[n];main.style.opacity=1;},200);cnt.textContent=("0"+(n+1)).slice(-2)+" / 0"+ths.length;ths.forEach(function(t,i){t.classList.toggle("on",i===n)});};})();

(function(){var caps=["Asphalt Paving Operations", "Structures & Corridor Works", "Interchange & Bridge Works", "Corridor Overview — Aerial", "Dual Carriageway Paving"];var cur=0;window.ssrGo=function(v,rel){var ths=document.querySelectorAll("#ssrGal .bia-th");if(!ths.length)return;var n=rel?(cur+v+ths.length)%ths.length:v;if(n===cur&&!rel)return;cur=n;var main=document.getElementById("ssrMain"),cap=document.getElementById("ssrCap"),cnt=document.getElementById("ssrCount");var src=ths[n].querySelector("img").src;main.style.opacity=0;setTimeout(function(){main.src=src;main.alt=caps[n];cap.textContent=caps[n];main.style.opacity=1;},200);cnt.textContent=("0"+(n+1)).slice(-2)+" / 0"+ths.length;ths.forEach(function(t,i){t.classList.toggle("on",i===n)});};})();

(function(){var caps=["Bosaso Airport Hotel \u2014 Evening View","Bosaso Airport Hotel \u2014 Daytime View","Project Film"];var cur=0;window.somGo=function(v,rel){ var ths=document.querySelectorAll("#somGal .bia-th"); if(!ths.length) return; var n=rel?(cur+v+ths.length)%ths.length:v; if(n===cur&&!rel) return; cur=n; var img=document.getElementById("somMain"),vid=document.getElementById("somVideo"),     btn=document.getElementById("somPlay"),cap=document.getElementById("somCap"),     cnt=document.getElementById("somCount"),stage=document.getElementById("somStage"),     shade=document.getElementById("somShade"); var isVid = ths[n].hasAttribute("data-vid"); cnt.textContent=("0"+(n+1)).slice(-2)+" / 0"+ths.length; ths.forEach(function(t,i){t.classList.toggle("on",i===n)}); if(isVid){   img.style.display="none"; vid.style.display="block"; btn.style.display="none";   stage.style.aspectRatio="16/9"; shade.style.display="none"; cap.style.display="none";   var sb=document.getElementById("somSound"); if(sb) sb.style.display="flex";   vid.muted=true;   var pr=vid.play();   if(pr&&pr.catch){pr.catch(function(){btn.style.display="flex";});} } else {   vid.pause(); vid.style.display="none"; btn.style.display="none";   var sb2=document.getElementById("somSound"); if(sb2) sb2.style.display="none";   stage.style.aspectRatio="16/7.6"; shade.style.display="block"; cap.style.display="block";   img.style.display="block";   var src=ths[n].querySelector("img").src; img.style.opacity=0;   setTimeout(function(){img.src=src;img.alt=caps[n];cap.textContent=caps[n];img.style.opacity=1;},200); }};var b=document.getElementById("somPlay"),v=document.getElementById("somVideo");if(b&&v){ b.addEventListener("mouseenter",function(){b.style.transform="scale(1.08)";b.style.background="#E8B563";}); b.addEventListener("mouseleave",function(){b.style.transform="scale(1)";b.style.background="rgba(255,255,255,.93)";}); b.addEventListener("click",function(){b.style.display="none";v.muted=true;v.play();});var sb=document.getElementById("somSound");if(sb){sb.addEventListener("click",function(){v.muted=!v.muted;sb.style.background=v.muted?"rgba(14,27,42,.62)":"#E8B563";sb.setAttribute("aria-label",v.muted?"Unmute video":"Mute video");});}v.addEventListener("error",function(){b.style.display="none";var w=document.getElementById("somStage");if(w&&!document.getElementById("somErr")){var d=document.createElement("div");d.id="somErr";d.style.cssText="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:#fff;font-size:14px;line-height:1.5;background:rgba(14,27,42,.86);z-index:7";d.textContent="Video could not be played in this browser.";w.appendChild(d);}}); }})();


var GB_IMGS = {"elmAerial":"/legacy-assets/da5933be528d3cd2.jpg","som1":"/legacy-assets/ea9fe1523df69d58.jpg","som2":"/legacy-assets/9fe5c290bf8c9cb2.jpg","ssr1":"/legacy-assets/86e86f92f614b45d.jpg","ssr2":"/legacy-assets/fc4e4764470169ed.jpg","ssr3":"/legacy-assets/19088e8e6b6dbf67.jpg","ssr4":"/legacy-assets/4b81b3a57fb525a5.jpg","ssr5":"/legacy-assets/bb7fe8cd89b27b62.jpg","elm1":"/legacy-assets/c8e977a4c676620e.jpg","elm2":"/legacy-assets/08236e821a80120d.jpg","elm3":"/legacy-assets/0f34957b83e011cc.jpg","elm4":"/legacy-assets/91950c57b443b780.jpg","elm5":"/legacy-assets/dda112af56520897.jpg","elm6":"/legacy-assets/522d2d4243dd7189.jpg","elm7":"/legacy-assets/f6a9ba36a00756cc.jpg","sic1":"/legacy-assets/f31eb03fa06c70a8.jpg","sic2":"/legacy-assets/8e8279119928bdbe.jpg","sic3":"/legacy-assets/489ea652929ed0a1.jpg","sic4":"/legacy-assets/c70f9a0f2006d341.jpg","sic5":"/legacy-assets/da136f05e9e8b2a0.jpg","sic6":"/legacy-assets/2d4c754ecef722fd.jpg","sic7":"/legacy-assets/12c22ce2df5f363b.jpg","bia1":"/legacy-assets/c8d74e71b71ce613.jpg","bia2":"/legacy-assets/e71078c90b60f620.jpg","bia3":"/legacy-assets/31a5a846b633f6ec.jpg","bia4":"/legacy-assets/4acf05da3a1d1b3a.jpg","bia5":"/legacy-assets/3deedaf9ab6eac25.jpg","bia6":"/legacy-assets/613a1048a0952b65.jpg","bia7":"/legacy-assets/177fef405ee90454.jpg","hero":"/legacy-assets/cc231e470669555d.jpg","boardroom":"/legacy-assets/ecc2f24980abe8b0.jpg","engineers":"/legacy-assets/f61b533e39a93e8b.jpg","terminal":"/legacy-assets/0dd1eac81765a3b9.jpg","control":"/legacy-assets/326a88a3e7d5b59d.jpg","port":"/legacy-assets/13ce2f53ba185c17.jpg","highway":"/legacy-assets/f7d3ffa637e93b1d.jpg","pde":"/legacy-assets/ff08aba9762c9171.jpg","bim":"/legacy-assets/84aac606aee6edf2.jpg","fleet":"/legacy-assets/41439f103cb0dc81.jpg","zayed":"/legacy-assets/9cfa0efaac25df92.jpg","nouakchott":"/legacy-assets/391b5f6bc9a24428.jpg","astana":"/legacy-assets/16e9c6a1bb063ebb.jpg","workers":"/legacy-assets/592705ebebce08d5.jpg"};
(function () {
  /* ============================================================
     EMAIL NOTIFICATIONS — form submissions are sent to this inbox
     via FormSubmit (https://formsubmit.co — free, no account).
     >>> REPLACE the address below with your real email. <<<
     The FIRST submission triggers a one-time activation email to
     that inbox — click "Activate" once and all future requests
     arrive automatically (with Reply-To set to the requester).
     ============================================================ */
  var GB_NOTIFY_EMAIL = 'info@globalbuilders.ae';

  function gbNotify(subject, fields, replyTo) {
    try {
      if (!GB_NOTIFY_EMAIL || GB_NOTIFY_EMAIL.indexOf('example.com') !== -1) return;
      var payload = { _subject: subject, _template: 'box', _captcha: 'false' };
      if (replyTo) payload._replyto = replyTo;
      Object.keys(fields).forEach(function (k) { payload[k] = fields[k]; });
      fetch('https://formsubmit.co/ajax/' + encodeURIComponent(GB_NOTIFY_EMAIL), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) { return r.json(); })
        .then(function (d) { console.log('[GB] email notification response:', d); })
        .catch(function (err) { console.warn('[GB] email notification failed (visitor flow unaffected):', err); });
    } catch (err) { /* no-op */ }
  }

  /* hydrate photos from the single-copy asset map */
  document.querySelectorAll('[data-gbimg]').forEach(function (el) {
    var k = el.getAttribute('data-gbimg');
    if (GB_IMGS[k]) el.src = GB_IMGS[k];
  });

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TITLES = {"index":"Global Builders — International Infrastructure & EPC Contractor","about":"About — Global Builders","sectors":"Sectors — Global Builders","projects":"Projects — Global Builders","capabilities":"Capabilities — Global Builders","digital":"Digital & BIM — Global Builders","hse":"HSE & Sustainability — Global Builders","contact":"Contact — Global Builders"};

  /* ============ ROUTER ============ */
  var pages = {};
  document.querySelectorAll('.gb-page').forEach(function (p) { pages[p.getAttribute('data-page')] = p; });

  function setActiveNav(name) {
    document.querySelectorAll('.gb-links a, .gb-mobile a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      a.classList.toggle('active', href.indexOf(name + '.html') === 0);
    });
  }

  function route(name, anchor, push) {
    if (!pages[name]) name = 'index';
    Object.keys(pages).forEach(function (k) { pages[k].classList.toggle('on', k === name); });
    document.title = TITLES[name] || TITLES.index;
    setActiveNav(name);
    if (push !== false) {
      var h = '#/' + name + (anchor ? '/' + anchor : '');
      if (location.hash !== h) history.pushState(null, '', h);
    }
    if (anchor) {
      requestAnimationFrame(function () {
        var t = document.getElementById(anchor);
        if (t) t.scrollIntoView(reduced ? {} : { behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function parseHash() {
    var m = (location.hash || '').match(/^#\/([a-z]+)(?:\/([a-z-]+))?/);
    return m ? { name: m[1], anchor: m[2] } : { name: 'index' };
  }

  window.addEventListener('popstate', function () {
    /* ignore bare in-page anchors (#aviation etc.) — only handle #/page routes */
    if (location.hash && !/^#\//.test(location.hash)) return;
    var r = parseHash();
    route(r.name, r.anchor, false);
  });

  /* intercept internal .html links */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var m = href.match(/^([a-z]+)\.html(?:#([a-z-]+))?$/);
    if (!m) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setMenu(false);
    route(m[1] === 'index' ? 'index' : m[1], m[2]);
  });

  /* ============ HEADER / PROGRESS / TOP ============ */
  var header = document.getElementById('gbHeader');
  var progress = document.getElementById('gbProgress');
  var topBtn = document.getElementById('gbTop');
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
    if (topBtn) topBtn.classList.toggle('show', y > 600);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  if (topBtn) topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });

  /* ============ MOBILE MENU ============ */
  var burger = document.getElementById('gbBurger'),
      closeBtn = document.getElementById('gbClose'),
      mobile = document.getElementById('gbMobile'),
      scrim = document.getElementById('gbScrim');
  function setMenu(open) {
    if (!mobile) return;
    mobile.classList.toggle('open', open);
    mobile.setAttribute('aria-hidden', String(!open));
    if (scrim) scrim.style.display = open ? 'block' : 'none';
  }
  if (burger) burger.addEventListener('click', function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
  if (scrim) scrim.addEventListener('click', function () { setMenu(false); });

  /* ============ REVEAL ============ */
  var rv = document.querySelectorAll('.gb-rv');
  if (!('IntersectionObserver' in window) || reduced) {
    rv.forEach(function (el) { el.classList.add('in'); });
  } else {
    var ob = new IntersectionObserver(function (entries) {
      var i = 0;
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          if (!e.target.style.transitionDelay) e.target.style.transitionDelay = (i++ * 70) + 'ms';
          e.target.classList.add('in');
          ob.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (el) { ob.observe(el); });
  }

  /* ============ COUNTERS ============ */
  document.querySelectorAll('.gb-count').forEach(function (el) {
    var to = parseInt(el.getAttribute('data-to'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduced || !('IntersectionObserver' in window)) { el.textContent = to + suffix; return; }
    var cob = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      cob.disconnect();
      var t0 = performance.now(), dur = 1400;
      (function tick(t) {
        var p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }, { threshold: 0.5 });
    cob.observe(el);
  });

  /* ============ ACCORDIONS ============ */
  document.querySelectorAll('.gb-acc').forEach(function (acc) {
    var head = acc.querySelector('.gb-acc-h');
    var body = acc.querySelector('.gb-acc-b');
    if (!head || !body) return;
    if (acc.classList.contains('open')) body.style.maxHeight = 'none';
    head.addEventListener('click', function () {
      var open = acc.classList.toggle('open');
      head.setAttribute('aria-expanded', String(open));
      if (open) {
        body.style.maxHeight = body.scrollHeight + 'px';
      } else {
        if (body.style.maxHeight === 'none') body.style.maxHeight = body.scrollHeight + 'px';
        requestAnimationFrame(function () { body.style.maxHeight = '0px'; });
      }
    });
  });

  /* ============ DELIVERY FRAMEWORK (auto-cycling) ============ */
  var frameWrap = document.getElementById('gbFrame');
  var fitems = document.querySelectorAll('.gb-fitem[data-frame]');
  var fdetails = document.querySelectorAll('[data-fdetail]');
  function selectFrame(i) {
    fitems.forEach(function (f) {
      var on = f.getAttribute('data-frame') == i;
      f.classList.toggle('on', on);
      f.setAttribute('aria-expanded', String(on));
      if (on) {
        var bar = f.querySelector('.gb-fprog i');
        if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
      }
    });
    fdetails.forEach(function (d) {
      var on = d.getAttribute('data-fdetail') == i;
      d.style.display = on ? '' : 'none';
      if (on) { d.style.animation = 'none'; void d.offsetWidth; d.style.animation = ''; }
    });
  }
  if (fitems.length) {
    var fIdx = 0, fTimer = null, fManual = false;
    function fPlay() {
      if (reduced || fManual) return;
      clearInterval(fTimer);
      fTimer = setInterval(function () {
        fIdx = (fIdx + 1) % fitems.length;
        selectFrame(fIdx);
      }, 5200);
    }
    fitems.forEach(function (item) {
      item.addEventListener('click', function () {
        fManual = true;
        clearInterval(fTimer);
        if (frameWrap) frameWrap.classList.add('manual');
        fIdx = parseInt(item.getAttribute('data-frame'), 10);
        selectFrame(fIdx);
      });
    });
    if (frameWrap) {
      frameWrap.addEventListener('mouseenter', function () { clearInterval(fTimer); frameWrap.classList.add('paused'); });
      frameWrap.addEventListener('mouseleave', function () { frameWrap.classList.remove('paused'); fPlay(); });
    }
    fPlay();
  }

  /* ============ LIFECYCLE / PROGRAMME EXPLORERS (multi-instance) ============ */
  document.querySelectorAll('.gb-lifex').forEach(function (lifeWrap) {
    var lifeNodes = lifeWrap.querySelectorAll('.gb-lifex-step[data-life]');
    var lifePanels = lifeWrap.querySelectorAll('[data-lifedetail]');
    var lifeImgs = lifeWrap.querySelectorAll('[data-lifeimg]');
    var lifeFill = lifeWrap.querySelector('.gb-lifex-rail i');
    var lifeIdx = lifeWrap.querySelector('.idx');
    var lIdx = 0, lTimer = null, lManual = false;
    var total = lifeNodes.length;

    function selectLife(i) {
      lIdx = i;
      lifeNodes.forEach(function (n, j) {
        n.classList.toggle('on', j === i);
        n.classList.toggle('done', j < i);
        n.setAttribute('aria-pressed', String(j === i));
        if (j === i) {
          var ring = n.querySelector('.pr');
          if (ring) { ring.style.animation = 'none'; void ring.getBoundingClientRect(); ring.style.animation = ''; }
        }
      });
      lifePanels.forEach(function (p, j) {
        var on = j === i;
        p.classList.toggle('on', on);
        if (on) {
          p.querySelectorAll('.gb-ic,h3,p,.dels li,.gb-lifex-next').forEach(function (el) {
            el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
          });
        }
      });
      lifeImgs.forEach(function (im, j) { im.classList.toggle('on', j === i); });
      if (lifeFill) lifeFill.style.height = (i / (total - 1) * 100).toFixed(1) + '%';
      if (lifeIdx) lifeIdx.textContent = '0' + (i + 1) + ' \u2014 0' + total;
    }

    function lPlay() {
      if (reduced || lManual) return;
      clearInterval(lTimer);
      lTimer = setInterval(function () {
        var page = lifeWrap.closest('.gb-page');
        if (page && !page.classList.contains('on')) return;
        selectLife((lIdx + 1) % total);
      }, 5600);
    }
    function lStop() { lManual = true; clearInterval(lTimer); lifeWrap.classList.add('manual'); }

    lifeNodes.forEach(function (n, i) {
      n.addEventListener('click', function () { lStop(); selectLife(i); });
    });
    lifeWrap.addEventListener('click', function (e) {
      var next = e.target.closest ? e.target.closest('[data-lifenext]') : null;
      if (next) { lStop(); selectLife((lIdx + 1) % total); }
    });
    lifeWrap.addEventListener('mouseenter', function () { clearInterval(lTimer); lifeWrap.classList.add('paused'); });
    lifeWrap.addEventListener('mouseleave', function () { lifeWrap.classList.remove('paused'); lPlay(); });

    selectLife(0);
    lPlay();
  });

  /* ============ ENGINEERING FEATURE ACCORDIONS ============ */
  document.querySelectorAll('.gb-efeat[data-efeat]').forEach(function (feat) {
    function toggle() {
      document.querySelectorAll('.gb-efeat[data-efeat]').forEach(function (f) {
        var on = f === feat;
        f.classList.toggle('open', on);
        f.setAttribute('aria-expanded', String(on));
      });
    }
    feat.addEventListener('click', toggle);
    feat.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });

  /* ============ FLOW CHIPS (progressive light-up, all instances) ============ */
  document.querySelectorAll('.gb-flowchips').forEach(function (flow) {
    var chips = flow.querySelectorAll('[data-flow]');
    if (!chips.length) return;
    chips.forEach(function (chip, i) {
      chip.addEventListener('mouseenter', function () {
        chips.forEach(function (c, j) { c.classList.toggle('lit', j <= i); });
      });
    });
    flow.addEventListener('mouseleave', function () {
      chips.forEach(function (c) { c.classList.remove('lit'); });
    });
    if (!reduced) setInterval(function () {
      var page = flow.closest('.gb-page');
      if ((page && !page.classList.contains('on')) || flow.matches(':hover')) return;
      var k = 0;
      var walk = setInterval(function () {
        chips.forEach(function (c, j) { c.classList.toggle('lit', j === k); });
        k++;
        if (k > chips.length) { clearInterval(walk); chips.forEach(function (c) { c.classList.remove('lit'); }); }
      }, 380);
    }, 8000 + Math.random() * 3000);
  });

  /* ============ MINI TABS (.gb-cf — contracts, BIM phases, tech explorer) ============ */
  document.querySelectorAll('.gb-cf').forEach(function (cf) {
    var scope = cf.closest('[data-tabscope]') || cf.parentElement;
    var btns = cf.querySelectorAll('[data-cf]');
    var panels = scope.querySelectorAll('[data-cfp]');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var i = b.getAttribute('data-cf');
        btns.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)); });
        panels.forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-cfp') === i); });
      });
    });
  });

  /* ============ FLAGSHIP PHASES (auto-cycling) ============ */
  var phasesWrap = document.getElementById('gbPhases');
  if (phasesWrap) {
    var pSteps = phasesWrap.querySelectorAll('.gb-step[data-phase]');
    var pIdx = 0, pTimer = null, pManual = false;
    function selectPhase(i) {
      pIdx = i;
      pSteps.forEach(function (s, j) {
        var on = j === i;
        s.classList.toggle('on', on);
        s.classList.toggle('open', on);
        if (on) {
          var bar = s.querySelector('.gb-sprog i');
          if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
        }
      });
    }
    function pPlay() {
      if (reduced || pManual) return;
      clearInterval(pTimer);
      pTimer = setInterval(function () {
        if (!phasesWrap.closest('.gb-page').classList.contains('on')) return;
        selectPhase((pIdx + 1) % pSteps.length);
      }, 5400);
    }
    pSteps.forEach(function (s, i) {
      s.setAttribute('role', 'button');
      s.setAttribute('tabindex', '0');
      function act() { pManual = true; clearInterval(pTimer); phasesWrap.classList.add('manual'); selectPhase(i); }
      s.addEventListener('click', act);
      s.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); }
      });
    });
    phasesWrap.addEventListener('mouseenter', function () { clearInterval(pTimer); phasesWrap.classList.add('paused'); });
    phasesWrap.addEventListener('mouseleave', function () { phasesWrap.classList.remove('paused'); pPlay(); });
    selectPhase(0);
    pPlay();
  }

  /* ============ SCROLLSPY (sectors) ============ */
  var spyLinks = document.querySelectorAll('[data-spy]');
  if (spyLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    spyLinks.forEach(function (a) { map[a.getAttribute('data-spy')] = a; });
    var sob = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          spyLinks.forEach(function (a) { a.classList.remove('on'); });
          var link = map[e.target.id];
          if (link) link.classList.add('on');
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });
    Object.keys(map).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) sob.observe(sec);
    });
  }

  /* ============ CONTACT FORM ============ */
  var form = document.getElementById('gbForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('.gb-field[data-req]').forEach(function (field) {
        var input = field.querySelector('input,textarea');
        if (!input) return;
        var val = input.value.trim();
        var bad = !val;
        if (!bad && field.hasAttribute('data-email')) {
          bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
        }
        field.classList.toggle('err', bad);
        if (bad) ok = false;
      });
      if (ok) {
        var cf = {};
        form.querySelectorAll('input,textarea,select').forEach(function (el) {
          var lbl = el.closest('.gb-field');
          var name = lbl && lbl.querySelector('label') ? lbl.querySelector('label').textContent : (el.id || 'Field');
          if (el.value && el.value.trim()) cf[name] = el.value.trim();
        });
        var cfEmail = '';
        var emailInput = form.querySelector('.gb-field[data-email] input');
        if (emailInput) cfEmail = emailInput.value.trim();
        var cfWho = cf['Full name'] || cf.Name || 'New message';
        if (cf.Organization) cfWho += ' (' + cf.Organization + ')';
        gbNotify('Website Enquiry \u00b7 ' + cfWho, cf, cfEmail);
        document.getElementById('gbFormBody').style.display = 'none';
        document.getElementById('gbSuccess').classList.add('show');
      } else {
        var firstErr = form.querySelector('.gb-field.err input, .gb-field.err textarea');
        if (firstErr) firstErr.focus();
      }
    });
    form.querySelectorAll('input,textarea').forEach(function (inp) {
      inp.addEventListener('input', function () {
        inp.closest('.gb-field').classList.remove('err');
      });
    });
  }

  /* ============ INTERACTIVE LIVE DASHBOARD ============ */
  var dash = document.getElementById('gbDash');
  if (dash) {
    var kpis = dash.querySelectorAll('.gb-kpi');
    var note = document.getElementById('gbDashNote');
    var spark = document.getElementById('gbSpark');
    var sparkArea = document.getElementById('gbSparkArea');
    var SETS = [
      { vals: ['On Track', '+1.8%', 'Low', 98.4, 92], bars: [86, 62, 78, 98, 92] },
      { vals: ['On Track', '-0.6%', 'Low', 97.8, 88], bars: [90, 82, 82, 97, 88] },
      { vals: ['Watch', '+2.4%', 'Moderate', 98.9, 95], bars: [68, 54, 58, 99, 95] }
    ];
    var curSet = 0;

    function drawSpark() {
      if (!spark) return;
      var n = 24, pts = [], v = 30 + Math.random() * 25;
      for (var i = 0; i < n; i++) {
        v += (Math.random() - 0.46) * 9;
        v = Math.max(10, Math.min(72, v));
        pts.push((i / (n - 1) * 600).toFixed(1) + ',' + (80 - v).toFixed(1));
      }
      var line = pts.join(' ');
      spark.setAttribute('points', line);
      if (sparkArea) sparkArea.setAttribute('points', '0,84 ' + line + ' 600,84');
      if (!reduced && spark.getTotalLength) {
        var len = spark.getTotalLength();
        spark.style.transition = 'none';
        spark.style.strokeDasharray = len;
        spark.style.strokeDashoffset = len;
        void spark.getBoundingClientRect();
        spark.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(.22,.61,.36,1)';
        spark.style.strokeDashoffset = '0';
      }
    }
    function applySet(s) {
      var set = SETS[s];
      kpis.forEach(function (k, i) {
        var val = k.querySelector('.val'), bar = k.querySelector('.bar i');
        if (val) {
          if (i === 3) val.textContent = set.vals[3].toFixed(1);
          else if (i === 4) val.textContent = set.vals[4] + '%';
          else val.textContent = set.vals[i];
        }
        if (bar) bar.style.width = set.bars[i] + '%';
      });
      drawSpark();
    }
    dash.querySelectorAll('[data-dash]').forEach(function (b) {
      b.addEventListener('click', function () {
        curSet = parseInt(b.getAttribute('data-dash'), 10);
        dash.querySelectorAll('[data-dash]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)); });
        applySet(curSet);
      });
    });
    kpis.forEach(function (k) {
      k.addEventListener('click', function () {
        kpis.forEach(function (x) { x.classList.toggle('sel', x === k); });
        if (note) note.textContent = k.getAttribute('data-note') || '';
        drawSpark();
      });
    });
    if (!reduced) setInterval(function () {
      if (!dash.closest('.gb-page').classList.contains('on')) return;
      var set = SETS[curSet], hse = kpis[3], proc = kpis[4];
      if (hse) hse.querySelector('.val').textContent = (set.vals[3] + (Math.random() - 0.5) * 0.6).toFixed(1);
      if (proc) {
        var pv = set.vals[4] + Math.floor(Math.random() * 3) - 1;
        proc.querySelector('.val').textContent = pv + '%';
        proc.querySelector('.bar i').style.width = pv + '%';
      }
    }, 2800);
    if ('IntersectionObserver' in window) {
      var dob = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { drawSpark(); dob.disconnect(); }
      }, { threshold: 0.3 });
      dob.observe(dash);
    } else { drawSpark(); }
  }

  /* ============ COOL EFFECTS ============ */
  /* smart header: hide on scroll down, reveal on scroll up */
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (header) {
      if (y > 520 && y > lastY + 8) header.classList.add('hide');
      else if (y < lastY - 8 || y < 220) header.classList.remove('hide');
    }
    lastY = y;
  }, { passive: true });

  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* 3D tilt + light glare on cards and panels */
  if (!reduced && fine) {
    document.querySelectorAll('.gb-card, .gb-panel').forEach(function (el) {
      el.classList.add('gb-tilt');
      var glare = document.createElement('span');
      glare.className = 'gb-glare';
      el.appendChild(glare);
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.transform = 'perspective(950px) rotateX(' + ((0.5 - py) * 5).toFixed(2) +
          'deg) rotateY(' + ((px - 0.5) * 7).toFixed(2) + 'deg) translateY(-5px)';
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });

    /* magnetic buttons */
    document.querySelectorAll('.gb-btn.primary, .gb-btn.navy, .gb-btn.light').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        b.style.transform = 'translate(' + (dx * 0.14).toFixed(1) + 'px,' + (dy * 0.3 - 2).toFixed(1) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }


  /* hero: sector deck (crossfade stage + thumbnail rail) + frame tilt */
  var heroVis = document.getElementById('gbHeroVis');
  if (heroVis) {
    var dImgs = heroVis.querySelectorAll('[data-deckimg]');
    var dThumbs = heroVis.querySelectorAll('[data-deck]');
    var dPanels = heroVis.querySelectorAll('[data-deckinfo]');
    var dIdx = heroVis.querySelector('[data-deckidx]');
    var kIdx = 0, kTimer = null, kManual = false, kTotal = dThumbs.length;

    function selectDeck(i) {
      kIdx = (i + kTotal) % kTotal;
      dImgs.forEach(function (im, j) { im.classList.toggle('on', j === kIdx); });
      dThumbs.forEach(function (t, j) {
        var on = j === kIdx;
        t.classList.toggle('on', on);
        t.setAttribute('aria-selected', String(on));
        if (on) {
          var bar = t.querySelector('.bar i');
          if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
        }
      });
      dPanels.forEach(function (p, j) {
        var on = j === kIdx;
        p.classList.toggle('on', on);
        var go = p.querySelector('.go');
        if (go) go.setAttribute('tabindex', on ? '0' : '-1');
        if (on) p.querySelectorAll('.gb-ic,.tx b,.tx small,.go').forEach(function (el) {
          el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
        });
      });
      if (dIdx) dIdx.textContent = '0' + (kIdx + 1) + ' / 0' + kTotal;
    }
    function kPlay() {
      if (reduced || kManual) return;
      clearInterval(kTimer);
      kTimer = setInterval(function () {
        var page = heroVis.closest('.gb-page');
        if (page && !page.classList.contains('on')) return;
        selectDeck(kIdx + 1);
      }, 5500);
    }
    function kStop() { kManual = true; clearInterval(kTimer); heroVis.classList.add('manual'); }

    dThumbs.forEach(function (t, i) {
      t.addEventListener('click', function () { kStop(); selectDeck(i); });
      t.addEventListener('mouseenter', function () { if (fine && !kManual) selectDeck(i); });
    });
    heroVis.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { kStop(); selectDeck(kIdx + 1); }
      if (e.key === 'ArrowLeft') { kStop(); selectDeck(kIdx - 1); }
    });
    heroVis.addEventListener('mouseenter', function () { clearInterval(kTimer); heroVis.classList.add('paused'); });
    heroVis.addEventListener('mouseleave', function () { heroVis.classList.remove('paused'); kPlay(); });
    selectDeck(0);
    kPlay();

    /* frame tilt + cursor light sweep */
    var hFrame = heroVis.querySelector('.gb-hero-frame');
    if (hFrame && !reduced && fine) {
      heroVis.addEventListener('mousemove', function (e) {
        var r = heroVis.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        hFrame.style.transform = 'perspective(1100px) rotateX(' + (-ny * 2.4).toFixed(2) + 'deg) rotateY(' + (nx * 3).toFixed(2) + 'deg)';
        hFrame.style.setProperty('--hx', ((nx + 0.5) * 100).toFixed(1) + '%');
        hFrame.style.setProperty('--hy', ((ny + 0.5) * 100).toFixed(1) + '%');
      });
      heroVis.addEventListener('mouseleave', function () { hFrame.style.transform = ''; });
    }
  }

  /* hero photo parallax */
  var heroFrame = document.querySelector('.gb-hero-frame:not(.gb-deck)');
  var heroImg = heroFrame ? heroFrame.querySelector('img') : null;
  if (heroImg && !reduced) {
    var ticking = false;
    function heroParallax() {
      var r = heroFrame.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) {
        var c = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        heroImg.style.transform = 'translateY(' + (c * -38).toFixed(1) + 'px) scale(1.12)';
      }
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(heroParallax); }
    }, { passive: true });
    heroParallax();
  }


  /* expanding groups: overview cards + sector panels */
  document.querySelectorAll('[data-xgroup]').forEach(function (group) {
    var items = group.querySelectorAll('[data-xitem]');
    function setOn(target) {
      items.forEach(function (it) {
        var on = it === target;
        it.classList.toggle('on', on);
        it.setAttribute('aria-expanded', String(on));
      });
    }
    var intent = group.classList.contains('gb-why') ? 260 : (group.classList.contains('gb-ov') ? 340 : 60);
    items.forEach(function (it) {
      var timer = null;
      it.addEventListener('mouseenter', function () {
        if (!fine) return;
        clearTimeout(timer);
        timer = setTimeout(function () { setOn(it); }, intent);
      });
      it.addEventListener('mouseleave', function () { clearTimeout(timer); });
      it.addEventListener('focusin', function () { setOn(it); });
      it.addEventListener('click', function (e) {
        if (!it.classList.contains('on')) {
          /* first tap on touch expands instead of navigating */
          if (it.tagName === 'A' && !fine) e.preventDefault();
          setOn(it);
        }
      });
      it.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && it.tagName !== 'A') { e.preventDefault(); setOn(it); }
      });
      /* cursor spotlight for overview cards */
      if (fine) it.addEventListener('mousemove', function (e) {
        var r = it.getBoundingClientRect();
        it.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        it.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    });
  });

  /* ============ REQUEST COMPANY PROFILE FLOW ============ */
  var modal = document.getElementById('gbModal');
  if (modal) {
    var steps = {};
    modal.querySelectorAll('.gb-mstep').forEach(function (s) { steps[s.getAttribute('data-mstep')] = s; });
    function showStep(name) {
      Object.keys(steps).forEach(function (k) { steps[k].style.display = k === name ? '' : 'none'; });
    }
    var lastFocus = null;
    function openModal() {
      lastFocus = document.activeElement;
      showStep('form');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('gb-noscroll');
      setMenu(false);
      var first = modal.querySelector('input');
      if (first) setTimeout(function () { first.focus(); }, 60);
    }
    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('gb-noscroll');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-profile]')) { e.preventDefault(); openModal(); }
      if (e.target.closest && e.target.closest('[data-modal-close]')) { e.preventDefault(); closeModal(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    var pform = document.getElementById('gbProfileForm');
    pform.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      pform.querySelectorAll('.gb-field[data-req]').forEach(function (field) {
        var input = field.querySelector('input');
        var val = input.value.trim();
        var bad = !val;
        if (!bad && field.hasAttribute('data-email')) {
          bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
        }
        field.classList.toggle('err', bad);
        if (bad) ok = false;
      });
      if (!ok) {
        var firstErr = pform.querySelector('.gb-field.err input');
        if (firstErr) firstErr.focus();
        return;
      }
      var email = document.getElementById('p-email').value.trim();
      var ref = 'GB-' + Date.now().toString().slice(-6);
      var record = {
        ref: ref,
        name: document.getElementById('p-name').value.trim(),
        org: document.getElementById('p-org').value.trim(),
        email: email,
        sector: document.getElementById('p-sector').value,
        purpose: document.getElementById('p-purpose').value,
        at: new Date().toISOString()
      };
      try {
        var log = JSON.parse(localStorage.getItem('gb-profile-requests') || '[]');
        log.push(record);
        localStorage.setItem('gb-profile-requests', JSON.stringify(log));
      } catch (err) { /* storage unavailable — request still completes */ }
      gbNotify('Company Profile Request \u00b7 ' + ref + ' \u2014 ' + record.name + (record.org ? ' (' + record.org + ')' : ''), {
        Reference: record.ref,
        Name: record.name,
        Organization: record.org,
        Email: record.email,
        'Sector of interest': record.sector,
        Purpose: record.purpose
      }, record.email);
      showStep('loading');
      setTimeout(function () {
        document.getElementById('gbRef').textContent = ref;
        document.getElementById('gbDoneEmail').textContent = email;
        showStep('done');
        var dl = document.getElementById('gbDownload');
        if (dl) dl.focus();
      }, reduced ? 150 : 1100);
    });
    pform.querySelectorAll('input').forEach(function (inp) {
      inp.addEventListener('input', function () { inp.closest('.gb-field').classList.remove('err'); });
    });
  }


  /* ============ FLAGSHIP PHASE BROWSER ============ */
  var flag = document.getElementById('gbFlag');
  if (flag) {
    var fTabs = flag.querySelectorAll('[data-flag]');
    var fPanels = flag.querySelectorAll('[data-flagpanel]');
    var fImgs = flag.querySelectorAll('[data-flagimg]');
    var fDots = flag.querySelectorAll('[data-flagdot]');
    var fIdxEl = flag.querySelector('[data-flagidx]');
    var fgIdx = 0, fgTimer = null, fgManual = false, fgTotal = fTabs.length;

    function selectFlag(i) {
      fgIdx = (i + fgTotal) % fgTotal;
      fTabs.forEach(function (t, j) {
        var on = j === fgIdx;
        t.classList.toggle('on', on);
        t.setAttribute('aria-selected', String(on));
        if (on) {
          var bar = t.querySelector('.bar i');
          if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
        }
      });
      fPanels.forEach(function (p, j) {
        var on = j === fgIdx;
        p.classList.toggle('on', on);
        if (on) p.querySelectorAll('h3,p,.dels li').forEach(function (el) {
          el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
        });
      });
      fImgs.forEach(function (im, j) { im.classList.toggle('on', j === fgIdx); });
      fDots.forEach(function (d, j) { d.classList.toggle('on', j === fgIdx); });
      if (fIdxEl) fIdxEl.textContent = 'Phase ' + (fgIdx + 1) + ' of ' + fgTotal;
    }
    function fgPlay() {
      if (reduced || fgManual) return;
      clearInterval(fgTimer);
      fgTimer = setInterval(function () {
        var page = flag.closest('.gb-page');
        if (page && !page.classList.contains('on')) return;
        selectFlag(fgIdx + 1);
      }, 6000);
    }
    function fgStop() { fgManual = true; clearInterval(fgTimer); flag.classList.add('manual'); }

    fTabs.forEach(function (t, i) { t.addEventListener('click', function () { fgStop(); selectFlag(i); }); });
    fDots.forEach(function (d, i) { d.addEventListener('click', function () { fgStop(); selectFlag(i); }); });
    flag.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-flagnext]')) { fgStop(); selectFlag(fgIdx + 1); }
      if (e.target.closest && e.target.closest('[data-flagprev]')) { fgStop(); selectFlag(fgIdx - 1); }
    });
    flag.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { fgStop(); selectFlag(fgIdx + 1); }
      if (e.key === 'ArrowLeft') { fgStop(); selectFlag(fgIdx - 1); }
    });
    flag.addEventListener('mouseenter', function () { clearInterval(fgTimer); flag.classList.add('paused'); });
    flag.addEventListener('mouseleave', function () { flag.classList.remove('paused'); fgPlay(); });

    selectFlag(0);
    fgPlay();
  }


  /* ============ CORE VALUES EXPLORER ============ */
  var valBand = document.getElementById('gbValBand');
  if (valBand) {
    var vCards = document.querySelectorAll('.gb-vx[data-val]');
    var vPanels = valBand.querySelectorAll('[data-valpanel]');
    var vWrap = vCards.length ? vCards[0].closest('.gb-wrap') : null;
    if (vWrap) vWrap.classList.add('gb-vgrid-wrap');
    var vIdx = 0, vTimer = null, vManual = false;

    function selectVal(i) {
      vIdx = i;
      vCards.forEach(function (c, j) {
        var on = j === i;
        c.classList.toggle('on', on);
        c.setAttribute('aria-pressed', String(on));
        if (on) {
          var bar = c.querySelector('.gb-vprog i');
          if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
        }
      });
      vPanels.forEach(function (p, j) {
        var on = j === i;
        p.classList.toggle('on', on);
        if (on) { p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; }
      });
    }
    function vPlay() {
      if (reduced || vManual) return;
      clearInterval(vTimer);
      vTimer = setInterval(function () {
        var page = valBand.closest('.gb-page');
        if (page && !page.classList.contains('on')) return;
        selectVal((vIdx + 1) % vCards.length);
      }, 3800);
    }
    vCards.forEach(function (c, i) {
      c.addEventListener('click', function () {
        vManual = true; clearInterval(vTimer);
        if (vWrap) vWrap.classList.add('manual');
        selectVal(i);
      });
      c.addEventListener('mouseenter', function () { if (fine && !vManual) selectVal(i); });
      if (fine) c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    });
    if (vWrap) {
      vWrap.addEventListener('mouseenter', function () { clearInterval(vTimer); vWrap.classList.add('paused'); });
      vWrap.addEventListener('mouseleave', function () { vWrap.classList.remove('paused'); vPlay(); });
    }
    selectVal(0);
    vPlay();
  }


  /* ============ GOVERNANCE DIVISION EXPLORER ============ */
  var gov = document.getElementById('gbGov');
  if (gov) {
    var gChips = gov.querySelectorAll('[data-gov]');
    var gDetails = gov.querySelectorAll('[data-govdetail]');
    gChips.forEach(function (c, i) {
      function pick() {
        gChips.forEach(function (x, j) { x.classList.toggle('on', j === i); x.setAttribute('aria-pressed', String(j === i)); });
        gDetails.forEach(function (d, j) {
          var on = j === i;
          d.classList.toggle('on', on);
          if (on) { d.style.animation = 'none'; void d.offsetWidth; d.style.animation = ''; }
        });
      }
      c.addEventListener('click', pick);
      c.addEventListener('mouseenter', function () { if (fine) pick(); });
    });
  }

  /* ============ INITIAL ROUTE ============ */
  var bare = (location.hash || '').replace('#', '');
  if (bare && !/^\//.test(bare) && document.getElementById(bare)) {
    var owner = document.getElementById(bare).closest('.gb-page');
    route(owner ? owner.getAttribute('data-page') : 'index', bare, false);
  } else {
    var r = parseHash();
    route(r.name, r.anchor, false);
  }
})();

