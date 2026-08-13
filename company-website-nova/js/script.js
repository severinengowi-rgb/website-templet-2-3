
/* =========================
   NOVA WEBSITE JAVASCRIPT
   Edit company/contact links and animation settings here.
   ========================= */
(function(){
  const root=document.documentElement;

  // ============================================================
  // THEME SYSTEM
  // sessionStorage keeps the selected theme while moving between
  // pages in the same browser tab/session.
  // Theme changes ONLY after a manual button click.
  // ============================================================

  const THEME_KEY = "nova-theme";
  const savedTheme = sessionStorage.getItem(THEME_KEY);

  // Light is the default only when this session has no saved choice.
  root.dataset.theme = savedTheme === "dark" ? "dark" : "light";

  function updateThemeButtons(){
    document.querySelectorAll("[data-theme-toggle]").forEach(btn=>{
      const dark = root.dataset.theme === "dark";
      btn.setAttribute(
        "aria-label",
        dark ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        dark ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.innerHTML = dark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
    });
  }

  function applyTheme(theme, save = true){
    const selected = theme === "dark" ? "dark" : "light";
    root.dataset.theme = selected;

    if(save){
      // Save the theme only for the current browser tab/session.
      sessionStorage.setItem(THEME_KEY, selected);
    }

    updateThemeButtons();
  }

  // Change theme ONLY when the visitor manually clicks the button.
  document.addEventListener("click", event=>{
    const button = event.target.closest("[data-theme-toggle]");
    if(!button) return;

    const next =
      root.dataset.theme === "dark" ? "light" : "dark";

    applyTheme(next, true);
  });

  updateThemeButtons();

  // Re-apply the session theme when returning through browser history.
  window.addEventListener("pageshow", ()=>{
    const current = sessionStorage.getItem(THEME_KEY);
    if(current) applyTheme(current, false);
  });

  // Sticky header and mobile menu
  const header=document.querySelector(".site-header");
  window.addEventListener("scroll",()=>header?.classList.toggle("scrolled",scrollY>30),{passive:true});
  const menu=document.querySelector(".nav-links");
  document.querySelector("[data-menu-toggle]")?.addEventListener("click",()=>{
    menu?.classList.toggle("open");
    document.querySelector("[data-menu-toggle]").classList.toggle("active");
  });
  document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",()=>menu?.classList.remove("open")));

  // Scroll reveal
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}})
  },{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

  // Animated counters
  const counterObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      const el=entry.target, target=Number(el.dataset.target||0), duration=1300, start=performance.now();
      function tick(now){
        const p=Math.min((now-start)/duration,1), eased=1-Math.pow(1-p,3);
        el.textContent=Math.round(target*eased)+"+";
        if(p<1)requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick); counterObserver.unobserve(el);
    })
  },{threshold:.5});
  document.querySelectorAll("[data-counter]").forEach(el=>counterObserver.observe(el));

  // Ripple + subtle particle burst for buttons/cards
  function burst(x,y){
    for(let i=0;i<8;i++){
      const p=document.createElement("span"); p.className="particle";
      p.style.left=x+"px";p.style.top=y+"px";
      const a=(Math.PI*2*i)/8, d=25+Math.random()*35;
      p.style.setProperty("--x",Math.cos(a)*d+"px");p.style.setProperty("--y",Math.sin(a)*d+"px");
      document.body.appendChild(p);setTimeout(()=>p.remove(),800);
    }
  }
  document.addEventListener("click",e=>{
    const target=e.target.closest(".btn,.card,.filter");
    if(target) burst(e.clientX,e.clientY);
  });

  // Product + Project filtering.
  // Add data-filter-group and data-category to cards to make them filterable.
  document.querySelectorAll("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{
    const group=btn.closest("[data-filter-group]");
    if(!group)return;
    const name=group.dataset.filterGroup;
    const selected=btn.dataset.filter;
    group.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(`[data-filter-group="${name}"][data-category]`).forEach(card=>{
      const categories=card.dataset.category.split(" ");
      card.style.display=(selected==="all" || categories.includes(selected)) ? "" : "none";
    });
  }));

  // Product/project modal
  const modal=document.querySelector("[data-modal]");
  const modalTitle=document.querySelector("[data-modal-title]");
  const modalText=document.querySelector("[data-modal-text]");
  const modalImage=document.querySelector("[data-modal-image]");
  function openModal(card){
    if(!modal)return;
    modalTitle.textContent=card.dataset.title||"NOVA Corporation";
    modalText.textContent=card.dataset.description||"Explore a NOVA Corporation solution designed for measurable, reliable outcomes.";
    modalImage.src=card.dataset.image||"images/projects/project-01.svg";
    modal.classList.add("open");document.body.style.overflow="hidden";
  }
  document.querySelectorAll("[data-modal-card]").forEach(card=>card.addEventListener("click",()=>openModal(card)));
  document.querySelector("[data-modal-close]")?.addEventListener("click",()=>{modal.classList.remove("open");document.body.style.overflow=""});
  modal?.addEventListener("click",e=>{if(e.target===modal){modal.classList.remove("open");document.body.style.overflow=""}});

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(q=>q.addEventListener("click",()=>{
    const item=q.closest(".faq-item");item.classList.toggle("open");
    q.setAttribute("aria-expanded",item.classList.contains("open"));
  }));

  // Contact/newsletter demo interactions
  document.querySelectorAll("form[data-demo]").forEach(form=>form.addEventListener("submit",e=>{
    e.preventDefault();const toast=document.querySelector(".toast");
    if(toast){toast.textContent=form.dataset.message||"Thanks — your message has been received.";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3000)}
    form.reset();
  }));

  // Keep hero motion subtle and performant.
  const hero=document.querySelector(".hero");
  if(hero) window.addEventListener("pointermove",e=>{
    if(innerWidth<900)return;
    const x=(e.clientX/innerWidth-.5)*10,y=(e.clientY/innerHeight-.5)*8;
    document.querySelectorAll(".hero-orb").forEach((o,i)=>o.style.transform=`translate(${x*(i+1)}px,${y*(i+1)}px)`);
  },{passive:true});
})();
