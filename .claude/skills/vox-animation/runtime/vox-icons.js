/*
 * vox-icons.js — jednoduché papírové ilustrace (SVG řetězce) pro Vox scény.
 * Styl: tlustý inkoustový obrys, papírová výplň, bílý trhaný okraj (výřez).
 *
 *   el.innerHTML = VOXI.cow();                 // kráva z boku (hlavou doleva)
 *   el.innerHTML = VOXI.cow({ calf: true });   // tele
 *   el.innerHTML = VOXI.icon('germ');          // ikony: germ, cart, milk, cheese, yogurt, plant, scissors, tag, barn,
 *                                              //        cat, dog (sedí zepředu, pes s obojkem), chickenpack (vanička KUŘECÍ)
 *   VOXI.palette({ ink: '#17323d', ... });     // jiná paleta (volat před kreslením)
 *
 * Kreslí se do viewBoxu; velikost určuje CSS šířka obalového elementu.
 */
(function () {
  // paleta – výchozí Vox; scéna ji může přepnout přes VOXI.palette({...}) (např. styl KPZ)
  const P = {
    ink: '#141414', paper: '#fbf8f2', pink: '#e8b4a6', shade: '#e6dfd1', horn: '#efe4c9',
    germ: '#c8442a', steel: '#cfd3d6', red: '#e4472b', blue: '#2f6db5', leaf: '#00c800', stem: '#2f8a2f',
    soil: '#f1e9d4', price: '#fff200', barn: '#c9533b', border: '#fbf8f2', cheese: '#f3c64e',
    cat: '#e9a35c', dog: '#c99366', dogEar: '#8a5b3c', meat: '#f1bfa6',
  };
  let uid = 0;

  // obrys papírového výřezu: stejný tvar s tlustým bílým tahem a trhaným filtrem
  const cutBorder = (inner, w = 22) =>
    `<g filter="url(#vox-torn)" opacity="0.98"><g stroke="${P.border}" stroke-width="${w}" fill="${P.border}" stroke-linejoin="round">${inner}</g></g>`;

  /** Kráva / tele z boku. opts: {calf, spots, facing:'left'|'right'} */
  function cow(opts = {}) {
    const calf = !!opts.calf;
    const id = 'c' + uid++;
    const L = calf ? 0.74 : 1;           // délka těla
    const legLen = calf ? 112 : 92;      // délka nohou
    const bx = (x) => 112 + (x - 112) * L;
    const body = `M118,96 C120,70 150,62 190,64 L320,60 C360,58 372,84 370,118 L368,170 C366,196 346,204 318,204 L160,206 C128,206 112,190 112,160 Z`;
    const bodyT = `transform="translate(112 0) scale(${L} 1) translate(-112 0)"`;
    const leg = (x, far) => {
      const y0 = 168, y1 = y0 + legLen;
      return `<rect x="${x}" y="${y0}" width="26" height="${legLen}" rx="8" fill="${far ? P.shade : P.paper}" stroke="${P.ink}" stroke-width="6"/>
              <rect x="${x}" y="${y1 - 16}" width="26" height="16" rx="5" fill="${P.ink}"/>`;
    };
    const legs = leg(bx(166), true) + leg(bx(330), true) + leg(bx(128)) + leg(bx(292));
    const tailX = bx(366);
    const tail = `<path d="M${tailX},96 C${tailX + 26},130 ${tailX + 18},170 ${tailX + 14},${calf ? 190 : 206}" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
                  <ellipse cx="${tailX + 14}" cy="${calf ? 198 : 214}" rx="9" ry="15" fill="${P.ink}"/>`;
    const spots = opts.spots === false ? '' : `
      <g clip-path="url(#${id}-clip)" fill="${P.ink}">
        <path d="M178,64 C214,58 236,80 226,108 C214,134 180,128 172,104 C166,86 168,70 178,64 Z"/>
        <path d="M268,96 C306,86 334,112 322,146 C308,176 266,168 258,140 C252,118 254,102 268,96 Z"/>
        <path d="M330,52 C364,54 376,80 372,104 C352,108 334,92 330,52 Z"/>
        <path d="M130,150 C150,140 172,156 168,180 C160,200 134,198 126,180 Z"/>
      </g>`;
    const udder = calf ? '' : `<path d="M${bx(266)},200 C${bx(268)},236 ${bx(314)},236 ${bx(316)},200 Z" fill="${P.pink}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M${bx(278)},228 l0,10 M${bx(292)},231 l0,10 M${bx(305)},228 l0,10" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>`;
    const hs = calf ? 1.14 : 1;
    const head = `<g transform="translate(118 140) scale(${hs}) translate(-118 -140)">
        ${calf ? '' : `<path d="M80,76 C76,58 84,48 94,46 C92,58 92,68 92,76 Z" fill="${P.horn}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>`}
        <path d="M96,92 C110,70 142,68 154,80 C138,96 116,102 96,96 Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M108,90 C120,80 134,78 142,82 C130,90 118,94 108,92 Z" fill="${P.pink}"/>
        <path d="M132,104 C112,86 92,70 70,72 C50,74 40,90 38,110 L34,160 C32,182 46,194 66,194 L84,194 C104,194 112,180 112,166 L118,140 Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M60,78 C80,72 100,84 96,106 C80,114 62,104 60,78 Z" fill="${P.ink}"/>
        <ellipse cx="62" cy="174" rx="32" ry="23" fill="${P.pink}" stroke="${P.ink}" stroke-width="6"/>
        <ellipse cx="50" cy="171" rx="4" ry="5" fill="${P.ink}"/><ellipse cx="74" cy="171" rx="4" ry="5" fill="${P.ink}"/>
        <circle cx="68" cy="126" r="7" fill="${P.ink}"/><circle cx="70" cy="123" r="2.2" fill="#fff"/>
      </g>`;
    const shape = `
      <g>${legs}</g>
      ${tail}
      <g ${bodyT}><path d="${body}" fill="${P.paper}" stroke="${P.ink}" stroke-width="6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
        <clipPath id="${id}-clip"><path d="${body}"/></clipPath>${spots}</g>
      ${udder}
      ${head}`;
    const silhouette = `<g>${legs}</g><g ${bodyT}><path d="${body}"/></g>${head}${udder}`;
    const flip = opts.facing === 'right' ? `transform="translate(420 0) scale(-1 1)"` : '';
    const h = 168 + legLen + 20;
    return `<svg viewBox="-20 30 460 ${h - 10}" width="100%" overflow="visible"><g ${flip}>${cutBorder(silhouette)}${shape}</g></svg>`;
  }

  /** Kráva shora (do přeplněných stájí). */
  function cowTop(opts = {}) {
    const calf = !!opts.calf;
    const s = calf ? 0.62 : 1;
    return `<svg viewBox="-10 -10 120 200" width="100%" overflow="visible"><g transform="translate(50 95) scale(${s}) translate(-50 -95)">
      <ellipse cx="50" cy="105" rx="36" ry="66" fill="${P.paper}" stroke="${P.ink}" stroke-width="5"/>
      <path d="M30,80 C44,70 58,86 50,104 C40,112 26,100 30,80 Z M58,120 C74,114 84,134 74,150 C62,156 52,140 58,120 Z" fill="${P.ink}"/>
      <ellipse cx="22" cy="40" rx="12" ry="6" fill="${P.paper}" stroke="${P.ink}" stroke-width="4"/>
      <ellipse cx="78" cy="40" rx="12" ry="6" fill="${P.paper}" stroke="${P.ink}" stroke-width="4"/>
      <ellipse cx="50" cy="34" rx="20" ry="26" fill="${P.paper}" stroke="${P.ink}" stroke-width="5"/>
      <ellipse cx="50" cy="16" rx="14" ry="9" fill="${P.pink}" stroke="${P.ink}" stroke-width="4"/>
      <path d="M50,171 L50,186" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
    </g></svg>`;
  }

  const icons = {
    germ: (c = P.germ) => {
      let spikes = '';
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2, x1 = 50 + Math.cos(a) * 26, y1 = 50 + Math.sin(a) * 26;
        const x2 = 50 + Math.cos(a) * 40, y2 = 50 + Math.sin(a) * 40;
        spikes += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="5" fill="${c}" stroke="${P.ink}" stroke-width="3"/>`;
      }
      return `<svg viewBox="0 0 100 100" width="100%" overflow="visible">${spikes}<circle cx="50" cy="50" r="27" fill="${c}" stroke="${P.ink}" stroke-width="5"/>
        <circle cx="42" cy="44" r="5" fill="${P.ink}"/><circle cx="58" cy="56" r="4" fill="${P.ink}"/><circle cx="56" cy="40" r="3" fill="${P.ink}"/></svg>`;
    },
    scissors: () => `<svg viewBox="0 0 120 120" width="100%" overflow="visible">
      <path d="M58,62 L112,18 M58,58 L112,102" stroke="${P.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M58,62 L112,18" stroke="${P.steel}" stroke-width="5" stroke-linecap="round"/><path d="M58,58 L112,102" stroke="${P.steel}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="30" cy="36" r="20" fill="none" stroke="${P.red}" stroke-width="10"/><circle cx="30" cy="84" r="20" fill="none" stroke="${P.red}" stroke-width="10"/>
      <circle cx="58" cy="60" r="5" fill="${P.ink}"/></svg>`,
    milk: () => `<svg viewBox="0 0 120 200" width="100%" overflow="visible">
      <path d="M20,60 L60,20 L100,60 Z" fill="${P.shade}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="44" y="6" width="32" height="18" fill="${P.blue}" stroke="${P.ink}" stroke-width="5"/>
      <rect x="20" y="60" width="80" height="130" fill="${P.paper}" stroke="${P.ink}" stroke-width="6"/>
      <rect x="20" y="96" width="80" height="44" fill="${P.blue}"/>
      <text x="60" y="126" text-anchor="middle" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="22" fill="#fff">MLÉKO</text></svg>`,
    cart: () => `<svg viewBox="0 0 160 140" width="100%" overflow="visible">
      <path d="M6,16 L34,16 L54,96 L136,96 L152,36 L42,36" fill="none" stroke="${P.ink}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46,56 L146,56 M50,76 L140,76" stroke="${P.ink}" stroke-width="5"/>
      <circle cx="62" cy="120" r="12" fill="${P.ink}"/><circle cx="126" cy="120" r="12" fill="${P.ink}"/></svg>`,
    plant: () => `<svg viewBox="0 0 140 200" width="100%" overflow="visible">
      <path d="M30,70 L110,70 L100,190 L40,190 Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M36,110 L104,110 L100,186 L40,186 Z" fill="${P.soil}"/>
      <path d="M70,70 C70,40 70,24 70,8" stroke="${P.stem}" stroke-width="6" stroke-linecap="round"/>
      <path d="M70,40 C50,30 44,16 48,6 C62,12 70,24 70,40 Z M70,30 C90,20 96,8 92,0 C80,6 70,16 70,30 Z M70,58 C52,52 44,40 46,30 C60,34 70,44 70,58 Z" fill="${P.leaf}" stroke="${P.ink}" stroke-width="4"/>
      <text x="70" y="160" text-anchor="middle" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="20" fill="${P.ink}">OVES</text></svg>`,
    tag: (txt = 'Kč') => `<svg viewBox="0 0 140 80" width="100%" overflow="visible">
      <path d="M30,6 L132,6 L132,74 L30,74 L4,40 Z" fill="${P.price}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="28" cy="40" r="7" fill="${P.paper}" stroke="${P.ink}" stroke-width="4"/>
      <text x="84" y="52" text-anchor="middle" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="34" fill="${P.ink}">${txt}</text></svg>`,
    cheese: () => `<svg viewBox="0 0 220 170" width="100%" overflow="visible">
      <path d="M10,80 L150,18 L210,80 Z" fill="${P.cheese}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M10,80 L210,80 L210,160 L10,160 Z" fill="${P.cheese}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M10,80 L210,80 L210,96 L10,96 Z" fill="${P.ink}" opacity=".12"/>
      <circle cx="58" cy="122" r="14" fill="${P.paper}" stroke="${P.ink}" stroke-width="4"/>
      <circle cx="120" cy="138" r="9" fill="${P.paper}" stroke="${P.ink}" stroke-width="4"/>
      <circle cx="168" cy="112" r="12" fill="${P.paper}" stroke="${P.ink}" stroke-width="4"/>
      <ellipse cx="120" cy="56" rx="12" ry="6" fill="${P.paper}" stroke="${P.ink}" stroke-width="3"/></svg>`,
    yogurt: () => `<svg viewBox="0 0 200 220" width="100%" overflow="visible">
      <path d="M30,46 L170,46 L150,206 L50,206 Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M38,104 L162,104 L154,166 L46,166 Z" fill="${P.blue}"/>
      <text x="100" y="146" text-anchor="middle" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="26" fill="#fff">JOGURT</text>
      <rect x="20" y="24" width="160" height="24" rx="6" fill="${P.shade}" stroke="${P.ink}" stroke-width="6"/></svg>`,
    cat: () => `<svg viewBox="0 0 160 212" width="100%" overflow="visible">
      <path d="M108,198 C150,202 162,162 140,134" fill="none" stroke="${P.ink}" stroke-width="17" stroke-linecap="round"/>
      <path d="M108,198 C150,202 162,162 140,134" fill="none" stroke="${P.cat}" stroke-width="7" stroke-linecap="round"/>
      <path d="M48,202 C26,200 26,160 38,130 C46,108 60,98 80,98 C100,98 114,108 122,130 C134,160 134,200 112,202 Z" fill="${P.cat}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="80" cy="138" rx="17" ry="24" fill="${P.paper}"/>
      <path d="M66,152 L66,198 M94,152 L94,198" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="59" cy="202" rx="14" ry="8" fill="${P.cat}" stroke="${P.ink}" stroke-width="5"/><ellipse cx="101" cy="202" rx="14" ry="8" fill="${P.cat}" stroke="${P.ink}" stroke-width="5"/>
      <path d="M42,60 L46,12 L78,40 Z M118,60 L114,12 L82,40 Z" fill="${P.cat}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M50,48 L52,26 L67,40 Z M110,48 L108,26 L93,40 Z" fill="${P.pink}"/>
      <ellipse cx="80" cy="66" rx="43" ry="36" fill="${P.cat}" stroke="${P.ink}" stroke-width="6"/>
      <path d="M80,32 L80,46 M69,34 L71,46 M91,34 L89,46" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="80" cy="82" rx="17" ry="12" fill="${P.paper}"/>
      <ellipse cx="63" cy="62" rx="5" ry="7" fill="${P.ink}"/><ellipse cx="97" cy="62" rx="5" ry="7" fill="${P.ink}"/>
      <circle cx="64.5" cy="59.5" r="1.8" fill="#fff"/><circle cx="98.5" cy="59.5" r="1.8" fill="#fff"/>
      <path d="M74,75 L86,75 L80,82 Z" fill="${P.pink}" stroke="${P.ink}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M80,82 Q80,89 73,89 M80,82 Q80,89 87,89" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
      <path d="M62,80 L34,75 M62,86 L34,90 M98,80 L126,75 M98,86 L126,90" stroke="${P.ink}" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    dog: () => `<svg viewBox="0 0 180 224" width="100%" overflow="visible">
      <path d="M126,204 C160,200 170,172 160,148" fill="none" stroke="${P.ink}" stroke-width="16" stroke-linecap="round"/>
      <path d="M126,204 C160,200 170,172 160,148" fill="none" stroke="${P.dog}" stroke-width="6" stroke-linecap="round"/>
      <path d="M50,214 C28,212 28,166 42,136 C52,114 70,104 90,104 C110,104 128,114 138,136 C152,166 152,212 130,214 Z" fill="${P.dog}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="90" cy="152" rx="21" ry="30" fill="${P.paper}"/>
      <path d="M73,162 L73,210 M107,162 L107,210" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="66" cy="214" rx="16" ry="8" fill="${P.dog}" stroke="${P.ink}" stroke-width="5"/><ellipse cx="114" cy="214" rx="16" ry="8" fill="${P.dog}" stroke="${P.ink}" stroke-width="5"/>
      <path d="M56,110 Q90,128 124,110" fill="none" stroke="${P.ink}" stroke-width="15" stroke-linecap="round"/>
      <path d="M56,110 Q90,128 124,110" fill="none" stroke="${P.red}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="90" cy="128" r="9" fill="${P.price}" stroke="${P.ink}" stroke-width="3.5"/>
      <path d="M50,60 C50,32 68,20 90,20 C112,20 130,32 130,60 C130,88 112,104 90,104 C68,104 50,88 50,60 Z" fill="${P.dog}" stroke="${P.ink}" stroke-width="6"/>
      <path d="M58,30 C38,28 24,54 28,82 C30,98 48,98 54,84 C60,66 62,46 58,30 Z M122,30 C142,28 156,54 152,82 C150,98 132,98 126,84 C120,66 118,46 122,30 Z" fill="${P.dogEar}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="90" cy="82" rx="23" ry="17" fill="${P.paper}"/>
      <ellipse cx="74" cy="56" rx="5.5" ry="6.5" fill="${P.ink}"/><ellipse cx="106" cy="56" rx="5.5" ry="6.5" fill="${P.ink}"/>
      <circle cx="75.5" cy="53.5" r="2" fill="#fff"/><circle cx="107.5" cy="53.5" r="2" fill="#fff"/>
      <path d="M84,91 Q90,104 96,91 Z" fill="${P.pink}" stroke="${P.ink}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M90,78 L90,87 M90,87 Q83,93 77,87 M90,87 Q97,93 103,87" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="90" cy="74" rx="9.5" ry="6.5" fill="${P.ink}"/></svg>`,
    chickenpack: (txt = 'KUŘECÍ') => `<svg viewBox="0 0 200 118" width="100%" overflow="visible">
      <path d="M24,48 C28,16 66,8 100,16 C134,8 172,16 176,48 Z" fill="${P.meat}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M70,20 C78,30 80,40 78,48 M130,20 C122,30 120,40 122,48" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
      <path d="M36,32 L56,20 M146,26 L162,18" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>
      <path d="M8,46 L192,46 L180,114 L20,114 Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="40" y="60" width="120" height="42" fill="${P.price}" stroke="${P.ink}" stroke-width="4"/>
      <text x="100" y="90" text-anchor="middle" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="26" fill="${P.ink}">${txt}</text></svg>`,
    barn: () => `<svg viewBox="0 0 200 170" width="100%" overflow="visible">
      <path d="M10,70 L100,8 L190,70 L190,164 L10,164 Z" fill="${P.barn}" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M70,164 L70,96 L130,96 L130,164" fill="${P.paper}" stroke="${P.ink}" stroke-width="6"/>
      <path d="M70,96 L130,164 M130,96 L70,164" stroke="${P.ink}" stroke-width="5"/>
      <rect x="84" y="44" width="32" height="26" fill="${P.paper}" stroke="${P.ink}" stroke-width="5"/></svg>`,
  };

  window.VOXI = { cow, cowTop, icon: (name, ...a) => icons[name](...a), palette: (o) => Object.assign(P, o) };
})();
