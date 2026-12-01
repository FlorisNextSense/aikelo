/* =========================================================
   AIKELO — productcatalogus
   Pas hier prijzen, kleuren, maten en teksten aan.
   Afbeeldingen staan in /img/p/<bestand>-voor.svg en -achter.svg
   ========================================================= */

window.AIKELO_CONFIG = {
  // ⚠️ Vul je eigen gegevens in
  email: 'aikelo.clothing@gmail.com',         // hier komen bestellingen en vragen binnen
  instagram: 'aikelo.clothing',            // zonder @
  tiktok: 'aikelo.clothing',               // zonder @
  shippingCost: 4.95,              // verzendkosten NL
  freeShippingFrom: 100,           // gratis verzending vanaf dit bedrag
  deliveryText: '3 tot 5 werkdagen',
  // EmailJS (optioneel, zie README). Leeg = bestelling gaat via het mailprogramma van de klant.
  emailjs: { publicKey: '', serviceId: '', templateOrder: '', templateCustomer: '' }
};

window.AIKELO_COLORS = {
  wit:              { name: 'Wit',              hex: '#F7F5F0' },
  navy:             { name: 'Navy',             hex: '#0F1630' },
  bordeaux:         { name: 'Bordeaux',         hex: '#5E2B33' },
  groen:            { name: 'Groen',            hex: '#59675C' },
  grijs:            { name: 'Grijs',            hex: '#9A9A9A' },
  zwart:            { name: 'Zwart',            hex: '#161616' }
};

// Maattabel van de effen longsleeves, plat gemeten in cm (kan tot 2,5 cm afwijken)
window.AIKELO_SIZE_CHART = [
  // maat, breedte (oksel tot oksel), lengte
  ['S', 52, 70.5], ['M', 56, 73.5], ['L', 60, 76.5], ['XL', 64, 79.5], ['2XL', 68, 82.5], ['3XL', 72, 85.5]
];

window.AIKELO_CATEGORIES = {
  longsleeves: { name: 'Longsleeves', blurb: 'Longsleeves met print voor en achter.' }
};

(function () {
  var LS_SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL']; // maattabel: AIKELO_SIZE_CHART hieronder
  var STREEP_SIZES = ['S', 'M', 'L', 'XL'];

  window.AIKELO_PRODUCTS = [
    {
      id: 'longsleeve-motto', code: 'A', cat: 'longsleeves',
      name: 'Longsleeve Made to live in', price: 39.95, img: 'ls-motto',
      colors: ['navy'], sizes: LS_SIZES,
      short: '“made to live in.” groot op de rug, klein aikelo bij de zoom.',
      desc: 'Op de rug “made to live in.” in grote witte letters. Van voren alleen een klein aikelo bij de zoom.',
      isNew: true
    },
    {
      id: 'longsleeve-stuiterend', code: 'A', cat: 'longsleeves',
      name: 'Longsleeve Stuiterend', price: 39.95, img: 'ls-stuiterend',
      colors: ['wit'], sizes: LS_SIZES,
      short: 'Losse letters die over de rug stuiteren, een molentje bij de zoom.',
      desc: 'De letters van aikelo vallen los over je rug, alsof ze net zijn neergegooid. Onderaan de rug een klein molentje tussen “made to” en “live in”. Voor een klein aikelo-woordje op de borst en “made to live in · 2026” bij de zoom.',
      isNew: true
    },
    {
      id: 'longsleeve-groot', code: 'C', cat: 'longsleeves',
      name: 'Longsleeve Groot', price: 39.95, img: 'ls-groot',
      colors: ['wit'], sizes: LS_SIZES,
      short: 'Vette bordeaux letters “made to live in.” op de rug.',
      desc: 'Wit, met op de rug “made to live in.” in dikke bordeaux letters. Van voren een klein bordeaux aikelo op de borst.',
      isNew: true
    },
    {
      id: 'longsleeve-logo', code: 'E', cat: 'longsleeves',
      name: 'Longsleeve Logo', price: 39.95, img: 'ls-logo',
      colors: ['zwart'], sizes: LS_SIZES,
      short: 'Zwart, aikelo over de borst, klein motto op de rug.',
      desc: 'Zwart met aikelo groot over de borst. Op de rug, laag bij de zoom, een klein “made to live in”.',
      isNew: true
    },
    {
      id: 'longsleeve-streep', code: 'S', cat: 'longsleeves',
      name: 'Longsleeve Streep', price: 39.95, img: 'streep',
      colors: ['navy', 'groen', 'zwart'], sizes: STREEP_SIZES, soon: true,
      short: 'Wit met gekleurde strepen, print direct over de strepen.',
      desc: 'Een klassieke streep in wit met navy, groen of zwart, met een effen boord in dezelfde kleur. De aikelo-print staat direct over de strepen heen: rood op navy en zwart, geel op groen.',
      isNew: false
    }
  ];

  // Elke kleur wordt een los product in de lijst (bijv. Longsleeve Echo in bordeaux)
  var flat = [];
  window.AIKELO_PRODUCTS.forEach(function (p) {
    p.colors.forEach(function (c) {
      var v = {};
      for (var k in p) v[k] = p[k];
      v.id = p.id + '-' + c;
      v.base = p.id;
      v.colors = [c];
      v.soon = !!p.soon; // soon: true bij een product = nog Coming soon, niet te bestellen
      flat.push(v);
    });
  });
  // volgorde in de lijst: eerst wat te koop is, dan wat binnenkort komt (verder de volgorde hierboven)
  flat.sort(function (x, y) { return (x.soon ? 1 : 0) - (y.soon ? 1 : 0); });
  window.AIKELO_PRODUCTS = flat;
})();
