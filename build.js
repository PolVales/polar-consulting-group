/* Polar Consulting Group — trilingual static site generator
   Produces: index.html (ca, default), es.html, en.html, sitemap.xml, robots.txt
   Single template + i18n dictionary. Mobile-first, SEO-optimized for Catalonia. */
const fs = require('fs');
const crypto = require('crypto');
const assetVersion = crypto.createHash('sha256').update(fs.readFileSync('polar-experience.css')).update(fs.readFileSync('polar-experience.js')).digest('hex').slice(0,10);

const BASE = 'https://polarconsultinggroup.com';
const EMAIL = 'info@polarconsultinggroup.com';
const WA = '34647069850';
// Web3Forms public access key (https://web3forms.com). While empty, the email form stays hidden.
// Analytics. While both IDs are empty nothing is loaded and no cookie banner is shown.
const GA_ID = '';        // Google Analytics 4 measurement ID, e.g. G-XXXXXXXXXX
const META_PIXEL = '';   // Meta pixel ID (digits only)
const GSC_TOKEN = '';    // Google Search Console verification token (content of the meta tag)
const CONSENT = {
  es:{text:'Usamos cookies de analítica y publicidad (Google Analytics y Meta) para medir las visitas y mejorar nuestras campañas. Solo se activan si aceptas.', yes:'Aceptar', no:'Rechazar', open:'Cookies'},
  ca:{text:'Fem servir galetes d’analítica i publicitat (Google Analytics i Meta) per mesurar les visites i millorar les nostres campanyes. Només s’activen si acceptes.', yes:'Acceptar', no:'Rebutjar', open:'Galetes'},
  en:{text:'We use analytics and advertising cookies (Google Analytics and Meta) to measure visits and improve our campaigns. They are only enabled if you accept.', yes:'Accept', no:'Reject', open:'Cookies'}
};
function consentBlock(lang){
  if (!GA_ID && !META_PIXEL) return '';
  const c = CONSENT[lang];
  return '<div class="consent" id="consent" hidden role="dialog" aria-label="Cookies"><p>'+c.text+'</p><div class="consent-btns"><button type="button" class="btn btn-ghost" id="consent-no">'+c.no+'</button><button type="button" class="btn btn-gold" id="consent-yes">'+c.yes+'</button></div></div>\n'+
    '<script type="application/json" id="track-data">'+JSON.stringify({ga:GA_ID, pixel:META_PIXEL})+'</'+'script>\n';
}
const FORM_KEY = 'c070d5d3-1854-4e62-8bfb-cd42bbfa4aaf';
const WA_DISPLAY = '647 06 98 50';
const WAICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="vertical-align:-4px"><path fill="currentColor" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01c-1.52 0-3.01-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>';
const FILES = { es: 'index.html', ca: 'ca.html', en: 'en.html' };
const HREF  = { es: '/', ca: '/ca.html', en: '/en.html' };
const URLS  = { es: BASE + '/', ca: BASE + '/ca.html', en: BASE + '/en.html' };
const OGLOC = { ca: 'ca_ES', es: 'es_ES', en: 'en_US' };
const TOWNS = ['Barcelona','Madrid','París','Berlín','Amsterdam','Milà','Lisboa','Dublín','Londres','Zúric'];

const META = {
  en: {
    title: 'Technology Consulting across Europe | AI, Web, CRM & Marketing · Polar Consulting Group',
    desc: 'Technology consulting across Europe. Expert in AI, web development, CRM, lead generation and marketing for businesses throughout Europe. Clear strategy, flawless execution and measurable results. Based in Barcelona, working remotely across the continent.',
    socialTitle: 'Polar Consulting Group · Human ideas, smart systems',
    socialDesc: 'AI, web, CRM and growth for ambitious businesses across Europe.'
  },
  es: {
    title: 'IA y automatización para empresas en España | Polar Consulting Group',
    desc: 'Consultoría de IA y automatización para empresas españolas que facturan más de 5 M€. Automatizamos captación, atención al cliente y administración. Calcula en un minuto cuántas horas puede recuperar tu empresa.',
    socialTitle: 'Polar Consulting Group · IA y automatización para empresas',
    socialDesc: 'Menos horas manuales, más ventas. Calcula cuánto puede recuperar tu empresa.'
  },
  ca: {
    title: 'IA i automatització per a empreses | Polar Consulting Group',
    desc: 'Consultoria d’IA i automatització per a empreses que facturen més de 5 M€. Automatitzem captació, atenció al client i administració. Calcula en un minut quantes hores pot recuperar la teva empresa.',
    socialTitle: 'Polar Consulting Group · IA i automatització per a empreses',
    socialDesc: 'Menys hores manuals, més vendes. Calcula quant pot recuperar la teva empresa.'
  }
};

const T = {
  ca: {
    htmllang:'ca', skip:'Salta al contingut',
    nav:['Serveis','Procés','Espanya','Contacte'], navcta:'Parlem-ne', menu:'Menú',
    eyebrow:'IA i automatització per a empreses · Espanya', badge:'Idees humanes.<br>Sistemes intel·ligents.',
    h1a:'IA, web i dades', h1b:'que treballen', h1c:'per tu.',
    lead:'Expert en IA, desenvolupament web, CRM, captació i màrqueting. Estratègia clara, execució impecable i resultats que es mesuren. Al teu costat, arreu d’Europa.',
    cta1:'Reserva una trucada', cta2:'Veure serveis', down:'Avall',
    ticker:['Intel·ligència Artificial','Desenvolupament Web','CRM i Dades','Captació','Màrqueting','Automatització'],
    svc_h:'Tecnologia que treballa pel teu negoci.',
    svc_p:'Un únic punt de contacte per resoldre el tècnic de cap a peus — sense agències disperses ni peces soltes.',
    svc:[
      ['Intel·ligència Artificial','Agents, automatitzacions i models a mida que executen tasques i t’alliberen temps real.'],
      ['Desenvolupament Web','Webs ràpides, modernes i pensades per convertir. Disseny i codi de primer nivell.'],
      ['CRM i Dades','La teva informació ordenada, connectada i treballant perquè venguis més i millor.'],
      ['Captació','Sistemes de generació de leads que omplen el teu pipeline d’oportunitats reals.'],
      ['Màrqueting','Campanyes amb criteri, mesura rigorosa i un retorn que pots defensar.'],
      ['Automatització','Processos que s’executen sols, sense fricció i sense errors manuals.']
    ],
    proc_h:'Un mètode clar,<br>de la idea al resultat.',
    proc_p:'Sense fum. Diagnòstic, pla prioritzat per impacte, execució ràpida i millora contínua.',
    proc:[
      ['Diagnòstic','Entenc el teu negoci, els teus números i on hi ha els colls d’ampolla.'],
      ['Estratègia','Dissenyem el pla i prioritzem per impacte i esforç, no per modes.'],
      ['Implementació','Construeixo i poso en marxa, ràpid i amb la qualitat que es nota.'],
      ['Optimització','Mesurem, iterem i escalem el que de veritat funciona.']
    ],
    mar_h:'Al costat d’empreses de tot Espanya.',
    mar_p:'Remot primer, presencial quan importa. Amb base a Barcelona i treballant amb empreses de tot Espanya.',
    mar_more:'i tot Espanya',
    towns:['Barcelona','Madrid','València','Sevilla','Bilbao','Saragossa','Màlaga','la Corunya'],
    cta_h:'Llestos per marcar el <span class="gold">nord</span>?',
    cta_p:'Explica’m què vols aconseguir. En una trucada de 30 minuts et dic, sense rodeigs, com ho abordaria.',
    cta_b1:'Reserva consultoria', wa:'Escriu-nos al WhatsApp',
    foot_tag:'Consulting Group', foot_note:'IA i automatització per a empreses · IA, web, CRM, captació i màrqueting.',
    foot_links:'Navegació', foot_contact:'Contacte'
  },
  es: {
    htmllang:'es', skip:'Saltar al contenido',
    nav:['Servicios','Proceso','España','Contacto'], navcta:'Hablemos', menu:'Menú',
    eyebrow:'IA y automatización para empresas · España', badge:'Ideas humanas.<br>Sistemas inteligentes.',
    h1a:'IA, web y datos', h1b:'que trabajan', h1c:'por ti.',
    lead:'Experto en IA, desarrollo web, CRM, captación y marketing. Estrategia clara, ejecución impecable y resultados que se miden. A tu lado, en toda Europa.',
    cta1:'Reservar una llamada', cta2:'Ver servicios', down:'Scroll',
    ticker:['Inteligencia Artificial','Desarrollo Web','CRM y Datos','Captación','Marketing','Automatización'],
    svc_h:'Tecnología que trabaja por tu negocio.',
    svc_p:'Un único punto de contacto para resolver lo técnico de punta a punta — sin agencias dispersas ni piezas sueltas.',
    svc:[
      ['Inteligencia Artificial','Agentes, automatizaciones y modelos a medida que ejecutan tareas y te liberan tiempo real.'],
      ['Desarrollo Web','Webs rápidas, modernas y pensadas para convertir. Diseño y código de primer nivel.'],
      ['CRM y Datos','Tu información ordenada, conectada y trabajando para que vendas más y mejor.'],
      ['Captación','Sistemas de generación de leads que llenan tu pipeline de oportunidades reales.'],
      ['Marketing','Campañas con criterio, medición rigurosa y un retorno que puedes defender.'],
      ['Automatización','Procesos que se ejecutan solos, sin fricción y sin errores manuales.']
    ],
    proc_h:'Un método claro,<br>de la idea al resultado.',
    proc_p:'Sin humo. Diagnóstico, plan priorizado por impacto, ejecución rápida y mejora continua.',
    proc:[
      ['Diagnóstico','Entiendo tu negocio, tus números y dónde están los cuellos de botella.'],
      ['Estrategia','Diseñamos el plan y priorizamos por impacto y esfuerzo, no por modas.'],
      ['Implementación','Construyo y pongo en marcha, rápido y con la calidad que se nota.'],
      ['Optimización','Medimos, iteramos y escalamos lo que de verdad funciona.']
    ],
    mar_h:'Junto a empresas de toda España.',
    mar_p:'Remoto primero, presencial cuando importa. Con base en Barcelona y trabajando con empresas de toda España.',
    mar_more:'y toda España',
    towns:['Barcelona','Madrid','Valencia','Sevilla','Bilbao','Zaragoza','Málaga','A Coruña'],
    cta_h:'¿Listos para marcar el <span class="gold">norte</span>?',
    cta_p:'Cuéntame qué quieres conseguir. En una llamada de 30 minutos te digo, sin rodeos, cómo lo abordaría.',
    cta_b1:'Reservar consultoría', wa:'Escríbenos por WhatsApp',
    foot_tag:'Consulting Group', foot_note:'IA y automatización para empresas en España · IA, web, CRM, captación y marketing.',
    foot_links:'Navegación', foot_contact:'Contacto'
  },
  en: {
    htmllang:'en', skip:'Skip to content',
    nav:['Services','Process','Europe','Contact'], navcta:'Let’s talk', menu:'Menu',
    eyebrow:'Technology consulting · Europe', badge:'Human ideas.<br>Smart systems.',
    h1a:'AI, web & data', h1b:'that work', h1c:'for you.',
    lead:'Expert in AI, web development, CRM, lead generation and marketing. Clear strategy, flawless execution and results you can measure. By your side, across Europe.',
    cta1:'Book a call', cta2:'See services', down:'Scroll',
    ticker:['Artificial Intelligence','Web Development','CRM & Data','Lead Generation','Marketing','Automation'],
    svc_h:'Technology that works for your business.',
    svc_p:'A single point of contact for everything technical — no scattered agencies, no loose ends.',
    svc:[
      ['Artificial Intelligence','Custom agents, automations and models that get work done and give you real time back.'],
      ['Web Development','Fast, modern websites built to convert. Top-tier design and code.'],
      ['CRM & Data','Your data organized, connected and working so you sell more and better.'],
      ['Lead Generation','Lead engines that fill your pipeline with real opportunities.'],
      ['Marketing','Campaigns with judgment, rigorous measurement and a return you can defend.'],
      ['Automation','Processes that run themselves — no friction, no manual errors.']
    ],
    proc_h:'A clear method,<br>from idea to result.',
    proc_p:'No smoke. Diagnosis, an impact-first plan, fast execution and continuous improvement.',
    proc:[
      ['Diagnosis','I learn your business, your numbers and where the bottlenecks are.'],
      ['Strategy','We design the plan and prioritize by impact and effort, not hype.'],
      ['Implementation','I build and ship — fast, with quality you can feel.'],
      ['Optimization','We measure, iterate and scale what truly works.']
    ],
    mar_h:'Working with businesses across Europe.',
    mar_p:'Remote-first, on-site when it counts. Based in Barcelona and available throughout Europe — we speak your language.',
    mar_more:'and all of Europe',
    towns:['Barcelona','Madrid','Paris','Berlin','Amsterdam','Milan','Lisbon','Dublin','London','Zurich'],
    cta_h:'Ready to set your <span class="gold">true north</span>?',
    cta_p:'Tell me what you want to achieve. In a 30-minute call I’ll tell you, no fluff, how I’d approach it.',
    cta_b1:'Book a consultation', wa:'Message us on WhatsApp',
    foot_tag:'Consulting Group', foot_note:'Technology consulting across Europe · AI, web, CRM, lead generation and marketing.',
    foot_links:'Navigation', foot_contact:'Contact'
  }
};

