# Energy Crown Bangladesh — bilingual website (v3.1)

Responsive static company website for Energy Crown Bangladesh, Cox's Bazar. This version includes English/Bangla language switching, individual service photography, individual product-card photography and click-to-WhatsApp enquiries. It is compatible with GitHub repositories and ordinary Apache/LiteSpeed shared hosting such as cPanel.

## What changed in v3.1

- Changed first-visit language from English to Bangla.
- Updated the initial HTML language declaration, page title and language-toggle label for Bangla-first loading.
- Preserved browser preference: visitors who choose English continue to see English on their next visit; visitors can switch back to Bangla at any time.
- Filled remaining English strings in the Bangla dictionary, including the associated-concern note, About caption, contact location and WhatsApp form guidance.

## What's included in v3.1

- **Bangla is the default language for first-time visitors.** English is available through the header switcher. The selected language is remembered in the visitor’s browser using the `ecb-language-v3.1` preference key; a saved preference takes precedence on later visits. Existing v3 browser defaults are not carried forward, so the first visit after this update starts in Bangla.
- Bangla text for the main navigation, homepage, company profile, services, catalogue filters, contact details and enquiry form.
- Six separate service photos: air conditioning; refrigeration/geyser; generator; IPS/UPS and solar; lift/sub-station; PFI/electrical.
- Eight separate product-card images, one for each catalogue card.
- Responsive mobile/desktop layouts and lazy-loaded WebP images.
- WhatsApp enquiry form with customer name, phone, location, product/service, model/capacity, quantity and requirements.
- Product category filters, mobile navigation, favicon, SEO/social metadata, custom 404 page, crawler file and cPanel `.htaccess` settings.

## WhatsApp order / enquiry flow

1. A visitor selects a product or service and completes the enquiry form.
2. The site prepares a structured message in the selected language (English or Bangla).
3. WhatsApp opens with the message addressed to the configured business number.
4. The visitor reviews and presses **Send** to submit it to Energy Crown.

**Important:** A regular website cannot silently send a WhatsApp message for a visitor. The visitor must press **Send**. Fully automated delivery requires a server backend and Meta WhatsApp Business Platform / Cloud API credentials and setup. This package does not contain API credentials, payment processing or a database; it does not store enquiries.

## Important checks before publishing

- Confirm `whatsappNumber` in `config.js` is the correct business WhatsApp number and can receive messages. It is set to `8801301666971` based on the supplied business card.
- Confirm the secondary phone `+880 1823-231803` and email `ecb.coxsbazar@gmail.com`.
- Confirm the exact public address before adding a street address or map.
- Verify current stock, prices, product models, service coverage, dealership/authorization status, warranty terms and company claims before publishing them.
- The photos in `assets/images/` are generated illustrative visuals, not verified photographs of Energy Crown projects, staff, stock or installations. Replace them with the company's own approved photographs when available, especially before presenting a picture as evidence of a completed project.
- The catalogue contains enquiry categories, not confirmed stock listings. Edit `products.js` to add actual products, model numbers, specifications and prices supplied by the company.
- Check the website on Android, iPhone and desktop, and send a test WhatsApp enquiry before public promotion.

## Deploy through GitHub

1. Extract the ZIP on your computer.
2. Open your GitHub repository and select **Add file → Upload files**.
3. Upload the contents of the `energy-crown-bangladesh` folder, not the ZIP file itself and not an extra nested folder.
4. Commit the uploaded files to the branch used by your hosting workflow.
5. Keep `index.html` at the repository root if GitHub Pages or your deployment workflow expects it there.

## Deploy on HostSeba cPanel

1. Extract the ZIP locally.
2. In cPanel, open **File Manager** and navigate to `public_html/` (or the document root for the intended domain/subdomain).
3. Upload the contents of the `energy-crown-bangladesh` folder. Ensure `index.html` is directly in the document root.
4. Keep `.htaccess`, `assets/`, `config.js`, `products.js`, `app.js`, `styles.css`, `site.webmanifest`, `robots.txt` and `404.html` in place.
5. Enable AutoSSL / HTTPS. After confirming SSL works, uncomment the three HTTPS redirect lines near the bottom of `.htaccess`.
6. Open the domain in a private browser window. Test both language options, all images and a full WhatsApp enquiry.

## Where to edit

- `config.js`: company name, WhatsApp number, secondary phone and email.
- `products.js`: catalogue titles, bilingual descriptions, categories and image paths.
- `index.html`: company profile, contact information, service list and static page content.
- `app.js`: translations, language switching, filters and WhatsApp message formatting.
- `styles.css`: visual theme and responsive layout.
- `assets/images/services/`: individual service photos.
- `assets/images/products/`: individual product-card photos.
- `assets/images/hero/`: homepage hero image.

## Content source and accuracy

The company name, services, brand names, email and phone numbers were transcribed from the supplied business-card photos. The card identifies Crown TVET Institute, Cox's Bazar as an associated concern; the website describes it as an associated concern and does not imply a subsidiary relationship. Brand names are presented for enquiry context only and do not establish dealership or authorization status. No prices, inventory, certifications, warranties, completed projects or exact street address have been invented.
