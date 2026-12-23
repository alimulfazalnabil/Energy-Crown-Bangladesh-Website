# Energy Crown Bangladesh — deployment-ready static website

This is a responsive company website for Energy Crown Bangladesh, created from the supplied business-card information. It can be hosted on ordinary Apache/LiteSpeed shared hosting such as cPanel. No Node.js, database or build process is required.

## WhatsApp enquiry and order flow

1. Customer chooses a product or service and fills in the form.
2. The site prepares a structured WhatsApp message with the customer's name, phone, location, selected request, product/model, quantity and requirements.
3. WhatsApp opens on the customer's device or browser.
4. The customer reviews the message and presses **Send** to submit it to Energy Crown.

**Important limitation:** A normal website cannot silently send WhatsApp messages on behalf of a visitor. The visitor must press Send. Fully server-automated WhatsApp delivery requires a backend and Meta WhatsApp Business Platform / Cloud API setup, including approved credentials and template handling where applicable. This package intentionally does not include or expose API credentials.

The website does not store orders, accept payments or create an order-management record. The WhatsApp conversation is the handoff point.

## Mandatory checks before going live

- Confirm `whatsappNumber` in `config.js` is the correct business WhatsApp number and that it can receive messages. It is currently set to `8801301666971`, based on the supplied card.
- Confirm the alternate phone `+880 1823-231803` and email `ecb.coxsbazar@gmail.com`.
- Confirm the public business address and map location before adding them; only Cox's Bazar is currently shown.
- Verify current stock, prices, product models, service coverage, brand/dealership rights, warranty terms and business claims before publishing such details.
- Replace the enquiry-category cards in `products.js` with the actual product catalogue when available.
- Check the site on Android, iPhone and desktop, and test a full WhatsApp enquiry before advertising the website.

## Deploy on cPanel

1. Download and extract the ZIP on your computer.
2. In cPanel, open **File Manager** and go to `public_html/` (or the document root for your intended domain/subdomain).
3. Upload the contents of the `energy-crown-bangladesh` folder. Make sure `index.html` is directly inside the document root, not one directory deeper.
4. Keep `.htaccess`, `assets/`, `config.js`, `products.js`, `app.js`, `styles.css`, `site.webmanifest`, `robots.txt` and `404.html` together.
5. Enable AutoSSL / SSL for the domain. Once HTTPS works, uncomment the three HTTPS redirect lines near the bottom of `.htaccess`.
6. Open the domain in a private/incognito browser window and submit a test enquiry.

## Configure the website

- `config.js`: company name, WhatsApp number, secondary phone and email.
- `products.js`: product and service enquiry cards. Current entries are service categories, not verified stock listings.
- `index.html`: page content, business profile, phone numbers, services and contact details.
- `styles.css`: visual theme and responsive layout.

## Included files

- `index.html` — homepage and page sections
- `styles.css` — responsive styling
- `app.js` — catalogue filters, form validation, mobile navigation and WhatsApp message generation
- `config.js` — contact configuration
- `products.js` — editable product/service enquiry catalogue
- `assets/brand-mark.svg`, `assets/favicon.svg` — vector brand mark and favicon
- `.htaccess` — cPanel/Apache/LiteSpeed defaults, compression, cache and security headers
- `404.html` — custom not-found page
- `robots.txt` — crawler access policy
- `site.webmanifest` — lightweight install metadata

## Source accuracy

The company name, services, brand names, email and phone numbers are transcribed from the supplied business-card photos. Brand names are presented as enquiry context only; their inclusion does not establish dealership or authorization status. No prices, stock levels, certifications, warranties, project references or exact street address are invented.