const ICONS = ['◆','⬡','▦','◎','✦','⟳'];

const EXPERIENCE = {
  en: { calc:'Estimate your savings', index:'BCN ↗ EUROPE', first:'Think', second:'forward.', summary:'AI, digital experiences and smarter systems. We turn your next big idea into your next big move.', twist:'Change perspective', pause:'Pause animation', play:'Resume animation', intro:'01 / A new direction', statement:'Less ordinary.<br><em>More possible.</em>', detail:'Technology should open doors. We connect strategy, design and intelligent systems to move your business forward.', image:'A conversation about technology strategy on a Barcelona terrace' },
  es: { calc:'Calcula tu ahorro', index:'BCN ↗ ESPAÑA', first:'Más', second:'margen.', summary:'IA y automatización para empresas de más de 5 M€: menos horas manuales, más ventas y todo medido.', twist:'Cambia de perspectiva', pause:'Pausar animación', play:'Reanudar animación', intro:'01 / Una nueva dirección', statement:'Menos de lo mismo.<br><em>Más posibilidades.</em>', detail:'La tecnología debe abrir puertas. Conectamos estrategia, diseño y sistemas inteligentes para hacer avanzar tu negocio.', image:'Una conversación sobre estrategia tecnológica en una terraza de Barcelona' },
  ca: { calc:'Calcula el teu estalvi', index:'BCN ↗ ESPANYA', first:'Més', second:'marge.', summary:'IA i automatització per a empreses de més de 5 M€: menys hores manuals, més vendes i tot mesurat.', twist:'Canvia de perspectiva', pause:'Pausa l’animació', play:'Reprèn l’animació', intro:'01 / Una nova direcció', statement:'Menys del mateix.<br><em>Més possibilitats.</em>', detail:'La tecnologia ha d’obrir portes. Connectem estratègia, disseny i sistemes intel·ligents per fer avançar el teu negoci.', image:'Una conversa sobre estratègia tecnològica en una terrassa de Barcelona' }
};

