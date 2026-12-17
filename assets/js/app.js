/* Hotel Esplendor Cervantes — conmutador de idioma (ES / EN / PT) */
(function () {
  var STORAGE = 'esplendor-lang';

  var dict = {
    es: {
      'meta.title': 'Hotel Esplendor Cervantes — Bienvenidos',
      'hero.title': 'Bienvenidos',
      'hero.subs': 'Bem-vindos<br>Welcome',
      'hours.title': 'Horarios y servicios',
      'c1.l': 'CHECK OUT', 'c1.v': '~11hs', 'c1.s': '',
      'c2.l': 'DESAYUNO BUFFET', 'c2.v': '7am ~ 10:30am', 'c2.s': ' (Piso 6)',
      'c3.l': 'PISCINA CLIMATIZADA, SAUNA Y<br>GYM', 'c3.v': '8:30~22hs', 'c3.s': ' (PB)',
      'c4.l': 'BICIS', 'c4.v': '2 hs de cortesía', 'c4.s': '',
      'c5.l': 'DISPENSER DE AGUA', 'c5.v': '24hs', 'c5.s': ' (PB)',
      'reception': 'Recepción 0',
      'wifi': 'WIFI',
      'band1': 'CENA SHOW',
      'band2': 'CITY TOURS',
      'band3': 'MOVILIDAD',
      'band4': 'BODEGAS',
      'prim.h': 'PRIMUSEUM',
      'prim.body': 'Show de Tango en vivo en una íntima casona de<br>1870 en Ciudad Vieja con una vasta colección de<br>antigüedades, acompañado de un menú de 5<br>pasos y maridaje de vinos nacionales.',
      'prim.rl': 'Cena Show', 'prim.rp': 'U$S 85',
      'prim.i': '(Transporte ida y vuelta incluido)',
      'prim.b': 'Comienzo del Show 20:30 hs.',
      'prim.g': 'Jueves a Domingos',
      'milk.h': 'EL MILONGÓN',
      'milk.body': 'Servicio de Cena Show, con los mejores artistas<br>nacionales en los géneros Milonga, Folklore y<br>Candombe. Reconocido como patrimonio de la<br>cultura uruguaya.',
      'milk.r1l': 'Cena Show', 'milk.r1p': 'U$S 80',
      'milk.r2l': 'Copa Show', 'milk.r2p': 'U$S 40',
      'milk.i': '(No incluye transporte)',
      'milk.b': 'Comienzo del Show 20:30 hs.',
      'milk.g': 'Lunes a Sábados',
      'tours.h': 'TOURS EN BUS O MICRO CON GUÍA',
      'tours.d1': 'Montevideo', 'tours.p1': 'U$S 30', 'tours.t1': ' / TC ', 'tours.tp1': 'U$S 33',
      'tours.d2': 'Punta del Este', 'tours.p2': 'U$S 50', 'tours.t2': ' / TC ', 'tours.tp2': 'U$S 55',
      'tours.d3': 'Colonia del Sacramento', 'tours.p3': 'U$S 75', 'tours.t3': ' / TC ', 'tours.tp3': 'U$S 80',
      'priv.h': 'TOURS PRIVADOS',
      'priv.l': 'Con chofer guía',
      'priv.btn': 'CONSULTAR EN RECEPCIÓN',
      'cars.h': 'ALQUILER DE AUTOS',
      'cars.lines': 'CONSULTAR EN RECEPCIÓN<br>TARIFAS PREFERENCIALES',
      'bike.h': 'ALQUILER DE BICIS',
      'bike.l': '24 hs', 'bike.p': 'U$S 18 / $800',
      'bike.note': '2 hs de cortesía',
      'tr.lines': 'Por servicios de traslados dentro de la ciudad,<br>terminales o aeropuerto, consultar al <b>interno 0</b><br>o por Whatsapp al <b>+598 95 738 806</b>',
      'pizz.h': 'PIZZORNO',
      'pizz.r1l': 'Visita + Degustación', 'pizz.r1p': 'U$S 52',
      'pizz.r2l': 'Visita + Degustación + Almuerzo', 'pizz.r2p': 'U$S 95',
      'odt.t': 'One Day Tour',
      'odt.body': 'Experiencia completa que incluye visita<br>guiada y degustación Master Class en<br>ambas bodegas (Pizzorno y Spinoglio) con<br>almuerzo',
      'odt.p': 'U$S 145',
      'notes.1': 'Las tres experiencias cuentan con traslado',
      'notes.2a': 'incluido de ida y vuelta',
      'notes.2b': ' en bus contratado.',
      'notes.3': 'Consulte por traslados privados.',
      'bouz.h': 'BOUZA',
      'bouz.r1l': 'Visita guiada', 'bouz.r1p': '$ 800',
      'bouz.r2l': 'Visita + Degustación', 'bouz.r2p': '$ 1950',
      'bouz.r3l': 'Traslado por persona', 'bouz.r3p': '$ 770',
      'bouz.l': 'Almuerzo a la carta',
      'cta.1': 'CONSULTAR A RECEPCIÓN',
      'cta.2': 'PARA RESERVAR',
      'ft.name': 'Soriano868',
      'ft.cp': 'CP 11100',
      'ft.ph1': '(+598) 2900 1900',
      'ft.ph2': '(+598 95 738 806)',
      'ft.site': 'esplendorcervantes.com',
      'lang.title': 'Idioma'
    },
    en: {
      'meta.title': 'Hotel Esplendor Cervantes — Welcome',
      'hero.title': 'Welcome',
      'hero.subs': '',
      'hours.title': 'Hours and services',
      'c1.l': 'CHECK-OUT', 'c1.v': '~11:00', 'c1.s': '',
      'c2.l': 'BUFFET BREAKFAST', 'c2.v': '7:00 ~ 10:30', 'c2.s': ' (6th floor)',
      'c3.l': 'HEATED POOL, SAUNA AND GYM', 'c3.v': '8:30 ~ 22:00', 'c3.s': ' (ground floor)',
      'c4.l': 'BICYCLES', 'c4.v': '2 free hours', 'c4.s': '',
      'c5.l': 'WATER DISPENSER', 'c5.v': '24 hours', 'c5.s': ' (ground floor)',
      'reception': 'Reception 0',
      'wifi': 'WIFI',
      'band1': 'DINNER SHOW',
      'band2': 'CITY TOURS',
      'band3': 'MOBILITY',
      'band4': 'WINERIES',
      'prim.h': 'PRIMUSEUM',
      'prim.body': 'Live tango show in an intimate 1870 mansion in<br>Ciudad Vieja, with a vast collection of antiques,<br>accompanied by a 5-course menu and national<br>wine pairing.',
      'prim.rl': 'Dinner Show', 'prim.rp': 'US$ 85',
      'prim.i': '(round-trip transport included)',
      'prim.b': 'Show starts at 20:30',
      'prim.g': 'Thursday to Sunday',
      'milk.h': 'EL MILONGÓN',
      'milk.body': 'Dinner show with the best national artists in the<br>Milonga, Folklore and Candombe genres.<br>Recognized as heritage of Uruguayan culture.',
      'milk.r1l': 'Dinner Show', 'milk.r1p': 'US$ 80',
      'milk.r2l': 'Show with drink', 'milk.r2p': 'US$ 40',
      'milk.i': '(transport not included)',
      'milk.b': 'Show starts at 20:30',
      'milk.g': 'Monday to Saturday',
      'tours.h': 'BUS OR MINIBUS TOURS WITH GUIDE',
      'tours.d1': 'Montevideo', 'tours.p1': 'US$ 30', 'tours.t1': ' / CC', 'tours.tp1': 'US$ 33',
      'tours.d2': 'Punta del Este', 'tours.p2': 'US$ 50', 'tours.t2': ' / CC', 'tours.tp2': 'US$ 55',
      'tours.d3': 'Colonia del Sacramento', 'tours.p3': 'US$ 75', 'tours.t3': ' / CC', 'tours.tp3': 'US$ 80',
      'priv.h': 'PRIVATE TOURS',
      'priv.l': 'With driver-guide',
      'priv.btn': 'ASK AT RECEPTION',
      'cars.h': 'CAR RENTAL',
      'cars.lines': 'ASK AT RECEPTION<br>PREFERRED RATES',
      'bike.h': 'BIKE RENTAL',
      'bike.l': '24h', 'bike.p': 'US$ 18 / $800',
      'bike.note': '2 free hours',
      'tr.lines': 'For transfers within the city, terminals<br>or airport, ask extension <b>0</b> or WhatsApp<br>at <b>+598 95 738 806</b>.',
      'pizz.h': 'PIZZORNO',
      'pizz.r1l': 'Visit + Tasting', 'pizz.r1p': 'US$ 52',
      'pizz.r2l': 'Visit + Tasting + Lunch', 'pizz.r2p': 'US$ 95',
      'odt.t': 'One Day Tour',
      'odt.body': 'Complete experience with a guided visit and<br>Master Class tasting at both wineries (Pizzorno<br>and Spinoglio), with lunch.',
      'odt.p': 'US$ 145',
      'notes.1': 'All three experiences include',
      'notes.2a': 'round-trip transfer',
      'notes.2b': ' by chartered bus.',
      'notes.3': 'Ask about private transfers.',
      'bouz.h': 'BOUZA',
      'bouz.r1l': 'Guided visit', 'bouz.r1p': '$ 800',
      'bouz.r2l': 'Visit + Tasting', 'bouz.r2p': '$ 1950',
      'bouz.r3l': 'Transfer per person', 'bouz.r3p': '$ 770',
      'bouz.l': 'Lunch à la carte',
      'cta.1': 'ASK AT RECEPTION',
      'cta.2': 'TO BOOK',
      'ft.name': 'Soriano 868',
      'ft.cp': 'Postal code 11100',
      'ft.ph1': '(+598) 2900 1900',
      'ft.ph2': '(+598 95 738 806)',
      'ft.site': 'esplendorcervantes.com',
      'lang.title': 'Language'
    },
    pt: {
      'meta.title': 'Hotel Esplendor Cervantes — Bem-vindos',
      'hero.title': 'Bem-vindos',
      'hero.subs': '',
      'hours.title': 'Horários e serviços',
      'c1.l': 'CHECK-OUT', 'c1.v': '~11h', 'c1.s': '',
      'c2.l': 'CAFÉ DA MANHÃ BUFFET', 'c2.v': '7h ~ 10h30', 'c2.s': ' (6º andar)',
      'c3.l': 'PISCINA AQUECIDA, SAUNA E<br>ACADEMIA', 'c3.v': '8h30 ~ 22h', 'c3.s': ' (térreo)',
      'c4.l': 'BICICLETAS', 'c4.v': '2 horas de cortesia', 'c4.s': '',
      'c5.l': 'BEBEDOURO DE ÁGUA', 'c5.v': '24h', 'c5.s': ' (térreo)',
      'reception': 'Recepção 0',
      'wifi': 'WIFI',
      'band1': 'JANTAR SHOW',
      'band2': 'CITY TOURS',
      'band3': 'MOBILIDADE',
      'band4': 'VINÍCOLAS',
      'prim.h': 'PRIMUSEUM',
      'prim.body': 'Show de tango ao vivo num íntimo casarão de<br>1870 em Ciudad Vieja, com um vasto acervo de<br>antiguidades, acompanhado de um menu de 5<br>etapas e harmonização com vinhos nacionais.',
      'prim.rl': 'Jantar Show', 'prim.rp': 'US$ 85',
      'prim.i': '(transporte de ida e volta incluído)',
      'prim.b': 'Início do show: 20h30',
      'prim.g': 'Quinta a domingo',
      'milk.h': 'EL MILONGÓN',
      'milk.body': 'Serviço de jantar-show, com os melhores artistas<br>nacionais nos gêneros Milonga, Folclore e<br>Candombe. Reconhecido como patrimônio da<br>cultura uruguaia.',
      'milk.r1l': 'Jantar Show', 'milk.r1p': 'US$ 80',
      'milk.r2l': 'Show com bebida', 'milk.r2p': 'US$ 40',
      'milk.i': '(não inclui transporte)',
      'milk.b': 'Início do show: 20h30',
      'milk.g': 'Segunda a sábado',
      'tours.h': 'PASSEIOS DE ÔNIBUS OU MICRO COM GUIA',
      'tours.d1': 'Montevidéu', 'tours.p1': 'US$ 30', 'tours.t1': ' / CC', 'tours.tp1': 'US$ 33',
      'tours.d2': 'Punta del Este', 'tours.p2': 'US$ 50', 'tours.t2': ' / CC', 'tours.tp2': 'US$ 55',
      'tours.d3': 'Colônia do Sacramento', 'tours.p3': 'US$ 75', 'tours.t3': ' / CC', 'tours.tp3': 'US$ 80',
      'priv.h': 'PASSEIOS PRIVADOS',
      'priv.l': 'Com motorista-guia',
      'priv.btn': 'CONSULTE NA RECEPÇÃO',
      'cars.h': 'ALUGUEL DE CARROS',
      'cars.lines': 'CONSULTE NA RECEPÇÃO<br>TARIFAS PREFERENCIAIS',
      'bike.h': 'ALUGUEL DE BICICLETAS',
      'bike.l': '24h', 'bike.p': 'US$ 18 / $800',
      'bike.note': '2 horas de cortesia',
      'tr.lines': 'Para translados dentro da cidade, terminais<br>ou aeroporto, consulte o <b>ramal 0</b> ou<br>pelo WhatsApp <b>+598 95 738 806</b>.',
      'pizz.h': 'PIZZORNO',
      'pizz.r1l': 'Visita + Degustação', 'pizz.r1p': 'US$ 52',
      'pizz.r2l': 'Visita + Degustação + Almoço', 'pizz.r2p': 'US$ 95',
      'odt.t': 'One Day Tour',
      'odt.body': 'Experiência completa com visita guiada e<br>degustação Master Class nas duas vinícolas<br>(Pizzorno e Spinoglio), com almoço.',
      'odt.p': 'US$ 145',
      'notes.1': 'As três experiências incluem',
      'notes.2a': 'translado de ida e volta',
      'notes.2b': ' em ônibus contratado.',
      'notes.3': 'Consulte sobre translados privados.',
      'bouz.h': 'BOUZA',
      'bouz.r1l': 'Visita guiada', 'bouz.r1p': '$ 800',
      'bouz.r2l': 'Visita + Degustação', 'bouz.r2p': '$ 1950',
      'bouz.r3l': 'Translado por pessoa', 'bouz.r3p': '$ 770',
      'bouz.l': 'Almoço à la carta',
      'cta.1': 'CONSULTE NA RECEPÇÃO',
      'cta.2': 'PARA RESERVAR',
      'ft.name': 'Soriano 868',
      'ft.cp': 'CEP 11100',
      'ft.ph1': '(+598) 2900 1900',
      'ft.ph2': '(+598 95 738 806)',
      'ft.site': 'esplendorcervantes.com',
      'lang.title': 'Idioma'
    }
  };

  function detect() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q && dict[q]) return q;
      var saved = localStorage.getItem(STORAGE);
      if (saved && dict[saved]) return saved;
      var nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
      if (dict[nav]) return nav;
    } catch (e) { /* noop */ }
    return 'es';
  }

  function apply(lang) {
    var d = dict[lang];
    if (!d) return;
    document.documentElement.lang = lang;
    document.title = d['meta.title'];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n')];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n-html')];
      if (v !== undefined) el.innerHTML = v;
    });

    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });

    try { localStorage.setItem(STORAGE, lang); } catch (e) { /* noop */ }
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  document.addEventListener('DOMContentLoaded', function () {
    var sw = document.querySelector('.lang-switch');
    if (sw) {
      sw.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-lang]');
        if (btn) apply(btn.dataset.lang);
      });
    }
    apply(detect());
    window.__setLang = apply;
  });
})();
