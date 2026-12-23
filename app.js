(() => {
  "use strict";
  const cfg = window.SITE_CONFIG || {};
  const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const waNumber = String(cfg.whatsappNumber || "").replace(/\D/g, "");
  const formStatus = document.getElementById("form-status");
  const waLink = (message) => `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  const defaultMessage = `Hello ${cfg.companyName || "Energy Crown Bangladesh"}, I would like to know more about your products and services.`;

  ["contact-whatsapp", "floating-whatsapp"].forEach((id) => {
    const element = document.getElementById(id);
    if (element && waNumber) {
      element.href = waLink(defaultMessage);
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
  });

  const requestSelect = document.getElementById("request-type");
  const setRequestType = (value) => {
    if (!requestSelect || !value) return;
    const exists = Array.from(requestSelect.options).some((option) => option.value === value);
    if (!exists) requestSelect.add(new Option(value, value));
    requestSelect.value = value;
  };

  const grid = document.getElementById("product-grid");
  const renderProducts = (filter = "all") => {
    if (!grid) return;
    const items = products.filter((product) => filter === "all" || product.category === filter);
    grid.innerHTML = items.map((product) => `
      <article class="product-card">
        <div class="product-visual"><span aria-hidden="true">${product.icon || "•"}</span><small>${product.tag || "Enquiry"}</small></div>
        <div class="product-info"><h3>${product.name}</h3><p>${product.description || "Contact our team for details."}</p>
          <div class="product-bottom"><strong>${product.price || "Request a quote"}</strong><button type="button" class="mini-order" data-product="${String(product.name).replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">Enquire →</button></div>
        </div>
      </article>`).join("");
    grid.querySelectorAll("[data-product]").forEach((button) => button.addEventListener("click", () => {
      setRequestType(button.dataset.product);
      document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
      document.querySelector('[name="item"]')?.focus({ preventScroll: true });
    }));
  };
  renderProducts();

  document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter || "all");
  }));

  document.querySelectorAll("[data-service]").forEach((link) => link.addEventListener("click", () => {
    setRequestType(link.dataset.service);
  }));

  const form = document.getElementById("order-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!/^\d{10,15}$/.test(waNumber)) {
      if (formStatus) formStatus.textContent = "WhatsApp is not configured correctly. Please check whatsappNumber in config.js.";
      return;
    }
    const data = new FormData(form);
    const value = (key, fallback = "Not provided") => String(data.get(key) || "").trim() || fallback;
    const fields = {
      name: value("name"), phone: value("phone"), location: value("location"),
      type: value("type"), item: value("item"), quantity: value("quantity"),
      details: value("details", "No additional details")
    };
    const message = [
      `*New website enquiry — ${cfg.companyName || "Energy Crown Bangladesh"}*`,
      "", `*Customer name:* ${fields.name}`, `*Customer phone:* ${fields.phone}`,
      `*Location:* ${fields.location}`, `*Product / service:* ${fields.type}`,
      `*Product / model / capacity:* ${fields.item}`, `*Quantity:* ${fields.quantity}`,
      `*Requirements:* ${fields.details}`,
      "", "Please contact me with availability, pricing and next steps."
    ].join("\n");
    if (formStatus) formStatus.textContent = "Opening WhatsApp with your enquiry. Please press Send in WhatsApp to submit it.";
    const destination = waLink(message);
    const opened = window.open(destination, "_blank");
    if (!opened) window.location.assign(destination);
  });

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  toggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  }));
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