function immersiveHero(lang) {
  const t=T[lang],x=EXPERIENCE[lang];
  return `<header class="hero" id="top">
    <div class="hero-topline"><p><span class="status-dot" aria-hidden="true"></span>${t.eyebrow}</p><span class="hero-edition" aria-hidden="true">BARCELONA · 41.38° N / 2.17° E</span></div>
    <h1><span>${x.first}</span><span class="hero-line-two">${x.second}</span></h1>
    <div class="sculpture" aria-hidden="true">
      <svg class="sculpture-fallback" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg"><g stroke="#17201e" stroke-opacity=".14" stroke-width=".8"><line x1="269" y1="473" x2="329" y2="506"/><line x1="548" y1="156" x2="580" y2="217"/><line x1="324" y1="106" x2="329" y2="83"/><line x1="424" y1="233" x2="477" y2="256"/><line x1="477" y1="256" x2="452" y2="305"/><line x1="608" y1="211" x2="536" y2="228"/><line x1="440" y1="410" x2="493" y2="430"/><line x1="493" y1="430" x2="451" y2="474"/><line x1="264" y1="486" x2="319" y2="505"/><line x1="437" y1="265" x2="451" y2="281"/><line x1="377" y1="350" x2="357" y2="306"/><line x1="431" y1="169" x2="383" y2="199"/><line x1="439" y1="220" x2="415" y2="174"/><line x1="270" y1="146" x2="220" y2="168"/><line x1="422" y1="121" x2="431" y2="169"/><line x1="398" y1="71" x2="326" y2="90"/><line x1="326" y1="90" x2="362" y2="117"/><line x1="288" y1="328" x2="354" y2="403"/><line x1="329" y1="83" x2="264" y2="116"/><line x1="264" y1="116" x2="250" y2="133"/><line x1="535" y1="314" x2="441" y2="353"/><line x1="562" y1="144" x2="510" y2="202"/><line x1="268" y1="323" x2="235" y2="356"/><line x1="542" y1="474" x2="475" y2="499"/><line x1="442" y1="286" x2="437" y2="265"/><line x1="452" y1="243" x2="416" y2="210"/><line x1="435" y1="76" x2="508" y2="103"/><line x1="482" y1="199" x2="477" y2="256"/><line x1="316" y1="208" x2="348" y2="250"/><line x1="340" y1="292" x2="365" y2="295"/><line x1="564" y1="333" x2="533" y2="384"/><line x1="306" y1="456" x2="403" y2="484"/><line x1="582" y1="277" x2="618" y2="280"/><line x1="618" y1="280" x2="605" y2="343"/><line x1="294" y1="410" x2="367" y2="425"/><line x1="441" y1="353" x2="473" y2="436"/><line x1="200" y1="223" x2="232" y2="267"/><line x1="197" y1="192" x2="180" y2="254"/><line x1="302" y1="349" x2="357" y2="306"/><line x1="180" y1="254" x2="171" y2="287"/><line x1="348" y1="250" x2="307" y2="289"/><line x1="187" y1="387" x2="218" y2="434"/><line x1="214" y1="392" x2="265" y2="431"/><line x1="265" y1="431" x2="269" y2="473"/><line x1="452" y1="243" x2="425" y2="270"/><line x1="227" y1="279" x2="253" y2="291"/><line x1="452" y1="243" x2="451" y2="281"/><line x1="500" y1="94" x2="562" y2="144"/><line x1="315" y1="159" x2="270" y2="146"/><line x1="399" y1="402" x2="436" y2="404"/><line x1="548" y1="156" x2="572" y2="151"/><line x1="624" y1="353" x2="608" y2="369"/><line x1="572" y1="151" x2="608" y2="214"/><line x1="608" y1="369" x2="580" y2="440"/><line x1="493" y1="430" x2="531" y2="451"/><line x1="317" y1="209" x2="381" y2="274"/><line x1="376" y1="491" x2="329" y2="506"/><line x1="469" y1="109" x2="501" y2="152"/><line x1="608" y1="214" x2="536" y2="228"/><line x1="195" y1="310" x2="253" y2="291"/><line x1="439" y1="220" x2="425" y2="270"/><line x1="270" y1="146" x2="253" y2="197"/><line x1="279" y1="308" x2="253" y2="291"/><line x1="253" y1="197" x2="209" y2="226"/><line x1="326" y1="90" x2="250" y2="133"/><line x1="288" y1="328" x2="236" y2="387"/><line x1="232" y1="267" x2="314" y2="250"/><line x1="319" y1="505" x2="346" y2="524"/><line x1="321" y1="359" x2="288" y2="394"/><line x1="526" y1="473" x2="505" y2="504"/><line x1="482" y1="199" x2="534" y2="213"/><line x1="389" y1="89" x2="365" y2="154"/><line x1="608" y1="211" x2="567" y2="215"/><line x1="567" y1="215" x2="603" y2="292"/><line x1="564" y1="333" x2="605" y2="343"/><line x1="250" y1="133" x2="269" y2="162"/><line x1="412" y1="519" x2="428" y2="528"/><line x1="220" y1="168" x2="197" y2="192"/><line x1="441" y1="353" x2="354" y2="403"/><line x1="522" y1="372" x2="523" y2="353"/><line x1="422" y1="121" x2="373" y2="146"/><line x1="534" y1="213" x2="532" y2="270"/><line x1="348" y1="250" x2="396" y2="282"/><line x1="346" y1="424" x2="403" y2="450"/><line x1="396" y1="282" x2="359" y2="322"/><line x1="416" y1="210" x2="437" y2="265"/><line x1="442" y1="286" x2="416" y2="210"/><line x1="265" y1="431" x2="322" y2="463"/><line x1="346" y1="524" x2="428" y2="528"/><line x1="480" y1="378" x2="464" y2="383"/><line x1="367" y1="425" x2="436" y2="404"/><line x1="500" y1="94" x2="447" y2="95"/><line x1="269" y1="162" x2="314" y2="250"/><line x1="447" y1="95" x2="510" y2="146"/><line x1="475" y1="499" x2="412" y2="519"/><line x1="608" y1="369" x2="553" y2="396"/><line x1="195" y1="310" x2="179" y2="344"/><line x1="317" y1="209" x2="232" y2="267"/><line x1="326" y1="327" x2="343" y2="388"/><line x1="232" y1="267" x2="288" y2="328"/><line x1="441" y1="353" x2="446" y2="344"/><line x1="377" y1="350" x2="365" y2="295"/><line x1="326" y1="327" x2="279" y2="308"/><line x1="423" y1="145" x2="384" y2="178"/><line x1="253" y1="197" x2="269" y2="247"/><line x1="431" y1="169" x2="405" y2="213"/><line x1="478" y1="368" x2="440" y2="410"/><line x1="403" y1="484" x2="443" y2="515"/><line x1="321" y1="359" x2="381" y2="387"/><line x1="531" y1="451" x2="542" y2="474"/><line x1="395" y1="282" x2="314" y2="250"/><line x1="425" y1="270" x2="451" y2="281"/><line x1="323" y1="185" x2="372" y2="228"/><line x1="269" y1="247" x2="227" y2="279"/><line x1="250" y1="133" x2="197" y2="192"/><line x1="236" y1="387" x2="229" y2="440"/><line x1="505" y1="504" x2="443" y2="515"/><line x1="323" y1="185" x2="384" y2="178"/><line x1="220" y1="168" x2="209" y2="226"/><line x1="218" y1="434" x2="264" y2="486"/><line x1="354" y1="403" x2="306" y2="456"/><line x1="477" y1="256" x2="532" y2="270"/><line x1="534" y1="213" x2="580" y2="217"/><line x1="580" y1="217" x2="582" y2="277"/><line x1="398" y1="71" x2="423" y2="145"/><line x1="396" y1="282" x2="452" y2="305"/><line x1="485" y1="234" x2="535" y2="314"/><line x1="594" y1="417" x2="542" y2="474"/><line x1="403" y1="450" x2="451" y2="474"/><line x1="329" y1="506" x2="346" y2="524"/><line x1="480" y1="378" x2="522" y2="372"/><line x1="501" y1="152" x2="482" y2="199"/><line x1="425" y1="270" x2="372" y2="228"/><line x1="264" y1="116" x2="220" y2="168"/><line x1="447" y1="95" x2="362" y2="117"/><line x1="235" y1="356" x2="214" y2="392"/><line x1="232" y1="267" x2="189" y2="330"/><line x1="505" y1="504" x2="428" y2="528"/><line x1="405" y1="213" x2="416" y2="210"/><line x1="415" y1="174" x2="423" y2="145"/><line x1="304" y1="338" x2="343" y2="388"/><line x1="439" y1="220" x2="510" y2="202"/><line x1="250" y1="133" x2="321" y2="167"/><line x1="304" y1="338" x2="279" y2="308"/><line x1="629" y1="283" x2="624" y2="353"/><line x1="431" y1="169" x2="482" y2="199"/><line x1="478" y1="368" x2="533" y2="384"/><line x1="362" y1="117" x2="421" y2="166"/><line x1="575" y1="399" x2="522" y2="372"/><line x1="372" y1="228" x2="384" y2="178"/><line x1="536" y1="228" x2="510" y2="202"/><line x1="553" y1="396" x2="473" y2="436"/><line x1="442" y1="286" x2="442" y2="318"/><line x1="542" y1="474" x2="505" y2="504"/><line x1="268" y1="323" x2="304" y2="338"/><line x1="365" y1="154" x2="384" y2="178"/><line x1="452" y1="243" x2="437" y2="265"/><line x1="269" y1="247" x2="307" y2="289"/><line x1="307" y1="289" x2="268" y2="323"/><line x1="229" y1="440" x2="264" y2="486"/><line x1="533" y1="384" x2="493" y2="430"/><line x1="302" y1="349" x2="294" y2="410"/><line x1="218" y1="434" x2="269" y2="473"/><line x1="605" y1="343" x2="575" y2="399"/><line x1="572" y1="151" x2="562" y2="144"/><line x1="562" y1="144" x2="608" y2="211"/><line x1="473" y1="436" x2="446" y2="344"/><line x1="594" y1="417" x2="580" y2="440"/><line x1="171" y1="287" x2="189" y2="330"/><line x1="485" y1="234" x2="381" y2="274"/><line x1="381" y1="274" x2="441" y2="353"/><line x1="323" y1="185" x2="321" y2="167"/><line x1="381" y1="387" x2="346" y2="424"/><line x1="365" y1="295" x2="357" y2="306"/><line x1="608" y1="214" x2="618" y2="280"/><line x1="451" y1="474" x2="475" y2="499"/><line x1="443" y1="515" x2="428" y2="528"/><line x1="469" y1="109" x2="508" y2="103"/><line x1="629" y1="283" x2="603" y2="292"/><line x1="209" y1="226" x2="180" y2="254"/><line x1="362" y1="117" x2="269" y2="162"/><line x1="302" y1="349" x2="377" y2="350"/><line x1="269" y1="162" x2="317" y2="209"/><line x1="478" y1="368" x2="442" y2="318"/><line x1="324" y1="106" x2="365" y2="154"/><line x1="473" y1="436" x2="403" y2="484"/><line x1="464" y1="383" x2="523" y2="353"/><line x1="288" y1="394" x2="265" y2="431"/><line x1="399" y1="402" x2="367" y2="425"/><line x1="389" y1="89" x2="324" y2="106"/><line x1="187" y1="387" x2="229" y2="440"/><line x1="452" y1="305" x2="418" y2="348"/><line x1="532" y1="270" x2="510" y2="322"/><line x1="307" y1="289" x2="359" y2="322"/><line x1="322" y1="463" x2="376" y2="491"/><line x1="603" y1="292" x2="608" y2="369"/><line x1="533" y1="384" x2="575" y2="399"/><line x1="399" y1="402" x2="377" y2="350"/><line x1="575" y1="399" x2="531" y2="451"/><line x1="522" y1="372" x2="464" y2="383"/><line x1="605" y1="343" x2="624" y2="353"/><line x1="377" y1="350" x2="436" y2="404"/><line x1="624" y1="353" x2="594" y2="417"/><line x1="340" y1="292" x2="357" y2="306"/><line x1="562" y1="144" x2="510" y2="146"/><line x1="189" y1="330" x2="236" y2="387"/><line x1="324" y1="106" x2="270" y2="146"/><line x1="171" y1="287" x2="179" y2="344"/><line x1="179" y1="344" x2="187" y2="387"/><line x1="381" y1="274" x2="288" y2="328"/><line x1="346" y1="424" x2="343" y2="388"/><line x1="359" y1="322" x2="321" y2="359"/><line x1="269" y1="473" x2="294" y2="410"/><line x1="389" y1="89" x2="435" y2="76"/><line x1="383" y1="199" x2="405" y2="213"/><line x1="373" y1="146" x2="431" y2="169"/><line x1="395" y1="282" x2="446" y2="344"/><line x1="383" y1="199" x2="424" y2="233"/><line x1="381" y1="387" x2="440" y2="410"/><line x1="510" y1="146" x2="567" y2="215"/><line x1="235" y1="356" x2="304" y2="338"/><line x1="326" y1="327" x2="304" y2="338"/><line x1="321" y1="167" x2="372" y2="228"/><line x1="580" y1="440" x2="526" y2="473"/><line x1="452" y1="305" x2="442" y2="318"/><line x1="608" y1="211" x2="629" y2="283"/><line x1="321" y1="167" x2="384" y2="178"/><line x1="435" y1="76" x2="398" y2="71"/><line x1="480" y1="378" x2="523" y2="353"/><line x1="209" y1="226" x2="227" y2="279"/><line x1="227" y1="279" x2="195" y2="310"/><line x1="269" y1="162" x2="200" y2="223"/><line x1="306" y1="456" x2="319" y2="505"/><line x1="424" y1="233" x2="396" y2="282"/><line x1="440" y1="410" x2="403" y2="450"/><line x1="288" y1="394" x2="346" y2="424"/><line x1="346" y1="424" x2="322" y2="463"/><line x1="447" y1="95" x2="415" y2="174"/><line x1="452" y1="305" x2="510" y2="322"/><line x1="367" y1="425" x2="377" y2="350"/><line x1="373" y1="146" x2="315" y2="159"/><line x1="532" y1="270" x2="582" y2="277"/><line x1="329" y1="83" x2="326" y2="90"/><line x1="508" y1="103" x2="500" y2="94"/><line x1="603" y1="292" x2="535" y2="314"/><line x1="535" y1="314" x2="553" y2="396"/><line x1="340" y1="292" x2="279" y2="308"/><line x1="315" y1="159" x2="316" y2="208"/><line x1="316" y1="208" x2="269" y2="247"/><line x1="189" y1="330" x2="187" y2="387"/><line x1="510" y1="322" x2="478" y2="368"/><line x1="179" y1="344" x2="214" y2="392"/><line x1="582" y1="277" x2="564" y2="333"/><line x1="359" y1="322" x2="418" y2="348"/><line x1="376" y1="491" x2="412" y2="519"/><line x1="418" y1="348" x2="381" y2="387"/><line x1="439" y1="220" x2="395" y2="282"/><line x1="218" y1="434" x2="294" y2="410"/><line x1="422" y1="121" x2="469" y2="109"/><line x1="501" y1="152" x2="548" y2="156"/><line x1="197" y1="192" x2="200" y2="223"/><line x1="510" y1="146" x2="421" y2="166"/><line x1="421" y1="166" x2="485" y2="234"/><line x1="526" y1="473" x2="443" y2="515"/><line x1="214" y1="392" x2="218" y2="434"/><line x1="236" y1="387" x2="306" y2="456"/></g><g fill="#17201e"><rect x="420.6" y="120.0" width="2.3" height="2.3" fill-opacity="0.43"/><rect x="387.5" y="87.4" width="2.6" height="2.6" fill-opacity="0.52"/><rect x="371.5" y="145.3" width="2.1" height="2.1" fill-opacity="0.38"/><rect x="467.6" y="108.2" width="2.5" height="2.5" fill-opacity="0.49"/><rect x="323.1" y="104.9" width="2.5" height="2.5" fill-opacity="0.50"/><rect x="430.3" y="167.6" width="2.0" height="2.0" fill-opacity="0.35"/><rect x="434.1" y="74.8" width="2.8" height="2.8" fill-opacity="0.59"/><rect x="314.3" y="158.1" width="2.2" height="2.2" fill-opacity="0.40"/><rect x="500.1" y="150.6" width="2.3" height="2.3" fill-opacity="0.43"/><rect x="327.7" y="81.8" width="2.9" height="2.9" fill-opacity="0.60"/><rect x="382.3" y="197.6" width="1.9" height="1.9" fill-opacity="0.31"/><rect x="506.9" y="101.2" width="2.8" height="2.8" fill-opacity="0.58"/><rect x="268.3" y="144.3" width="2.5" height="2.5" fill-opacity="0.49"/><rect x="480.6" y="197.9" width="2.0" height="2.0" fill-opacity="0.34"/><rect x="396.3" y="69.6" width="3.1" height="3.1" fill-opacity="0.67"/><rect x="315.3" y="207.1" width="2.0" height="2.0" fill-opacity="0.33"/><rect x="547.2" y="154.8" width="2.5" height="2.5" fill-opacity="0.50"/><rect x="262.8" y="114.7" width="2.9" height="2.9" fill-opacity="0.60"/><rect x="423.2" y="232.5" width="1.8" height="1.8" fill-opacity="0.28"/><rect x="498.1" y="92.6" width="3.1" height="3.1" fill-opacity="0.67"/><rect x="252.2" y="195.9" width="2.3" height="2.3" fill-opacity="0.43"/><rect x="533.0" y="211.8" width="2.2" height="2.2" fill-opacity="0.39"/><rect x="324.5" y="88.4" width="3.2" height="3.2" fill-opacity="0.70"/><rect x="346.7" y="248.7" width="1.8" height="1.8" fill-opacity="0.28"/><rect x="570.7" y="149.5" width="2.9" height="2.9" fill-opacity="0.60"/><rect x="218.8" y="167.0" width="2.7" height="2.7" fill-opacity="0.56"/><rect x="475.7" y="255.5" width="1.8" height="1.8" fill-opacity="0.29"/><rect x="445.5" y="93.8" width="3.3" height="3.3" fill-opacity="0.74"/><rect x="268.0" y="245.7" width="2.1" height="2.1" fill-opacity="0.36"/><rect x="578.5" y="215.3" width="2.4" height="2.4" fill-opacity="0.47"/><rect x="248.5" y="131.6" width="3.2" height="3.2" fill-opacity="0.70"/><rect x="394.8" y="280.9" width="1.7" height="1.7" fill-opacity="0.25"/><rect x="560.6" y="142.7" width="3.2" height="3.2" fill-opacity="0.69"/><rect x="207.4" y="224.5" width="2.5" height="2.5" fill-opacity="0.50"/><rect x="530.8" y="269.3" width="2.0" height="2.0" fill-opacity="0.35"/><rect x="359.8" y="115.5" width="3.4" height="3.4" fill-opacity="0.77"/><rect x="306.3" y="287.9" width="1.9" height="1.9" fill-opacity="0.30"/><rect x="607.1" y="212.7" width="2.8" height="2.8" fill-opacity="0.58"/><rect x="195.5" y="190.4" width="3.0" height="3.0" fill-opacity="0.65"/><rect x="451.1" y="304.5" width="1.7" height="1.7" fill-opacity="0.26"/><rect x="508.6" y="144.3" width="3.4" height="3.4" fill-opacity="0.77"/><rect x="226.3" y="277.6" width="2.3" height="2.3" fill-opacity="0.42"/><rect x="580.8" y="276.1" width="2.3" height="2.3" fill-opacity="0.44"/><rect x="267.6" y="160.6" width="3.4" height="3.4" fill-opacity="0.77"/><rect x="358.4" y="321.5" width="1.7" height="1.7" fill-opacity="0.26"/><rect x="606.6" y="209.4" width="3.2" height="3.2" fill-opacity="0.69"/><rect x="178.3" y="252.4" width="2.8" height="2.8" fill-opacity="0.58"/><rect x="509.3" y="321.0" width="1.9" height="1.9" fill-opacity="0.32"/><rect x="418.9" y="164.4" width="3.6" height="3.6" fill-opacity="0.82"/><rect x="266.8" y="322.1" width="2.0" height="2.0" fill-opacity="0.35"/><rect x="616.9" y="278.8" width="2.7" height="2.7" fill-opacity="0.55"/><rect x="198.8" y="221.4" width="3.3" height="3.3" fill-opacity="0.73"/><rect x="417.1" y="347.3" width="1.7" height="1.7" fill-opacity="0.26"/><rect x="565.7" y="213.2" width="3.4" height="3.4" fill-opacity="0.77"/><rect x="194.1" y="308.5" width="2.5" height="2.5" fill-opacity="0.49"/><rect x="562.9" y="332.3" width="2.2" height="2.2" fill-opacity="0.40"/><rect x="315.1" y="207.0" width="3.6" height="3.6" fill-opacity="0.82"/><rect x="320.4" y="357.8" width="1.9" height="1.9" fill-opacity="0.30"/><rect x="627.5" y="281.6" width="3.1" height="3.1" fill-opacity="0.66"/><rect x="169.4" y="285.3" width="3.1" height="3.1" fill-opacity="0.66"/><rect x="476.8" y="367.1" width="1.9" height="1.9" fill-opacity="0.31"/><rect x="483.4" y="232.6" width="3.6" height="3.6" fill-opacity="0.83"/><rect x="233.5" y="355.3" width="2.3" height="2.3" fill-opacity="0.42"/><rect x="603.9" y="341.2" width="2.6" height="2.6" fill-opacity="0.51"/><rect x="230.5" y="265.7" width="3.5" height="3.5" fill-opacity="0.79"/><rect x="379.9" y="386.1" width="1.8" height="1.8" fill-opacity="0.29"/><rect x="600.9" y="290.6" width="3.4" height="3.4" fill-opacity="0.75"/><rect x="177.8" y="343.0" width="2.8" height="2.8" fill-opacity="0.58"/><rect x="531.5" y="383.1" width="2.1" height="2.1" fill-opacity="0.38"/><rect x="379.0" y="272.0" width="3.7" height="3.7" fill-opacity="0.85"/><rect x="286.5" y="393.0" width="2.1" height="2.1" fill-opacity="0.36"/><rect x="622.1" y="351.3" width="2.9" height="2.9" fill-opacity="0.62"/><rect x="187.0" y="328.3" width="3.3" height="3.3" fill-opacity="0.73"/><rect x="439.3" y="409.2" width="1.9" height="1.9" fill-opacity="0.32"/><rect x="533.1" y="312.6" width="3.6" height="3.6" fill-opacity="0.82"/><rect x="213.2" y="391.0" width="2.5" height="2.5" fill-opacity="0.50"/><rect x="573.5" y="398.0" width="2.5" height="2.5" fill-opacity="0.48"/><rect x="286.6" y="326.4" width="3.6" height="3.6" fill-opacity="0.83"/><rect x="345.2" y="423.5" width="2.0" height="2.0" fill-opacity="0.35"/><rect x="606.1" y="367.5" width="3.3" height="3.3" fill-opacity="0.72"/><rect x="185.8" y="385.3" width="3.1" height="3.1" fill-opacity="0.66"/><rect x="492.2" y="429.4" width="2.2" height="2.2" fill-opacity="0.39"/><rect x="439.1" y="350.8" width="3.7" height="3.7" fill-opacity="0.84"/><rect x="264.2" y="430.0" width="2.4" height="2.4" fill-opacity="0.45"/><rect x="592.7" y="415.2" width="2.8" height="2.8" fill-opacity="0.59"/><rect x="233.8" y="385.0" width="3.5" height="3.5" fill-opacity="0.78"/><rect x="402.4" y="449.3" width="2.1" height="2.1" fill-opacity="0.37"/><rect x="551.4" y="394.6" width="3.5" height="3.5" fill-opacity="0.78"/><rect x="216.6" y="432.9" width="2.8" height="2.8" fill-opacity="0.58"/><rect x="530.0" y="449.6" width="2.5" height="2.5" fill-opacity="0.48"/><rect x="352.1" y="401.3" width="3.6" height="3.6" fill-opacity="0.83"/><rect x="321.3" y="462.1" width="2.3" height="2.3" fill-opacity="0.43"/><rect x="578.0" y="438.6" width="3.1" height="3.1" fill-opacity="0.68"/><rect x="227.8" y="438.8" width="3.2" height="3.2" fill-opacity="0.71"/><rect x="450.0" y="473.2" width="2.3" height="2.3" fill-opacity="0.43"/><rect x="471.6" y="434.3" width="3.5" height="3.5" fill-opacity="0.80"/><rect x="267.2" y="472.0" width="2.7" height="2.7" fill-opacity="0.54"/><rect x="540.1" y="473.1" width="2.8" height="2.8" fill-opacity="0.57"/><rect x="304.7" y="454.6" width="3.5" height="3.5" fill-opacity="0.78"/><rect x="375.1" y="490.2" width="2.4" height="2.4" fill-opacity="0.46"/><rect x="524.1" y="471.5" width="3.3" height="3.3" fill-opacity="0.73"/><rect x="262.8" y="484.2" width="3.0" height="3.0" fill-opacity="0.65"/><rect x="474.0" y="498.1" width="2.6" height="2.6" fill-opacity="0.52"/><rect x="400.9" y="482.0" width="3.5" height="3.5" fill-opacity="0.78"/><rect x="328.0" y="505.1" width="2.7" height="2.7" fill-opacity="0.54"/><rect x="503.9" y="502.9" width="3.0" height="3.0" fill-opacity="0.65"/><rect x="317.8" y="503.4" width="3.2" height="3.2" fill-opacity="0.71"/><rect x="410.6" y="517.5" width="2.7" height="2.7" fill-opacity="0.55"/><rect x="441.4" y="513.1" width="3.3" height="3.3" fill-opacity="0.72"/><rect x="344.9" y="522.3" width="3.0" height="3.0" fill-opacity="0.63"/><rect x="426.6" y="526.9" width="3.0" height="3.0" fill-opacity="0.63"/><rect x="300.3" y="347.7" width="2.9" height="2.9" fill-opacity="0.62"/><rect x="338.6" y="290.2" width="2.6" height="2.6" fill-opacity="0.53"/><rect x="397.4" y="400.5" width="2.8" height="2.8" fill-opacity="0.57"/><rect x="479.1" y="377.2" width="2.5" height="2.5" fill-opacity="0.50"/><rect x="321.2" y="183.8" width="2.9" height="2.9" fill-opacity="0.60"/><rect x="292.3" y="408.5" width="2.7" height="2.7" fill-opacity="0.56"/><rect x="324.7" y="325.6" width="2.2" height="2.2" fill-opacity="0.41"/><rect x="365.2" y="424.2" width="2.6" height="2.6" fill-opacity="0.53"/><rect x="520.9" y="370.5" width="2.6" height="2.6" fill-opacity="0.51"/><rect x="302.8" y="337.0" width="2.3" height="2.3" fill-opacity="0.42"/><rect x="440.8" y="285.1" width="2.2" height="2.2" fill-opacity="0.41"/><rect x="319.8" y="165.7" width="3.0" height="3.0" fill-opacity="0.64"/><rect x="450.5" y="241.8" width="2.6" height="2.6" fill-opacity="0.52"/><rect x="462.4" y="381.9" width="2.5" height="2.5" fill-opacity="0.49"/><rect x="437.5" y="218.4" width="3.2" height="3.2" fill-opacity="0.69"/><rect x="393.2" y="280.8" width="3.3" height="3.3" fill-opacity="0.73"/><rect x="440.9" y="316.6" width="2.1" height="2.1" fill-opacity="0.37"/><rect x="403.5" y="212.3" width="2.1" height="2.1" fill-opacity="0.38"/><rect x="534.4" y="226.9" width="2.9" height="2.9" fill-opacity="0.60"/><rect x="414.6" y="208.9" width="2.3" height="2.3" fill-opacity="0.44"/><rect x="508.5" y="200.4" width="3.0" height="3.0" fill-opacity="0.64"/><rect x="423.5" y="268.3" width="2.9" height="2.9" fill-opacity="0.62"/><rect x="435.7" y="264.1" width="2.5" height="2.5" fill-opacity="0.49"/><rect x="370.3" y="226.1" width="2.9" height="2.9" fill-opacity="0.61"/><rect x="341.8" y="387.3" width="2.3" height="2.3" fill-opacity="0.42"/><rect x="375.2" y="348.9" width="2.8" height="2.8" fill-opacity="0.57"/><rect x="413.1" y="172.7" width="3.2" height="3.2" fill-opacity="0.69"/><rect x="363.3" y="153.0" width="2.6" height="2.6" fill-opacity="0.51"/><rect x="521.9" y="351.6" width="2.7" height="2.7" fill-opacity="0.55"/><rect x="434.2" y="402.5" width="3.0" height="3.0" fill-opacity="0.63"/><rect x="449.6" y="280.1" width="2.8" height="2.8" fill-opacity="0.57"/><rect x="421.3" y="143.3" width="3.0" height="3.0" fill-opacity="0.63"/><rect x="382.9" y="176.8" width="2.9" height="2.9" fill-opacity="0.60"/><rect x="277.9" y="306.5" width="2.5" height="2.5" fill-opacity="0.50"/><rect x="251.9" y="289.5" width="2.6" height="2.6" fill-opacity="0.51"/><rect x="312.6" y="248.1" width="3.2" height="3.2" fill-opacity="0.71"/><rect x="444.5" y="341.9" width="3.4" height="3.4" fill-opacity="0.75"/><rect x="364.1" y="293.7" width="2.7" height="2.7" fill-opacity="0.56"/><rect x="356.1" y="304.2" width="2.7" height="2.7" fill-opacity="0.56"/></g><rect x="394" y="98" width="12" height="12" fill="#F5CF00"/></svg>
      <canvas id="polar-sculpture"></canvas>
    </div>
    <div class="hero-bottom"><p class="hero-summary">${x.summary}</p><div class="cta"><a href="#diagnostico" class="btn btn-gold">${x.calc} <span aria-hidden="true">↓</span></a><a href="https://wa.me/${WA}" class="btn btn-ghost">${t.navcta} <span aria-hidden="true">↗</span></a></div><span class="hero-index" aria-hidden="true">${x.index}</span></div>
  </header>`;
}


