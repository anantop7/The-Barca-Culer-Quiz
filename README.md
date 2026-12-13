# The Barça Culer Quiz

## Deploy from a phone
1. Upload this project to a GitHub repository.
2. Create a new Web Service on Render and connect the repository.
3. Runtime: Node. Build command: `npm install`. Start command: `npm start`.
4. Add environment variable `ADMIN_PASSWORD` with a strong, private password.
5. Deploy. Your public quiz is at the service URL; the admin page is `/admin.html`.

## Analytics notes
The quiz displays a notice explaining that approximate city-level visit analytics are collected. It does not request GPS permission and does not display or persist raw IP addresses. City estimates can be inaccurate, especially on VPNs or mobile carrier networks. Visit and attempt records are kept in server memory and reset when the service restarts/redeploys; use a persistent database for long-term analytics.

Do not use the default admin password in production. Set `ADMIN_PASSWORD` in your hosting provider's environment settings.
