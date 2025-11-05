# Storefront Onboarding — Public Demo

MVP de onboarding (estilo Apple-clean) para **Storefront by Datanest**. Listo para deploy en **Vercel**.

## Demo local
```bash
npm i
npm run dev
# http://localhost:3000
```

## Tests
```bash
npm run test
```

## Deploy en Vercel (recomendado)
1. Crea un repo en GitHub: `storefront-onboarding-demo`.
2. Sube estos archivos (o conectá Vercel al repo).
3. En Vercel: **Add New… → Project → Import from GitHub**.
4. Framework: **Next.js** (detecta solo). Build: `next build`.
5. Deploy. Te dará una URL tipo `https://storefront-onboarding-demo.vercel.app`.

> No hay env vars. Tailwind ya viene configurado.
