(() => {
  "use strict";
  const cfg = window.SITE_CONFIG || {};
  const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const waNumber = String(cfg.whatsappNumber || "").replace(/\D/g, "");
  const formStatus = document.getElementById("form-status");
  const requestSelect = document.getElementById("request-type");
  const grid = document.getElementById("product-grid");
  const languageButton = document.getElementById("language-toggle");
  let currentLanguage = "bn";

  const translations = {
    en: {
      "nav.home":"Home", "nav.about":"About", "nav.services":"Services", "nav.products":"Products", "nav.brands":"Brands", "nav.contact":"Contact", "nav.quote":"Request a Quote",
      "topbar.tagline":"Engineering reliability. Powering possibilities.",
      "hero.eyebrow":"ENERGY CROWN BANGLADESH", "hero.title":"Powering your world.<br><span>Building a better life.</span>",
      "hero.copy":"Reliable engineering, electrical and power solutions for homes, businesses and institutions — backed by practical service and technical support.", "hero.bangla":"Air conditioning, generator, IPS/UPS, solar and electrical solutions.",
      "hero.explore":"Explore Solutions <span>→</span>", "hero.talk":"Talk to Our Team", "hero.note":"<span class=\"pulse\"></span> Product enquiries, installation and servicing",
      "hero.bottom1":"Air Conditioning", "hero.bottom2":"Generator Solutions", "hero.bottom3":"Solar & Electrical",
      "trust.supply":"Product supply", "trust.install":"Installation", "trust.maintain":"Maintenance & repair", "trust.consult":"Engineering consultancy",
      "about.eyebrow":"WHO WE ARE", "about.title":"Practical solutions.<br><span>Dependable support.</span>",
      "about.p1":"Energy Crown Bangladesh provides engineering, electrical and power-related products and services from Cox’s Bazar. Our scope includes equipment supply, installation, servicing, spare parts and technical consultancy.",
      "about.p2":"We aim to make technology and essential infrastructure more accessible through clear advice, suitable solutions and responsive customer support.",
      "about.bnline":"We are here to help you find suitable engineering, electrical and power solutions for your home, business or institution.", "about.caption":"Engineering solutions<br>with a service-first approach.", "about.associated":"Associated concern: Crown TVET Institute, Cox’s Bazar.",
      "about.link":"Get to know us <span>→</span>",
      "services.eyebrow":"WHAT WE DO", "services.title":"Our engineering <span>services</span>", "services.intro":"From selecting the right equipment to installation and ongoing support, connect with our team for your requirements.",
      "service.ac.title":"Air Conditioning", "service.ac.desc":"AC supply, installation, maintenance, troubleshooting and servicing.", "service.ac.link":"Enquire now →", "service.ac.alt":"Technician servicing a wall-mounted air conditioner",
      "service.refrig.title":"Refrigeration & Geyser", "service.refrig.desc":"Cooling equipment, refrigeration and water-heater solutions.", "service.refrig.link":"Enquire now →", "service.refrig.alt":"Technician servicing commercial refrigeration equipment",
      "service.generator.title":"Generator Solutions", "service.generator.desc":"Generator supply, installation, servicing and spare-parts support.", "service.generator.link":"Enquire now →", "service.generator.alt":"Industrial diesel generator installation",
      "service.backup.title":"IPS / UPS & Solar", "service.backup.desc":"Backup power, inverter, battery and solar-system solutions.", "service.backup.link":"Enquire now →", "service.backup.alt":"Inverter and battery backup power system",
      "service.lift.title":"Lift & Sub-station", "service.lift.desc":"Lift, sub-station and related electrical system requirements.", "service.lift.link":"Enquire now →", "service.lift.alt":"Engineer inspecting an elevator control cabinet",
      "service.pfi.title":"PFI & Electrical", "service.pfi.desc":"Power-factor improvement and electrical components or systems.", "service.pfi.link":"Enquire now →", "service.pfi.alt":"Electrical technician inspecting a control panel",
      "products.eyebrow":"PRODUCT ENQUIRIES", "products.title":"Find the right <span>solution</span>", "products.intro":"Choose a category and send your requirements directly to our sales team on WhatsApp.",
      "products.note":"Product availability, specifications and prices are confirmed by our team when you enquire. Product cards are editable in <code>products.js</code>.",
      "filters.all":"All", "filters.power":"Power & Backup", "filters.cooling":"Cooling", "filters.electrical":"Electrical", "filters.service":"Services",
      "brands.eyebrow":"BRANDS SHOWN ON OUR BUSINESS MATERIAL", "brands.title":"Brands and equipment <span>we work with</span>",
      "brands.disclaimer":"Brand names are shown for enquiry guidance. Please contact us to confirm current availability, dealership status and model compatibility.",
      "order.eyebrow":"START AN ENQUIRY", "order.title":"Tell us what<br><span>you need.</span>",
      "order.intro":"Complete the form and continue to WhatsApp. Your order or service request will be prepared as a message for our team. No payment is collected on this website.",
      "order.point1":"✓ Product enquiries", "order.point2":"✓ Service bookings", "order.point3":"✓ Installation requests", "order.point4":"✓ Project quotations",
      "form.title":"Request a quote", "form.subtitle":"We’ll open WhatsApp with your details.", "form.name":"Full name", "form.phone":"Phone number", "form.location":"Location", "form.type":"What do you need?", "form.item":"Product / model / capacity (if known)", "form.quantity":"Quantity", "form.details":"Additional requirements",
      "form.submit":"Send enquiry on WhatsApp <span>↗</span>", "form.foot":"WhatsApp will open with your message prepared. Review it and press Send to submit your enquiry. Your details are not saved by this website.",
      "form.bnfoot":"আপনার বার্তাসহ হোয়াটসঅ্যাপ খুলবে। অর্ডার বা সার্ভিসের অনুরোধ পাঠাতে Send বাটনে চাপ দিন।",
      "placeholder.name":"Your name", "placeholder.phone":"01XXXXXXXXX", "placeholder.location":"Your area / district", "placeholder.item":"e.g. Generator capacity, AC tonnage, model", "placeholder.quantity":"e.g. 1", "placeholder.details":"Tell us capacity, specifications, preferred date or project details",
      "option.choose":"Select a product or service", "option.ac":"Air conditioning", "option.refrigeration":"Refrigeration / Geyser", "option.generator":"Generator", "option.backup":"IPS / UPS / Solar", "option.lift":"Lift / Sub-station", "option.pfi":"PFI / Electrical", "option.other":"Other product or service",
      "contact.eyebrow":"CONTACT ENERGY CROWN", "contact.title":"Let’s discuss<br><span>your requirements.</span>", "contact.intro":"Contact our team for product information, service requests and project quotations.", "contact.phone":"CALL / WHATSAPP", "contact.email":"EMAIL", "contact.location":"LOCATION", "contact.address":"Cox’s Bazar, Bangladesh", "contact.button":"Chat on WhatsApp ↗", "footer.tagline":"Making Life Better On.",
      "card.enquire":"Enquire →", "card.quote":"Request a quote", "card.book":"Book a service", "status.opening":"Opening WhatsApp with your enquiry. Please press Send in WhatsApp to submit it.", "status.badnumber":"WhatsApp is not configured correctly. Please check whatsappNumber in config.js."
    },
    bn: {
      "nav.home":"হোম", "nav.about":"আমাদের সম্পর্কে", "nav.services":"সেবাসমূহ", "nav.products":"পণ্য", "nav.brands":"ব্র্যান্ড", "nav.contact":"যোগাযোগ", "nav.quote":"কোটেশন চাই",
      "topbar.tagline":"নির্ভরযোগ্য প্রকৌশল। সম্ভাবনার শক্তি।",
      "hero.eyebrow":"এনার্জি ক্রাউন বাংলাদেশ", "hero.title":"আপনার বিশ্বকে শক্তি দিন।<br><span>গড়ে তুলুন আরও সুন্দর জীবন।</span>",
      "hero.copy":"বাসা, ব্যবসা ও প্রতিষ্ঠানের জন্য নির্ভরযোগ্য ইঞ্জিনিয়ারিং, ইলেকট্রিক্যাল ও পাওয়ার সলিউশন—সঙ্গে ব্যবহারিক সেবা ও কারিগরি সহায়তা।", "hero.bangla":"এয়ার কন্ডিশনিং, জেনারেটর, আইপিএস/ইউপিএস, সোলার ও ইলেকট্রিক্যাল সমাধান।",
      "hero.explore":"সমাধানগুলো দেখুন <span>→</span>", "hero.talk":"আমাদের সঙ্গে কথা বলুন", "hero.note":"<span class=\"pulse\"></span> পণ্য, স্থাপন ও সার্ভিসিং সংক্রান্ত পরামর্শ",
      "hero.bottom1":"এয়ার কন্ডিশনিং", "hero.bottom2":"জেনারেটর সমাধান", "hero.bottom3":"সোলার ও ইলেকট্রিক্যাল",
      "trust.supply":"পণ্য সরবরাহ", "trust.install":"স্থাপন", "trust.maintain":"রক্ষণাবেক্ষণ ও মেরামত", "trust.consult":"প্রকৌশল পরামর্শ",
      "about.eyebrow":"আমরা কারা", "about.title":"ব্যবহারিক সমাধান।<br><span>নির্ভরযোগ্য সহায়তা।</span>",
      "about.p1":"এনার্জি ক্রাউন বাংলাদেশ কক্সবাজার থেকে ইঞ্জিনিয়ারিং, ইলেকট্রিক্যাল ও পাওয়ার-সম্পর্কিত পণ্য এবং সেবা প্রদান করে। আমাদের কাজের মধ্যে রয়েছে যন্ত্রপাতি সরবরাহ, স্থাপন, সার্ভিসিং, খুচরা যন্ত্রাংশ এবং কারিগরি পরামর্শ।",
      "about.p2":"স্পষ্ট পরামর্শ, উপযুক্ত সমাধান এবং দ্রুত গ্রাহকসেবার মাধ্যমে প্রযুক্তি ও প্রয়োজনীয় অবকাঠামোকে আরও সহজলভ্য করাই আমাদের লক্ষ্য।",
      "about.bnline":"আপনার বাসা, ব্যবসা ও প্রতিষ্ঠানের জন্য উপযুক্ত ইঞ্জিনিয়ারিং, ইলেকট্রিক্যাল ও পাওয়ার সলিউশন খুঁজে পেতে আমরা সহায়তা করতে প্রস্তুত।", "about.caption":"সেবাকে অগ্রাধিকার দিয়ে<br>প্রকৌশল সমাধান।", "about.associated":"সংশ্লিষ্ট প্রতিষ্ঠান: ক্রাউন টিভেট ইনস্টিটিউট, কক্সবাজার।",
      "about.link":"আমাদের সম্পর্কে জানুন <span>→</span>",
      "services.eyebrow":"আমাদের কার্যক্রম", "services.title":"আমাদের ইঞ্জিনিয়ারিং <span>সেবাসমূহ</span>", "services.intro":"সঠিক যন্ত্রপাতি নির্বাচন থেকে স্থাপন ও পরবর্তী সহায়তা—আপনার প্রয়োজন জানাতে আমাদের সঙ্গে যোগাযোগ করুন।",
      "service.ac.title":"এয়ার কন্ডিশনিং", "service.ac.desc":"এসি সরবরাহ, স্থাপন, রক্ষণাবেক্ষণ, ত্রুটি নির্ণয় ও সার্ভিসিং।", "service.ac.link":"যোগাযোগ করুন →", "service.ac.alt":"ওয়াল-মাউন্টেড এয়ার কন্ডিশনার সার্ভিস করছেন একজন টেকনিশিয়ান",
      "service.refrig.title":"রেফ্রিজারেশন ও গিজার", "service.refrig.desc":"কুলিং যন্ত্রপাতি, রেফ্রিজারেশন এবং পানি গরম করার সমাধান।", "service.refrig.link":"যোগাযোগ করুন →", "service.refrig.alt":"বাণিজ্যিক রেফ্রিজারেশন যন্ত্রপাতি সার্ভিস করছেন একজন টেকনিশিয়ান",
      "service.generator.title":"জেনারেটর সমাধান", "service.generator.desc":"জেনারেটর সরবরাহ, স্থাপন, সার্ভিসিং ও খুচরা যন্ত্রাংশ সহায়তা।", "service.generator.link":"যোগাযোগ করুন →", "service.generator.alt":"শিল্প প্রতিষ্ঠানে ডিজেল জেনারেটর স্থাপন",
      "service.backup.title":"আইপিএস / ইউপিএস ও সোলার", "service.backup.desc":"ব্যাকআপ পাওয়ার, ইনভার্টার, ব্যাটারি ও সোলার সিস্টেমের সমাধান।", "service.backup.link":"যোগাযোগ করুন →", "service.backup.alt":"ইনভার্টার ও ব্যাটারিভিত্তিক ব্যাকআপ পাওয়ার সিস্টেম",
      "service.lift.title":"লিফট ও সাব-স্টেশন", "service.lift.desc":"লিফট, সাব-স্টেশন এবং সংশ্লিষ্ট বৈদ্যুতিক সিস্টেমের চাহিদা।", "service.lift.link":"যোগাযোগ করুন →", "service.lift.alt":"এলিভেটরের কন্ট্রোল ক্যাবিনেট পরীক্ষা করছেন একজন প্রকৌশলী",
      "service.pfi.title":"পিএফআই ও ইলেকট্রিক্যাল", "service.pfi.desc":"পাওয়ার ফ্যাক্টর উন্নয়ন এবং বৈদ্যুতিক যন্ত্রাংশ বা সিস্টেম।", "service.pfi.link":"যোগাযোগ করুন →", "service.pfi.alt":"কন্ট্রোল প্যানেল পরীক্ষা করছেন একজন ইলেকট্রিক্যাল টেকনিশিয়ান",
      "products.eyebrow":"পণ্য সংক্রান্ত অনুসন্ধান", "products.title":"আপনার জন্য সঠিক <span>সমাধান</span> খুঁজুন", "products.intro":"ক্যাটাগরি নির্বাচন করে আপনার চাহিদা সরাসরি হোয়াটসঅ্যাপে আমাদের বিক্রয় টিমকে পাঠান।",
      "products.note":"পণ্যের প্রাপ্যতা, বিবরণ ও মূল্য জানতে আমাদের টিমের সঙ্গে যোগাযোগ করুন। <code>products.js</code> ফাইলে পণ্যের কার্ড সম্পাদনা করা যায়।",
      "filters.all":"সব", "filters.power":"পাওয়ার ও ব্যাকআপ", "filters.cooling":"কুলিং", "filters.electrical":"ইলেকট্রিক্যাল", "filters.service":"সেবা",
      "brands.eyebrow":"আমাদের ব্যবসায়িক কার্ডে উল্লেখিত ব্র্যান্ড", "brands.title":"যেসব ব্র্যান্ড ও যন্ত্রপাতি নিয়ে <span>আমরা কাজ করি</span>",
      "brands.disclaimer":"ব্র্যান্ডের নাম অনুসন্ধানের সুবিধার্থে দেখানো হয়েছে। বর্তমান প্রাপ্যতা, ডিলারশিপের অবস্থা ও মডেলের সামঞ্জস্য নিশ্চিত করতে আমাদের সঙ্গে যোগাযোগ করুন।",
      "order.eyebrow":"অনুসন্ধান শুরু করুন", "order.title":"আপনার কী<br><span>প্রয়োজন জানান।</span>",
      "order.intro":"ফর্মটি পূরণ করে হোয়াটসঅ্যাপে যান। আপনার অর্ডার বা সার্ভিসের অনুরোধ আমাদের টিমের জন্য বার্তা হিসেবে তৈরি হবে। এই ওয়েবসাইটে কোনো পেমেন্ট নেওয়া হয় না।",
      "order.point1":"✓ পণ্য সম্পর্কে জানতে", "order.point2":"✓ সার্ভিস বুকিং", "order.point3":"✓ স্থাপনের অনুরোধ", "order.point4":"✓ প্রকল্পের কোটেশন",
      "form.title":"কোটেশন / মূল্য জানতে চান?", "form.subtitle":"আপনার তথ্যসহ হোয়াটসঅ্যাপ খুলবে।", "form.name":"পূর্ণ নাম", "form.phone":"ফোন নম্বর", "form.location":"অবস্থান", "form.type":"আপনার কী প্রয়োজন?", "form.item":"পণ্য / মডেল / ক্ষমতা (জানা থাকলে)", "form.quantity":"পরিমাণ", "form.details":"অতিরিক্ত প্রয়োজনীয়তা",
      "form.submit":"হোয়াটসঅ্যাপে অনুসন্ধান পাঠান <span>↗</span>", "form.foot":"আপনার বার্তাসহ হোয়াটসঅ্যাপ খুলবে। অনুসন্ধান পাঠাতে বার্তাটি দেখে Send চাপুন। এই ওয়েবসাইট আপনার তথ্য সংরক্ষণ করে না।",
      "form.bnfoot":"আপনার বার্তাসহ হোয়াটসঅ্যাপ খুলবে। অর্ডার বা সার্ভিসের অনুরোধ পাঠাতে Send বাটনে চাপ দিন।",
      "placeholder.name":"আপনার নাম", "placeholder.phone":"01XXXXXXXXX", "placeholder.location":"আপনার এলাকা / জেলা", "placeholder.item":"যেমন: জেনারেটরের ক্ষমতা, এসির টন, মডেল", "placeholder.quantity":"যেমন: ১", "placeholder.details":"ক্ষমতা, বিবরণ, পছন্দের তারিখ বা প্রকল্পের তথ্য লিখুন",
      "option.choose":"পণ্য বা সেবা নির্বাচন করুন", "option.ac":"এয়ার কন্ডিশনিং", "option.refrigeration":"রেফ্রিজারেশন / গিজার", "option.generator":"জেনারেটর", "option.backup":"আইপিএস / ইউপিএস / সোলার", "option.lift":"লিফট / সাব-স্টেশন", "option.pfi":"পিএফআই / ইলেকট্রিক্যাল", "option.other":"অন্যান্য পণ্য বা সেবা",
      "contact.eyebrow":"এনার্জি ক্রাউনের সঙ্গে যোগাযোগ", "contact.title":"আপনার প্রয়োজন<br><span>নিয়ে আলোচনা করুন।</span>", "contact.intro":"পণ্যের তথ্য, সার্ভিসের অনুরোধ ও প্রকল্পের কোটেশনের জন্য আমাদের সঙ্গে যোগাযোগ করুন।", "contact.phone":"ফোন / হোয়াটসঅ্যাপ", "contact.email":"ইমেইল", "contact.location":"অবস্থান", "contact.address":"কক্সবাজার, বাংলাদেশ", "contact.button":"হোয়াটসঅ্যাপে কথা বলুন ↗", "footer.tagline":"জীবনকে আরও সুন্দর করে তুলি।",
      "card.enquire":"জানতে চান →", "card.quote":"কোটেশন চাই", "card.book":"সার্ভিস বুক করুন", "status.opening":"আপনার অনুসন্ধানসহ হোয়াটসঅ্যাপ খুলছে। অনুরোধ পাঠাতে WhatsApp-এ Send চাপুন।", "status.badnumber":"হোয়াটসঅ্যাপ নম্বর সঠিকভাবে সেট করা নেই। config.js ফাইলের whatsappNumber পরীক্ষা করুন।"
    }
  };

  const typeLabelsBn = {
    "Air conditioning":"এয়ার কন্ডিশনিং", "Refrigeration / Geyser":"রেফ্রিজারেশন / গিজার", "Generator":"জেনারেটর",
    "IPS / UPS / Solar":"আইপিএস / ইউপিএস / সোলার", "Lift / Sub-station":"লিফট / সাব-স্টেশন", "PFI / Electrical":"পিএফআই / ইলেকট্রিক্যাল",
    "Other product or service":"অন্যান্য পণ্য বা সেবা",
    "Diesel Generator Solutions":"ডিজেল জেনারেটর সমাধান", "IPS & UPS Systems":"আইপিএস ও ইউপিএস সিস্টেম", "Solar Power Systems":"সোলার পাওয়ার সিস্টেম",
    "Air Conditioning":"এয়ার কন্ডিশনিং", "Refrigeration & Geyser":"রেফ্রিজারেশন ও গিজার", "Sub-station & Electrical":"সাব-স্টেশন ও ইলেকট্রিক্যাল",
    "Lift & Elevator Solutions":"লিফট ও এলিভেটর সমাধান", "Technical Service & Maintenance":"টেকনিক্যাল সার্ভিস ও রক্ষণাবেক্ষণ"
  };
  const waLink = (message) => `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  const defaultMessage = () => currentLanguage === "bn"
    ? "আসসালামু আলাইকুম, আমি এনার্জি ক্রাউন বাংলাদেশের পণ্য ও সেবা সম্পর্কে জানতে চাই।"
    : `Hello ${cfg.companyName || "Energy Crown Bangladesh"}, I would like to know more about your products and services.`;

  function setRequestType(value) {
    if (!requestSelect || !value) return;
    let option = Array.from(requestSelect.options).find((item) => item.value === value);
    if (!option) {
      option = new Option(value, value);
      option.dataset.enLabel = value;
      option.dataset.bnLabel = typeLabelsBn[value] || value;
      requestSelect.add(option);
    }
    if (option.dataset.enLabel) option.textContent = currentLanguage === "bn" ? (option.dataset.bnLabel || value) : option.dataset.enLabel;
    requestSelect.value = value;
  }

  function renderProducts(filter = "all") {
    if (!grid) return;
    const items = products.filter((product) => filter === "all" || product.category === filter);
    grid.innerHTML = items.map((product) => {
      const name = currentLanguage === "bn" ? (product.name_bn || product.name) : product.name;
      const tag = currentLanguage === "bn" ? (product.tag_bn || product.tag) : product.tag;
      const description = currentLanguage === "bn" ? (product.description_bn || product.description) : product.description;
      const price = currentLanguage === "bn" ? (product.price_bn || (product.price === "Book a service" ? "সার্ভিস বুক করুন" : "কোটেশন চাই")) : (product.price || "Request a quote");
      const enquire = translations[currentLanguage]["card.enquire"];
      return `<article class="product-card">
        <div class="product-visual"><img src="${product.image}" alt="${name.replace(/"/g,"&quot;")}" loading="lazy" decoding="async"><small>${tag || "Enquiry"}</small></div>
        <div class="product-info"><h3>${name}</h3><p>${description || "Contact our team for details."}</p>
          <div class="product-bottom"><strong>${price}</strong><button type="button" class="mini-order" data-product="${product.name.replace(/"/g,"&quot;")}">${enquire}</button></div>
        </div>
      </article>`;
    }).join("");
    grid.querySelectorAll("[data-product]").forEach((button) => button.addEventListener("click", () => {
      setRequestType(button.dataset.product);
      document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
      document.querySelector('[name="item"]')?.focus({ preventScroll: true });
    }));
  }

  function applyLanguage(language) {
    currentLanguage = language === "bn" ? "bn" : "en";
    const dictionary = translations[currentLanguage];
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const translation = dictionary[element.dataset.i18n];
      if (translation !== undefined) element.innerHTML = translation;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const translation = dictionary[element.dataset.i18nPlaceholder];
      if (translation !== undefined) element.setAttribute("placeholder", translation);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const translation = dictionary[element.dataset.i18nAlt];
      if (translation !== undefined) element.setAttribute("alt", translation);
    });
    if (languageButton) {
      languageButton.textContent = currentLanguage === "en" ? "বাংলা" : "English";
      languageButton.setAttribute("aria-pressed", String(currentLanguage === "bn"));
      languageButton.setAttribute("aria-label", currentLanguage === "en" ? "বাংলায় দেখুন" : "View in English");
    }
    document.title = currentLanguage === "bn" ? "এনার্জি ক্রাউন বাংলাদেশ | ইঞ্জিনিয়ারিং ও পাওয়ার সলিউশন" : "Energy Crown Bangladesh | Engineering & Power Solutions";
    ["contact-whatsapp", "floating-whatsapp"].forEach((id) => { const link = document.getElementById(id); if (link && waNumber) link.href = waLink(defaultMessage()); });
    document.querySelectorAll("#request-type option[data-i18n]").forEach((option) => {
      const translation = dictionary[option.dataset.i18n];
      if (translation !== undefined) option.textContent = translation;
    });
    document.querySelectorAll("#request-type option[data-en-label]").forEach((option) => {
      option.textContent = currentLanguage === "bn" ? (option.dataset.bnLabel || option.dataset.enLabel) : option.dataset.enLabel;
    });
    renderProducts(document.querySelector(".filter.active")?.dataset.filter || "all");
    try { localStorage.setItem("ecb-language-v3.1", currentLanguage); } catch (_) { /* storage may be disabled */ }
  }

  ["contact-whatsapp", "floating-whatsapp"].forEach((id) => {
    const element = document.getElementById(id);
    if (element && waNumber) {
      element.href = waLink(defaultMessage());
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
  });

  renderProducts();
  document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter || "all");
  }));
  document.querySelectorAll("[data-service]").forEach((link) => link.addEventListener("click", () => setRequestType(link.dataset.service)));

  languageButton?.addEventListener("click", () => applyLanguage(currentLanguage === "en" ? "bn" : "en"));

  const form = document.getElementById("order-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!/^\d{10,15}$/.test(waNumber)) {
      if (formStatus) formStatus.textContent = translations[currentLanguage]["status.badnumber"];
      return;
    }
    const data = new FormData(form);
    const value = (key, fallback = currentLanguage === "bn" ? "উল্লেখ করা হয়নি" : "Not provided") => String(data.get(key) || "").trim() || fallback;
    const type = value("type");
    const fields = {
      name: value("name"), phone: value("phone"), location: value("location"),
      type: currentLanguage === "bn" ? (typeLabelsBn[type] || type) : type,
      item: value("item"), quantity: value("quantity"),
      details: value("details", currentLanguage === "bn" ? "অতিরিক্ত তথ্য নেই" : "No additional details")
    };
    const message = currentLanguage === "bn" ? [
      `*ওয়েবসাইট থেকে নতুন অনুসন্ধান — ${cfg.companyName || "Energy Crown Bangladesh"}*`,
      "", `*গ্রাহকের নাম:* ${fields.name}`, `*ফোন:* ${fields.phone}`,
      `*অবস্থান:* ${fields.location}`, `*পণ্য / সেবা:* ${fields.type}`,
      `*পণ্য / মডেল / ক্ষমতা:* ${fields.item}`, `*পরিমাণ:* ${fields.quantity}`,
      `*অতিরিক্ত প্রয়োজনীয়তা:* ${fields.details}`,
      "", "পণ্যের প্রাপ্যতা, মূল্য ও পরবর্তী করণীয় জানাতে অনুগ্রহ করে যোগাযোগ করুন।"
    ].join("\n") : [
      `*New website enquiry — ${cfg.companyName || "Energy Crown Bangladesh"}*`,
      "", `*Customer name:* ${fields.name}`, `*Customer phone:* ${fields.phone}`,
      `*Location:* ${fields.location}`, `*Product / service:* ${fields.type}`,
      `*Product / model / capacity:* ${fields.item}`, `*Quantity:* ${fields.quantity}`,
      `*Requirements:* ${fields.details}`,
      "", "Please contact me with availability, pricing and next steps."
    ].join("\n");
    if (formStatus) formStatus.textContent = translations[currentLanguage]["status.opening"];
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
  // New visitors see Bangla by default. A valid language choice is remembered per browser.
  let savedLanguage = "bn";
  try {
    const storedLanguage = localStorage.getItem("ecb-language-v3.1");
    if (storedLanguage === "bn" || storedLanguage === "en") savedLanguage = storedLanguage;
  } catch (_) { /* use Bangla when storage is unavailable */ }
  applyLanguage(savedLanguage);
})();
