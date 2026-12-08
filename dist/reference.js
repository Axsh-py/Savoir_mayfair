
(() => {
  /* ---------- Settings Savoir can change in one place ----------
     showMayfair: set to false to remove every Mayfair name, mark and claim site-wide.
     Contact details are left as placeholders until Savoir confirms them. */
  const CONFIG = {
    showMayfair: true,
    phone: "+971505074686",
    whatsapp: "+971505074686",
    dubaiAddress: "Emaar Business Park, Bldg.4, Office 502, Shk. Zayed Road, Dubai",
    rera: "25900",
    londonAddress: "Maddox Street, London W1"  // The Mayfair Office (meeting address; Mayfair's registered office is 42–44)
  };
  const PLACE = { phone: "To be confirmed", whatsapp: "To be confirmed", dubaiAddress: "Dubai office address to be confirmed", rera: "to be confirmed", londonAddress: "Maddox Street, London W1 (number to be confirmed)" };

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(hover: none), (pointer: coarse)").matches;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  // enable local forms only after their handlers can be initialized
  document.querySelectorAll('form button[type="submit"]').forEach(button=>button.disabled=false);
  $("#year").textContent = new Date().getFullYear();

  /* ---------- config ---------- */
  $$(".cfg").forEach(el => { const k = el.dataset.cfg; el.textContent = CONFIG[k] || PLACE[k]; if (!CONFIG[k]) el.classList.add("tbc"); });
  if (CONFIG.phone) $$('[data-cfg-href="tel"]').forEach(a => a.href = "tel:" + CONFIG.phone.replace(/\s/g, ""));
  if (CONFIG.whatsapp) $$('[data-cfg-href="wa"]').forEach(a => { a.href = "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent("Hello Savoir, I'd like to talk about a home in Dubai."); a.target = "_blank"; a.rel = "noopener"; });
  if (CONFIG.showMayfair) {
    $$("[data-mayfair-text]").forEach(el => el.textContent = el.dataset.mayfairText);
  } else {
    $$("[data-mayfair]").forEach(el => el.hidden = true);
  }

  /* ---------- clocks ---------- */
  const fmt = tz => new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false });
  const fL = fmt("Europe/London"), fD = fmt("Asia/Dubai");
  function tick() {
    const now = new Date(), l = fL.format(now), d = fD.format(now);
    $("#ck-ldn").innerHTML = l.replace(":", "<s>:</s>"); $("#ck-dxb").innerHTML = d.replace(":", "<s>:</s>");
    $("#svg-ldn").textContent = l + " " + new Intl.DateTimeFormat("en-GB", {timeZone:"Europe/London",timeZoneName:"short"}).formatToParts(now).find(p=>p.type==="timeZoneName").value; $("#svg-dxb").textContent = d + " GST";
  }
  tick(); setInterval(tick, 60000);

  /* ---------- grain ---------- */
  (() => { const c = document.createElement("canvas"); c.width = c.height = 180; const x = c.getContext("2d"), d = x.createImageData(180, 180);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i+1] = d.data[i+2] = v; d.data[i+3] = 255; }
    x.putImageData(d, 0, 0); $("#grain").style.backgroundImage = `url(${c.toDataURL()})`; })();

  /* ---------- smooth scroll (desktop only) ---------- */
  const lenis = (!reduce && !touch && window.Lenis) ? new Lenis({ lerp: .08, wheelMultiplier: .9, smoothWheel: true }) : null;
  if (lenis) { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  const go = id => { const el = document.getElementById(id); if (!el) return; lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); };
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute("href").slice(1); if (!id) return;
    if (!document.getElementById(id)) return;
    e.preventDefault(); closeMenu(); go(id);
    if (a.dataset.meet === "london") $("#m-ldn").checked = true;
    if (a.dataset.home) { const m = $("#c-msg"); if (!m.value) m.value = "I'd like to know more about the " + a.dataset.home.toLowerCase() + "."; }
  });
  $$(".rail button").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));

  /* ---------- menu ---------- */
  const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
  function closeMenu() { if (!menu.classList.contains("open")) return; menu.classList.remove("open"); nav.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-hidden", "true"); document.body.classList.remove("is-locked"); lenis && lenis.start(); }
  burger.addEventListener("click", () => {
    if (menu.classList.contains("open")) return closeMenu();
    menu.classList.add("open"); nav.classList.add("menu-open"); burger.setAttribute("aria-expanded", "true"); menu.setAttribute("aria-hidden", "false"); document.body.classList.add("is-locked"); lenis && lenis.stop();
  });
  addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { closeMenu(); burger.focus(); } }); nav.addEventListener("focusin",()=>nav.classList.remove("hide"));

  /* ---------- word reveals ---------- */
  $$(".reveal").forEach(el => {
    const txt = el.textContent.trim(), words = txt.split(/\s+/); el.setAttribute("aria-label", txt); el.textContent = "";
    words.forEach((w, i) => { const m = document.createElement("span"); m.className = "word-mask"; m.setAttribute("aria-hidden", "true");
      const s = document.createElement("span"); s.className = "word"; s.style.setProperty("--d", i * 55 + "ms"); s.textContent = w; m.appendChild(s); el.appendChild(m); el.appendChild(document.createTextNode(" ")); });
  });
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); } }), { threshold: .15, rootMargin: "0px 0px -6% 0px" }) : null;
  const reveals = $$(".reveal,[data-rv]");
  function armReveals() { if (!io || reduce) return reveals.forEach(el => el.classList.add("rv-in")); reveals.forEach(el => io.observe(el)); }

  /* ---------- stage ---------- */
  const layers = Object.fromEntries($$(".layer").map(l => [l.dataset.k, l]));
  const chapters = $$(".chapter");
  const arc = $("#arc"), trav = $("#traveller"), arcLen = arc.getTotalLength();
  arc.style.strokeDasharray = arcLen; arc.style.strokeDashoffset = arcLen;
  const setArc = p => { p = Math.max(0, Math.min(1, p)); arc.style.strokeDashoffset = arcLen * (1 - p); const pt = arc.getPointAtLength(arcLen * p); trav.setAttribute("cx", pt.x); trav.setAttribute("cy", pt.y); };
  if (reduce) setArc(1);

  const order = ["top", "partner", "residences-ch", "london", "work", "consult"];
  const railBtns = $$(".rail button"), chips = $$(".chip");
  let active = null, lastY = 0, H = innerHeight;
  addEventListener("resize", () => { H = innerHeight; onScroll(); });
  let mx = 0, my = 0;
  if (!reduce && !touch) addEventListener("pointermove", e => { mx = (e.clientX / innerWidth - .5) * -16; my = (e.clientY / innerHeight - .5) * -10; }, { passive: true });

  function onScroll() {
    const s = scrollY;
    let id = "top";
    for (const o of order) { const el = document.getElementById(o); if (el && el.getBoundingClientRect().top < H * .5) id = o; }
    if (id !== active) {
      active = id;
      railBtns.forEach(b => b.classList.toggle("on", b.dataset.go === id));
      chips.forEach(c => c.classList.toggle("on", c.dataset.go === id));
      const sec = document.getElementById(id);
      document.body.dataset.side = sec.dataset.side || "left";
      const k = sec.dataset.layer || (id === "top" ? "top" : null);
      if (k) Object.entries(layers).forEach(([n, l]) => l.classList.toggle("on", n === k));
    }
    // slow push-in on each chapter image, linked to its scroll progress
    if (!reduce) chapters.forEach(ch => {
      const r = ch.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (H - r.top) / (r.height + H)));
      const l = layers[ch.dataset.layer]; const img = l && l.querySelector("img");
      if (img) img.style.setProperty("--z", (1.03 + p * .07).toFixed(4));
      if (ch.id === "partner") { const progress=-r.top/Math.max(1,r.height-H); if(window.updatePartnership)window.updatePartnership(progress);else setArc(progress); }
    });
    if (!reduce) { const p = Math.min(1, s / (H * .9)); layers.top.querySelector("img").style.setProperty("--z", (1.04 + p * .05).toFixed(4)); }
    nav.classList.toggle("stuck", s > 40);
    const solidTop = $(".solid").getBoundingClientRect().top;
    document.body.classList.toggle("in-solid", solidTop < H * .5);
    if (!nav.classList.contains("menu-open")) { if(s<80||s<lastY-2||nav.contains(document.activeElement))nav.classList.remove('hide');else if(s>lastY+2&&s>H*.6)nav.classList.add('hide'); }
    $("#mbar").classList.toggle("show", s > H * .7);
    lastY = s;
    if (!reduce) { const p = Math.min(1, s / (H * .8)); const w = $("#wordmark"); w.style.transform = `translate3d(0,${-p * 80}px,0)`; w.style.opacity = String(1 - p); }
  }
  let scrollFrame=0; addEventListener("scroll",()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;onScroll();});},{passive:true});

  // Pointer movement settles and sleeps instead of repainting the fixed photo forever.
  if (!reduce && !touch) {
    let px=0,py=0,frame=0;
    function move(){frame=0;px+=(mx-px)*.12;py+=(my-py)*.12;const image=document.querySelector('.layer.on img');if(image){image.style.setProperty('--px',px.toFixed(2)+'px');image.style.setProperty('--py',py.toFixed(2)+'px');}if(Math.abs(mx-px)>.025||Math.abs(my-py)>.025)frame=requestAnimationFrame(move);}
    addEventListener('pointermove',()=>{if(!frame)frame=requestAnimationFrame(move);},{passive:true});
  }

  /* ---------- report cover tilt ---------- */
  const cover = $("#cover");
  if (!reduce && !touch) {
    cover.parentElement.addEventListener("pointermove", e => { const r = cover.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; cover.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`; });
    cover.parentElement.addEventListener("pointerleave", () => cover.style.transform = "");
  }

  // A reviewable enquiry handoff: no fake delivery or appointment confirmation.
  const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const setErr=(input,msg)=>{const err=document.getElementById(input.id+'-err');input.setAttribute('aria-invalid',msg?'true':'false');if(err){err.textContent=msg||'';input.setAttribute('aria-describedby',err.id);}return !msg;};
  const dialog=$('#enquiry-review'),summary=$('#enquiry-summary'),draft=$('#enquiry-whatsapp');let enquiry='';
  function review(data){const report=data.type==='report';enquiry=report?`Hello Savoir, I would like to request the available Dubai market report.\n\nEmail: ${data.email}`:`Hello Savoir, I would like to discuss a private consultation.\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.cc||''} ${data.phone}\nPreferred meeting: ${data.meet}\nBudget: ${data.budget||'To discuss'}\n\n${data.message||''}\n\nI understand that London meetings require two weeks' notice and are subject to confirmation.`;summary.textContent=enquiry;draft.href='https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(enquiry);$('#review-status').textContent='Your enquiry has not been sent. Press Send in WhatsApp to share it.';dialog.showModal();document.body.classList.add('is-locked');lenis&&lenis.stop();}
  $('#report-form').addEventListener('submit',event=>{event.preventDefault();const input=$('#r-email');if(!setErr(input,emailOk(input.value.trim())?'':'Enter an email like name@example.com'))return input.focus();$('#r-status').textContent='Request prepared for review. It has not been sent.';review({type:'report',email:input.value.trim()});});
  $('#consult-form').addEventListener('submit',event=>{event.preventDefault();const form=event.target;if($('#c-web').value)return;const name=$('#c-name'),email=$('#c-email'),phone=$('#c-phone'),consent=$('#c-ok');const checks=[setErr(name,name.value.trim().length>1?'':'Enter your full name'),setErr(email,emailOk(email.value.trim())?'':'Enter an email like name@example.com'),setErr(phone,phone.value.replace(/\D/g,'').length>=6?'':'Enter your phone number'),setErr(consent,consent.checked?'':'Please agree to share your enquiry')];const invalid=[name,email,phone,consent][checks.indexOf(false)];if(invalid)return invalid.focus();$('#c-status').textContent='Enquiry prepared for review. No meeting has been booked.';review({type:'consultation',...Object.fromEntries(new FormData(form))});});
  $('#close-review').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{document.body.classList.remove('is-locked');lenis&&lenis.start();});dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();});
  $('#copy-enquiry').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(enquiry);$('#review-status').textContent='Copied. Your enquiry has not been sent.';}catch{const range=document.createRange();range.selectNodeContents(summary);getSelection().removeAllRanges();getSelection().addRange(range);$('#review-status').textContent='Select and copy the enquiry above. It has not been sent.';}});

  /* ---------- consultation popup ---------- */
  const popup=$('#consult-popup'),popupForm=$('#popup-form');
  document.querySelectorAll('.nav-cta, [data-contact], .hero-actions .cta--gold, .mbar .pri').forEach(btn=>{
    btn.addEventListener('click',e=>{e.preventDefault();popup.showModal();document.body.classList.add('is-locked');if(typeof lenis!=='undefined'&&lenis)lenis.stop();});
  });
  $('#close-popup').addEventListener('click',()=>popup.close());
  popup.addEventListener('close',()=>{document.body.classList.remove('is-locked');if(typeof lenis!=='undefined'&&lenis)lenis.start();});
  popup.addEventListener('click',e=>{if(e.target===popup)popup.close();});
  popupForm.querySelector('[type=submit]').disabled=false;
  popupForm.addEventListener('submit',e=>{
    e.preventDefault();if($('#p-web').value)return;
    const name=$('#p-name'),email=$('#p-email'),phone=$('#p-phone'),consent=$('#p-ok');
    const checks=[setErr(name,name.value.trim().length>1?'':'Enter your full name'),setErr(email,emailOk(email.value.trim())?'':'Enter an email like name@example.com'),setErr(phone,phone.value.replace(/\D/g,'').length>=6?'':'Enter your phone number'),setErr(consent,consent.checked?'':'Please agree to share your enquiry')];
    const invalid=[name,email,phone,consent][checks.indexOf(false)];if(invalid)return invalid.focus();
    const data=Object.fromEntries(new FormData(popupForm));
    popup.close();review({type:'consultation',...data});
  });

  /* ---------- preloader: waits for the hero photo, never longer than 2.2 s ---------- */
  const pre = $("#pre"), bar = $("#pre-bar"), pct = $("#pre-pct");
  let shown = 0; const t0 = performance.now();
  const heroImg = layers.top.querySelector("img");
  const heroReady = heroImg.complete ? Promise.resolve() : new Promise(r => { heroImg.onload = r; heroImg.onerror = r; });
  let ready = false; heroReady.then(() => ready = true);
  (function prog() {
    const el = performance.now() - t0, target = ready ? 100 : Math.min(92, el / 14);
    shown += (target - shown) * .2; const p = Math.round(shown);
    bar.style.right = (100 - p) + "%"; pct.textContent = p + "%";
    if ((ready && p >= 99 && el > 700) || el > 2200) return open();
    requestAnimationFrame(prog);
  })();
  function open() { document.documentElement.classList.add("site-ready"); pre.classList.add("done"); onScroll(); armReveals(); }
  if (reduce) { document.documentElement.classList.add("site-ready"); pre.classList.add("done"); onScroll(); armReveals(); }
})();