const DIAG = {
  es: {
    locale:'de-DE', label:'02 / Diagnóstico exprés',
    h:'¿Cuánto trabajo manual puedes <em>quitarte de encima?</em>',
    p:'Responde a estas preguntas y verás al momento cuántas horas y cuánto dinero puede recuperar tu empresa automatizando con IA. Sin registro: se calcula en tu navegador.',
    f:{company:'Empresa (opcional)', sector:'Sector', revenue:'Facturación anual', people:'Personas con tareas repetitivas', hours:'Horas repetitivas por persona y semana', cost:'Coste por hora, con cargas', resp:'Tiempo hasta la primera respuesta a un lead', pains:'¿Dónde se os va el tiempo?'},
    sectors:['Servicios profesionales','Salud y clínicas','Industria y distribución','Retail y e-commerce','Inmobiliaria y construcción','Hostelería y turismo','Otro'],
    revenue:['Menos de 5 M€','5–10 M€','10–25 M€','25–50 M€','Más de 50 M€'],
    resp:['Menos de 5 min','Menos de 1 hora','El mismo día','Más de un día'],
    pains:['Responder consultas por WhatsApp o email','Pasar datos entre sistemas y Excel','Preparar informes a mano','Seguir leads y presupuestos','Facturación y administración'],
    kicker:'Estimación para tu empresa', unit:'h/año',
    sub:'Unos <b>{eur} €</b> al año: el equivalente a <b>{fte}</b> personas a jornada completa.',
    actionsTitle:'Por dónde empezaría',
    note:'Supuestos: 46 semanas laborables y un 40 % de las horas repetitivas automatizable. Es una estimación orientativa, no un presupuesto. No guardamos ningún dato.',
    waBtn:'Recibir el plan por WhatsApp', mail:{label:'O déjanos tu email y te lo enviamos', ph:'nombre@empresa.com', btn:'Enviarme el plan', sending:'Enviando…', sent:'Recibido. Te escribiremos con el plan detallado.', error:'No se ha podido enviar. Escríbenos a '+EMAIL+'.', invalid:'Escribe un email válido.', consent:'Usaremos tu email solo para responderte.'}, subject:'Diagnóstico de automatización',
    actions:{
      speed:['Respuesta a leads en menos de 5 minutos','Un asistente contesta y cualifica cada consulta al instante por WhatsApp o email, y avisa al comercial cuando el lead está listo.'],
      wa:['Atención automática de consultas frecuentes','Un agente de IA resuelve las preguntas repetidas y pasa a una persona solo lo que lo necesita.'],
      data:['Sistemas conectados, sin copiar y pegar','Integramos CRM, ERP y hojas de cálculo para que los datos se muevan solos y sin errores.'],
      reports:['Informes que se generan solos','Cuadros de mando actualizados a diario, sin que nadie monte un Excel cada lunes.'],
      followup:['Seguimiento comercial automático','Recordatorios y mensajes de seguimiento para que ningún lead ni presupuesto se quede sin respuesta.'],
      admin:['Administración sin tecleo','Facturas, albaranes y documentos leídos y registrados por IA, con revisión humana solo en las excepciones.']
    },
    m:{hi:'Hola, he hecho el diagnóstico en polarconsultinggroup.com.', company:'Empresa', sector:'Sector', revenue:'Facturación', team:'Tareas repetitivas', teamv:'{p} personas · {h} h/semana · {c} €/h', resp:'Primera respuesta a leads', pains:'Dónde se va el tiempo', est:'Estimación', estv:'{hours} h/año (unos {eur} €)', ask:'Me gustaría recibir el plan detallado.'}
  },
  ca: {
    locale:'de-DE', label:'02 / Diagnòstic exprés',
    h:'Quanta feina manual et pots <em>treure de sobre?</em>',
    p:'Respon aquestes preguntes i veuràs a l’instant quantes hores i quants diners pot recuperar la teva empresa automatitzant amb IA. Sense registre: es calcula al teu navegador.',
    f:{company:'Empresa (opcional)', sector:'Sector', revenue:'Facturació anual', people:'Persones amb tasques repetitives', hours:'Hores repetitives per persona i setmana', cost:'Cost per hora, amb càrregues', resp:'Temps fins a la primera resposta a un lead', pains:'On se us en va el temps?'},
    sectors:['Serveis professionals','Salut i clíniques','Indústria i distribució','Retail i e-commerce','Immobiliària i construcció','Hostaleria i turisme','Altres'],
    revenue:['Menys de 5 M€','5–10 M€','10–25 M€','25–50 M€','Més de 50 M€'],
    resp:['Menys de 5 min','Menys d’1 hora','El mateix dia','Més d’un dia'],
    pains:['Respondre consultes per WhatsApp o email','Passar dades entre sistemes i Excel','Preparar informes a mà','Seguir leads i pressupostos','Facturació i administració'],
    kicker:'Estimació per a la teva empresa', unit:'h/any',
    sub:'Uns <b>{eur} €</b> l’any: l’equivalent a <b>{fte}</b> persones a jornada completa.',
    actionsTitle:'Per on començaria',
    note:'Supòsits: 46 setmanes laborables i un 40 % de les hores repetitives automatitzable. És una estimació orientativa, no un pressupost. No desem cap dada.',
    waBtn:'Rebre el pla per WhatsApp', mail:{label:'O deixa’ns el teu email i t’ho enviem', ph:'nom@empresa.com', btn:'Envia’m el pla', sending:'Enviant…', sent:'Rebut. T’escriurem amb el pla detallat.', error:'No s’ha pogut enviar. Escriu-nos a '+EMAIL+'.', invalid:'Escriu un email vàlid.', consent:'Farem servir el teu email només per respondre’t.'}, subject:'Diagnòstic d’automatització',
    actions:{
      speed:['Resposta a leads en menys de 5 minuts','Un assistent contesta i qualifica cada consulta a l’instant per WhatsApp o email, i avisa el comercial quan el lead està a punt.'],
      wa:['Atenció automàtica de consultes freqüents','Un agent d’IA resol les preguntes repetides i passa a una persona només el que cal.'],
      data:['Sistemes connectats, sense copiar i enganxar','Integrem CRM, ERP i fulls de càlcul perquè les dades es moguin soles i sense errors.'],
      reports:['Informes que es generen sols','Quadres de comandament actualitzats cada dia, sense que ningú munti un Excel cada dilluns.'],
      followup:['Seguiment comercial automàtic','Recordatoris i missatges de seguiment perquè cap lead ni pressupost es quedi sense resposta.'],
      admin:['Administració sense teclejar','Factures, albarans i documents llegits i registrats per IA, amb revisió humana només a les excepcions.']
    },
    m:{hi:'Hola, he fet el diagnòstic a polarconsultinggroup.com.', company:'Empresa', sector:'Sector', revenue:'Facturació', team:'Tasques repetitives', teamv:'{p} persones · {h} h/setmana · {c} €/h', resp:'Primera resposta a leads', pains:'On se’n va el temps', est:'Estimació', estv:'{hours} h/any (uns {eur} €)', ask:'M’agradaria rebre el pla detallat.'}
  },
  en: {
    locale:'en-GB', label:'02 / Quick diagnosis',
    h:'How much manual work could you <em>take off your plate?</em>',
    p:'Answer these questions and see straight away how many hours and how much money your company could recover by automating with AI. No sign-up: it is calculated in your browser.',
    f:{company:'Company (optional)', sector:'Sector', revenue:'Annual revenue', people:'People doing repetitive tasks', hours:'Repetitive hours per person per week', cost:'Fully loaded cost per hour', resp:'Time to first reply to a lead', pains:'Where does the time go?'},
    sectors:['Professional services','Healthcare and clinics','Manufacturing and distribution','Retail and e-commerce','Real estate and construction','Hospitality and tourism','Other'],
    revenue:['Under €5M','€5–10M','€10–25M','€25–50M','Over €50M'],
    resp:['Under 5 min','Under 1 hour','Same day','More than a day'],
    pains:['Answering enquiries by WhatsApp or email','Moving data between systems and Excel','Building reports by hand','Following up leads and quotes','Invoicing and admin'],
    kicker:'Estimate for your company', unit:'h/year',
    sub:'About <b>€{eur}</b> a year: the equivalent of <b>{fte}</b> full-time people.',
    actionsTitle:'Where I would start',
    note:'Assumptions: 46 working weeks and 40% of repetitive hours can be automated. This is a rough estimate, not a quote. We store no data.',
    waBtn:'Get the plan on WhatsApp', mail:{label:'Or leave your email and we will send it', ph:'name@company.com', btn:'Send me the plan', sending:'Sending…', sent:'Received. We will write to you with the detailed plan.', error:'It could not be sent. Write to us at '+EMAIL+'.', invalid:'Enter a valid email.', consent:'We will use your email only to reply to you.'}, subject:'Automation diagnosis',
    actions:{
      speed:['Reply to leads in under 5 minutes','An assistant answers and qualifies every enquiry instantly by WhatsApp or email, and alerts sales when the lead is ready.'],
      wa:['Automatic answers to frequent enquiries','An AI agent handles repeated questions and hands over to a person only what needs one.'],
      data:['Connected systems, no copy and paste','We integrate CRM, ERP and spreadsheets so data moves on its own, without errors.'],
      reports:['Reports that build themselves','Dashboards updated daily, with nobody assembling a spreadsheet every Monday.'],
      followup:['Automatic sales follow-up','Reminders and follow-up messages so no lead or quote goes unanswered.'],
      admin:['Admin without typing','Invoices, delivery notes and documents read and filed by AI, with human review only for exceptions.']
    },
    m:{hi:'Hi, I ran the diagnosis on polarconsultinggroup.com.', company:'Company', sector:'Sector', revenue:'Revenue', team:'Repetitive tasks', teamv:'{p} people · {h} h/week · €{c}/h', resp:'First reply to leads', pains:'Where the time goes', est:'Estimate', estv:'{hours} h/year (about €{eur})', ask:'I would like to receive the detailed plan.'}
  }
};

