# Urban Hospitality Catering (RTL)

Premium Hebrew (RTL) company homepage for a catering business, built with React + TypeScript + Vite.

## Run

- Dev (local): `npm run dev`
- Dev (LAN / host network): `npm run dev:host`
- Build: `npm run build`
- Preview build (local): `npm run preview`
- Preview build (LAN / host network): `npm run preview:host`
- Tests: `npm run test`

## Host Network Preview

1. Start server:
   - Dev: `npm run dev:host`
   - Built preview: `npm run build && npm run preview:host`
2. Get your machine IP (Windows): `ipconfig`
3. Open from another device on same network:
   - Dev: `http://<YOUR_IP>:5173`
   - Preview: `http://<YOUR_IP>:4173`

If another device cannot connect, allow Node.js in Windows Firewall for private networks.
