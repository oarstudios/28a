# 28A Films — Cinema Beyond Capital

React/Vite rebuild based on the approved colorful homepage design and the previous PUBA source. Includes Home, Studio / Vision, Craft / Services and Contact. Talent/profile submissions and contact forms have been removed; former talent and submit-profile routes redirect to Contact.

## Local development
1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install`.
3. Run `npm run dev`.
4. Run `npm run build` to generate the static website in `dist`.

## Contact details
Email: sahil@28afilms.in
Phone and WhatsApp: +91 93720 71103
Optional environment variables are documented in .env.example. Links use mailto:, tel: and wa.me. No personal information is collected by this frontend.

Artwork: concept-generated illustrative hero artwork; service photos from the user's previous project. The logo is a temporary typographic wordmark.

Hash routes work on static hosting without rewrites. For clean URLs, use VITE_ROUTER_MODE=browser and configure your host to serve index.html for app routes.