function diagSection(lang){
  const d = DIAG[lang];
  const chips = (name, list, type, checked) => list.map((x,i) => '<label class="chip"><input type="'+type+'" name="'+name+'" value="'+i+'"'+(checked===i?' checked':'')+'><span>'+x+'</span></label>').join('');
  const range = (id, label, min, max, val, suffix) => '<div class="fld"><label for="dg-'+id+'">'+label+'<output id="dg-'+id+'-out">'+val+suffix+'</output></label><input type="range" id="dg-'+id+'" min="'+min+'" max="'+max+'" value="'+val+'" data-suffix="'+suffix+'"></div>';
  const data = {wa:WA, email:EMAIL, locale:d.locale, sectors:d.sectors, revenue:d.revenue, resp:d.resp, pains:d.pains, sub:d.sub, actions:d.actions, m:d.m, subject:d.subject, formKey:FORM_KEY, mail:d.mail};
  return '<section class="diag" id="diagnostico"><div class="wrap">'+
    '<p class="section-label">'+d.label+'</p><h2>'+d.h+'</h2><p class="diag-lead">'+d.p+'</p>'+
    '<div class="diag-grid"><form class="diag-form" id="diag-form" novalidate onsubmit="return false">'+
      '<div class="fld-row"><div class="fld"><label for="dg-company">'+d.f.company+'</label><input type="text" id="dg-company" autocomplete="organization" maxlength="80"></div>'+
      '<div class="fld"><label for="dg-sector">'+d.f.sector+'</label><select id="dg-sector">'+d.sectors.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select></div></div>'+
      '<fieldset class="fld"><legend>'+d.f.revenue+'</legend><div class="chips">'+chips('revenue', d.revenue, 'radio', 1)+'</div></fieldset>'+
      range('people', d.f.people, 1, 60, 8, '')+
      range('hours', d.f.hours, 1, 25, 8, ' h')+
      range('cost', d.f.cost, 15, 60, 25, ' €')+
      '<fieldset class="fld"><legend>'+d.f.resp+'</legend><div class="chips">'+chips('resp', d.resp, 'radio', 2)+'</div></fieldset>'+
      '<fieldset class="fld"><legend>'+d.f.pains+'</legend><div class="chips">'+chips('pains', d.pains, 'checkbox', -1)+'</div></fieldset>'+
    '</form>'+
    '<aside class="diag-result" aria-live="polite"><p class="diag-kicker">'+d.kicker+'</p>'+
      '<p class="diag-big"><span id="dg-hours-total">0</span><small>'+d.unit+'</small></p>'+
      '<p class="diag-sub" id="dg-sub"></p>'+
      '<p class="diag-kicker diag-kicker-2">'+d.actionsTitle+'</p><ol class="diag-actions" id="dg-actions"></ol>'+
      '<div class="diag-cta"><a id="dg-wa" href="https://wa.me/'+WA+'" class="btn btn-wa" target="_blank" rel="noopener">'+WAICON+' '+d.waBtn+'</a></div>'+
      '<form class="diag-mail" id="dg-mailform" hidden novalidate><label for="dg-email">'+d.mail.label+'</label><div class="diag-mail-row"><input type="email" id="dg-email" required autocomplete="email" placeholder="'+d.mail.ph+'"><button class="btn btn-gold" type="submit" id="dg-send">'+d.mail.btn+'</button></div><input type="checkbox" id="dg-bot" tabindex="-1" autocomplete="off" style="display:none"><p class="diag-mail-status" id="dg-status" role="status">'+d.mail.consent+'</p></form>'+
      '<p class="diag-note">'+d.note+'</p>'+
    '</aside></div></div>'+
    '<script type="application/json" id="diag-data">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</'+'script></section>';
}

