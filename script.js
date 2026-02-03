// Smooth scroll
document.querySelectorAll("[data-scroll]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-scroll");
      const el = (target === "body") ? document.body : document.querySelector(target);
      if (!el) return;
  
      const top = (target === "body") ? 0 : el.getBoundingClientRect().top + window.scrollY - 14;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
  
  // Accordion
  document.querySelectorAll(".acc__btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector(".acc__icon");
  
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      icon.textContent = expanded ? "+" : "–";
    });
  });
  
  // Reveal closing
  const revealBtn = document.getElementById("revealBtn");
  const closing = document.getElementById("closing");
  revealBtn?.addEventListener("click", () => {
    closing.hidden = false;
    revealBtn.disabled = true;
    revealBtn.textContent = "Gracias 🤍";
  });
  
  // Calm mode toggle
  const toggleCalm = document.getElementById("toggleCalm");
  toggleCalm?.addEventListener("click", () => {
    document.body.classList.toggle("calm");
    toggleCalm.textContent = document.body.classList.contains("calm")
      ? "Modo calma: ON"
      : "Modo calma: OFF";
  });
  
  // Final button message
  const finalBtn = document.getElementById("finalBtn");
  const finalMessage = document.getElementById("finalMessage");
  
  finalBtn?.addEventListener("click", () => {
    finalMessage.style.display = "block";
    finalBtn.textContent = "🖤";
  });
  