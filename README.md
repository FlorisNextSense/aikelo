# AIKELO — webshop

*made to live in.* De website van aikelo: longsleeves en hoodies uit eigen schetsen.

Statische site (HTML, CSS en JavaScript), geen build-stap nodig. Alles wat online komt staat in [public/](public/).

## Lokaal bekijken

```bash
python3 scripts/serve.py
```

Open daarna http://localhost:8080.

## Wat zit erin

| Pagina | Bestand |
|---|---|
| Home | `public/index.html` |
| Coming soon-scherm (online op élke pagina als `COMING_SOON: "true"` in `.github/workflows/pages.yml` staat; lokaal zie je gewoon de winkel) | `public/coming-soon.html` |
| Shop met filters (soort, kleur, sorteren) | `public/shop.html` |
| Productpagina (kleur, maat, aantal, voor- en achterkant, zoom, maattabel) | `public/product.html?id=…` |
| Winkelmandje (schuift in vanaf rechts op elke pagina, bewaard in de browser) | `public/js/app.js` |
| Afrekenen → bedankpagina | `public/afrekenen.html`, `public/bedankt.html` |
| Lookbook (elk ontwerp groot, voor- en achterkant) | `public/lookbook.html` |
| Wishlist (hartje op elk product, bewaard in de browser) | `public/wishlist.html` |
| Zoeken (knop in de header, zoekt op naam, soort en kleur) | `public/js/app.js` |
| Over, Contact, Klantenservice (verzending, retour, maten, FAQ), Voorwaarden, Privacy, 404 | `public/*.html` |

## Aanpassen

**Producten, prijzen, kleuren en maten** staan allemaal in [public/js/products.js](public/js/products.js).
Bovenin dat bestand staat ook `AIKELO_CONFIG`: e-mailadres, Instagram, verzendkosten en de grens voor gratis verzending.

Productafbeeldingen staan in `public/img/p/` als `<product>-<kleur>-voor.svg` en `-achter.svg`.
Ze komen uit het ontwerpbestand "Logo AIKELO" op claude.ai en zijn uitgepakt met `scripts/extract.py` en `scripts/copy_images.py`.
Echte productfoto's later? Zet ze ernaast (bijvoorbeeld `.jpg`) en pas de functie `img()` in `public/js/app.js` aan.

## Bestellingen ontvangen

Zonder verdere instellingen opent "Bestelling plaatsen" het mailprogramma van de klant, met de hele bestelling al ingevuld, gericht aan `AIKELO_CONFIG.email`.

Beter: koppel **EmailJS** (gratis tot 200 mails per maand), dan komt de bestelling direct binnen en krijgt de klant automatisch een bevestiging:

1. Maak een account op emailjs.com en koppel je mailbox (Email Services → Service ID).
2. Maak twee templates (Email Templates): één naar jezelf, één naar `{{customer_email}}`.
   Beschikbare velden: `order_number`, `customer_name`, `customer_email`, `customer_phone`, `address`, `payment`, `note`, `items`, `subtotal`, `shipping`, `total`, `message` (alles als tekst).
3. Vul in `products.js` bij `emailjs` je `publicKey`, `serviceId`, `templateOrder` en `templateCustomer` in.

Betalen gaat nu via een betaalverzoek (Tikkie/iDEAL) of overschrijving dat je zelf na de bestelling stuurt.
Direct online betalen (iDEAL via Mollie of Stripe) vraagt een klein stukje server-code en een account bij die partij.

## Online zetten

De site staat op **GitHub Pages**, op eigen domein https://aikelo.nl (ook bereikbaar via https://florisnextsense.github.io/aikelo/).
Elke push naar `main` wordt automatisch gedeployed via [.github/workflows/pages.yml](.github/workflows/pages.yml) (alleen de map `public/` gaat online).

**Cache:** in de HTML staan de CSS/JS-links als `style.css?v=dev`. Bij elke deploy vervangt de workflow `dev` door het commitnummer,
zodat bezoekers na een wijziging meteen de nieuwe opmaak krijgen in plaats van een oude versie uit hun browser.

Alle links zijn relatief, dus de site werkt ook op een eigen domein of op een andere host.
`404.html` en `coming-soon.html` kiezen zelf de juiste `<base>`: `/aikelo/` op github.io, `/` op aikelo.nl.

**Domein aikelo.nl:** ingesteld bij Settings → Pages → Custom domain. DNS bij de registrar:

| Type | Naam | Waarde |
|---|---|---|
| A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (vier records) |
| AAAA | @ | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| CNAME | www | florisnextsense.github.io |

`firebase.json` staat er nog voor als je later toch naar Firebase Hosting wilt.