const CASE = {
  es: { label:'03 / Experiencia real', h:'De 3 clínicas a <em>más de 50.</em>', p:'Pieza fundamental en el crecimiento de un grupo de clínicas, liderando marketing y tecnología de principio a fin. El nombre es confidencial; los números, no.',
    stats:[['3 → 50+','clínicas en el grupo'],['100 k€ → 5 M€','inversión en captación escalada con retorno medido']],
    did:'Lo que hicimos', items:['Captación de leads','Gestión y seguimiento de leads','Analítica y medición del ROI','Implantación de CRM','Desarrollo de software propio','Automatización de procesos'] },
  ca: { label:'03 / Experiència real', h:'De 3 clíniques a <em>més de 50.</em>', p:'Peça fonamental en el creixement d’un grup de clíniques, liderant màrqueting i tecnologia de principi a fi. El nom és confidencial; els números, no.',
    stats:[['3 → 50+','clíniques al grup'],['100 k€ → 5 M€','inversió en captació escalada amb retorn mesurat']],
    did:'El que vam fer', items:['Captació de leads','Gestió i seguiment de leads','Analítica i mesura del ROI','Implantació de CRM','Desenvolupament de programari propi','Automatització de processos'] },
  en: { label:'03 / Real experience', h:'From 3 clinics to <em>more than 50.</em>', p:'A key part of the growth of a clinic group, leading marketing and technology end to end. The name is confidential; the numbers are not.',
    stats:[['3 → 50+','clinics in the group'],['€100k → €5M','acquisition spend scaled with measured return']],
    did:'What we did', items:['Lead generation','Lead management and follow-up','Analytics and ROI measurement','CRM implementation','In-house software development','Process automation'] }
};
function caseSection(lang){
  const c = CASE[lang];
  return '<section class="case" id="caso"><div class="wrap"><p class="section-label">'+c.label+'</p><h2>'+c.h+'</h2><p class="case-lead">'+c.p+'</p>'+
    '<div class="case-stats">'+c.stats.map(s=>'<div class="case-stat"><strong>'+s[0]+'</strong><span>'+s[1]+'</span></div>').join('')+'</div>'+
    '<p class="diag-kicker">'+c.did+'</p><ul class="case-items">'+c.items.map(x=>'<li>'+x+'</li>').join('')+'</ul></div></section>';
}

