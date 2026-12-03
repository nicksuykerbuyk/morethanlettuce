# More Than Lettuce

Statische nabouw van morethanlettuce.be (oorspronkelijk WordPress met Themify Ultra), als test voor het ombouwen van klantsites.

- Alle bestanden staan in `public/` — gewone HTML, CSS en JS, geen build-stap.
- Afbeeldingen en lettertypes (Courgette, Public Sans) staan zelf in de repo, er wordt niets van Google of de oude site geladen.
- Elke push naar `main` wordt automatisch gepubliceerd via Cloudflare Workers Builds (Worker `morethanlettuce`).

Lokaal bekijken:

```
npx wrangler dev
```
