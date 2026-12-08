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

// Maattabel van de effen longsleeves, plat gemeten in cm
window.AIKELO_SIZE_CHART = [
  // maat, halve borstbreedte (oksel tot oksel), lengte, mouwlengte
  ['XXS', 50, 65, 60.5], ['XS', 52, 68, 61.5], ['S', 54, 72, 63], ['M', 58, 76, 64.5],
  ['L', 61, 78, 65], ['XL', 64, 80, 65.5], ['XXL', 68, 82, 66], ['3XL', 72, 84, 66.5]
];

window.AIKELO_CATEGORIES = {
  longsleeves: { name: 'Longsleeves', blurb: 'Longsleeves met print voor en achter.' },
  hoodies:     { name: 'Hoodies',     blurb: 'Zware hoodies, groot op de rug.' }
};

(function () {
  var LS_SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL']; // maattabel: AIKELO_SIZE_CHART hieronder
  var STREEP_SIZES = ['S', 'M', 'L', 'XL'];
  // stof en afwerking van de effen longsleeves
  var LS_FABRIC = '100% biologisch katoen, single jersey, voorgewassen';
  var HOODIE_SIZES = ['S', 'M', 'L', 'XL'];

  window.AIKELO_PRODUCTS = [
    {
      id: 'longsleeve-logo', code: 'E', cat: 'longsleeves',
      name: 'Longsleeve', price: 69.99, img: 'ls-logo',
      colors: ['zwart'], sizes: LS_SIZES, fabric: LS_FABRIC,
      short: 'Zwarte longsleeve met aikelo op de borst.',
      desc: 'De basis van alles. Een zwarte longsleeve met aikelo groot over de borst, zodat iedereen ziet waar hij vandaan komt. Achterop, laag bij de zoom, zegt hij het nog één keer zachtjes: made to live in. Onder een jas, over een hoodie of gewoon los: hij past overal bij en wordt alleen maar beter.',
      details: ['Normale pasvorm, valt recht', 'Print aikelo groot op de borst', 'Kleine print “made to live in” onderaan de rug', 'Halsboord in 1x1-rib'],
      isNew: true
    },
    {
      id: 'longsleeve-motto', code: 'A', cat: 'longsleeves',
      name: 'Longsleeve', price: 69.99, img: 'ls-motto',
      colors: ['navy'], sizes: LS_SIZES, fabric: LS_FABRIC,
      short: 'Navy longsleeve met “made to live in” op de rug.',
      desc: 'Van voren zie je bijna niks, alleen een klein aikelo bij de zoom. Maar draai je om, dan staat het er groot: made to live in. Ons motto in witte letters op diep navy. Voor de dagen dat je niks hoeft te zeggen, omdat je rug het al doet.',
      details: ['Normale pasvorm, valt recht', 'Grote print “made to live in” op de rug', 'Kleine print aikelo bij de zoom', 'Halsboord in 1x1-rib'],
      isNew: true
    },
    {
      id: 'longsleeve-01', code: '01', cat: 'longsleeves',
      name: 'Longsleeve', price: 69.99, img: 'ls-01',
      colors: ['groen'], sizes: LS_SIZES, fabric: LS_FABRIC,
      short: 'Groene longsleeve met een groot 01 op de rug.',
      desc: 'Elk merk heeft een begin. Dit is het onze. Een groot 01 over de hele rug met een klein aikelo eronder, op een groen dat je niet overal ziet. Van voren staat “made to live in” op de borst. Voor wie er vanaf het begin bij is.',
      details: ['Normale pasvorm, valt recht', 'Grote print 01 met aikelo op de rug', 'Print “made to live in” op de borst', 'Halsboord in 1x1-rib'],
      isNew: true
    },
    {
      id: 'longsleeve-livein', code: 'L', cat: 'longsleeves',
      name: 'Longsleeve', price: 69.99, img: 'ls-livein',
      colors: ['wit'], sizes: LS_SIZES, fabric: LS_FABRIC,
      short: 'Witte longsleeve met “live in” in bordeaux op de rug.',
      desc: 'made to, klein. live in, groot. Want daar draait het om: kleding waar je echt in leeft. Op de rug in diep bordeaux, op een frisse witte longsleeve. Van voren alleen een klein bordeaux aikelo op de borst. In de zomer los, in de winter onder je jas.',
      details: ['Normale pasvorm, valt recht', 'Grote print “made to live in” in bordeaux op de rug', 'Kleine bordeaux print aikelo op de borst', 'Halsboord in 1x1-rib'],
      isNew: true
    },
    {
      id: 'longsleeve-streep', code: 'S', cat: 'longsleeves',
      name: 'Gestreepte longsleeve', price: 74.99, img: 'streep',
      colors: ['navy', 'groen', 'zwart'], sizes: STREEP_SIZES, soon: true,
      short: 'Wit met gekleurde strepen, print direct over de strepen.',
      desc: 'Een klassieke streep, maar dan van ons. Wit met navy, groen of zwart, een effen boord in dezelfde kleur en een vette aikelo dwars over de strepen heen: rood op navy en zwart, geel op groen. Voelt als zomer aan zee, ook in november.',
      details: ['Gestreept, met effen boord en zoom in dezelfde kleur', 'Print aikelo over de strepen, voor en achter', 'Rode print op navy en zwart, gele print op groen'],
      isNew: true
    },
    {
      id: 'hoodie-verticaal', code: '11', cat: 'hoodies',
      name: 'Hoodie', price: 84.99, img: 'hoodie-11',
      colors: ['navy', 'zwart'], sizes: HOODIE_SIZES, soon: true,
      short: 'aikelo in grote letters van boven naar beneden over de rug.',
      desc: 'Op de rug aikelo in grote witte letters, van de capuchon tot de zoom. Van voren alleen een klein aikelo bij de zoom.',
      isNew: true
    },
    {
      id: 'hoodie-boog', code: '5', cat: 'hoodies',
      name: 'Hoodie', price: 84.99, img: 'hoodie-5',
      colors: ['bordeaux'], sizes: HOODIE_SIZES, soon: true,
      short: '“MADE TO LIVE IN” in een boog over de rug.',
      desc: 'Bordeaux, met op de rug “MADE TO LIVE IN” in een grote boog en 2026 eronder. Van voren een klein aikelo op de borst.',
      isNew: true
    },
    {
      id: 'hoodie-01', code: '6', cat: 'hoodies',
      name: 'Hoodie', price: 84.99, img: 'hoodie-6',
      colors: ['grijs'], sizes: HOODIE_SIZES, soon: true,
      short: 'Grijs, met een groot “01.” en aikelo op de rug.',
      desc: 'Grijs, met op de rug een groot “01.” en daaronder aikelo. Van voren een klein aikelo op de borst, en bij de zoom “made to live in” en 2026.',
      isNew: true
    },
    {
      id: 'hoodie-motto', code: '14', cat: 'hoodies',
      name: 'Hoodie', price: 84.99, img: 'hoodie-14',
      colors: ['groen'], sizes: HOODIE_SIZES, soon: true,
      short: '“made to live in” onder elkaar op de rug.',
      desc: 'Groen, met op de rug “made to live in” onder elkaar in witte letters. Van voren een klein aikelo op de borst.',
      isNew: true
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