function ld(lang){
  const m = META[lang];
  const obj = {
    "@context":"https://schema.org","@type":"ProfessionalService",
    "name":"Polar Consulting Group","description":m.desc,"url":URLS[lang],
    "email":EMAIL,"image":BASE+"/og-image-v2.jpg","logo":BASE+"/logo.png","priceRange":"€€",
    "inLanguage":lang,
    "areaServed":[{"@type":"Country","name":"Spain"},{"@type":"Place","name":"Europe"},{"@type":"Country","name":"France"},{"@type":"Country","name":"Germany"},{"@type":"Country","name":"Netherlands"},{"@type":"Country","name":"Italy"},{"@type":"Country","name":"Portugal"},{"@type":"Country","name":"Ireland"},{"@type":"Country","name":"United Kingdom"},{"@type":"Country","name":"Switzerland"}],
    "address":{"@type":"PostalAddress","addressLocality":"Barcelona","addressRegion":"Catalunya","addressCountry":"ES"},
    "geo":{"@type":"GeoCoordinates","latitude":41.3874,"longitude":2.1686},
    "availableLanguage":["ca","es","en"],
    "knowsAbout":["Intel·ligència Artificial","Desenvolupament web","CRM","Captació de clients","Màrqueting digital","Automatització"],
    "hasOfferCatalog":{"@type":"OfferCatalog","name":"Serveis","itemListElement":T[lang].svc.map(function(s){return {"@type":"Offer","itemOffered":{"@type":"Service","name":s[0],"description":s[1]}};})}
  };
  return JSON.stringify(obj);
}

function altLinks(){
  return [
    '<link rel="alternate" hreflang="ca" href="'+URLS.ca+'">',
    '<link rel="alternate" hreflang="es" href="'+URLS.es+'">',
    '<link rel="alternate" hreflang="en" href="'+URLS.en+'">',
    '<link rel="alternate" hreflang="x-default" href="'+URLS.es+'">'
  ].join('\n');
}

function langSwitch(lang){
  return ['es','ca','en'].map(function(l){
    return '<a href="'+HREF[l]+'"'+(l===lang?' class="on" aria-current="true"':'')+' hreflang="'+l+'">'+l.toUpperCase()+'</a>';
  }).join('');
}

function page(lang){
  const t=T[lang], m=META[lang];
  const navLinks = t.nav.map(function(n,i){var ids=['#serveis','#proces','#maresme','#contacte'];return '<a href="'+ids[i]+'" class="lnk" data-cursor>'+n+'</a>';}).join('');
  const mLinks = t.nav.map(function(n,i){var ids=['#serveis','#proces','#maresme','#contacte'];return '<a href="'+ids[i]+'" class="mlnk">'+n+'</a>';}).join('');
  const svc = t.svc.map(function(s,i){return '<article class="svc"><div class="svc-top"><span>0'+(i+1)+' / POLAR</span></div><div class="ico" aria-hidden="true">'+ICONS[i]+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p></article>';}).join('');
  const proc = t.proc.map(function(s,i){return '<div class="step rv" data-cursor><div class="pnum">0'+(i+1)+'</div><h4>'+s[0]+'</h4><p>'+s[1]+'</p></div>';}).join('');
  const ticker = t.ticker.concat(t.ticker).map(function(x){return '<span>'+x+'</span>';}).join('');
  const towns = t.towns.map(function(x){return '<span class="town">'+x+'</span>';}).join('')+'<span class="town more">'+t.mar_more+'</span>';

  return '<!DOCTYPE html>\n<html lang="'+t.htmllang+'">\n<head>\n'+
  '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n'+
  '<title>'+m.title+'</title>\n'+
  '<meta name="description" content="'+m.desc+'">\n'+
  '<link rel="canonical" href="'+URLS[lang]+'">\n'+altLinks()+'\n'+
  (GSC_TOKEN ? '<meta name="google-site-verification" content="'+GSC_TOKEN+'">\n' : '')+
  '<meta name="theme-color" content="#F8F5ED">\n'+
  '<link rel="icon" type="image/svg+xml" href="/favicon.svg">\n'+
  '<link rel="icon" type="image/png" sizes="64x64" href="/favicon.png">\n'+
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'+
  '<meta property="og:type" content="website">\n'+
  '<meta property="og:locale" content="'+OGLOC[lang]+'">\n'+
  '<meta property="og:title" content="'+m.socialTitle+'">\n'+
  '<meta property="og:description" content="'+m.socialDesc+'">\n'+
  '<meta property="og:url" content="'+URLS[lang]+'">\n'+
  '<meta property="og:site_name" content="Polar Consulting Group">\n'+
  '<meta property="og:image" content="'+BASE+'/og-image-v2.jpg">\n'+
  '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'+
  '<meta name="twitter:card" content="summary_large_image">\n'+
  '<meta name="twitter:title" content="'+m.socialTitle+'">\n'+
  '<meta name="twitter:description" content="'+m.socialDesc+'">\n'+
  '<meta name="twitter:image" content="'+BASE+'/og-image-v2.jpg">\n'+
  '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'+
  '<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">\n'+
  '<script type="application/ld+json">'+ld(lang)+'</'+'script>\n'+
  '<link rel="stylesheet" href="/polar-experience.css?v='+assetVersion+'">\n</head>\n<body>\n'+
  '<a href="#main" class="skip">'+t.skip+'</a>\n'+
  '<div id="progress" aria-hidden="true"></div>\n'+
  '<nav id="nav"><div class="wrap nav-in">'+
    '<a href="#top" class="brand" data-cursor><img src="/logo-dark.svg" alt="Polar Consulting Group" class="brand-img"></a>'+
    '<div class="nav-right">'+
      '<div class="lang" role="navigation" aria-label="Idioma">'+langSwitch(lang)+'</div>'+
      '<div class="nav-links">'+navLinks+'<a href="#contacte" class="btn btn-gold mag" data-cursor>'+t.navcta+'</a></div>'+
      '<button class="menu-btn" id="menuBtn" aria-label="'+t.menu+'" aria-expanded="false"><span></span><span></span><span></span></button>'+
    '</div></div></nav>\n'+
  '<div id="mobile-menu">'+mLinks+'<a href="#contacte" class="btn btn-gold">'+t.navcta+'</a></div>\n'+
  immersiveHero(lang)+'\n'+
  '<div class="ticker" aria-hidden="true"><div class="ticker-track">'+ticker+'</div></div>\n'+
  '<main id="main">\n'+
  '<section class="manifesto"><div class="wrap"><p class="section-label">'+EXPERIENCE[lang].intro+'</p><h2>'+EXPERIENCE[lang].statement+'</h2><div class="manifesto-bottom"><p>'+EXPERIENCE[lang].detail+'</p><span class="manifesto-arrow" aria-hidden="true">↗</span></div></div></section>\n'+
  diagSection(lang)+'\n'+
  caseSection(lang)+'\n'+
  '<section class="block" id="serveis"><div class="wrap"><div class="sec-head"><h2 class="rv">'+t.svc_h+'</h2><p class="rv">'+t.svc_p+'</p></div><div class="svc-grid">'+svc+'</div></div></section>\n'+
  '<section class="block" id="proces" style="background:var(--ink2)"><div class="wrap"><div class="sec-head"><h2 class="rv">'+t.proc_h+'</h2><p class="rv">'+t.proc_p+'</p></div><div class="proc">'+proc+'</div></div></section>\n'+
  '<section class="maresme" id="maresme"><div class="wrap people-band"><div><h2 class="rv">'+t.mar_h+'</h2><p class="rv">'+t.mar_p+'</p><div class="towns rv">'+towns+'</div></div><img src="/europe-conversation.jpg" alt="'+EXPERIENCE[lang].image+'" class="people-photo" loading="lazy" width="1600" height="1067"></div></section>\n'+
  '<section class="cta-final" id="contacte"><div class="glow" aria-hidden="true"></div><div class="wrap"><h2 class="rv">'+t.cta_h+'</h2><p class="rv">'+t.cta_p+'</p><div class="cta rv"><a href="https://wa.me/'+WA+'" class="btn btn-wa mag" data-cursor>'+WAICON+' '+t.wa+'</a><a href="https://wa.me/'+WA+'" class="btn btn-gold mag" data-cursor target="_blank" rel="noopener">'+t.cta_b1+'</a><a href="mailto:'+EMAIL+'" class="btn btn-ghost mag" data-cursor>'+EMAIL+'</a></div></div></section>\n'+
  '</main>\n'+
  '<a class="wa-float" href="https://wa.me/'+WA+'" aria-label="WhatsApp '+WA_DISPLAY+'" target="_blank" rel="noopener">'+WAICON+'</a>\n'+
  '<footer><div class="wrap foot-in">'+
    '<div><div class="foot-brand"><img src="/logo-white.svg" alt="Polar Consulting Group" class="foot-img"></div><div class="foot-tag">'+t.foot_tag+'</div></div>'+
    '<div class="foot-col"><h5>'+t.foot_links+'</h5><a href="#serveis">'+t.nav[0]+'</a><a href="#proces">'+t.nav[1]+'</a><a href="#maresme">'+t.nav[2]+'</a><a href="#contacte">'+t.nav[3]+'</a></div>'+
    '<div class="foot-col"><h5>'+t.foot_contact+'</h5><a href="mailto:'+EMAIL+'" data-cursor>'+EMAIL+'</a><a href="'+BASE+'">polarconsultinggroup.com</a></div>'+
  '</div><div class="wrap foot-note">© 2026 Polar Consulting Group · '+t.foot_note+((GA_ID||META_PIXEL)?' · <button type="button" class="cookie-open" id="cookie-open">'+CONSENT[lang].open+'</button>':'')+'</div></footer>\n'+
  consentBlock(lang)+
  '<script src="/polar-experience.js?v='+assetVersion+'" defer></'+'script>\n</body>\n</html>\n';
}

Object.keys(FILES).forEach(function(lang){ fs.writeFileSync(FILES[lang], page(lang)); console.log('wrote', FILES[lang]); });

// es.html was the Spanish URL before Spanish became the default: keep it as a redirect to /
fs.writeFileSync('es.html', '<!DOCTYPE html>\n<html lang="es">\n<head>\n<meta charset="UTF-8">\n<title>Polar Consulting Group</title>\n<link rel="canonical" href="'+URLS.es+'">\n<meta http-equiv="refresh" content="0; url=/">\n</head>\n<body><a href="/">polarconsultinggroup.com</a></body>\n</html>\n'); console.log('wrote es.html (redirect)');

const sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+
  ['es','ca','en'].map(function(l){
    var alts = ['es','ca','en'].map(function(x){return '    <xhtml:link rel="alternate" hreflang="'+x+'" href="'+URLS[x]+'"/>';}).join('\n')+'\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+URLS.es+'"/>';
    return '  <url>\n    <loc>'+URLS[l]+'</loc>\n'+alts+'\n    <changefreq>monthly</changefreq>\n    <priority>'+(l==='es'?'1.0':'0.8')+'</priority>\n  </url>';
  }).join('\n')+'\n</urlset>\n';
fs.writeFileSync('sitemap.xml', sm); console.log('wrote sitemap.xml');

fs.writeFileSync('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: '+BASE+'/sitemap.xml\n'); console.log('wrote robots.txt');
console.log('done');
