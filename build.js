/* Polar Consulting Group — trilingual static site generator
   Produces: index.html (ca, default), es.html, en.html, sitemap.xml, robots.txt
   Single template + i18n dictionary. Mobile-first, SEO-optimized for Catalonia. */
const fs = require('fs');
const I18N_SVC = require('./i18n-services.js');
const crypto = require('crypto');
const assetVersion = crypto.createHash('sha256').update(fs.readFileSync('polar-experience.css')).update(fs.readFileSync('polar-experience.js')).update(fs.readFileSync('everest.css')).update(fs.readFileSync('everest.js')).update(fs.readFileSync('polar-menu.js')).update(fs.readFileSync('i18n-services.js')).digest('hex').slice(0,10);

const BASE = 'https://polarconsultinggroup.com';
const EMAIL = 'info@polarconsultinggroup.com';
const WA = '34647069850';
// Web3Forms public access key (https://web3forms.com). While empty, the email form stays hidden.
// Analytics. While both IDs are empty nothing is loaded and no cookie banner is shown.
const GA_ID = 'GTM-5DNNBSDF';        // Google tag ID as shown in Analytics > Data streams > Web Polar (stream 16454443304)
const META_PIXEL = '';   // Meta pixel ID (digits only)
const GSC_TOKEN = 'juLlAJh9K0_stiPG8nZrXq8HyGIZhYMQ4Kn8gs95gsg';    // Google Search Console verification token (content of the meta tag)
const CONSENT = {
  es:{text:'Usamos cookies de analítica (Google Analytics) para medir las visitas y mejorar la web. Solo se activan si aceptas. <a href="/legal.html#cookies">Más información</a>.', yes:'Aceptar', no:'Rechazar', open:'Cookies'},
  ca:{text:'Fem servir galetes d’analítica (Google Analytics) per mesurar les visites i millorar el web. Només s’activen si acceptes. <a href="/legal-ca.html#cookies">Més informació</a>.', yes:'Acceptar', no:'Rebutjar', open:'Galetes'},
  en:{text:'We use analytics cookies (Google Analytics) to measure visits and improve the site. They are only enabled if you accept. <a href="/legal-en.html#cookies">More information</a>.', yes:'Accept', no:'Reject', open:'Cookies'}
};
function consentBlock(lang){
  if (!GA_ID && !META_PIXEL) return '';
  const c = CONSENT[lang];
  return '<div class="consent" id="consent" hidden role="dialog" aria-label="Cookies"><p>'+c.text+'</p><div class="consent-btns"><button type="button" class="btn btn-ghost" id="consent-no">'+c.no+'</button><button type="button" class="btn btn-gold" id="consent-yes">'+c.yes+'</button></div></div>\n'+
    '<script type="application/json" id="track-data">'+JSON.stringify({ga:GA_ID, pixel:META_PIXEL})+'</'+'script>\n';
}
// Booking link (Calendly, Cal.com, Google Calendar…). While empty, no booking button is shown.
const BOOKING_URL = '';
const OG_IMAGE = 'og-image-v3.jpg';
const FORM_KEY = 'c070d5d3-1854-4e62-8bfb-cd42bbfa4aaf';
const WA_DISPLAY = '647 06 98 50';
const WAICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="vertical-align:-4px"><path fill="currentColor" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01c-1.52 0-3.01-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>';
const FILES = { es: 'index.html', ca: 'ca.html', en: 'en.html' };

// ───────── Portada Everest (solo home) y menú del sitio (todas las páginas) ─────────
const EV = {
  es:{ camps:['Campo base · 5.364 m','Campo 1 · 6.065 m','Campo 2 · 6.400 m','Campo 3 · 7.200 m','Cima · 8.849 m'],
    h:['Cada empresa tiene su <em>Everest</em>.','Nadie sube sin <em>conocer</em> la montaña.','Cuando no se ve nada, manda <em>la ruta</em>.','¿En quién confiarías para subir <em>a tu lado</em>?','Del plan a la <em>cima</em>.'],
    p:['Para subirlo, la pregunta es siempre la misma: ¿a quién te llevarías de equipo?','Marketing, captación y ventas. Antes de dar un paso estudiamos tu mercado, tus números y tu equipo comercial.','Habrá semanas de niebla. Un plan con etapas y números te dice dónde pisar.','Por encima de las nubes se sube en cordada: campañas, web, CRM y ventas, atados contigo.','Y desde arriba ya se ve el siguiente pico.'],
    end:'Para subir el Everest, ¿a quién te llevarías de equipo?', cta:'Hablemos de tu Everest', skip:'Saltar la subida', scroll:'Scroll' },
  ca:{ camps:['Camp base · 5.364 m','Camp 1 · 6.065 m','Camp 2 · 6.400 m','Camp 3 · 7.200 m','Cim · 8.849 m'],
    h:['Cada empresa té el seu <em>Everest</em>.','Ningú puja sense <em>conèixer</em> la muntanya.','Quan no es veu res, mana <em>la ruta</em>.','En qui confiaries per pujar <em>al teu costat</em>?','Del pla al <em>cim</em>.'],
    p:['Per pujar-hi, la pregunta és sempre la mateixa: a qui t\'enduries d\'equip?','Màrqueting, captació i vendes. Abans de fer un pas estudiem el teu mercat, els teus números i el teu equip comercial.','Hi haurà setmanes de boira. Un pla amb etapes i números et diu on trepitjar.','Per sobre dels núvols es puja en cordada: campanyes, web, CRM i vendes, lligats amb tu.','I des de dalt ja es veu el pic següent.'],
    end:'Per pujar l\'Everest, a qui t\'enduries d\'equip?', cta:'Parlem del teu Everest', skip:'Salta la pujada', scroll:'Scroll' },
  en:{ camps:['Base camp · 5,364 m','Camp 1 · 6,065 m','Camp 2 · 6,400 m','Camp 3 · 7,200 m','Summit · 8,849 m'],
    h:['Every company has its <em>Everest</em>.','Nobody climbs without <em>knowing</em> the mountain.','When you can\'t see a thing, <em>the route</em> leads.','Who would you trust to climb <em>by your side</em>?','From the plan to the <em>summit</em>.'],
    p:['To climb it, the question is always the same: who would you take on your team?','Marketing, lead generation and sales. Before taking a step we study your market, your numbers and your sales team.','There will be weeks of fog. A plan with stages and numbers tells you where to step.','Above the clouds you climb roped together: campaigns, website, CRM and sales, tied to you.','And from the top you can already see the next peak.'],
    end:'To climb Everest, who would you take on your team?', cta:'Let\'s talk about your Everest', skip:'Skip the climb', scroll:'Scroll' }
};
const EV_LOGO = fs.readFileSync('logo-white.svg','utf8').replace(/<\?xml[^>]*\?>\s*/,'').replace(/<defs>[\s\S]*?<\/defs>/,'').replace('<svg id="Layer_1" data-name="Layer 1"','<svg class="ev-outro-logo" aria-hidden="true"').replace(/class="cls-1"/g,'class="ev-lw"').replace(/class="cls-2"/g,'class="ev-ly"').trim();
function everestBlock(lang){
  const e=EV[lang], attr=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
  const sec=(i)=>'<div class="ev-sec'+(i?'':' on')+'"><div class="ev-copy"><p class="ev-step">'+e.camps[i]+'</p><h2 class="ev-h'+(i?'':' ev-h0')+'">'+e.h[i]+'</h2><p class="ev-lead">'+e.p[i]+'</p>'+(i?'':'<span class="ev-cue">'+e.scroll+'<i></i></span>')+'</div></div>';
  return '<div id="everest" data-camps="'+attr(JSON.stringify(e.camps))+'"><div class="ev-stage"><canvas id="ev-scene" aria-hidden="true"></canvas><div id="ev-tags" aria-hidden="true"></div><div class="ev-shade"></div><div class="ev-grain"></div>'+
    '<div id="ev-outro" aria-hidden="true">'+EV_LOGO+'</div><div id="ev-dot" aria-hidden="true"></div></div>'+
    '<div class="ev-track">'+[0,1,2,3,4].map(sec).join('')+
    '<div class="ev-sec ev-end"><div class="ev-copy"><p class="ev-lead">'+e.end+'</p><a class="ev-cta" href="#contacte" data-cta="everest-cierre">'+e.cta+'</a><span class="ev-mail">info@polarconsultinggroup.com</span></div></div>'+
    '</div></div>';
}
const MENU = {
  es:{ open:'Menú', close:'Cerrar', aria:'Menú principal', what:'Qué hacemos', polar:'Polar', forWho:'Para quién', res:'Recursos', contact:'Contacto', talk:'Hablemos',
    svc:[['captacion-leads.html','Captación de clientes'],['implantacion-crm.html','Implantación de CRM'],['automatizacion-whatsapp.html','Automatización de WhatsApp'],['agentes-ia.html','Agentes de IA']],
    home:[['proces','Cómo trabajamos'],['equipo','Quiénes somos'],['caso','Experiencia real'],['donde','Dónde estamos']],
    who:[['consultoria-ia-mataro.html','Empresas de Mataró y el Maresme'],['crm-empresas-industriales.html','Empresas industriales'],['leads-concesionarios.html','Concesionarios']],
    guides:[['cuantos-clientes-pierdes.html','Autodiagnóstico: ¿cuántos clientes pierdes?'],['cuanto-cuesta-automatizar-whatsapp.html','Cuánto cuesta automatizar WhatsApp'],['por-que-se-pierden-los-leads.html','Por qué se pierden los leads'],['presupuestos-por-whatsapp.html','Presupuestos por WhatsApp']] },
  ca:{ open:'Menú', close:'Tanca', aria:'Menú principal', what:'Què fem', polar:'Polar', forWho:'Per a qui', res:'Recursos', contact:'Contacte', talk:'Parlem',
    svc:[['captacion-leads-ca.html','Captació de clients'],['implantacion-crm-ca.html','Implantació de CRM'],['automatizacion-whatsapp-ca.html','Automatització de WhatsApp'],['agentes-ia-ca.html','Agents d\'IA']],
    home:[['proces','Com treballem'],['equipo','Qui som'],['caso','Experiència real'],['donde','On som']],
    who:[['consultoria-ia-mataro-ca.html','Empreses de Mataró i el Maresme'],['crm-empresas-industriales-ca.html','Empreses industrials'],['leads-concesionarios-ca.html','Concessionaris']],
    guides:[['cuantos-clientes-pierdes-ca.html','Autodiagnòstic: quants clients perds?'],['cuanto-cuesta-automatizar-whatsapp-ca.html','Quant costa automatitzar WhatsApp'],['por-que-se-pierden-los-leads-ca.html','Per què es perden els leads'],['presupuestos-por-whatsapp-ca.html','Pressupostos per WhatsApp']] },
  en:{ open:'Menu', close:'Close', aria:'Main menu', what:'What we do', polar:'Polar', forWho:'Who for', res:'Resources', contact:'Contact', talk:'Let\'s talk',
    svc:[['captacion-leads-en.html','Lead generation'],['implantacion-crm-en.html','CRM implementation'],['automatizacion-whatsapp-en.html','WhatsApp automation'],['agentes-ia-en.html','AI agents']],
    home:[['proces','How we work'],['equipo','Who we are'],['caso','Real experience'],['donde','Where we are']],
    who:[['consultoria-ia-mataro-en.html','Mataró and the Maresme'],['crm-empresas-industriales-en.html','Industrial companies'],['leads-concesionarios-en.html','Car dealerships']],
    guides:[['cuantos-clientes-pierdes-en.html','Self-check: how many customers are you losing?'],['cuanto-cuesta-automatizar-whatsapp-en.html','What WhatsApp automation costs'],['por-que-se-pierden-los-leads-en.html','Why web leads get lost']] }
};
Object.keys(MENU).forEach(l=>['svc','who','guides'].forEach(k=>MENU[l][k].forEach(x=>{ if(!fs.existsSync(x[0]) && !/-ca\.html$|\.html$/.test(x[0])) throw new Error('menu: falta '+x[0]); })));
// home: prefijo para las anclas de la portada ('' en la propia portada, '/' o '/ca.html' en el resto)
function siteMenu(lang, home){
  const m=MENU[lang], L=(a,c)=>a.map(x=>'<a class="'+c+'" href="/'+x[0]+'">'+x[1]+'</a>').join('');
  return '<div class="ev-menu" id="ev-menu" role="navigation" aria-label="'+m.aria+'" hidden><div class="ev-menu-in">'+
    '<div class="ev-menu-col"><p class="ev-menu-k">'+m.what+'</p>'+L(m.svc,'ev-menu-l')+'</div>'+
    '<div class="ev-menu-col"><p class="ev-menu-k">'+m.polar+'</p>'+m.home.map(x=>'<a class="ev-menu-s" href="'+home+'#'+x[0]+'">'+x[1]+'</a>').join('')+'<p class="ev-menu-k ev-menu-gap">'+m.forWho+'</p>'+L(m.who,'ev-menu-s')+'</div>'+
    '<div class="ev-menu-col"><p class="ev-menu-k">'+m.res+'</p>'+L(m.guides,'ev-menu-s')+'<p class="ev-menu-k ev-menu-gap">'+m.contact+'</p><a class="ev-menu-s" href="'+home+'#contacte">'+m.talk+'</a><a class="ev-menu-s" href="mailto:info@polarconsultinggroup.com">info@polarconsultinggroup.com</a><span class="ev-menu-s ev-menu-dim">Carrer de Mallorca, 312 · Barcelona</span></div>'+
    '</div></div>\n';
}
// Páginas con versión por idioma. EN_PAGES marca cuáles existen ya en inglés (el resto enlaza a la versión en castellano).
const EN_PAGES = { LOCAL:true, QUIZ:true, G_WA:true, G_LEADS:true, G_CRM:true };
const HOME_OF = { es:'/', ca:'/ca.html', en:'/en.html' };
const PAGE_BASE = { LOCAL:'consultoria-ia-mataro', QUIZ:'cuantos-clientes-pierdes', G_WA:'cuanto-cuesta-automatizar-whatsapp', G_LEADS:'por-que-se-pierden-los-leads', G_CRM:'crm-empresas-industriales' };
function pageFile(key, lang){ const l = (lang==='en' && !EN_PAGES[key]) ? 'es' : lang; return PAGE_BASE[key]+(l==='es'?'':'-'+l)+'.html'; }
function fillLinks(html, lang){ return html.replace(/\{(LOCAL|QUIZ|G_WA|G_LEADS|G_CRM)\}/g, (m,k)=>'/'+pageFile(k, lang)); }
function svcFile(s, lang){ return lang==='es' ? s.file : s.file.replace('.html','-'+lang+'.html'); }
function navBrand(href){ return '<a href="'+href+'" class="brand"><img src="/logo-dark.svg" alt="Polar Consulting Group" class="brand-img ev-d" width="112" height="17"><img src="/logo-white.svg" alt="" class="brand-img ev-w" width="112" height="17"></a>'; }
function menuButton(lang){ const m=MENU[lang]; return '<button class="ev-menu-btn" id="ev-menu-btn" type="button" aria-expanded="false" aria-controls="ev-menu" data-open="'+m.open+'" data-close="'+m.close+'"><span id="ev-menu-txt">'+m.open+'</span><i></i></button>'; }

const HREF  = { es: '/', ca: '/ca.html', en: '/en.html' };
const URLS  = { es: BASE + '/', ca: BASE + '/ca.html', en: BASE + '/en.html' };
const OGLOC = { ca: 'ca_ES', es: 'es_ES', en: 'en_US' };
const TOWNS = ['Barcelona','Madrid','París','Berlín','Amsterdam','Milà','Lisboa','Dublín','Londres','Zúric'];

const META = {
  en: {
    title: 'Lead generation and sales growth for companies | Polar Consulting Group',
    desc: 'We help companies win more customers and lose none: campaigns, instant WhatsApp replies and a CRM with automatic follow-up, all measured. Based in Barcelona.',
    socialTitle: 'Polar Consulting Group · More customers, none slipping away',
    socialDesc: 'Lead generation, response and sales follow-up, with every euro measured.'
  },
  es: {
    title: 'Captación de clientes y crecimiento comercial para empresas | Polar Consulting Group',
    desc: 'Ayudamos a empresas de más de 5 M€ a conseguir más clientes y a no perder ninguno: campañas, atención por WhatsApp al momento y CRM con seguimiento automático, todo medido. Barcelona y Maresme.',
    socialTitle: 'Polar Consulting Group · Más clientes, y que no se pierda ninguno',
    socialDesc: 'Captación, atención y seguimiento comercial para empresas, con cada euro medido.'
  },
  ca: {
    title: 'Captació de clients i creixement comercial per a empreses | Polar Consulting Group',
    desc: 'Ajudem empreses de més de 5 M€ a aconseguir més clients i a no perdre’n cap: campanyes, atenció per WhatsApp al moment i CRM amb seguiment automàtic, tot mesurat. Barcelona i Maresme.',
    socialTitle: 'Polar Consulting Group · Més clients, i que no se’n perdi cap',
    socialDesc: 'Captació, atenció i seguiment comercial per a empreses, amb cada euro mesurat.'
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
      ['Atreure','Campanyes a Google i a les xarxes, pàgines que converteixen i el cost de cada client mesurat. Saps quin canal et porta vendes i quin no.'],
      ['Atendre','Cada contacte rep resposta al moment per WhatsApp, també de nit i el cap de setmana, i arriba al teu equip a punt per tancar.'],
      ['Convertir','Un CRM amb seguiment automàtic: cap pressupost queda sense resposta i cada comercial sap a qui ha de trucar avui.'],
      ['Automatitzar','Darrere de tot, la tecnologia: agents d’IA, integracions entre els teus sistemes i desenvolupaments a mida que treuen feina manual a vendes, atenció i administració.']
    ],
    proc_h:'Un mètode clar,<br>de la idea al resultat.',
    proc_p:'Sense fum. Diagnòstic, pla prioritzat per impacte, execució ràpida i millora contínua.',
    proc:[
      ['Diagnòstic','Entenem el teu negoci, els teus números i on hi ha els colls d’ampolla.'],
      ['Estratègia','Dissenyem el pla i prioritzem per impacte i esforç, no per modes.'],
      ['Implementació','Construïm i posem en marxa, ràpid i amb la qualitat que es nota.'],
      ['Optimització','Mesurem, iterem i escalem el que de veritat funciona.']
    ],
    mar_h:'Al costat d’empreses de tot Espanya.',
    mar_p:'Remot primer, presencial quan importa. Amb base a Barcelona i treballant amb empreses de tot Espanya.',
    mar_more:'i tot Espanya',
    towns:['Barcelona','Madrid','València','Sevilla','Bilbao','Saragossa','Màlaga','la Corunya'],
    cta_h:'Llestos per marcar el <span class="gold">nord</span>?',
    cta_p:'Explica’ns on creus que perds clients. En una trucada de 20 minuts et diem, sense embuts, com ho abordaríem.',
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
      ['Atraer','Campañas en Google y redes, páginas que convierten y el coste de cada cliente medido. Sabes qué canal te trae ventas y cuál no.'],
      ['Atender','Cada contacto recibe respuesta al momento por WhatsApp, también de noche y en fin de semana, y llega a tu equipo listo para cerrar.'],
      ['Convertir','Un CRM con seguimiento automático: ningún presupuesto se queda sin respuesta y cada comercial sabe a quién llamar hoy.'],
      ['Automatizar','Detrás de todo, la tecnología: agentes de IA, integraciones entre tus sistemas y desarrollos a medida que quitan trabajo manual a ventas, atención y administración.']
    ],
    proc_h:'Un método claro,<br>de la idea al resultado.',
    proc_p:'Sin humo. Diagnóstico, plan priorizado por impacto, ejecución rápida y mejora continua.',
    proc:[
      ['Diagnóstico','Entendemos tu negocio, tus números y dónde están los cuellos de botella.'],
      ['Estrategia','Diseñamos el plan y priorizamos por impacto y esfuerzo, no por modas.'],
      ['Implementación','Construimos y ponemos en marcha, rápido y con la calidad que se nota.'],
      ['Optimización','Medimos, iteramos y escalamos lo que de verdad funciona.']
    ],
    mar_h:'Junto a empresas de toda España.',
    mar_p:'Remoto primero, presencial cuando importa. Con base en Barcelona y trabajando con empresas de toda España.',
    mar_more:'y toda España',
    towns:['Barcelona','Madrid','Valencia','Sevilla','Bilbao','Zaragoza','Málaga','A Coruña'],
    cta_h:'¿Listos para marcar el <span class="gold">norte</span>?',
    cta_p:'Cuéntanos dónde crees que pierdes clientes. En una llamada de 20 minutos te decimos, sin rodeos, cómo lo abordaríamos.',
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
      ['Attract','Google and social campaigns, landing pages that convert and the cost of every customer measured. You know which channel brings sales and which doesn’t.'],
      ['Respond','Every enquiry gets an instant WhatsApp reply, nights and weekends included, and reaches your team ready to close.'],
      ['Convert','A CRM with automatic follow-up: no quote goes unanswered and every salesperson knows who to call today.'],
      ['Automate','Behind it all, the technology: AI agents, integrations between your systems and custom builds that take manual work off sales, support and admin.']
    ],
    proc_h:'A clear method,<br>from idea to result.',
    proc_p:'No smoke. Diagnosis, an impact-first plan, fast execution and continuous improvement.',
    proc:[
      ['Diagnosis','We learn your business, your numbers and where the bottlenecks are.'],
      ['Strategy','We design the plan and prioritize by impact and effort, not hype.'],
      ['Implementation','We build and ship — fast, with quality you can feel.'],
      ['Optimization','We measure, iterate and scale what truly works.']
    ],
    mar_h:'Working with businesses across Europe.',
    mar_p:'Remote-first, on-site when it counts. Based in Barcelona and available throughout Europe — we speak your language.',
    mar_more:'and all of Europe',
    towns:['Barcelona','Madrid','Paris','Berlin','Amsterdam','Milan','Lisbon','Dublin','London','Zurich'],
    cta_h:'Ready to set your <span class="gold">true north</span>?',
    cta_p:'Tell us where you think you’re losing customers. In a 20-minute call we’ll tell you, no fluff, how we’d approach it.',
    cta_b1:'Book a consultation', wa:'Message us on WhatsApp',
    foot_tag:'Consulting Group', foot_note:'Technology consulting across Europe · AI, web, CRM, lead generation and marketing.',
    foot_links:'Navigation', foot_contact:'Contact'
  }
};

const ICONS = ['◆','⬡','▦','◎','✦','⟳'];

const EXPERIENCE = {
  en: { calc:'Estimate your savings', index:'BCN ↗ EUROPE', first:'Think', second:'forward.', summary:'AI, digital experiences and smarter systems. We turn your next big idea into your next big move.', twist:'Change perspective', pause:'Pause animation', play:'Resume animation', intro:'01 / A new direction', statement:'Less ordinary.<br><em>More possible.</em>', detail:'Technology should open doors. We connect strategy, design and intelligent systems to move your business forward.', image:'A conversation about technology strategy on a Barcelona terrace' },
  es: { calc:'Calcula tu ahorro', index:'BCN ↗ ESPAÑA', first:'Más', second:'margen.', summary:'Más clientes y ninguno perdido: captación, atención y seguimiento comercial para empresas de más de 5 M€, con cada euro medido.', twist:'Cambia de perspectiva', pause:'Pausar animación', play:'Reanudar animación', intro:'01 / Una nueva dirección', statement:'Menos de lo mismo.<br><em>Más posibilidades.</em>', detail:'La tecnología debe abrir puertas. Conectamos estrategia, diseño y sistemas inteligentes para hacer avanzar tu negocio.', image:'Una conversación sobre estrategia tecnológica en una terraza de Barcelona' },
  ca: { calc:'Calcula el teu estalvi', index:'BCN ↗ ESPANYA', first:'Més', second:'marge.', summary:'Més clients i cap de perdut: captació, atenció i seguiment comercial per a empreses de més de 5 M€, amb cada euro mesurat.', twist:'Canvia de perspectiva', pause:'Pausa l’animació', play:'Reprèn l’animació', intro:'01 / Una nova direcció', statement:'Menys del mateix.<br><em>Més possibilitats.</em>', detail:'La tecnologia ha d’obrir portes. Connectem estratègia, disseny i sistemes intel·ligents per fer avançar el teu negoci.', image:'Una conversa sobre estratègia tecnològica en una terrassa de Barcelona' }
};

const MIN = {
  es: { h1:'Más clientes. <span>Y que no se pierda ninguno.</span>', sub:'Marketing y ventas, con la tecnología por dentro: IA, CRM y automatización.',
    statement:'Polar ayuda a <em>empresas</em> a conseguir más clientes y a no perder ninguno por el camino. Nos ocupamos de todo el recorrido comercial, del anuncio a la venta, con <em>tecnología que se nota en las ventas</em> y <em>números que se pueden defender.</em>',
    contact:'¿Dónde se te escapan <span>los clientes?</span>', nav:'Contacto' },
  ca: { h1:'Més clients. <span>I que no se’n perdi cap.</span>', sub:'Màrqueting i vendes, amb la tecnologia per dins: IA, CRM i automatització.',
    statement:'Polar ajuda <em>empreses</em> a aconseguir més clients i a no perdre’n cap pel camí. Ens ocupem de tot el recorregut comercial, de l’anunci a la venda, amb <em>tecnologia que es nota a les vendes</em> i <em>números que es poden defensar.</em>',
    contact:'On se t’escapen <span>els clients?</span>', nav:'Contacte' },
  en: { h1:'More customers. <span>And none slipping away.</span>', sub:'Marketing and sales, with the technology built in: AI, CRM and automation.',
    statement:'Polar helps <em>companies</em> win more customers and stop losing them along the way. We handle the whole sales journey, from the ad to the sale, with <em>technology you can see in your sales</em> and <em>numbers you can defend.</em>',
    contact:'Where are customers <span>slipping away?</span>', nav:'Contact' }
};

function immersiveHero(lang) {
  const t=T[lang], x=EXPERIENCE[lang], n=MIN[lang];
  return '<header class="hero" id="top"><div class="wrap">'+
    '<h1>'+n.h1.replace('</span>','').split(' <span>').map((line,i)=>'<b class="ln'+(i?' dim':'')+'"><i>'+line+'</i></b>').join(' ')+'</h1><p class="hero-sub" data-in style="--d:.5s">'+n.sub+'</p>'+
    (QUIZ_LINK[lang]
      ? '<div class="hero-cta" data-in style="--d:.62s"><a href="/'+QUIZ_LINK[lang][0]+'" class="btn btn-ink" data-cta="portada-autodiagnostico">'+({es:'¿Cuántos clientes pierdes?',ca:'Quants clients perds?',en:'How many customers are you losing?'})[lang]+' →</a><a href="https://wa.me/'+WA+'?text='+encodeURIComponent(HOME_WA[lang])+'" class="btn btn-line" target="_blank" rel="noopener" data-cta="cabecera">'+WAICON+' '+t.navcta+'</a></div>'
      : '<div class="hero-cta" data-in style="--d:.62s"><a href="#serveis" class="btn btn-ink">See how we do it</a><a href="https://wa.me/'+WA+'" class="btn btn-line">'+t.navcta+'</a></div>')+
  '</div><div class="media sculpture" aria-hidden="true"><canvas id="polar-sculpture"></canvas></div></header>';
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
    kicker:'Estimación para tu empresa', unit:'h/año', bar:'Ver resultado', barEur:'≈ {eur} € al año',
    sub:'Unos <b>{eur} €</b> al año: el equivalente a <b>{fte}</b> personas a jornada completa.',
    actionsTitle:'Por dónde empezaríamos',
    note:'Supuestos: 46 semanas laborables y un 40 % de las horas repetitivas automatizable. Es una estimación orientativa, no un presupuesto. No guardamos ningún dato.',
    waBtn:'Recibir el plan por WhatsApp', mail:{label:'O déjanos tu email y te lo enviamos', ph:'nombre@empresa.com', btn:'Enviarme el plan', sending:'Enviando…', sent:'Recibido. Te escribiremos con el plan detallado.', error:'No se ha podido enviar. Escríbenos a '+EMAIL+'.', invalid:'Escribe un email válido.', consent:'Usaremos tu email solo para responderte. <a href="/legal.html#privacidad">Privacidad</a>.'}, subject:'Diagnóstico de automatización',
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
    kicker:'Estimació per a la teva empresa', unit:'h/any', bar:'Veure resultat', barEur:'≈ {eur} € l’any',
    sub:'Uns <b>{eur} €</b> l’any: l’equivalent a <b>{fte}</b> persones a jornada completa.',
    actionsTitle:'Per on començaríem',
    note:'Supòsits: 46 setmanes laborables i un 40 % de les hores repetitives automatitzable. És una estimació orientativa, no un pressupost. No desem cap dada.',
    waBtn:'Rebre el pla per WhatsApp', mail:{label:'O deixa’ns el teu email i t’ho enviem', ph:'nom@empresa.com', btn:'Envia’m el pla', sending:'Enviant…', sent:'Rebut. T’escriurem amb el pla detallat.', error:'No s’ha pogut enviar. Escriu-nos a '+EMAIL+'.', invalid:'Escriu un email vàlid.', consent:'Farem servir el teu email només per respondre’t. <a href="/legal-ca.html#privacidad">Privacitat</a>.'}, subject:'Diagnòstic d’automatització',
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
    kicker:'Estimate for your company', unit:'h/year', bar:'See result', barEur:'≈ €{eur} a year',
    sub:'About <b>€{eur}</b> a year: the equivalent of <b>{fte}</b> full-time people.',
    actionsTitle:'Where we would start',
    note:'Assumptions: 46 working weeks and 40% of repetitive hours can be automated. This is a rough estimate, not a quote. We store no data.',
    waBtn:'Get the plan on WhatsApp', mail:{label:'Or leave your email and we will send it', ph:'name@company.com', btn:'Send me the plan', sending:'Sending…', sent:'Received. We will write to you with the detailed plan.', error:'It could not be sent. Write to us at '+EMAIL+'.', invalid:'Enter a valid email.', consent:'We will use your email only to reply to you. <a href="/legal-en.html#privacidad">Privacy</a>.'}, subject:'Automation diagnosis',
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
  const data = {wa:WA, email:EMAIL, locale:d.locale, sectors:d.sectors, revenue:d.revenue, resp:d.resp, pains:d.pains, sub:d.sub, actions:d.actions, m:d.m, subject:d.subject, formKey:FORM_KEY, mail:d.mail, barEur:d.barEur};
  return '<section class="diag" id="diagnostico"><div class="wrap">'+
    '<p class="section-label" data-in>'+d.label.split(' / ').pop()+'</p><h2 data-in>'+d.h+'</h2><p class="diag-lead" data-in style="--d:.1s">'+d.p+'</p>'+
    (QUIZ_LINK[lang] ? '<p class="guide-cta-quiz" data-in style="--d:.12s"><a href="/'+QUIZ_LINK[lang][0]+'" data-cta="calculadora-autodiagnostico">'+({ca:'El que et preocupa són els clients que es perden? Fes abans l’autodiagnòstic «Quants clients perds?» →',en:'Is it lost customers that worry you? Take the “How many customers are you losing?” self-check first →',es:'¿Lo que te preocupa son los clientes que se pierden? Haz antes el autodiagnóstico «¿Cuántos clientes pierdes?» →'})[lang]+'</a></p>' : '')+
    '<div class="diag-grid" data-in style="--d:.15s"><form class="diag-form" id="diag-form" novalidate onsubmit="return false">'+
      '<div class="fld-row"><div class="fld"><label for="dg-company">'+d.f.company+'</label><input type="text" id="dg-company" autocomplete="organization" maxlength="80"></div>'+
      '<div class="fld"><label for="dg-sector">'+d.f.sector+'</label><select id="dg-sector">'+d.sectors.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select></div></div>'+
      '<fieldset class="fld"><legend>'+d.f.revenue+'</legend><div class="chips">'+chips('revenue', d.revenue, 'radio', 1)+'</div></fieldset>'+
      range('people', d.f.people, 1, 60, 8, '')+
      range('hours', d.f.hours, 1, 25, 8, ' h')+
      range('cost', d.f.cost, 15, 60, 25, ' €')+
      '<fieldset class="fld"><legend>'+d.f.resp+'</legend><div class="chips">'+chips('resp', d.resp, 'radio', 2)+'</div></fieldset>'+
      '<fieldset class="fld"><legend>'+d.f.pains+'</legend><div class="chips">'+chips('pains', d.pains, 'checkbox', -1)+'</div></fieldset>'+
    '</form>'+
    '<aside class="diag-result" id="dg-result" aria-live="polite"><p class="diag-kicker">'+d.kicker+'</p>'+
      '<p class="diag-big"><span id="dg-hours-total">0</span><small>'+d.unit+'</small></p>'+
      '<p class="diag-sub" id="dg-sub"></p>'+
      '<p class="diag-kicker diag-kicker-2">'+d.actionsTitle+'</p><ol class="diag-actions" id="dg-actions"></ol>'+
      '<div class="diag-cta"><a id="dg-wa" href="https://wa.me/'+WA+'" class="btn btn-wa" target="_blank" rel="noopener">'+WAICON+' '+d.waBtn+'</a></div>'+
      '<form class="diag-mail" id="dg-mailform" hidden novalidate><label for="dg-email">'+d.mail.label+'</label><div class="diag-mail-row"><input type="email" id="dg-email" required autocomplete="email" placeholder="'+d.mail.ph+'"><button class="btn btn-gold" type="submit" id="dg-send">'+d.mail.btn+'</button></div><input type="checkbox" id="dg-bot" tabindex="-1" autocomplete="off" style="display:none"><p class="diag-mail-status" id="dg-status" role="status">'+d.mail.consent+'</p></form>'+
      '<p class="diag-note">'+d.note+'</p>'+
    '</aside></div></div>'+
    '<div class="diag-bar" id="dg-bar" aria-hidden="true"><div><strong id="dg-bar-h">0</strong> <span>'+d.unit+'</span><small id="dg-bar-e"></small></div><a href="#dg-result" class="btn" tabindex="-1">'+d.bar+' ↓</a></div>'+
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
// Portada: el autodiagnóstico «¿Cuántos clientes pierdes?» como primer paso (es + ca), con ilustración del resultado.
const HOME_WA = { es:'Hola, venimos de vuestra web y queremos ver dónde se nos escapan los clientes.', ca:'Hola, venim del vostre web i volem veure on se’ns escapen els clients.' };
const HOME_QUIZ = {
  es:{ k:'Autodiagnóstico · 2 minutos', h:'¿Dónde se te escapan <em>los clientes?</em>',
       p:'Seis preguntas sobre qué pasa hoy con cada contacto que llega a tu empresa: cuánto tardáis en responder, qué pasa de noche y en fin de semana, dónde se apunta cada consulta, quién sigue los presupuestos y si sabéis cuánto os cuesta cada cliente.',
       p2:'Al final ves en qué puntos se pierden clientes y por dónde empezaríamos. Se calcula en tu navegador: no pide ningún dato. Si quieres, nos mandas el resultado por WhatsApp y lo miramos en una llamada de 20 minutos.',
       b:'Hacer el autodiagnóstico', call:'Llamar',
       a:'Resultado del autodiagnóstico: el recorrido de un contacto con los puntos de fuga marcados y el botón para enviarlo por WhatsApp',
       title:'Tu resultado', rows:['Primera respuesta','Fuera de horario','Registro de contactos','Seguimiento','Coste por cliente'], leak:'Fuga', ok:'Bien', send:'Enviar por WhatsApp' },
  ca:{ k:'Autodiagnòstic · 2 minuts', h:'On se t’escapen <em>els clients?</em>',
       p:'Sis preguntes sobre què passa avui amb cada contacte que arriba a la teva empresa: quant trigueu a respondre, què passa de nit i el cap de setmana, on s’apunta cada consulta, qui segueix els pressupostos i si sabeu quant us costa cada client.',
       p2:'Al final veus en quins punts es perden clients i per on començaríem. Es calcula al teu navegador: no demana cap dada. Si vols, ens envies el resultat per WhatsApp i ho mirem en una trucada de 20 minuts.',
       b:'Fer l’autodiagnòstic', call:'Trucar',
       a:'Resultat de l’autodiagnòstic: el recorregut d’un contacte amb els punts de fuga marcats i el botó per enviar-lo per WhatsApp',
       title:'El teu resultat', rows:['Primera resposta','Fora d’horari','Registre de contactes','Seguiment','Cost per client'], leak:'Fuga', ok:'Bé', send:'Enviar per WhatsApp' }
};
function homeQuizSection(lang){
  const Q = HOME_QUIZ[lang]; if (!Q) return '';
  const leaks = [true,true,false,true,false];
  const rows = Q.rows.map((r,i)=>{ const y=62+i*24, l=leaks[i];
    return '<circle cx="58" cy="'+(y+6)+'" r="5" fill="'+(l?IL.y:IL.ink)+'"'+(l?' stroke="'+IL.ink+'" stroke-width="1.5"':'')+'/>'+
      (i<4?'<line x1="58" y1="'+(y+12)+'" x2="58" y2="'+(y+24)+'" stroke="'+IL.ink+'" stroke-opacity=".25"/>':'')+
      '<text x="72" y="'+(y+10)+'" font-size="10.5" fill="'+IL.ink+'"'+(l?' font-weight="700"':'')+'>'+r+'</text>'+
      ilPill(206,y-4,52,l?Q.leak:Q.ok,l?IL.ink:IL.soft,l?IL.paper:IL.muted); }).join('');
  const ill = ilSvg(Q.a, ilCard(34,18,252,194,Q.title)+rows+
    '<rect x="50" y="184" width="150" height="20" rx="10" fill="#25D366"/><text x="125" y="198" font-size="10" font-weight="700" text-anchor="middle" fill="'+IL.paper+'">'+Q.send+'</text>'+
    '<circle cx="232" cy="194" r="12" fill="'+IL.soft+'"/><path d="M226 194l4 4 8-8" stroke="'+IL.ink+'" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
  return '<section class="guide-cta-wrap home-quiz" id="autodiagnostico"><div class="wrap"><div class="guide-cta" data-in>'+
    '<div class="guide-cta-txt"><p class="label guide-cta-k">'+Q.k+'</p><h2>'+Q.h.replace(/<\/?em>/g,'')+'</h2><p>'+Q.p+'</p><p style="margin-top:12px">'+Q.p2+'</p>'+
    '<div class="hero-cta"><a href="/'+QUIZ_LINK[lang][0]+'" class="btn btn-ink" data-cta="portada-autodiagnostico">'+Q.b+' →</a>'+
    '<a href="tel:+'+WA+'" class="btn btn-line" data-cta="portada-autodiagnostico">'+Q.call+' '+WA_DISPLAY+'</a></div></div>'+
    '<div class="guide-cta-ill">'+ill+'</div></div></div></section>\n';
}
function caseSection(lang){
  const c = CASE[lang];
  return '<section class="work" id="caso"><div class="wrap"><h2 class="label" data-in>'+c.label.split(' / ').pop()+'</h2><p class="work-h" data-in>'+c.h+'</p><p class="lead" data-in style="--d:.1s">'+c.p+'</p>'+
    '<div class="stats">'+c.stats.map((s,i)=>'<div class="stat" data-in data-count style="--d:'+(i*.12)+'s"><strong>'+s[0]+'</strong><span>'+s[1]+'</span></div>').join('')+'</div>'+
    '<ul class="tags" data-in>'+c.items.map(x=>'<li>'+x+'</li>').join('')+'</ul></div></section>';
}

// Bloque de confianza «Cómo es el proyecto»: oferta cerrada desde 5.000 €, cuatro pasos con ilustraciones y el caso de las clínicas sin nombre.
const WORK = {
  es:{ label:'Cómo es el proyecto', h:'Un proyecto cerrado, con el precio <em>antes de empezar.</em>',
       p:'Sin horas sueltas ni sorpresas: antes de firmar sabes qué montamos, cuánto cuesta y cuándo está en marcha. Trabajamos igual que cuando hicimos crecer un grupo de clínicas de 3 a más de 50 centros: primero vemos dónde se pierden clientes y después lo arreglamos por orden.',
       steps:[['Llamada de 20 minutos','Nos cuentas cómo te llegan hoy los clientes y dónde crees que se pierden. Sin coste y sin compromiso.'],
              ['Propuesta cerrada','Te enviamos por escrito qué montamos, en qué orden y el precio total del proyecto, desde 5.000 € según el alcance.'],
              ['En marcha en 3 o 4 semanas','Montamos con tu equipo las campañas, el WhatsApp, el CRM o las automatizaciones, y lo dejamos funcionando y explicado.'],
              ['Medido desde el primer día','Cada contacto queda registrado con su origen, para que sepas cuánto te cuesta cada cliente. Las cuentas y los datos, a nombre de tu empresa.']],
       il:{ a1:'Conversación por WhatsApp en la que se acuerda una llamada de 20 minutos', q:['¿Vemos dónde se','nos escapan clientes?'], r:['Claro. Llamada','de 20 minutos.'], ok:'Llamada · 20 min',
            a2:'Propuesta por escrito con el alcance, el orden de trabajo y el precio cerrado', prop:'Propuesta', rows:['Qué montamos','En qué orden','Precio cerrado'], from:'Desde 5.000 €',
            a3:'Calendario de cuatro semanas con el proyecto en marcha al final', wk:'S', live:'En marcha',
            a4:'Recorrido de un contacto del anuncio a cliente, con su origen registrado', flow:['Anuncio','Contacto','Cliente'], origin:'Origen guardado', cost:'Coste por cliente' },
       topic:'cómo trabajáis' },
  ca:{ label:'Com és el projecte', h:'Un projecte tancat, amb el preu <em>abans de començar.</em>',
       p:'Sense hores soltes ni sorpreses: abans de signar saps què muntem, quant costa i quan està en marxa. Treballem igual que quan vam fer créixer un grup de clíniques de 3 a més de 50 centres: primer veiem on es perden clients i després ho arreglem per ordre.',
       steps:[['Trucada de 20 minuts','Ens expliques com t’arriben avui els clients i on creus que es perden. Sense cost i sense compromís.'],
              ['Proposta tancada','T’enviem per escrit què muntem, en quin ordre i el preu total del projecte, des de 5.000 € segons l’abast.'],
              ['En marxa en 3 o 4 setmanes','Muntem amb el teu equip les campanyes, el WhatsApp, el CRM o les automatitzacions, i ho deixem funcionant i explicat.'],
              ['Mesurat des del primer dia','Cada contacte queda registrat amb el seu origen, perquè sàpigues quant et costa cada client. Els comptes i les dades, a nom de la teva empresa.']],
       il:{ a1:'Conversa per WhatsApp en què s’acorda una trucada de 20 minuts', q:['Mirem on se’ns','escapen clients?'], r:['És clar. Trucada','de 20 minuts.'], ok:'Trucada · 20 min',
            a2:'Proposta per escrit amb l’abast, l’ordre de treball i el preu tancat', prop:'Proposta', rows:['Què muntem','En quin ordre','Preu tancat'], from:'Des de 5.000 €',
            a3:'Calendari de quatre setmanes amb el projecte en marxa al final', wk:'S', live:'En marxa',
            a4:'Recorregut d’un contacte de l’anunci a client, amb el seu origen registrat', flow:['Anunci','Contacte','Client'], origin:'Origen desat', cost:'Cost per client' },
       topic:'com treballeu' },
  en:{ label:'What a project looks like', h:'A fixed project, with the price <em>before we start.</em>',
       p:'No loose hours and no surprises: before you sign you know what we build, what it costs and when it goes live. We work the same way we did when we grew a clinic group from 3 to more than 50 centres: first we see where customers are lost, then we fix it in order.',
       steps:[['20-minute call','You tell us how customers reach you today and where you think they get lost. No cost and no commitment.'],
              ['Fixed proposal','We send you in writing what we build, in what order and the total project price, from €5,000 depending on scope.'],
              ['Live in 3 to 4 weeks','We set up the campaigns, WhatsApp, CRM or automations with your team, and leave them running and explained.'],
              ['Measured from day one','Every contact is recorded with its source, so you know what each customer costs you. Accounts and data stay in your company’s name.']],
       il:{ a1:'WhatsApp conversation agreeing a 20-minute call', q:['Can we see where','we lose customers?'], r:['Sure. A 20-minute','call.'], ok:'Call · 20 min',
            a2:'Written proposal with scope, order of work and fixed price', prop:'Proposal', rows:['What we build','In what order','Fixed price'], from:'From €5,000',
            a3:'Four-week calendar with the project live at the end', wk:'W', live:'Live',
            a4:'A contact’s path from ad to customer, with its source recorded', flow:['Ad','Contact','Customer'], origin:'Source saved', cost:'Cost per customer' },
       topic:'how you work' }
};
function workIllustrations(lang){
  const L = WORK[lang].il;
  return [
    ilSvg(L.a1, ilPhone('Polar',
      '<rect x="98" y="86" width="112" height="40" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,103,L.q,10,IL.ink,14)+
      '<rect x="112" y="136" width="112" height="40" rx="10" fill="'+IL.ink+'"/>'+ilLines(122,153,L.r,10,IL.paper,14)+
      ilPill(122,188,96,L.ok,IL.y,IL.ink))),
    ilSvg(L.a2, ilCard(56,24,208,182,L.prop)+
      L.rows.map((r,i)=>{ const y=70+i*34; return ilCheck(80,y)+'<text x="96" y="'+(y+4)+'" font-size="11" font-weight="700" fill="'+IL.ink+'">'+r+'</text>'+ilBar(96,y+10,i===2?90:130); }).join('')+
      ilPill(80,174,112,L.from,IL.y,IL.ink)),
    ilSvg(L.a3, ilCard(22,30,276,170,'')+
      [1,2,3,4].map((w,i)=>'<text x="'+(86+i*52)+'" y="56" font-size="10" font-weight="700" text-anchor="middle" fill="'+IL.muted+'">'+L.wk+w+'</text>').join('')+
      [[60,52,IL.ink],[100,80,IL.ink],[150,82,IL.ink],[200,56,IL.y]].map((b,i)=>'<rect x="'+b[0]+'" y="'+(70+i*24)+'" width="'+b[1]+'" height="14" rx="7" fill="'+b[2]+'"/>').join('')+
      ilCheck(272,149)+'<text x="248" y="186" font-size="10" font-weight="700" text-anchor="end" fill="'+IL.ink+'">'+L.live+'</text>'),
    ilSvg(L.a4, L.flow.map((f,i)=>{ const x=22+i*100; return ilCard(x,62,76,44,'')+'<text x="'+(x+38)+'" y="89" font-size="11" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+f+'</text>'+
        (i<2?'<path d="M'+(x+80)+' 84h16m-5-5l5 5-5 5" stroke="'+IL.ink+'" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':''); }).join('')+
      '<circle cx="260" cy="62" r="8" fill="'+IL.y+'" stroke="'+IL.ink+'" stroke-width="2"/>'+
      ilPill(22,124,276,L.origin,IL.ink,IL.paper)+
      ilCard(22,156,276,50,L.cost)+ilBar(38,190,180,IL.y)+ilBar(224,190,58))
  ];
}
function workSection(lang, topic, id){
  const W = WORK[lang], il = workIllustrations(lang), pad = i => '0'+(i+1);
  return '<section id="'+(id||'proyecto')+'" class="work-offer"><div class="wrap"><h2 class="label" data-in>'+W.label+'</h2>'+
    '<p class="work-h" data-in>'+W.h+'</p><p class="lead" data-in style="--d:.1s">'+W.p+'</p>'+
    '<div class="steps" style="margin-top:40px">'+W.steps.map((s,i)=>'<div class="step" data-in style="--d:'+(i*.1)+'s">'+il[i]+'<span>'+pad(i)+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>').join('')+'</div>'+
    '<div class="hero-cta" data-in style="margin-top:36px;justify-content:flex-start">'+ctaButtons(lang, topic||W.topic, 'como-trabajamos', false)+'</div></div></section>\n';
}

// ---------- Shared chrome for the home page and the Spanish sub-pages ----------
const LEGAL_FILE = { es:'legal.html', ca:'legal-ca.html', en:'legal-en.html' };
const LEGAL_ALTS = [['es','legal.html'],['ca','legal-ca.html'],['en','legal-en.html']];
const LEGAL = { es:['Legal','Aviso legal','Privacidad','Cookies'], ca:['Legal','Avís legal','Privacitat','Galetes'], en:['Legal','Legal notice','Privacy','Cookies'] };
const TOP = { es:'Volver arriba', ca:'Torna a dalt', en:'Back to top' };
const ABOUT = {
  es: { label:'Quiénes somos', text:'Somos un <em>equipo</em> de marketing, ventas y tecnología. Venimos de liderar el crecimiento de un grupo de clínicas de 3 a más de 50 centros, y ahora hacemos lo mismo para otras empresas. Usamos la IA, el CRM y la automatización <em>para vender más, no para enseñarlos.</em>' },
  ca: { label:'Qui som', text:'Som un <em>equip</em> de màrqueting, vendes i tecnologia. Venim de liderar el creixement d’un grup de clíniques de 3 a més de 50 centres, i ara fem el mateix per a altres empreses. Fem servir la IA, el CRM i l’automatització <em>per vendre més, no per ensenyar-los.</em>' },
  en: { label:'Who we are', text:'We are a marketing, sales and technology <em>team</em>. We come from leading the growth of a clinic group from 3 to more than 50 centres, and now we do the same for other companies. We use AI, CRM and automation <em>to sell more, not to show them off.</em>' }
};
function aboutSection(lang){
  const a = ABOUT[lang];
  return '<section class="about" id="equipo"><div class="wrap"><h2 class="label" data-in>'+a.label+'</h2><p class="about-text" data-in>'+a.text+'</p></div></section>';
}
function contactButtons(lang, topic, place){
  const t = T[lang];
  if (topic) return ctaButtons(lang, topic, place||'contacto', true);
  return (BOOKING_URL ? '<a href="'+BOOKING_URL+'" class="btn btn-ink" target="_blank" rel="noopener" data-book>'+t.cta_b1+'</a>' : '')+
    '<a href="https://wa.me/'+WA+'" class="btn '+(BOOKING_URL?'btn-line':'btn-ink')+'" target="_blank" rel="noopener" data-cta="contacto">'+WAICON+' '+t.wa+'</a><a href="mailto:'+EMAIL+'" class="btn btn-line" data-cta="contacto">'+EMAIL+'</a>';
}
// Botones de contacto con WhatsApp prellenado (dice desde qué página viene), teléfono y, si se pide, email.
function ctaButtons(lang, topic, place, mail){
  const C = { es:{b:'Escríbenos por WhatsApp', m:'Hola, venimos de la página sobre '+topic+' y queremos ver dónde se nos escapan los clientes.', call:'Llamar', subj:'Consulta desde la web: '+topic},
              ca:{b:'Escriu-nos per WhatsApp', m:'Hola, venim de la pàgina sobre '+topic+' i volem veure on se’ns escapen els clients.', call:'Trucar', subj:'Consulta des del web: '+topic},
              en:{b:'Message us on WhatsApp', m:'Hi, we come from the page about '+topic+' and would like to see where we are losing customers.', call:'Call', subj:'Website enquiry: '+topic} }[lang];
  return '<a href="https://wa.me/'+WA+'?text='+encodeURIComponent(C.m)+'" class="btn btn-ink" target="_blank" rel="noopener" data-cta="'+place+'">'+WAICON+' '+C.b+'</a>'+
    '<a href="tel:+'+WA+'" class="btn btn-line" data-cta="'+place+'">'+C.call+' '+WA_DISPLAY+'</a>'+
    (mail ? '<a href="mailto:'+EMAIL+'?subject='+encodeURIComponent(C.subj)+'" class="btn btn-line" data-cta="'+place+'">'+EMAIL+'</a>' : '');
}
// Bloque «Siguiente paso» después de cada guía: llamada de 20 minutos, WhatsApp prellenado, teléfono y email.
const GUIDE_CTA = {
  es:{ k:'Siguiente paso', h:'¿Te suena lo que acabas de leer?',
       p:'Escríbenos y cuéntanos cómo lo hacéis hoy. En una llamada de 20 minutos te decimos dónde se están perdiendo clientes y por dónde empezaríamos. Si encaja, lo montamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas.',
       a:'Conversación por WhatsApp: la empresa escribe desde la guía y acuerda una llamada de 20 minutos',
       head:'Polar', q:['Hola, venimos de','la guía. ¿Lo vemos?'], r:['Claro. ¿Os va bien','una llamada de','20 minutos?'], ok:'Llamada · 20 min' },
  ca:{ k:'Següent pas', h:'Et sona el que acabes de llegir?',
       p:'Escriu-nos i explica’ns com ho feu avui. En una trucada de 20 minuts et diem on s’estan perdent clients i per on començaríem. Si encaixa, ho muntem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes.',
       a:'Conversa per WhatsApp: l’empresa escriu des de la guia i acorda una trucada de 20 minuts',
       head:'Polar', q:['Hola, venim de','la guia. Ho mirem?'], r:['És clar. Us va bé','una trucada de','20 minuts?'], ok:'Trucada · 20 min' },
  en:{ k:'Next step', h:'Does what you have just read sound familiar?',
       p:'Write to us and tell us how you do it today. On a 20-minute call we will tell you where customers are being lost and where we would start. If it fits, we set it up as a fixed project, from €5,000, live in 3 to 4 weeks.',
       a:'WhatsApp conversation: the company writes from the guide and agrees a 20-minute call',
       head:'Polar', q:['Hi, we came from','the guide. Shall we talk?'], r:['Sure. Would a','20-minute call','suit you?'], ok:'Call · 20 min' }
};
function guideCta(lang, topic){
  const G = GUIDE_CTA[lang];
  const ill = ilSvg(G.a, ilPhone(G.head,
    '<rect x="98" y="86" width="104" height="40" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,103,G.q,10,IL.ink,14)+
    '<rect x="112" y="136" width="112" height="56" rx="10" fill="'+IL.ink+'"/>'+ilLines(122,154,G.r,10,IL.paper,14)+
    ilPill(122,202,96,G.ok,IL.y,IL.ink)));
  return '<section class="guide-cta-wrap"><div class="wrap"><div class="guide-cta" data-in>'+
    '<div class="guide-cta-txt"><p class="label guide-cta-k">'+G.k+'</p><h2>'+G.h+'</h2><p>'+G.p+'</p><div class="hero-cta">'+ctaButtons(lang, topic, 'guia', true)+'</div>'+
    (topic !== QUIZ[lang].topic ? '<p class="guide-cta-quiz"><a href="/'+QUIZ_LINK[lang][0]+'">'+({ca:'Prefereixes veure-ho abans? Fes l’autodiagnòstic «Quants clients perds?» en 2 minuts →',en:'Would you rather see it first? Take the “How many customers are you losing?” self-check in 2 minutes →',es:'¿Prefieres verlo antes? Haz el autodiagnóstico «¿Cuántos clientes pierdes?» en 2 minutos →'})[lang]+'</a></p>' : '')+'</div>'+
    '<div class="guide-cta-ill">'+ill+'</div></div></div></section>\n';
}
function heroCta(lang, topic){
  const C = { es:{b:'¿Dónde se te escapan los clientes?', m:'Hola, queremos ver dónde se nos escapan los clientes'+(topic?' ('+topic+')':'')+'.', call:'Llamar'},
              ca:{b:'On se t’escapen els clients?', m:'Hola, volem veure on se’ns escapen els clients'+(topic?' ('+topic+')':'')+'.', call:'Trucar'},
              en:{b:'Where are your customers slipping away?', m:'Hi, we would like to see where we are losing customers'+(topic?' ('+topic+')':'')+'.', call:'Call'} }[lang];
  return '<div class="hero-cta" data-in style="--d:.55s"><a href="https://wa.me/'+WA+'?text='+encodeURIComponent(C.m)+'" class="btn btn-ink" target="_blank" rel="noopener" data-cta="cabecera">'+WAICON+' '+C.b+'</a><a href="tel:+'+WA+'" class="btn btn-line" data-cta="cabecera">'+C.call+' '+WA_DISPLAY+'</a></div>';
}
function siteFooter(lang, home){
  const t = T[lang], l = LEGAL[lang];
  return '<a class="wa-float" data-cta="flotante" href="https://wa.me/'+WA+'" aria-label="WhatsApp '+WA_DISPLAY+'" target="_blank" rel="noopener">'+WAICON+'</a>\n'+
  '<footer><div class="wrap">'+
    '<div class="foot-top"><div class="foot-lead"><p class="foot-kicker">'+MIN[lang].sub+'</p><a class="foot-mail" href="mailto:'+EMAIL+'">'+EMAIL+'</a></div>'+
    '<div class="foot-cols">'+
      '<div class="foot-col"><h5>'+t.foot_links+'</h5><a href="'+home+'#serveis">'+t.nav[0]+'</a><a href="/'+(QUIZ_LINK[lang]||QUIZ_LINK.es)[0]+'"'+(QUIZ_LINK[lang]?'':' hreflang="es"')+'>'+({es:'¿Cuántos clientes pierdes?',ca:'Quants clients perds?',en:'How many customers are you losing?'})[lang]+'</a><a href="'+home+'#diagnostico">'+EXPERIENCE[lang].calc+'</a><a href="'+home+'#proces">'+t.nav[1]+'</a></div>'+
      '<div class="foot-col"><h5>'+t.nav[0]+'</h5>'+SERVICES.map(s=>'<a href="/'+svcFile(s,lang)+'">'+((SVC_SHORT[lang]||{})[s.file]||s.short)+'</a>').join('')+'</div>'+
      '<div class="foot-col"><h5>'+t.foot_contact+'</h5><a href="https://wa.me/'+WA+'" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:'+EMAIL+'">Email</a><a href="'+MAPS_URL+'" target="_blank" rel="noopener">C. de Mallorca, 312 · Barcelona</a>'+(LOCAL_LINK[lang] ? '<a href="/'+LOCAL_LINK[lang][0]+'">'+LOCAL_LINK[lang][1]+'</a>' : '')+'</div>'+
      '<div class="foot-col"><h5>'+l[0]+'</h5><a href="/'+LEGAL_FILE[lang]+'">'+l[1]+'</a><a href="/'+LEGAL_FILE[lang]+'#privacidad">'+l[2]+'</a><a href="/'+LEGAL_FILE[lang]+'#cookies">'+l[3]+'</a></div>'+
    '</div></div>'+
    '<img src="/logo-white.svg" alt="Polar Consulting Group" class="foot-logo" width="835" height="125">'+
    '<div class="foot-bar"><span>© 2026 Polar Consulting Group</span><span class="foot-bar-r">'+((GA_ID||META_PIXEL)?'<button type="button" class="cookie-open" id="cookie-open">'+CONSENT[lang].open+'</button>':'')+'<a href="#top">'+TOP[lang]+' ↑</a></span></div>'+
  '</div></footer>\n'+
  consentBlock(lang)+
  '<script src="/polar-experience.js?v='+assetVersion+'" defer></'+'script>\n<script src="/polar-menu.js?v='+assetVersion+'" defer></'+'script>\n</body>\n</html>\n';
}


// ---------- Ilustraciones «Cómo funciona» (SVG en línea, colores de marca) ----------
const IL = { ink:'#0b0b0b', paper:'#ffffff', soft:'#f4f4f2', muted:'#858585', dim:'#c6c6c6', y:'#F5CF00' };
function ilSvg(label, inner){
  return '<svg viewBox="0 0 320 230" width="100%" role="img" aria-label="'+label+'" font-family="Inter Tight, Arial, sans-serif" style="display:block;margin:0 0 18px">'+
    '<rect width="320" height="230" rx="14" fill="'+IL.soft+'"/>'+inner+'</svg>';
}
function ilPhone(head, inner){
  return '<g><rect x="86" y="22" width="148" height="230" rx="22" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="2"/>'+
    '<rect x="136" y="30" width="48" height="6" rx="3" fill="'+IL.ink+'"/>'+
    '<circle cx="108" cy="56" r="9" fill="'+IL.dim+'"/><text x="124" y="60" font-size="11" font-weight="700" fill="'+IL.ink+'">'+head+'</text>'+
    '<line x1="87" y1="74" x2="233" y2="74" stroke="'+IL.ink+'" stroke-opacity=".12"/>'+inner+'</g>';
}
// ---------- Dirección y «Dónde estamos» ----------
const ADDR = { street:'Carrer de Mallorca, 312', postal:'08037', city:'Barcelona' };
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Polar+Consulting+Group+Carrer+de+Mallorca+312+08037+Barcelona';
const PLACE_TXT = {
  es:{ label:'Dónde estamos', k:'Barcelona · Dreta de l’Eixample', p:'Nuestra oficina está en la esquina de Mallorca con Girona. Aquí recibimos a los clientes, y desde aquí trabajamos con empresas de Barcelona, Mataró y todo el Maresme.', go:'Cómo llegar', wa:'Quedamos por WhatsApp', f:[['Código postal','08037 Barcelona'],['Esquina','Carrer de Girona'],['Trabajamos en','Barcelona y Maresme']], alt:'Oficina de Polar Consulting Group en Carrer de Mallorca 312, Barcelona', aria:'Plano de la oficina de Polar en Carrer de Mallorca con Carrer de Girona, Barcelona' },
  ca:{ label:'On som', k:'Barcelona · Dreta de l’Eixample', p:'La nostra oficina és a la cantonada de Mallorca amb Girona. Aquí rebem els clients, i des d’aquí treballem amb empreses de Barcelona, Mataró i tot el Maresme.', go:'Com arribar-hi', wa:'Quedem per WhatsApp', f:[['Codi postal','08037 Barcelona'],['Cantonada','Carrer de Girona'],['Treballem a','Barcelona i Maresme']], alt:'Oficina de Polar Consulting Group al carrer de Mallorca 312, Barcelona', aria:'Plànol de l’oficina de Polar al carrer de Mallorca amb el carrer de Girona, Barcelona' },
  en:{ label:'Where we are', k:'Barcelona · Dreta de l’Eixample', p:'Our office sits on the corner of Mallorca and Girona. We meet clients here, and from here we work with companies across Barcelona, Mataró and the Maresme.', go:'Get directions', wa:'Meet us on WhatsApp', f:[['Postcode','08037 Barcelona'],['Corner of','Carrer de Girona'],['We work in','Barcelona & Maresme']], alt:'Polar Consulting Group office at Carrer de Mallorca 312, Barcelona', aria:'Map of the Polar office on Carrer de Mallorca at Carrer de Girona, Barcelona' }
};
function placeMap(lang){
  const xs=[60,160,260], ys=[50,115,180], st=14, ch=12, ex=[-60].concat(xs,[380]), ey=[-60].concat(ys,[290]);
  let g='';
  for(let i=0;i<ex.length-1;i++) for(let j=0;j<ey.length-1;j++){
    const x0=ex[i]+st/2, x1=ex[i+1]-st/2, y0=ey[j]+st/2, y1=ey[j+1]-st/2;
    g+='<polygon points="'+[[x0+ch,y0],[x1-ch,y0],[x1,y0+ch],[x1,y1-ch],[x1-ch,y1],[x0+ch,y1],[x0,y1-ch],[x0,y0+ch]].map(p=>p.join(',')).join(' ')+'" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-opacity=".12"/>';
  }
  g+='<rect x="0" y="'+(ys[1]-st/2)+'" width="320" height="'+st+'" fill="#e6e6e2"/><rect x="'+(xs[1]-st/2)+'" y="0" width="'+st+'" height="230" fill="#e6e6e2"/>';
  g+='<text x="306" y="'+(ys[0]+3.5)+'" text-anchor="end" font-size="8" fill="'+IL.muted+'">Provença</text>'+
     '<text x="306" y="'+(ys[1]+3.5)+'" text-anchor="end" font-size="8.5" font-weight="700" fill="'+IL.ink+'">Mallorca</text>'+
     '<text x="306" y="'+(ys[2]+3.5)+'" text-anchor="end" font-size="8" fill="'+IL.muted+'">València</text>';
  [['Bruc',xs[0],0],['Girona',xs[1],1],['Bailèn',xs[2],0]].forEach(c=>{ g+='<text transform="translate('+(c[1]+3)+',220) rotate(-90)" font-size="'+(c[2]?8.5:8)+'"'+(c[2]?' font-weight="700"':'')+' fill="'+(c[2]?IL.ink:IL.muted)+'">'+c[0]+'</text>'; });
  g+='<circle cx="'+xs[1]+'" cy="'+ys[1]+'" r="17" fill="'+IL.y+'" fill-opacity=".3"/><circle cx="'+xs[1]+'" cy="'+ys[1]+'" r="7" fill="'+IL.ink+'"/><circle cx="'+xs[1]+'" cy="'+ys[1]+'" r="2.8" fill="'+IL.y+'"/>'+
     '<rect x="'+(xs[1]+14)+'" y="'+(ys[1]-36)+'" width="94" height="20" rx="10" fill="'+IL.ink+'"/><text x="'+(xs[1]+61)+'" y="'+(ys[1]-22.5)+'" text-anchor="middle" font-size="9" font-weight="700" fill="'+IL.paper+'">Polar · Mallorca 312</text>';
  return ilSvg(PLACE_TXT[lang].aria, g);
}
function placeSection(lang){
  const T2 = PLACE_TXT[lang];
  return '<section id="donde" class="place"><div class="wrap"><h2 class="label" data-in>'+T2.label+'</h2><div class="place-grid">'+
    '<div class="place-txt" data-in><p class="place-k">'+T2.k+'</p><h3 class="place-h">Carrer de<br>Mallorca, 312</h3><p class="place-p">'+T2.p+'</p>'+
    '<dl class="place-facts">'+T2.f.map(f=>'<div><dt>'+f[0]+'</dt><dd>'+f[1]+'</dd></div>').join('')+'</dl>'+
    '<div class="place-cta"><a href="'+MAPS_URL+'" class="btn btn-ink" target="_blank" rel="noopener">'+T2.go+' ↗</a><a href="https://wa.me/'+WA+'" class="btn btn-line" target="_blank" rel="noopener">'+WAICON+' '+T2.wa+'</a></div></div>'+
    '<figure class="place-media" data-in style="--d:.1s"><img src="/oficina-mallorca-312.jpg" alt="'+T2.alt+'" width="1448" height="1086" loading="lazy" decoding="async"><div class="place-map">'+placeMap(lang)+'</div></figure>'+
    '</div></div></section>\n';
}
function ilLines(x, y, lines, size, fill, lh){ return lines.map((l,i)=>'<text x="'+x+'" y="'+(y+i*lh)+'" font-size="'+size+'" fill="'+fill+'">'+l+'</text>').join(''); }
const HOW_WA = [
  ['El cliente escribe','A cualquier hora, al WhatsApp de tu empresa. Sin formularios ni esperas.',
    ilSvg('Un cliente escribe por WhatsApp a las 22:47', ilPhone('Cliente',
      '<rect x="98" y="88" width="118" height="46" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,107,['Hola, ¿tenéis cita','el jueves?'],11,IL.ink,15)+
      '<text x="206" y="146" font-size="9" fill="'+IL.muted+'" text-anchor="end">22:47</text>'+
      '<rect x="98" y="160" width="86" height="10" rx="5" fill="'+IL.soft+'"/><rect x="98" y="176" width="60" height="10" rx="5" fill="'+IL.soft+'"/>'))],
  ['La IA responde al momento','Con la información de tu negocio: horarios, servicios, disponibilidad. Lo delicado pasa a una persona.',
    ilSvg('El asistente de IA responde en el mismo minuto', ilPhone('Tu empresa',
      '<rect x="98" y="86" width="92" height="30" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,105,['¿Cita el jueves?'],10,IL.muted,14)+
      '<rect x="112" y="126" width="112" height="62" rx="10" fill="'+IL.ink+'"/>'+ilLines(122,145,['Sí: a las 10:00 o','a las 17:30. ¿Cuál','te va mejor?'],11,IL.paper,15)+
      '<circle cx="174" cy="200" r="4" fill="'+IL.y+'"/><text x="182" y="203" font-size="9" fill="'+IL.muted+'">IA · 22:47</text>'))],
  ['Cita y recordatorio','Reserva el hueco en tu agenda y envía el recordatorio el día antes para que nadie falle.',
    ilSvg('Cita reservada el jueves a las 10:00 con recordatorio', 
      '<rect x="44" y="28" width="232" height="174" rx="12" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="2"/>'+
      '<text x="62" y="56" font-size="12" font-weight="700" fill="'+IL.ink+'">Agenda</text>'+
      ['L','M','X','J','V'].map((d,i)=>{const x=62+i*42, on=d==='J';return '<rect x="'+x+'" y="70" width="34" height="58" rx="8" fill="'+(on?IL.y:IL.soft)+'"/>'+
        '<text x="'+(x+17)+'" y="90" font-size="11" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+d+'</text>'+
        (on?'<text x="'+(x+17)+'" y="114" font-size="10" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">10:00</text>':'<rect x="'+(x+7)+'" y="106" width="20" height="6" rx="3" fill="'+IL.dim+'"/>');}).join('')+
      '<line x1="62" y1="146" x2="258" y2="146" stroke="'+IL.ink+'" stroke-opacity=".12"/>'+
      '<path d="M70 176c0-9 4-15 10-15s10 6 10 15l3 4H67z" fill="'+IL.ink+'"/><circle cx="80" cy="184" r="3" fill="'+IL.ink+'"/>'+
      ilLines(104,167,['Recordatorio enviado','miércoles, 10:00'],11,IL.ink,16))],
  ['Todo queda en tu CRM','Cada conversación con su estado, y aviso al comercial cuando hace falta una persona.',
    ilSvg('El lead queda registrado en el CRM y se avisa al comercial', 
      '<rect x="30" y="28" width="210" height="174" rx="12" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="2"/>'+
      '<text x="48" y="56" font-size="12" font-weight="700" fill="'+IL.ink+'">CRM · Leads</text>'+
      '<rect x="44" y="70" width="182" height="56" rx="8" fill="'+IL.soft+'"/>'+
      '<circle cx="62" cy="96" r="9" fill="'+IL.dim+'"/>'+ilLines(78,90,['Lead nuevo · WhatsApp','Cita jueves 10:00'],10,IL.ink,13)+
      '<rect x="78" y="108" width="92" height="12" rx="6" fill="'+IL.y+'"/><text x="124" y="117" font-size="8" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">CITA CONFIRMADA</text>'+
      [134,160].map(y=>'<rect x="44" y="'+y+'" width="182" height="20" rx="6" fill="'+IL.soft+'"/>').join('')+
      '<rect x="176" y="142" width="122" height="44" rx="10" fill="'+IL.ink+'"/>'+ilLines(188,160,['Aviso al comercial','Llamar antes del jueves'],9,IL.paper,14))]
];

function ilCard(x,y,w,h,title){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="2"/>'+(title?'<text x="'+(x+16)+'" y="'+(y+26)+'" font-size="12" font-weight="700" fill="'+IL.ink+'">'+title+'</text>':''); }
function ilPill(x,y,w,txt,fill,col){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="20" rx="10" fill="'+fill+'"/><text x="'+(x+w/2)+'" y="'+(y+14)+'" font-size="10" font-weight="700" text-anchor="middle" fill="'+col+'">'+txt+'</text>'; }
function ilBar(x,y,w,c){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="8" rx="4" fill="'+(c||IL.soft)+'"/>'; }
function ilCheck(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="8" fill="'+IL.ink+'"/><path d="M'+(x-3.5)+' '+y+'l2.5 2.5 4.5-5" stroke="'+IL.paper+'" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
const HOW_CRM = [
  ['Los leads entran solos','Formularios de la web, WhatsApp y anuncios llegan al CRM sin teclear nada.',
    ilSvg('Contactos de la web, WhatsApp y anuncios entran en el CRM',
      [['Web',40],['WhatsApp',96],['Anuncio',152]].map(a=>ilPill(24,a[1],84,a[0],IL.paper,IL.ink)+'<rect x="24" y="'+a[1]+'" width="84" height="20" rx="10" fill="none" stroke="'+IL.ink+'" stroke-opacity=".25"/>'+
        '<path d="M110 '+(a[1]+10)+'C150 '+(a[1]+10)+' 150 112 186 112" stroke="'+IL.ink+'" stroke-width="1.5" fill="none"/>').join('')+
      ilCard(186,58,112,108,'CRM')+'<circle cx="208" cy="106" r="6" fill="'+IL.y+'"/>'+ilBar(220,102,60)+'<circle cx="208" cy="126" r="6" fill="'+IL.dim+'"/>'+ilBar(220,122,48)+'<circle cx="208" cy="146" r="6" fill="'+IL.dim+'"/>'+ilBar(220,142,54))],
  ['Un embudo que se entiende','Cada oportunidad en su fase, con su importe y su responsable, a la vista de todo el equipo.',
    ilSvg('Embudo comercial por fases con tarjetas',
      [['Nuevo',3],['Contacto',2],['Propuesta',2],['Ganado',1]].map((c,i)=>{const x=20+i*72;let o='<text x="'+(x+4)+'" y="44" font-size="10" font-weight="700" fill="'+IL.ink+'">'+c[0]+'</text>';
        for(let k=0;k<c[1];k++){const y=56+k*50, hi=(i===2&&k===0);o+='<rect x="'+x+'" y="'+y+'" width="64" height="42" rx="8" fill="'+(hi?IL.y:IL.paper)+'" stroke="'+IL.ink+'" stroke-opacity="'+(hi?'0':'.18')+'"/>'+ilBar(x+8,y+10,40,hi?IL.ink:IL.dim)+ilBar(x+8,y+24,26,hi?IL.paper:IL.soft);}
        return o;}).join(''))],
  ['Seguimiento automático','El CRM crea las tareas y avisa cuando un presupuesto lleva días sin respuesta.',
    ilSvg('Tareas de seguimiento creadas automáticamente',
      ilCard(36,30,248,170,'Tareas de hoy')+
      '<rect x="52" y="70" width="216" height="40" rx="8" fill="'+IL.soft+'"/>'+ilCheck(70,90)+'<text x="86" y="94" font-size="11" fill="'+IL.ink+'">Llamar · lead de la web</text>'+
      '<rect x="52" y="118" width="216" height="40" rx="8" fill="'+IL.ink+'"/><circle cx="70" cy="138" r="6" fill="'+IL.y+'"/>'+
      '<text x="86" y="135" font-size="11" font-weight="700" fill="'+IL.paper+'">Presupuesto sin respuesta</text><text x="86" y="149" font-size="9" fill="'+IL.dim+'">3 días · enviar recordatorio</text>'+
      '<rect x="52" y="166" width="216" height="20" rx="6" fill="'+IL.soft+'"/>')],
  ['Datos para decidir','Qué canal trae clientes, dónde se pierden las ventas y cuánto hay en juego cada mes.',
    ilSvg('Cuadro de mando con oportunidades por canal',
      ilCard(28,30,264,170,'Oportunidades por canal')+
      [['Web',150],['WhatsApp',118],['Anuncios',84],['Referidos',52]].map((r,i)=>{const y=62+i*32;return '<text x="46" y="'+(y+13)+'" font-size="10" fill="'+IL.muted+'">'+r[0]+'</text><rect x="110" y="'+(y+2)+'" width="'+r[1]+'" height="14" rx="4" fill="'+(i===0?IL.ink:IL.dim)+'"/>';}).join(''))]
];
const HOW_LEADS = [
  ['Campaña con objetivo','Anuncios en Google y redes dirigidos a quien ya busca lo que vendes, en tu zona.',
    ilSvg('Anuncio en un buscador',
      ilCard(26,30,268,170,'')+'<rect x="44" y="46" width="232" height="28" rx="14" fill="'+IL.soft+'"/><circle cx="62" cy="60" r="6" fill="none" stroke="'+IL.ink+'" stroke-width="1.6"/><path d="M66 64l5 5" stroke="'+IL.ink+'" stroke-width="1.6"/>'+
      '<text x="78" y="64" font-size="11" fill="'+IL.ink+'">mantenimiento industrial Mataró</text>'+
      '<text x="44" y="98" font-size="9" font-weight="700" fill="'+IL.ink+'">Patrocinado</text><text x="104" y="98" font-size="9" fill="'+IL.muted+'">tuempresa.com</text>'+
      '<text x="44" y="118" font-size="13" font-weight="700" fill="'+IL.ink+'">Presupuesto en 24 h</text>'+ilBar(44,128,200)+ilBar(44,142,150)+
      '<rect x="44" y="164" width="4" height="22" fill="'+IL.y+'"/>'+ilBar(56,166,120)+ilBar(56,180,90))],
  ['Una página que convierte','Una página de aterrizaje por campaña, con el mensaje justo y un formulario corto.',
    ilSvg('Página de aterrizaje con formulario',
      ilCard(26,24,268,184,'')+'<circle cx="44" cy="40" r="3" fill="'+IL.dim+'"/><circle cx="54" cy="40" r="3" fill="'+IL.dim+'"/><circle cx="64" cy="40" r="3" fill="'+IL.dim+'"/><line x1="27" y1="52" x2="293" y2="52" stroke="'+IL.ink+'" stroke-opacity=".12"/>'+
      '<text x="44" y="82" font-size="15" font-weight="700" fill="'+IL.ink+'">Pide tu</text><text x="44" y="100" font-size="15" font-weight="700" fill="'+IL.ink+'">presupuesto</text>'+ilBar(44,112,96)+ilBar(44,126,70)+
      '<rect x="166" y="66" width="112" height="126" rx="10" fill="'+IL.soft+'"/>'+[78,104,130].map(y=>'<rect x="178" y="'+y+'" width="88" height="18" rx="5" fill="'+IL.paper+'"/>').join('')+
      '<rect x="178" y="158" width="88" height="22" rx="6" fill="'+IL.ink+'"/><text x="222" y="173" font-size="10" font-weight="700" text-anchor="middle" fill="'+IL.paper+'">Enviar</text>')],
  ['Cada lead, al momento','Respuesta automática al instante, registro en el CRM y aviso al comercial.',
    ilSvg('El lead recibe respuesta y el comercial un aviso', ilPhone('Nuevo lead',
      '<rect x="98" y="86" width="124" height="52" rx="10" fill="'+IL.ink+'"/>'+ilLines(108,105,['Gracias. Te llamamos','hoy antes de las 13 h.'],10,IL.paper,15)+
      '<circle cx="104" cy="152" r="4" fill="'+IL.y+'"/><text x="112" y="155" font-size="9" fill="'+IL.muted+'">Automático · al momento</text>'+
      '<rect x="98" y="168" width="124" height="34" rx="8" fill="'+IL.soft+'"/><text x="108" y="189" font-size="10" font-weight="700" fill="'+IL.ink+'">Aviso al comercial</text>'))],
  ['El coste por cliente, medido','De cada clic a cada venta: sabes qué campaña paga y cuál hay que parar.',
    ilSvg('Embudo de clics, leads y clientes',
      ilCard(28,30,264,170,'De clic a cliente')+
      [['Clics',220,IL.dim],['Leads',140,IL.dim],['Clientes',70,IL.ink]].map((r,i)=>{const y=60+i*40,x=160-r[1]/2;return '<rect x="'+x+'" y="'+y+'" width="'+r[1]+'" height="28" rx="6" fill="'+r[2]+'"/><text x="160" y="'+(y+18)+'" font-size="11" font-weight="700" text-anchor="middle" fill="'+(i===2?IL.paper:IL.ink)+'">'+r[0]+'</text>';}).join('')+
      ilPill(112,178,96,'Coste por cliente',IL.y,IL.ink))]
];
// Qué pedir a una agencia de captación de clientes (sección extra de Captación de leads)
const HOW_AGENCY = [
  ['Coste por cliente, no por clic','Los clics y los leads son el camino. Lo que se mide es cuánto cuesta cada cliente que acaba comprando.',
    ilSvg('Informe con coste por clic, por lead y por cliente: el que importa es el coste por cliente',
      ilCard(28,28,264,174,'Informe del mes')+
      [['Coste por clic',62,IL.dim,IL.muted],['Coste por lead',100,IL.dim,IL.muted],['Coste por cliente',138,IL.ink,IL.ink]].map((r,i)=>'<rect x="44" y="'+r[1]+'" width="232" height="30" rx="8" fill="'+(i===2?IL.y:IL.soft)+'"/>'+
        '<text x="58" y="'+(r[1]+19)+'" font-size="11" font-weight="'+(i===2?'700':'500')+'" fill="'+r[3]+'">'+r[0]+'</text>'+ilBar(196,r[1]+11,64,i===2?IL.ink:IL.dim)).join('')+
      '<text x="44" y="190" font-size="9" fill="'+IL.muted+'">El dato que decide dónde va el siguiente euro</text>')],
  ['Respuesta en minutos','Un lead que espera horas ya ha pedido precio a otro. La respuesta forma parte de la captación.',
    ilSvg('Un lead pide presupuesto y recibe respuesta al momento', ilPhone('Nuevo lead',
      '<rect x="98" y="86" width="112" height="40" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,103,['Hola, quería un','presupuesto.'],10,IL.ink,14)+
      '<rect x="112" y="136" width="112" height="42" rx="10" fill="'+IL.ink+'"/>'+ilLines(122,153,['Recibido. Te','llamamos hoy.'],10,IL.paper,14)+
      ilPill(114,190,92,'Al momento',IL.y,IL.ink)))],
  ['Seguimiento hasta la venta','Cada lead tiene un estado en el CRM y nadie se queda sin una segunda llamada o un recordatorio.',
    ilSvg('Recorrido de un lead: llamada, propuesta, recordatorio y venta',
      ilCard(28,28,264,174,'Recorrido de un lead')+
      '<line x1="62" y1="70" x2="62" y2="178" stroke="'+IL.ink+'" stroke-opacity=".15" stroke-width="2"/>'+
      [['Llamada hecha',70],['Propuesta enviada',106],['Recordatorio automático',142]].map(r=>ilCheck(62,r[1])+'<text x="80" y="'+(r[1]+4)+'" font-size="11" fill="'+IL.ink+'">'+r[0]+'</text>').join('')+
      '<circle cx="62" cy="178" r="8" fill="'+IL.y+'"/><text x="80" y="182" font-size="11" font-weight="700" fill="'+IL.ink+'">Venta registrada</text>')],
  ['Todo a nombre de tu empresa','Cuentas de anuncios, analítica, CRM y páginas: son tuyas desde el primer día, y la inversión la pagas tú directamente.',
    ilSvg('Cuentas de Google Ads, Meta, Analytics y CRM a nombre de la empresa',
      ilCard(28,28,264,174,'Titular de las cuentas')+
      ['Google Ads','Meta','Analytics','CRM'].map((n,i)=>{const y=58+i*34;return '<rect x="44" y="'+y+'" width="232" height="26" rx="7" fill="'+IL.soft+'"/>'+ilCheck(60,y+13)+
        '<text x="76" y="'+(y+17)+'" font-size="11" font-weight="700" fill="'+IL.ink+'">'+n+'</text><text x="262" y="'+(y+17)+'" font-size="10" text-anchor="end" fill="'+IL.muted+'">Tu empresa</text>';}).join(''))]
];
const AGENCY_PROSE = '<h2>Agencia de captación de clientes: qué pedirle antes de contratar</h2>'+
'<p>Una agencia de captación de clientes no debería venderte clics, seguidores ni leads sueltos. Debería responder a una pregunta: cuántos clientes nuevos entran cada mes y cuánto cuesta cada uno. Si al final del primer trimestre nadie puede decir eso, la inversión se ha hecho a ciegas, por buenos que parezcan los informes.</p>'+
'<p>La mayoría de agencias se queda en la primera mitad del trabajo: montan campañas y entregan contactos. Lo que pasa después (quién responde, cuándo, con qué seguimiento) queda fuera. Y ahí es donde muchas empresas pierden buena parte de lo que pagan: formularios que se contestan al día siguiente, presupuestos que nadie vuelve a seguir, llamadas del sábado que no coge nadie. Atraer más contactos para perderlos igual no hace crecer la empresa.</p>'+
'<h3>Cinco preguntas para cualquier agencia</h3>'+
'<ul><li><b>¿Qué vais a medir?</b> Si la respuesta es impresiones, clics o coste por lead, pide también el coste por cliente y cómo lo vais a calcular.</li>'+
'<li><b>¿Qué pasa cuando llega un lead?</b> Quién responde, en cuánto tiempo y qué ocurre si es de noche o en fin de semana.</li>'+
'<li><b>¿Dónde queda registrado cada contacto?</b> Sin un CRM conectado a las campañas no se puede saber qué anuncio acaba en venta.</li>'+
'<li><b>¿De quién son las cuentas?</b> Las de Google Ads, Meta, Analytics y el CRM tienen que estar a nombre de tu empresa. Si un día cambias de proveedor, el histórico se queda contigo.</li>'+
'<li><b>¿Qué se entrega y cuándo?</b> Un alcance cerrado, con fecha y precio, se puede comparar. Una cuota abierta sin entregables, no.</li></ul>'+
'<h3>Cómo lo hacemos en Polar</h3>'+
'<p>Somos un equipo de marketing, ventas y tecnología, y por eso no separamos la captación de lo que pasa después. Empezamos por mirar de dónde vienen hoy tus clientes y dónde se pierden. Luego montamos las campañas y las páginas, conectamos cada lead a una respuesta al momento por WhatsApp o por email, lo registramos en el CRM con su seguimiento y medimos el coste por cliente de cada canal. Venimos de hacer crecer un grupo de clínicas de 3 a más de 50 centros, donde cada consulta sin respuesta era un paciente que se iba a otro sitio: aprendimos que la captación y la atención son el mismo trabajo.</p>'+
'<p>Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas. La inversión en anuncios va aparte y la pagas directamente a Google, Meta o LinkedIn. Trabajamos con empresas de Barcelona, <a href="/consultoria-ia-mataro.html">Mataró y el Maresme</a>, y si quieres ver antes dónde se te escapan los clientes, haz el <a href="/cuantos-clientes-pierdes.html">autodiagnóstico de 2 minutos</a>.</p>';
// Qué tiene que hacer un WhatsApp de empresa que vende (sección extra de Automatización de WhatsApp)
const HOW_WA_SALES = [
  ['Respuesta en el primer minuto','También el sábado por la noche. La primera respuesta decide si el cliente sigue contigo o pregunta a otro.',
    ilSvg('Un cliente escribe el sábado por la noche y recibe respuesta en el mismo minuto', ilPhone('Cliente',
      ilPill(112,84,96,'Sábado · noche',IL.soft,IL.muted)+
      '<rect x="98" y="112" width="112" height="40" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,129,['¿Me pasáis precio','para la semana?'],10,IL.ink,14)+
      '<rect x="112" y="160" width="112" height="42" rx="10" fill="'+IL.ink+'"/>'+ilLines(122,177,['Claro. Dos preguntas','y te lo preparamos.'],10,IL.paper,14)+
      '<circle cx="166" cy="216" r="4" fill="'+IL.y+'"/><text x="174" y="219" font-size="9" fill="'+IL.muted+'">Al momento</text>'))],
  ['Cada conversación, con su origen','El contacto entra en el CRM con el anuncio o la página de la que viene, lo que busca y en qué punto está.',
    ilSvg('Ficha del contacto en el CRM con origen, interés y estado',
      ilCard(28,28,264,174,'Nuevo contacto · CRM')+
      [['Canal','WhatsApp',62],['Origen','Anuncio de Google',94],['Interés','Pide presupuesto',126],['Estado','Cualificado',158]].map((r,i)=>'<rect x="44" y="'+r[2]+'" width="232" height="26" rx="7" fill="'+(i===3?IL.y:IL.soft)+'"/>'+
        '<text x="56" y="'+(r[2]+17)+'" font-size="10" fill="'+(i===3?IL.ink:IL.muted)+'">'+r[0]+'</text><text x="264" y="'+(r[2]+17)+'" font-size="11" font-weight="700" text-anchor="end" fill="'+IL.ink+'">'+r[1]+'</text>').join(''))],
  ['Ningún presupuesto sin seguir','Si el cliente no contesta, el recordatorio sale solo y el comercial sabe cuándo llamar.',
    ilSvg('Recorrido de un presupuesto: enviado, recordatorio automático, respuesta y llamada del comercial',
      ilCard(28,28,264,174,'Presupuesto')+
      '<line x1="62" y1="70" x2="62" y2="178" stroke="'+IL.ink+'" stroke-opacity=".15" stroke-width="2"/>'+
      [['Enviado por WhatsApp',70],['Recordatorio automático',106],['El cliente responde',142]].map(r=>ilCheck(62,r[1])+'<text x="80" y="'+(r[1]+4)+'" font-size="11" fill="'+IL.ink+'">'+r[0]+'</text>').join('')+
      '<circle cx="62" cy="178" r="8" fill="'+IL.y+'"/><text x="80" y="182" font-size="11" font-weight="700" fill="'+IL.ink+'">Llamada del comercial</text>')],
  ['Relevo a una persona, con contexto','Lo que pide criterio pasa al equipo con la conversación resumida. Nadie vuelve a preguntar lo mismo.',
    ilSvg('El asistente pasa la conversación a una persona del equipo con un resumen',
      '<rect x="24" y="70" width="112" height="90" rx="12" fill="'+IL.ink+'"/><text x="40" y="96" font-size="11" font-weight="700" fill="'+IL.paper+'">Asistente</text>'+
      ilBar(40,110,80,'#3a3a3a')+ilBar(40,126,60,'#3a3a3a')+'<circle cx="120" cy="92" r="5" fill="'+IL.y+'"/>'+
      '<path d="M142 115h28" stroke="'+IL.ink+'" stroke-width="2"/><path d="M166 109l7 6-7 6" stroke="'+IL.ink+'" stroke-width="2" fill="none"/>'+
      ilCard(180,40,116,150,'Comercial')+
      '<text x="194" y="88" font-size="9" fill="'+IL.muted+'">Resumen</text>'+ilLines(194,104,['Pide presupuesto','Empresa del Maresme','Quiere hablar hoy'],9,IL.ink,15)+
      ilPill(194,158,88,'Llamar ahora',IL.y,IL.ink))]
];
const WA_PROSE = '<h2>WhatsApp para empresas: donde más clientes se pierden sin que nadie lo vea</h2>'+
'<p>Hoy muchos clientes ya no rellenan formularios ni llaman: escriben por WhatsApp. Es cómodo para ellos y, si nadie lo ordena, es un agujero para la empresa. El móvil lo lleva una persona, las conversaciones no quedan registradas en ningún sitio y no hay forma de saber cuántas consultas llegaron la semana pasada, cuántas se respondieron a tiempo y cuántas acabaron en venta.</p>'+
'<p>El problema casi nunca es de ganas. Es de método: una consulta que llega a las 19:40 de un viernes se contesta el lunes, cuando el cliente ya ha pedido precio a dos competidores. Un presupuesto enviado por WhatsApp se queda sin respuesta y nadie lo vuelve a mirar. Un comercial se va de vacaciones y sus conversaciones se van con él.</p>'+
'<h3>Qué tiene que hacer un WhatsApp que vende</h3>'+
'<ul><li><b>Responder en el primer minuto, a cualquier hora.</b> No con un “te contestaremos pronto”, sino con una respuesta útil: lo que pregunta, las dos o tres preguntas que necesita el equipo y el siguiente paso.</li>'+
'<li><b>Registrar cada conversación en el CRM.</b> Con su origen (anuncio, web, ficha de Google), lo que busca y en qué punto está. Es la única manera de saber qué canal trae clientes.</li>'+
'<li><b>Seguir lo que se queda a medias.</b> Presupuestos sin respuesta, citas sin confirmar, clientes que dijeron “lo miro y te digo”. El recordatorio sale solo y el comercial sabe a quién llamar.</li>'+
'<li><b>Pasar a una persona lo que pide criterio.</b> Una reclamación, una negociación o un cliente importante van al equipo con la conversación resumida, para que nadie tenga que volver a preguntar.</li>'+
'<li><b>Medir.</b> Cuántas consultas entran, en cuánto tiempo se responden y cuántas acaban en venta, por canal y por persona.</li></ul>'+
'<h3>La aplicación del móvil o la API de WhatsApp Business</h3>'+
'<p>La aplicación de WhatsApp Business sirve para un equipo pequeño que responde a mano. En cuanto hay varias personas atendiendo, campañas que traen consultas o necesidad de medir, hace falta la API oficial de WhatsApp Business: permite que varias personas atiendan el mismo número, conectar un asistente de IA, registrar todo en el CRM y enviar recordatorios con plantillas aprobadas por Meta. Meta cobra por mensaje según el tipo de conversación; tienes el detalle y un ejemplo de cálculo en <a href="/cuanto-cuesta-automatizar-whatsapp.html">cuánto cuesta automatizar WhatsApp en una empresa</a>.</p>'+
'<h3>Lo que no debe hacer una automatización</h3>'+
'<p>Inventar. El asistente responde solo con la información que valida la empresa (servicios, horarios, zonas, plazos, lo que se puede y no se puede prometer) y, cuando no sabe algo, lo dice y avisa a una persona. Tampoco debe sustituir al comercial: su trabajo es que el comercial hable con clientes que ya están cualificados y en el momento en que tienen interés.</p>'+
'<h3>Cómo lo hacemos en Polar</h3>'+
'<p>No vendemos un chatbot: arreglamos el punto donde se pierden los clientes. Venimos de hacer crecer un grupo de clínicas de 3 a más de 50 centros, donde cada consulta sin respuesta era un paciente que se iba a otro sitio, y ahí aprendimos que la atención forma parte de la venta. Empezamos por mirar cómo llegan hoy las consultas y qué pasa con ellas; luego configuramos el número en la API, entrenamos el asistente con la información de tu empresa, lo conectamos al CRM y a las campañas, y lo probamos con tu equipo antes de abrirlo a los clientes.</p>'+
'<p>Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas. Los mensajes de Meta y el consumo de IA se facturan aparte, al coste. Trabajamos con empresas de Barcelona, <a href="/consultoria-ia-mataro.html">Mataró y el Maresme</a>. Si quieres ver antes dónde se te escapan los clientes, haz el <a href="/cuantos-clientes-pierdes.html">autodiagnóstico de 2 minutos</a>; y si las consultas te llegan sobre todo por la web, lee <a href="/por-que-se-pierden-los-leads.html">por qué se pierden los leads que llegan por la web</a>.</p>';
// Qué tiene que hacer un CRM que vende (sección extra de Implantación de CRM)
const HOW_CRM_SALES = [
  ['Ningún contacto sin responsable','Cada lead que entra se asigna al momento a una persona, con su origen y lo que pide. Nadie se queda esperando a que alguien lo vea.',
    ilSvg('Un lead nuevo entra en el CRM y se asigna al momento a un comercial',
      ilCard(28,28,264,174,'Lead nuevo')+
      [['Origen','Formulario de la web',62],['Pide','Presupuesto',94],['Zona','Maresme',126]].map(r=>'<rect x="44" y="'+r[2]+'" width="232" height="26" rx="7" fill="'+IL.soft+'"/>'+
        '<text x="56" y="'+(r[2]+17)+'" font-size="10" fill="'+IL.muted+'">'+r[0]+'</text><text x="264" y="'+(r[2]+17)+'" font-size="11" font-weight="700" text-anchor="end" fill="'+IL.ink+'">'+r[1]+'</text>').join('')+
      '<rect x="44" y="158" width="232" height="30" rx="8" fill="'+IL.ink+'"/><circle cx="62" cy="173" r="6" fill="'+IL.y+'"/>'+
      '<text x="76" y="177" font-size="11" font-weight="700" fill="'+IL.paper+'">Asignado al comercial · al momento</text>')],
  ['Siempre un siguiente paso','Ninguna oportunidad abierta sin una acción y una fecha. Si no la tiene, el CRM la pide.',
    ilSvg('Oportunidad con su fase, su importe y su siguiente paso con fecha',
      ilCard(28,28,264,174,'Oportunidad')+
      '<text x="44" y="78" font-size="10" fill="'+IL.muted+'">Fase</text>'+ilPill(44,86,90,'Propuesta',IL.soft,IL.ink)+
      '<text x="160" y="78" font-size="10" fill="'+IL.muted+'">Responsable</text>'+ilBar(160,92,96)+
      '<rect x="44" y="124" width="232" height="56" rx="10" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="1.5"/>'+
      '<rect x="44" y="124" width="5" height="56" rx="2" fill="'+IL.y+'"/>'+
      '<text x="60" y="146" font-size="10" fill="'+IL.muted+'">Siguiente paso</text>'+
      '<text x="60" y="166" font-size="12" font-weight="700" fill="'+IL.ink+'">Llamar para revisar la oferta · jueves</text>')],
  ['Aviso cuando algo se para','Lo que lleva días sin movimiento sube arriba. El equipo ve a quién llamar antes de que el cliente se enfríe.',
    ilSvg('Lista de oportunidades con una marcada como parada y aviso para llamar',
      ilCard(28,28,264,174,'Oportunidades abiertas')+
      [0,1,2].map(i=>{const y=60+i*44, hi=(i===0);return '<rect x="44" y="'+y+'" width="232" height="36" rx="8" fill="'+(hi?IL.ink:IL.soft)+'"/>'+
        (hi?'<circle cx="62" cy="'+(y+18)+'" r="6" fill="'+IL.y+'"/><text x="76" y="'+(y+15)+'" font-size="11" font-weight="700" fill="'+IL.paper+'">Sin actividad</text><text x="76" y="'+(y+28)+'" font-size="9" fill="'+IL.dim+'">Avisar al responsable</text>'+ilPill(206,y+8,60,'Llamar',IL.y,IL.ink)
          :ilCheck(62,y+18)+ilBar(78,y+10,110)+ilBar(78,y+22,70,IL.paper));}).join(''))],
  ['Del anuncio a la factura','Cada cliente ganado queda unido al canal que lo trajo. Así se sabe qué cuesta cada cliente y dónde invertir.',
    ilSvg('Recorrido de un cliente desde el anuncio hasta la venta, unido en el CRM',
      [['Anuncio',30],['Lead',100],['Propuesta',170],['Cliente',240]].map((c,i)=>{const hi=(i===3);return '<rect x="'+c[1]+'" y="88" width="56" height="54" rx="10" fill="'+(hi?IL.ink:IL.paper)+'" stroke="'+IL.ink+'" stroke-opacity="'+(hi?'1':'.3')+'"/>'+
        '<text x="'+(c[1]+28)+'" y="120" font-size="10" font-weight="700" text-anchor="middle" fill="'+(hi?IL.paper:IL.ink)+'">'+c[0]+'</text>'+
        (i<3?'<path d="M'+(c[1]+58)+' 115h10" stroke="'+IL.ink+'" stroke-width="2"/><path d="M'+(c[1]+64)+' 110l5 5-5 5" stroke="'+IL.ink+'" stroke-width="2" fill="none"/>':'');}).join('')+
      '<circle cx="290" cy="94" r="5" fill="'+IL.y+'"/>'+
      '<path d="M58 154v14h210v-14" stroke="'+IL.muted+'" stroke-width="1.5" fill="none" stroke-dasharray="4 4"/>'+
      '<text x="160" y="186" font-size="10" text-anchor="middle" fill="'+IL.muted+'">El CRM guarda de dónde vino cada cliente</text>')]
];
const CRM_PROSE = '<h2>CRM para empresas: donde se gana o se pierde la venta que ya habías conseguido</h2>'+
'<p>Conseguir que un cliente pregunte cuesta dinero: campañas, ferias, comerciales, la web. Lo que pasa después de esa primera consulta suele estar mucho menos cuidado. El contacto se apunta en un Excel, en el correo de un comercial o en ningún sitio; el presupuesto se envía y nadie lo vuelve a mirar; y a final de mes nadie sabe cuántas oportunidades había abiertas ni por qué se perdieron.</p>'+
'<p>Un CRM no es una base de datos de contactos. Es la herramienta que hace que cada oportunidad tenga dueño, fecha y siguiente paso hasta que se gana o se descarta. Por eso en Polar es el paso Convertir del método: de nada sirve <a href="/captacion-leads.html">atraer clientes</a> y <a href="/automatizacion-whatsapp.html">responderles al momento</a> si luego la venta se queda a medias.</p>'+
'<h3>Qué tiene que hacer un CRM que vende</h3>'+
'<ul><li><b>Recoger los contactos solo.</b> Formularios de la web, WhatsApp, llamadas, la ficha de Google y los anuncios entran en el CRM sin que nadie teclee. Si el comercial tiene que copiar datos, dejará de hacerlo en pocas semanas.</li>'+
'<li><b>Dar un responsable a cada contacto al momento.</b> Por zona, por producto o por turnos. Un lead sin dueño es un lead que nadie llama.</li>'+
'<li><b>Obligar a un siguiente paso.</b> Ninguna oportunidad abierta sin una acción y una fecha: llamar, enviar la oferta, visitar, revisar. Es la regla más simple y la que más ventas salva.</li>'+
'<li><b>Avisar de lo que se para.</b> Presupuestos sin respuesta, oportunidades sin actividad, clientes que dijeron “lo hablamos después de vacaciones”. El CRM los pone delante del responsable y, si hace falta, envía el recordatorio al cliente.</li>'+
'<li><b>Unir cada venta con su origen.</b> Con el canal y la campaña de los que vino el cliente, se sabe cuánto cuesta conseguir un cliente por cada vía y dónde merece la pena invertir más.</li></ul>'+
'<h3>Por qué la mayoría de CRM se dejan de usar</h3>'+
'<p>Casi nunca es por el programa. Los motivos se repiten: se configura pensando en el informe de dirección y no en el día a día del comercial; se migran los datos tal cual, con duplicados y contactos sin empresa; nadie decide qué es una oportunidad ni cuándo cambia de fase; y no se conecta con los canales por donde de verdad llegan los clientes. El resultado es un CRM que el equipo rellena a última hora del viernes, o que no rellena.</p>'+
'<p>Antes de elegir herramienta conviene responder tres preguntas: por dónde llegan hoy los clientes, qué pasos hay desde la primera consulta hasta la factura y quién es responsable de cada uno. Si tu empresa es industrial o de distribución, en la <a href="/crm-empresas-industriales.html">guía para elegir un CRM industrial</a> tienes los criterios y las preguntas para el proveedor.</p>'+
'<h3>Qué medir desde el primer mes</h3>'+
'<p>Con el CRM conectado bastan cuatro números para saber si las ventas van bien: cuántas oportunidades entran por cada canal, en cuánto tiempo se hace el primer contacto, qué porcentaje de presupuestos se gana y cuánto cuesta conseguir un cliente en cada canal. Sin ellos se decide a ojo; con ellos se ve en qué paso se pierden las ventas y qué arreglar primero.</p>'+
'<h3>Cómo lo hacemos en Polar</h3>'+
'<p>Somos un equipo de marketing, ventas y tecnología: no implantamos un CRM y nos vamos, lo conectamos con la captación y la atención para que cada cliente se siga hasta el final. Venimos de hacer crecer un grupo de clínicas de 3 a más de 50 centros, donde aprendimos que un paciente que pide información y no recibe seguimiento se va a otro centro. Empezamos por mirar cómo vendes hoy, elegimos contigo la herramienta (si ya tienes una, normalmente la aprovechamos), limpiamos y migramos los datos, conectamos la web, WhatsApp y las campañas, y formamos al equipo con sus propios casos.</p>'+
'<p>Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas. Las licencias del CRM van aparte y las pagas directamente al fabricante. Trabajamos con empresas de Barcelona, <a href="/consultoria-ia-mataro.html">Mataró y el Maresme</a>. Si quieres ver antes dónde se te escapan los clientes, haz el <a href="/cuantos-clientes-pierdes.html">autodiagnóstico de 2 minutos</a>; y si muchos presupuestos te los piden por WhatsApp, lee <a href="/presupuestos-por-whatsapp.html">cómo enviarlos y seguirlos sin que se pierda ninguno</a>.</p>';
const HOW_IA = [
  ['Llega el documento','Facturas, albaranes, pedidos o correos: entran por el canal de siempre.',
    ilSvg('Una factura llega por correo',
      '<g transform="rotate(-4 160 118)">'+ilCard(104,28,112,150,'')+'<text x="118" y="52" font-size="11" font-weight="700" fill="'+IL.ink+'">FACTURA</text>'+[66,80,94].map(y=>ilBar(118,y,80)).join('')+'<line x1="118" y1="116" x2="202" y2="116" stroke="'+IL.ink+'" stroke-opacity=".15"/>'+ilBar(118,126,50)+ilBar(176,126,26,IL.dim)+ilBar(118,140,40)+ilBar(176,140,26,IL.dim)+'</g>'+
      '<rect x="46" y="160" width="80" height="52" rx="8" fill="'+IL.ink+'"/><path d="M46 166l40 24 40-24" stroke="'+IL.paper+'" stroke-width="2" fill="none"/>')],
  ['El agente lo lee','Extrae los datos que importan y los comprueba contra tus reglas y tus pedidos.',
    ilSvg('El agente de IA extrae los datos de la factura',
      ilCard(22,30,124,170,'')+[54,74].map(y=>ilBar(36,y,90)).join('')+'<rect x="34" y="98" width="100" height="14" rx="4" fill="'+IL.y+'"/>'+ilBar(36,122,70)+'<rect x="34" y="142" width="64" height="14" rx="4" fill="'+IL.y+'"/>'+ilBar(36,166,84)+
      '<path d="M150 115h22" stroke="'+IL.ink+'" stroke-width="2"/><path d="M168 109l7 6-7 6" stroke="'+IL.ink+'" stroke-width="2" fill="none"/>'+
      ilCard(180,46,120,138,'')+[['Proveedor',70],['Fecha',104],['Importe',138]].map(r=>'<text x="194" y="'+r[1]+'" font-size="9" fill="'+IL.muted+'">'+r[0]+'</text>'+ilBar(194,r[1]+8,80,IL.ink)).join('')+
      '<circle cx="286" cy="60" r="5" fill="'+IL.y+'"/>')],
  ['Revisión donde hace falta','Lo que cuadra sigue solo; lo que no, llega a una persona con el motivo.',
    ilSvg('La mayoría se valida sola y una excepción pasa a revisión',
      ilCard(30,30,260,170,'Validación')+
      [70,104].map(y=>'<rect x="46" y="'+(y-14)+'" width="228" height="28" rx="7" fill="'+IL.soft+'"/>'+ilCheck(62,y)+ilBar(78,y-4,120,IL.dim)).join('')+
      '<rect x="46" y="124" width="228" height="56" rx="8" fill="'+IL.ink+'"/><circle cx="62" cy="142" r="6" fill="'+IL.y+'"/>'+
      '<text x="76" y="146" font-size="11" font-weight="700" fill="'+IL.paper+'">Revisar: importe distinto</text><text x="76" y="164" font-size="9" fill="'+IL.dim+'">del pedido · asignado a administración</text>')],
  ['Directo a tus sistemas','Los datos llegan al ERP, al CRM o a la hoja de cálculo, y el informe se prepara solo.',
    ilSvg('Los datos entran en el ERP y el informe se genera solo',
      ilCard(24,30,180,170,'ERP · Facturas')+[66,92,118,144].map((y,i)=>'<rect x="38" y="'+y+'" width="152" height="18" rx="5" fill="'+(i===3?IL.y:IL.soft)+'"/>'+ilBar(46,y+5,50,i===3?IL.ink:IL.dim)+ilBar(150,y+5,30,i===3?IL.ink:IL.dim)).join('')+
      '<g transform="rotate(5 250 140)">'+ilCard(196,86,104,110,'')+'<text x="208" y="108" font-size="10" font-weight="700" fill="'+IL.ink+'">Informe</text>'+
      [34,52,26,44].map((h,i)=>'<rect x="'+(210+i*20)+'" y="'+(178-h)+'" width="12" height="'+h+'" rx="2" fill="'+(i===1?IL.ink:IL.dim)+'"/>').join('')+'</g>')]
];

// Ilustraciones del método en la portada (es / ca / en)
const PROC_TXT = {
  es:{map:'Tu proceso hoy', neck:'Cuello de botella', hrs:'horas a mano', imp:'Impacto', eff:'Esfuerzo', first:'Primero', wk:'S', live:'En marcha', meas:'Resultado medido'},
  ca:{map:'El teu procés avui', neck:'Coll d’ampolla', hrs:'hores a mà', imp:'Impacte', eff:'Esforç', first:'Primer', wk:'S', live:'En marxa', meas:'Resultat mesurat'},
  en:{map:'Your process today', neck:'Bottleneck', hrs:'manual hours', imp:'Impact', eff:'Effort', first:'First', wk:'W', live:'Live', meas:'Measured result'}
};
function procIllustrations(lang){
  const L = PROC_TXT[lang];
  const nodes = [50,120,190,260];
  return [
    ilSvg(L.map, ilCard(22,30,276,170,L.map)+
      '<line x1="50" y1="110" x2="260" y2="110" stroke="'+IL.ink+'" stroke-width="2"/>'+
      nodes.map((x,i)=>i===2 ? '<circle cx="'+x+'" cy="110" r="18" fill="'+IL.y+'" stroke="'+IL.ink+'" stroke-width="2"/><path d="M'+(x-6)+' 102h12l-12 16h12z" fill="none" stroke="'+IL.ink+'" stroke-width="1.8" stroke-linejoin="round"/>'
                                : '<circle cx="'+x+'" cy="110" r="12" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="2"/>').join('')+
      '<rect x="136" y="142" width="108" height="40" rx="8" fill="'+IL.ink+'"/><text x="148" y="159" font-size="10" font-weight="700" fill="'+IL.paper+'">'+L.neck+'</text><text x="148" y="173" font-size="9" fill="'+IL.dim+'">'+L.hrs+'</text>'+
      '<path d="M190 128v14" stroke="'+IL.ink+'" stroke-width="2"/>'),
    ilSvg(L.imp+' / '+L.eff, ilCard(22,24,276,182,'')+
      '<rect x="62" y="40" width="108" height="66" rx="8" fill="'+IL.y+'"/><text x="74" y="60" font-size="11" font-weight="700" fill="'+IL.ink+'">'+L.first+'</text>'+
      '<line x1="62" y1="40" x2="62" y2="176" stroke="'+IL.ink+'" stroke-width="2"/><line x1="62" y1="176" x2="280" y2="176" stroke="'+IL.ink+'" stroke-width="2"/>'+
      '<line x1="170" y1="40" x2="170" y2="176" stroke="'+IL.ink+'" stroke-opacity=".15"/><line x1="62" y1="108" x2="280" y2="108" stroke="'+IL.ink+'" stroke-opacity=".15"/>'+
      [[98,84,8,IL.ink],[134,74,7,IL.ink],[118,92,6,IL.ink],[210,70,7,IL.dim],[234,140,6,IL.dim],[102,148,6,IL.dim],[252,94,5,IL.dim]].map(d=>'<circle cx="'+d[0]+'" cy="'+d[1]+'" r="'+d[2]+'" fill="'+d[3]+'"/>').join('')+
      '<text x="56" y="108" font-size="9" fill="'+IL.muted+'" text-anchor="end" transform="rotate(-90 50 108)">'+L.imp+'</text>'+
      '<text x="276" y="194" font-size="9" fill="'+IL.muted+'" text-anchor="end">'+L.eff+' →</text>'),
    ilSvg(L.live, ilCard(22,30,276,170,'')+
      [1,2,3,4].map((w,i)=>'<text x="'+(86+i*52)+'" y="56" font-size="10" font-weight="700" text-anchor="middle" fill="'+IL.muted+'">'+L.wk+w+'</text>').join('')+
      [[60,52,IL.ink],[100,80,IL.ink],[150,82,IL.ink],[200,56,IL.y]].map((b,i)=>'<rect x="'+b[0]+'" y="'+(70+i*24)+'" width="'+b[1]+'" height="14" rx="7" fill="'+b[2]+'"/>').join('')+
      ilCheck(272,149)+'<text x="248" y="186" font-size="10" font-weight="700" text-anchor="end" fill="'+IL.ink+'">'+L.live+'</text>'),
    ilSvg(L.meas, ilCard(22,30,276,170,L.meas)+
      '<line x1="46" y1="180" x2="276" y2="180" stroke="'+IL.ink+'" stroke-opacity=".2"/>'+
      (()=>{const pts=[[50,168],[90,160],[130,150],[170,128],[210,112],[250,84]];return '<path d="M50 180L'+pts.map(p=>p.join(' ')).join('L')+'L250 180Z" fill="'+IL.soft+'"/>'+
        '<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+IL.ink+'" stroke-width="2.5" stroke-linejoin="round"/>'+
        pts.slice(0,-1).map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" fill="'+IL.ink+'"/>').join('')+'<circle cx="250" cy="84" r="8" fill="'+IL.y+'" stroke="'+IL.ink+'" stroke-width="2"/>';})())
  ];
}

// ---------- Spanish service pages ----------
const SVC_SHORT = {
  ca:{'automatizacion-whatsapp.html':'Automatització de WhatsApp','implantacion-crm.html':'Implantació de CRM','captacion-leads.html':'Captació de leads','agentes-ia.html':'Agents d’IA'},
  en:{'automatizacion-whatsapp.html':'WhatsApp automation','implantacion-crm.html':'CRM implementation','captacion-leads.html':'Lead generation','agentes-ia.html':'AI agents'}
};
const SERVICES = [
  { file:'automatizacion-whatsapp.html', topic:'automatización de WhatsApp', short:'Automatización de WhatsApp', row:1, how:HOW_WA,
    guide:['cuanto-cuesta-automatizar-whatsapp.html','Cuánto cuesta automatizar WhatsApp en una empresa: tarifa de Meta por mensaje, consumo de IA, plataforma y un ejemplo de cálculo →'],
    title:'Automatización de WhatsApp para empresas: ningún cliente sin respuesta | Polar',
    desc:'WhatsApp para empresas que responde en el primer minuto, también de noche, registra cada conversación en el CRM y sigue cada presupuesto. Proyecto cerrado desde 5.000 €.',
    extra:{ id:'whatsapp-que-vende', label:'Qué tiene que hacer un WhatsApp que vende', how:HOW_WA_SALES, prose:WA_PROSE },
    h1:['Cada cliente que escribe,','atendido al momento.'],
    lead:'Atender es el segundo paso para crecer: de nada sirve atraer clientes si el que escribe por WhatsApp espera horas. Respondemos cada consulta en el primer minuto, la registramos en tu CRM y la seguimos hasta que se cierra.',
    problems:[['Clientes que se van con otro','Cuando la primera respuesta tarda horas, el cliente ya ha pedido precio a la competencia. De noche y en fin de semana, más.'],['Conversaciones que no ve nadie','El WhatsApp vive en el móvil de una persona: no queda registro, no se sabe cuántas consultas entran ni cuántas acaban en venta.'],['Presupuestos que se quedan a medias','Se envía el precio, el cliente no contesta y nadie vuelve a escribirle. Es la venta más fácil y la que más se pierde.']],
    faq:[["¿Qué se puede automatizar en el WhatsApp de una empresa?","Lo más habitual es la primera respuesta a cada consulta, las preguntas repetidas (horarios, disponibilidad, plazos, documentación), la cualificación del contacto, la reserva de citas, los recordatorios y el seguimiento de presupuestos sin respuesta. Lo que necesita criterio humano pasa a una persona del equipo con todo el contexto de la conversación."],["¿Hace falta la API oficial de WhatsApp Business?","Para automatizar con garantías, sí. La aplicación de WhatsApp Business del móvil sirve para un equipo pequeño que responde a mano; la API permite conectar el número a un asistente de IA, al CRM y a varias personas a la vez. Te ayudamos con el alta y la verificación del número."],["¿El asistente responde cosas que no debe?","El asistente se entrena solo con la información que valida tu empresa y tiene límites claros: si no sabe algo o la consulta es delicada, lo deriva a una persona. Revisamos las conversaciones las primeras semanas para ajustar respuestas."],["¿Cuánto se tarda en ponerlo en marcha?","Un proyecto de automatización de WhatsApp está en marcha en 3 o 4 semanas: diagnóstico, configuración del asistente, integración con el CRM y pruebas con el equipo antes de abrirlo a los clientes. Los costes de la API de Meta y del consumo de IA van aparte, al coste."],["¿Cuánto cuesta?","Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas: diagnóstico, alta del número en la API, asistente, integración con el CRM y las campañas, y pruebas con el equipo. Los mensajes de Meta y el consumo de IA se facturan aparte, al coste."],["¿Podemos seguir usando nuestro número de siempre?","Normalmente sí. El número se puede pasar a la API oficial de WhatsApp Business manteniendo el nombre de la empresa; lo que cambia es que ya no se usa desde la aplicación del móvil, sino desde una bandeja compartida donde atiende todo el equipo. Lo revisamos en el diagnóstico antes de tocar nada."]],
    includes:['Asistente de IA entrenado con la información de tu negocio','Cualificación de leads y aviso al comercial','Reserva de citas y recordatorios automáticos','Seguimiento de presupuestos y leads sin respuesta','Integración con tu CRM y tus formularios','Panel con volumen, tiempos de respuesta y conversión'] },
  { file:'implantacion-crm.html', topic:'implantación de CRM', short:'Implantación de CRM', row:2, how:HOW_CRM,
    title:'Implantación de CRM para empresas: ninguna venta a medias | Polar',
    desc:'CRM conectado a la web, WhatsApp y las campañas: cada lead con responsable, siguiente paso y seguimiento automático, y el coste por cliente medido. Desde 5.000 €.',
    extra:{ id:'crm-que-vende', label:'Qué tiene que hacer un CRM que vende', how:HOW_CRM_SALES, prose:CRM_PROSE },
    h1:['Ningún cliente','se queda a medias.'],
    lead:'Convertir es el tercer paso para crecer: cada contacto que llega necesita un responsable, un siguiente paso y un seguimiento hasta que compra. Implantamos y conectamos tu CRM para que pase solo, sin trabajo manual.',
    problems:[['Presupuestos que nadie sigue','Se envía el precio, el cliente no contesta y nadie vuelve a llamar. Es la venta más cercana y la que más se pierde.'],['Un CRM que nadie rellena','Si registrar cuesta más que vender, el equipo deja de usarlo y los clientes vuelven al Excel y al correo de cada comercial.'],['No saber qué canal trae clientes','Sin unir cada venta con su origen, no se sabe cuánto cuesta un cliente ni dónde invertir el siguiente euro.']],
    guide:['crm-empresas-industriales.html','Cómo elegir un CRM para una empresa industrial: criterios, errores frecuentes y preguntas para el proveedor →'],
    faq:[["¿Qué CRM recomendáis?","Depende de cómo vende tu empresa, de los sistemas que ya usas y de quién lo va a usar cada día. Trabajamos con los CRM más extendidos y elegimos contigo el que encaja, sin compromiso con ningún fabricante. Si ya tienes uno, normalmente lo aprovechamos."],["¿Qué pasa con los datos que tenemos en Excel o en otro programa?","Se migran y se limpian: duplicados, contactos sin empresa, campos vacíos. Es una parte del proyecto que conviene hacer bien desde el principio, porque un CRM con datos sucios deja de usarse en pocas semanas."],["¿Cómo conseguís que el equipo lo use?","Reduciendo lo que hay que teclear a mano. Los leads de la web, WhatsApp y la publicidad entran solos, las tareas de seguimiento se crean automáticamente y cada comercial ve solo lo que necesita. Además formamos al equipo con sus propios casos."],["¿Cuánto dura la implantación?","La implantación está en marcha en 3 o 4 semanas para la mayoría de empresas. Si hay integración con el ERP o mucho histórico que migrar, lo planificamos por fases para que el equipo empiece a usarlo cuanto antes."],["¿Cuánto cuesta implantar un CRM?","Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas: diagnóstico, configuración, migración y limpieza de datos, integración con la web, WhatsApp y las campañas, y formación al equipo. Las licencias del CRM van aparte y se pagan directamente al fabricante."],["¿Se puede conectar el CRM con WhatsApp?","Sí. Con la API oficial de WhatsApp Business cada conversación entra en el CRM con su origen, queda unida a la ficha del cliente y puede crear tareas de seguimiento o enviar recordatorios con plantillas aprobadas por Meta. Es una de las integraciones que más ventas recupera."]],
    includes:['Diagnóstico de los procesos comerciales','Configuración del embudo, los campos y los permisos','Migración y limpieza de datos','Integración con web, formularios, WhatsApp y publicidad','Automatizaciones de seguimiento y tareas','Cuadros de mando y formación al equipo'] },
  { file:'captacion-leads.html', topic:'captación de clientes', short:'Captación de leads', row:0, how:HOW_LEADS,
    guide:['por-que-se-pierden-los-leads.html','Por qué se pierden los leads que llegan por la web: los cinco sitios donde se escapa un cliente y cómo evitarlo →'],
    title:'Agencia de captación de clientes para empresas | Polar Consulting Group',
    desc:'Agencia de captación de clientes que mide lo que importa: campañas en Google y redes, páginas que convierten, respuesta al momento a cada lead y el coste por cliente.',
    extra:{ label:'Qué pedir a una agencia de captación', how:HOW_AGENCY, prose:AGENCY_PROSE },
    h1:['Más clientes.','Y cada uno, medido.'],
    lead:'Atraer es el primer paso para crecer: campañas dirigidas a quien ya busca lo que vendes, páginas que convierten y cada lead seguido hasta la venta. Así sabes cuánto cuesta cada cliente y dónde poner el siguiente euro.',
    problems:[['Entran pocos clientes nuevos','El negocio vive del boca a boca y de los clientes de siempre, y no hay un canal que traiga contactos nuevos cada semana.'],['No se sabe cuánto cuesta cada cliente','Se invierte en publicidad, pero nadie puede decir qué campaña acaba en venta y cuál hay que parar.'],['Leads que se pierden por el camino','Muchas veces no hace falta atraer más: los formularios que ya llegan se quedan sin respuesta a tiempo o sin seguimiento.']],
    faq:[["¿Por dónde empezáis?","Por mirar de dónde vienen hoy tus clientes, cuánto cuesta cada uno y dónde se pierden los contactos que ya llegan. Si el agujero está en la respuesta o en el seguimiento, lo arreglamos antes de invertir más en anuncios: atraer más contactos para perderlos igual no hace crecer la empresa."],["¿Qué experiencia tenéis en captación de clientes?","Somos un equipo de marketing, ventas y tecnología que viene de hacer crecer un grupo de clínicas de 3 a más de 50 centros, donde cada consulta sin respuesta era un paciente que se iba a otro sitio. Aplicamos lo mismo a empresas de industria, distribución, salud, automoción y servicios."],["¿Cuánto cuesta?","Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas: estrategia, campañas, páginas de aterrizaje, medición y seguimiento de cada lead. La inversión en anuncios va aparte y se paga directamente a Google, Meta o LinkedIn."],["¿En qué canales hacéis campañas?","Principalmente Google Ads y Meta (Facebook e Instagram), y LinkedIn cuando el cliente es otra empresa. Elegimos los canales según dónde busca tu cliente, no según una plantilla."],["¿La inversión en anuncios está incluida?","No. La inversión publicitaria se paga directamente a Google, Meta o LinkedIn y es tuya: tú decides el presupuesto y lo ves en tus propias cuentas. Nuestro trabajo es la estrategia, las campañas, las páginas de aterrizaje y la medición."],["¿Cómo medís si una campaña funciona?","Seguimos cada lead desde el anuncio hasta el CRM, de forma que se sabe cuánto cuesta cada contacto y cuántos acaban en venta. Con ese dato se decide dónde invertir más y qué campañas parar."],["¿Qué pasa con los leads cuando llegan?","Reciben respuesta automática al momento, quedan registrados en el CRM y el comercial recibe un aviso con los datos. Muchos presupuestos se pierden porque nadie vuelve a escribir: el seguimiento automático evita ese hueco."],["¿Qué diferencia hay entre una agencia de captación de clientes y una agencia de marketing?","Una agencia de marketing suele medir su trabajo en alcance, clics o leads. Una agencia de captación de clientes tiene que llegar hasta la venta: cuántos clientes nuevos entran y cuánto cuesta cada uno. Por eso, además de las campañas, nos ocupamos de la respuesta a cada lead, del CRM y del seguimiento."],["¿Trabajáis con empresas de fuera de Barcelona?","Sí. Nuestra oficina está en Barcelona (Carrer de Mallorca, 312) y trabajamos con empresas de Mataró, el Maresme y el resto de Cataluña en persona cuando hace falta, y por videollamada y WhatsApp el resto del tiempo."]],
    includes:['Diagnóstico: de dónde vienen hoy tus clientes y cuánto cuestan','Estrategia de canales y presupuesto','Campañas en Google, Meta y LinkedIn','Páginas de aterrizaje pensadas para convertir','Respuesta al momento y seguimiento automático de cada lead','Coste por cliente medido, del clic a la venta'] },
  { file:'agentes-ia.html', topic:'agentes de IA', short:'Agentes de IA', row:3, how:HOW_IA,
    title:'Agentes de IA y automatización de procesos | Polar Consulting Group',
    desc:'Construimos agentes de IA y automatizaciones a medida que se encargan de las tareas repetitivas de tu empresa, con revisión humana donde hace falta.',
    h1:['Agentes de IA','que hacen el trabajo.'],
    lead:'Construimos agentes y automatizaciones a medida que se encargan de las tareas repetitivas de tu empresa, con revisión humana donde hace falta.',
    problems:[['Horas en tareas repetitivas','Copiar datos, clasificar correos, preparar informes: trabajo necesario que no aporta margen.'],['Errores manuales','Cada dato tecleado a mano es una oportunidad de equivocarse.'],['Equipos que no escalan','Si cada cliente nuevo exige más manos, crecer cuesta lo mismo que se gana.']],
    faq:[["¿Qué es un agente de IA en una empresa?","Es un programa que hace una tarea completa siguiendo tus reglas: leer un documento, extraer los datos, comprobarlos y dejarlos en el sistema que toca, o preparar un informe con los datos de varias fuentes. Donde hace falta criterio, deja el trabajo preparado para que una persona lo revise."],["¿Qué procesos conviene automatizar primero?","Los que se repiten mucho, siguen reglas claras y hoy se hacen copiando datos a mano: lectura de facturas y albaranes, presupuestos, clasificación de correos, informes semanales. Empezamos calculando las horas que ocupan para priorizar por impacto."],["¿Se conecta con nuestro ERP y nuestros programas?","Sí, siempre que el sistema permita conexión por API, base de datos o exportación de ficheros. Lo comprobamos en el diagnóstico antes de comprometer nada."],["¿Qué pasa con la confidencialidad de los datos?","Usamos proveedores de IA con condiciones empresariales que no entrenan sus modelos con tus datos, damos a cada agente solo los permisos que necesita y dejamos registro de lo que hace."]],
    includes:['Mapa de procesos y cálculo del ahorro','Agentes de IA a medida para atención, ventas y administración','Lectura automática de facturas y documentos','Integración entre tus sistemas: CRM, ERP y hojas de cálculo','Informes y cuadros de mando automáticos','Supervisión, métricas y mejora continua'] }
];

function docPage(o){
  const lang = o.lang || 'es', t = T[lang], url = BASE+'/'+o.file, home = HOME_OF[lang];
  return '<!DOCTYPE html>\n<html lang="'+lang+'">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n'+
  '<title>'+o.title+'</title>\n<meta name="description" content="'+o.desc+'">\n<link rel="canonical" href="'+url+'">\n'+
  (o.alts ? o.alts.map(a=>'<link rel="alternate" hreflang="'+a[0]+'" href="'+BASE+'/'+a[1]+'">').join('\n')+'\n' : '')+
  '<meta name="theme-color" content="#ffffff">\n<link rel="icon" type="image/svg+xml" href="/favicon.svg">\n<link rel="icon" type="image/png" sizes="64x64" href="/favicon.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'+
  '<meta property="og:type" content="website">\n<meta property="og:locale" content="'+OGLOC[lang]+'">\n<meta property="og:title" content="'+o.title+'">\n<meta property="og:description" content="'+o.desc+'">\n<meta property="og:url" content="'+url+'">\n<meta property="og:site_name" content="Polar Consulting Group">\n<meta property="og:image" content="'+BASE+'/'+OG_IMAGE+'">\n<meta name="twitter:card" content="summary_large_image">\n'+
  '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&display=swap" rel="stylesheet">\n'+
  '<script>document.documentElement.className="js";setTimeout(function(){document.documentElement.classList.add("shown")},4000)</'+'script>\n'+
  (o.ld ? '<script type="application/ld+json">'+JSON.stringify(o.ld)+'</'+'script>\n' : '')+
  '<link rel="stylesheet" href="/polar-experience.css?v='+assetVersion+'">\n</head>\n<body>\n'+
  '<a href="#main" class="skip">'+t.skip+'</a>\n'+
  '<nav id="nav"><div class="wrap nav-in">'+navBrand(home)+
    '<div class="nav-right">'+(o.alts ? '<div class="lang" role="navigation" aria-label="Idioma">'+o.alts.map(a=>'<a href="/'+a[1]+'"'+(a[0]===lang?' class="on" aria-current="true"':'')+' hreflang="'+a[0]+'">'+a[0].toUpperCase()+'</a>').join('')+'</div>' : '')+menuButton(lang)+'</div></div></nav>\n'+siteMenu(lang, home)+
  o.body+'\n'+siteFooter(lang, home);
}

function servicePage(s0, lang){
  lang = lang || 'es';
  const t = T[lang], ui = I18N_SVC.UI[lang], home = HOME_OF[lang], pad = i => '0'+(i+1);
  const tr = lang==='es' ? null : I18N_SVC.SVC[lang][s0.file];
  if (lang!=='es' && !tr) throw new Error('servicePage: falta la traducción '+lang+' de '+s0.file);
  // s: datos de la página en este idioma (el castellano es la fuente; las ilustraciones se reutilizan con los rótulos traducidos)
  const s = lang==='es' ? s0 : Object.assign({}, s0, tr, {
    how: I18N_SVC.trHow(s0.how, lang),
    extra: s0.extra ? { id:s0.extra.id, label:tr.extraLabel, how:I18N_SVC.trHow(s0.extra.how, lang), prose:fillLinks(tr.prose, lang) } : null,
    guide: s0.guide ? ['/'+pageFile(tr.guideKey, lang), tr.guide] : null
  });
  const guideHref = lang==='es' ? (s0.guide ? '/'+s0.guide[0] : '') : (s.guide ? s.guide[0] : '');
  const guideNote = (lang==='en' && tr && !EN_PAGES[tr.guideKey]) ? ' <span class="row-n">(in Spanish)</span>' : '';
  const file = svcFile(s0, lang), alts = ['es','ca','en'].map(l=>[l, svcFile(s0, l)]);
  const body = '<header class="hero page-hero" id="top"><div class="wrap"><p class="label"><a href="'+home+'#serveis">'+t.nav[0]+'</a> / '+s.short+'</p>'+
    '<h1><b class="ln"><i>'+s.h1[0]+'</i></b> <b class="ln dim"><i>'+s.h1[1]+'</i></b></h1><p class="lead" data-in style="--d:.45s">'+s.lead+'</p>'+
    heroCta(lang, s.short)+'</div></header>\n'+
    '<main id="main">\n'+
    '<section><div class="wrap"><h2 class="label" data-in>'+ui.solve+'</h2><div class="rows plain">'+s.problems.map((p,i)=>'<article class="row" data-in style="--d:'+(i*.08)+'s"><span class="row-n">'+pad(i)+'</span><h3>'+p[0]+'</h3><p>'+p[1]+'</p></article>').join('')+'</div></div></section>\n'+
    (s.how ? '<section id="como-funciona"><div class="wrap"><h2 class="label" data-in>'+ui.how+'</h2><div class="steps">'+s.how.map((h,i)=>'<div class="step" data-in style="--d:'+(i*.1)+'s">'+h[2]+'<span>'+pad(i)+'</span><h3>'+h[0]+'</h3><p>'+h[1]+'</p></div>').join('')+'</div></div></section>\n' : '')+
    '<section><div class="wrap"><h2 class="label" data-in>'+ui.incl+'</h2><ul class="checks">'+s.includes.map((x,i)=>'<li data-in style="--d:'+(i*.05)+'s">'+x+'</li>').join('')+'</ul></div></section>\n'+
    (s.extra ? '<section id="'+(s.extra.id||'agencia')+'"><div class="wrap"><h2 class="label" data-in>'+s.extra.label+'</h2><div class="steps">'+s.extra.how.map((h,i)=>'<div class="step" data-in style="--d:'+(i*.1)+'s">'+h[2]+'<span>'+pad(i)+'</span><h3>'+h[0]+'</h3><p>'+h[1]+'</p></div>').join('')+'</div></div></section>\n'+
      '<section><div class="wrap"><article class="prose">'+s.extra.prose+'</article></div></section>\n' : '')+
    (s.guide ? '<section><div class="wrap"><h2 class="label" data-in>'+ui.guide+'</h2><div class="prose"><p data-in><a href="'+guideHref+'">'+s.guide[1]+'</a>'+guideNote+'</p></div></div></section>\n' : '')+
    workSection(lang, s.topic, 'proces')+
    (s.faq ? '<section id="faq"><div class="wrap"><h2 class="label" data-in>'+ui.faq+'</h2><div class="rows plain">'+s.faq.map((q,i)=>'<article class="row" data-in style="--d:'+(i*.08)+'s"><span class="row-n">'+pad(i)+'</span><h3>'+q[0]+'</h3><p>'+q[1]+'</p></article>').join('')+'</div></div></section>\n' : '')+
    '<section class="contact" id="contacte"><div class="wrap"><h2 data-in>'+MIN[lang].contact+'</h2><p class="lead" data-in style="--d:.1s">'+t.cta_p+'</p><div class="hero-cta" data-in style="--d:.2s">'+contactButtons(lang, s.topic, 'contacto-servicio')+'</div></div></section>\n'+
    '</main>';
  const svc = {"@type":"Service","name":s.short,"description":s.desc,"url":BASE+'/'+file,"areaServed":{"@type":"Country","name":"Spain"},"provider":{"@type":"ProfessionalService","name":"Polar Consulting Group","url":BASE+'/'}};
  const ld = s.faq ? {"@context":"https://schema.org","@graph":[svc,{"@type":"FAQPage","mainEntity":s.faq.map(q=>({"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}))}]} : Object.assign({"@context":"https://schema.org"},svc);
  return docPage({lang, file, title:s.title, desc:s.desc, body, ld, alts});
}

// ---------- Páginas de aterrizaje para anuncios (noindex, sin menú): una sola oferta, WhatsApp, teléfono y «te llamamos» ----------
const LP = [
  { file:'lp-captacion.html', svc:'captacion-leads.html', topic:'captación de clientes',
    title:'Agencia de captación de clientes para empresas | Polar Consulting Group',
    desc:'Campañas que traen contactos, respuesta al momento y seguimiento hasta la venta. Proyecto cerrado desde 5.000 €, en marcha en 3 o 4 semanas.',
    h1:['Más clientes.','Y que no se pierda ninguno.'],
    lead:'Agencia de captación de clientes para empresas de Barcelona y el Maresme. Campañas dirigidas a quien ya busca lo que vendes, respuesta al momento a cada contacto y seguimiento hasta la venta. Sabes cuánto te cuesta cada cliente.',
    wa:'Hola, buscamos una agencia de captación de clientes y queremos ver cómo trabajáis.' },
  { file:'lp-crm.html', svc:'implantacion-crm.html', topic:'implantación de CRM',
    title:'Implantación de CRM para empresas | Polar Consulting Group',
    desc:'Implantamos el CRM de tu empresa en 3 o 4 semanas: cada contacto con responsable y ningún presupuesto sin seguir. Proyecto cerrado desde 5.000 €.',
    h1:['Un CRM que vende.','Ningún presupuesto sin seguir.'],
    lead:'Implantamos el CRM de tu empresa en 3 o 4 semanas, conectado con la web, WhatsApp y la publicidad: cada contacto con un responsable, cada oportunidad con un siguiente paso y un aviso cuando algo se para.',
    wa:'Hola, queremos implantar un CRM en la empresa y ver cómo trabajáis.' },
  { file:'lp-whatsapp.html', svc:'automatizacion-whatsapp.html', topic:'automatización de WhatsApp',
    title:'Automatización de WhatsApp para empresas | Polar Consulting Group',
    desc:'WhatsApp con respuesta en el primer minuto, también de noche, conectado al CRM. Con la API oficial. Proyecto cerrado desde 5.000 €.',
    h1:['Cada cliente que escribe,','atendido al momento.'],
    lead:'Automatizamos el WhatsApp de tu empresa con la API oficial de WhatsApp Business: respuesta en el primer minuto, también de noche y en fin de semana, cada conversación apuntada en el CRM y ningún presupuesto sin seguir.',
    wa:'Hola, queremos automatizar el WhatsApp de la empresa y ver cómo trabajáis.' }
];
const LP_FAQ = [
  ['¿Cuánto cuesta?','Trabajamos por proyecto cerrado, desde 5.000 € según el alcance. Antes de empezar recibes por escrito qué montamos, en qué orden y el precio total. La inversión en anuncios y las licencias de terceros van aparte y las pagas tú directamente.'],
  ['¿Cuánto tarda en estar en marcha?','Entre 3 y 4 semanas desde que empezamos. Lo montamos con tu equipo y lo dejamos funcionando y explicado.'],
  ['¿Qué pasa en la llamada de 20 minutos?','Nos cuentas cómo te llegan hoy los clientes y qué pasa con cada contacto. Te decimos dónde creemos que se pierden y por dónde empezaríamos. Sin coste y sin compromiso: si no encaja, te lo decimos en la misma llamada.'],
  ['¿Con qué empresas trabajáis?','Con empresas de Barcelona, Mataró y el Maresme que ya venden y quieren crecer con orden: industria, distribución, salud, automoción y servicios. Venimos de hacer crecer un grupo de clínicas de 3 a más de 50 centros.']
];
function lpForm(L){
  return '<form class="lp-form" id="lp-form" novalidate data-key="'+FORM_KEY+'" data-topic="'+L.topic+'">'+
    '<p class="label guide-cta-k">Te llamamos nosotros</p><h2>Déjanos tu teléfono y te llamamos.</h2>'+
    '<label for="lp-name">Nombre</label><input type="text" id="lp-name" name="name" autocomplete="name" required>'+
    '<label for="lp-company">Empresa</label><input type="text" id="lp-company" name="company" autocomplete="organization" required>'+
    '<label for="lp-phone">Teléfono</label><input type="tel" id="lp-phone" name="phone" autocomplete="tel" inputmode="tel" required>'+
    '<input type="checkbox" id="lp-bot" name="botcheck" tabindex="-1" autocomplete="off" hidden>'+
    '<button class="btn btn-ink" type="submit" id="lp-send">Que me llamen</button>'+
    '<p class="diag-mail-status" id="lp-status" role="status" aria-live="polite"></p>'+
    '<p class="diag-note">Te llamamos en menos de 24 horas laborables. Usamos tus datos solo para responderte. <a href="/legal.html#privacidad">Privacidad</a>.</p></form>';
}
function lpPage(L){
  const lang='es', t=T.es, s=SERVICES.find(x=>x.file===L.svc), pad=i=>'0'+(i+1), url=BASE+'/'+L.file, l=LEGAL.es;
  const waHref='https://wa.me/'+WA+'?text='+encodeURIComponent(L.wa);
  const btns=place=>'<a href="'+waHref+'" class="btn btn-ink" target="_blank" rel="noopener" data-cta="'+place+'">'+WAICON+' Escríbenos por WhatsApp</a><a href="tel:+'+WA+'" class="btn btn-line" data-cta="'+place+'">Llamar '+WA_DISPLAY+'</a>';
  const body='<header class="hero page-hero lp-hero" id="top"><div class="wrap lp-grid"><div>'+
    '<h1><b class="ln"><i>'+L.h1[0]+'</i></b> <b class="ln dim"><i>'+L.h1[1]+'</i></b></h1><p class="lead" data-in style="--d:.45s">'+L.lead+'</p>'+
    '<ul class="lp-points" data-in style="--d:.5s"><li>Proyecto cerrado, desde 5.000 €</li><li>En marcha en 3 o 4 semanas</li><li>Primera llamada de 20 minutos, sin compromiso</li></ul>'+
    '<div class="hero-cta" data-in style="--d:.55s">'+btns('lp-cabecera')+'</div></div>'+
    '<div class="lp-card" id="llamada" data-in style="--d:.6s">'+lpForm(L)+'</div></div></header>\n'+
    '<main id="main">\n'+
    caseSection(lang)+'\n'+
    '<section><div class="wrap"><h2 class="label" data-in>'+I18N_SVC.UI.es.solve+'</h2><div class="rows plain">'+s.problems.map((p,i)=>'<article class="row" data-in style="--d:'+(i*.08)+'s"><span class="row-n">'+pad(i)+'</span><h3>'+p[0]+'</h3><p>'+p[1]+'</p></article>').join('')+'</div></div></section>\n'+
    '<section id="como-funciona"><div class="wrap"><h2 class="label" data-in>'+I18N_SVC.UI.es.how+'</h2><div class="steps">'+s.how.map((h,i)=>'<div class="step" data-in style="--d:'+(i*.1)+'s">'+h[2]+'<span>'+pad(i)+'</span><h3>'+h[0]+'</h3><p>'+h[1]+'</p></div>').join('')+'</div></div></section>\n'+
    workSection(lang, L.topic, 'proyecto').replace(/data-cta="como-trabajamos"/g,'data-cta="lp-proyecto"').replace(/href="https:\/\/wa\.me\/[^"]*"/,'href="'+waHref+'"')+
    '<section id="faq"><div class="wrap"><h2 class="label" data-in>'+I18N_SVC.UI.es.faq+'</h2><div class="rows plain">'+LP_FAQ.map((q,i)=>'<article class="row" data-in style="--d:'+(i*.08)+'s"><span class="row-n">'+pad(i)+'</span><h3>'+q[0]+'</h3><p>'+q[1]+'</p></article>').join('')+'</div></div></section>\n'+
    '<section class="contact" id="contacte"><div class="wrap"><h2 data-in>'+MIN.es.contact+'</h2><p class="lead" data-in style="--d:.1s">'+t.cta_p+'</p><div class="hero-cta" data-in style="--d:.2s">'+btns('lp-final')+'<a href="#llamada" class="btn btn-line" data-cta="lp-final">Que me llamen</a></div></div></section>\n'+
    '</main>';
  return '<!DOCTYPE html>\n<html lang="es">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n'+
  '<title>'+L.title+'</title>\n<meta name="description" content="'+L.desc+'">\n<meta name="robots" content="noindex,follow">\n<link rel="canonical" href="'+url+'">\n'+
  '<meta name="theme-color" content="#ffffff">\n<link rel="icon" type="image/svg+xml" href="/favicon.svg">\n<link rel="icon" type="image/png" sizes="64x64" href="/favicon.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'+
  '<meta property="og:type" content="website">\n<meta property="og:title" content="'+L.title+'">\n<meta property="og:description" content="'+L.desc+'">\n<meta property="og:url" content="'+url+'">\n<meta property="og:image" content="'+BASE+'/'+OG_IMAGE+'">\n'+
  '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&display=swap" rel="stylesheet">\n'+
  '<script>document.documentElement.className="js";setTimeout(function(){document.documentElement.classList.add("shown")},4000)</'+'script>\n'+
  '<link rel="stylesheet" href="/polar-experience.css?v='+assetVersion+'">\n</head>\n<body class="lp">\n'+
  '<a href="#main" class="skip">'+t.skip+'</a>\n'+
  '<nav id="nav"><div class="wrap nav-in">'+navBrand('/')+'<div class="nav-right"><a href="tel:+'+WA+'" data-cta="lp-nav">'+WA_DISPLAY+'</a></div></div></nav>\n'+
  body+'\n'+
  '<a class="wa-float" data-cta="flotante" href="'+waHref+'" aria-label="WhatsApp '+WA_DISPLAY+'" target="_blank" rel="noopener">'+WAICON+'</a>\n'+
  '<div class="lp-bar"><a href="'+waHref+'" class="btn btn-ink" target="_blank" rel="noopener" data-cta="lp-barra">'+WAICON+' WhatsApp</a><a href="tel:+'+WA+'" class="btn btn-line" data-cta="lp-barra">Llamar</a></div>\n'+
  '<footer><div class="wrap"><div class="foot-bar"><span>© 2027 Polar Consulting Group · '+ADDR.street+', '+ADDR.postal+' '+ADDR.city+' · <a href="/legal.html">'+l[1]+'</a> · <a href="/legal.html#privacidad">'+l[2]+'</a></span><span class="foot-bar-r"><button type="button" class="cookie-open" id="cookie-open">'+CONSENT.es.open+'</button></span></div></div></footer>\n'+
  consentBlock('es')+
  '<script src="/polar-experience.js?v='+assetVersion+'" defer></'+'script>\n</body>\n</html>\n';
}

// ---------- Local landing pages: Mataró y el Maresme (es + ca) ----------
const MARESME_TOWNS = ['Mataró','Arenys de Mar','Arenys de Munt','Argentona','Cabrera de Mar','Cabrils','Vilassar de Mar','Vilassar de Dalt','Premià de Mar','Premià de Dalt','El Masnou','Teià','Alella','Montgat','Tiana','Sant Andreu de Llavaneres','Sant Vicenç de Montalt','Caldes d’Estrac','Canet de Mar','Sant Pol de Mar','Calella','Pineda de Mar','Santa Susanna','Malgrat de Mar','Palafolls','Tordera','Dosrius','Òrrius','Sant Cebrià de Vallalta','Sant Iscle de Vallalta'];
const LOCAL_ALTS = [['es','consultoria-ia-mataro.html'],['ca','consultoria-ia-mataro-ca.html'],['en','consultoria-ia-mataro-en.html']];
const LOCAL_LINK = { es:['consultoria-ia-mataro.html','Mataró y Maresme'], ca:['consultoria-ia-mataro-ca.html','Mataró i Maresme'], en:['consultoria-ia-mataro-en.html','Mataró and Maresme'] };
const LOCAL = [
  { lang:'es', file:'consultoria-ia-mataro.html', crumb:'Mataró y Maresme',
    title:'Más clientes para empresas de Mataró y el Maresme | Polar Consulting Group',
    desc:'Captación, atención por WhatsApp y CRM con seguimiento para empresas de Mataró y el Maresme: más clientes y que no se pierda ninguno. Te atendemos en catalán o castellano.',
    h1:['Más clientes en el Maresme.','Y que no se pierda ninguno.'],
    lead:'Somos un equipo de marketing, ventas y tecnología que ayuda a empresas de Mataró y de toda la comarca a atraer clientes, responderles al momento y cerrar más ventas, con cada euro medido.',
    l_prob:'Dónde se pierden los clientes', l_svc:'Cómo funciona', l_who:'Para quién', l_area:'Dónde trabajamos', l_faq:'Preguntas frecuentes',
    problems:[['Contactos que esperan','En el Maresme mucha gente pregunta fuera de horario: el turista que reserva por la noche, quien mira coches el domingo o el cliente de fuera que pide una oferta. Si nadie contesta, compra a quien responde primero.'],['Presupuestos que se enfrían','Se envía la oferta y nadie vuelve a escribir. El seguimiento depende de quién se acuerde, y el cliente acaba decidiendo por otro.'],['Captación sin medir','Se invierte en Google, en redes o en ferias, pero nadie puede decir cuánto cuesta cada cliente ni qué canal hay que reforzar.']],
    who:['Industria, textil y distribución que vende a otras empresas','Concesionarios y talleres','Clínicas y centros de salud','Hoteles, campings y restauración de la costa','Inmobiliarias y servicios profesionales'],
    area:'Trabajamos con empresas de todo el Maresme: ',
    area2:'Nuestra oficina está en Barcelona (Carrer de Mallorca, 312), a una media hora de Mataró. Vamos a veros cuando hace falta y el resto lo llevamos por videollamada y WhatsApp.',
    faq:[['¿Por dónde empezáis?','Por mirar dónde se pierden hoy los contactos de tu empresa: cuánto se tarda en responder, qué pasa con los presupuestos enviados y de dónde vienen los clientes. Arreglamos primero la fuga más cara, antes de invertir más en atraer contactos.'],['¿Cuánto cuesta?','Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas. El precio depende de los canales y de los sistemas que haya que conectar, y lo sabes antes de empezar.'],['¿Qué experiencia tenéis?','Venimos de hacer crecer un grupo de clínicas de 3 a más de 50 centros, donde cada consulta sin respuesta era un paciente que se iba a otro sitio. Aplicamos lo mismo a industria, distribución, automoción, salud y servicios.'],['¿Usáis inteligencia artificial?','Sí, donde ayuda a vender: para responder al momento por WhatsApp, clasificar contactos y conectar sistemas. La IA y el CRM son las herramientas; lo que medimos son clientes y ventas.'],['¿Tenéis oficina en Mataró?','Nuestra oficina está en Barcelona, a una media hora de Mataró. Trabajamos con empresas de todo el Maresme en persona cuando hace falta, y por videollamada, WhatsApp y correo.'],['¿Atendéis en catalán?','Sí. Trabajamos en catalán, castellano e inglés.']]
  },
  { lang:'ca', file:'consultoria-ia-mataro-ca.html', crumb:'Mataró i Maresme',
    title:'Més clients per a empreses de Mataró i el Maresme | Polar Consulting Group',
    desc:'Captació, atenció per WhatsApp i CRM amb seguiment per a empreses de Mataró i el Maresme: més clients i que no se’n perdi cap. T’atenem en català o castellà.',
    h1:['Més clients al Maresme.','I que no se’n perdi cap.'],
    lead:'Som un equip de màrqueting, vendes i tecnologia que ajuda empreses de Mataró i de tota la comarca a atraure clients, respondre’ls al moment i tancar més vendes, amb cada euro mesurat.',
    l_prob:'On es perden els clients', l_svc:'Com funciona', l_who:'Per a qui', l_area:'On treballem', l_faq:'Preguntes freqüents',
    problems:[['Contactes que esperen','Al Maresme molta gent pregunta fora d’horari: el turista que reserva de nit, qui mira cotxes diumenge o el client de fora que demana una oferta. Si ningú contesta, compra a qui respon primer.'],['Pressupostos que es refreden','S’envia l’oferta i ningú torna a escriure. El seguiment depèn de qui se’n recordi, i el client acaba decidint per un altre.'],['Captació sense mesurar','S’inverteix a Google, a les xarxes o en fires, però ningú pot dir quant costa cada client ni quin canal cal reforçar.']],
    who:['Indústria, tèxtil i distribució que ven a altres empreses','Concessionaris i tallers','Clíniques i centres de salut','Hotels, càmpings i restauració de la costa','Immobiliàries i serveis professionals'],
    area:'Treballem amb empreses de tot el Maresme: ',
    area2:'La nostra oficina és a Barcelona (carrer de Mallorca, 312), a una mitja hora de Mataró. Us venim a veure quan cal i la resta ho portem per videotrucada i WhatsApp.',
    faq:[['Per on comenceu?','Per mirar on es perden avui els contactes de la teva empresa: quant es triga a respondre, què passa amb els pressupostos enviats i d’on vénen els clients. Arreglem primer la fuita més cara, abans d’invertir més a atraure contactes.'],['Quant costa?','Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes. El preu depèn dels canals i dels sistemes que calgui connectar, i el saps abans de començar.'],['Quina experiència teniu?','Venim de fer créixer un grup de clíniques de 3 a més de 50 centres, on cada consulta sense resposta era un pacient que se n’anava a un altre lloc. Apliquem el mateix a indústria, distribució, automoció, salut i serveis.'],['Feu servir intel·ligència artificial?','Sí, on ajuda a vendre: per respondre al moment per WhatsApp, classificar contactes i connectar sistemes. La IA i el CRM són les eines; el que mesurem són clients i vendes.'],['Teniu oficina a Mataró?','La nostra oficina és a Barcelona, a una mitja hora de Mataró. Treballem amb empreses de tot el Maresme en persona quan cal, i per videotrucada, WhatsApp i correu.'],['Atenem en català?','Sí. Treballem en català, castellà i anglès.']]
  },
  { lang:'en', file:'consultoria-ia-mataro-en.html', crumb:'Mataró and Maresme',
    title:'More customers for companies in Mataró and the Maresme | Polar Consulting Group',
    desc:'Lead generation, WhatsApp customer service and CRM follow-up for companies in Mataró and the Maresme: more customers, and none slipping away. We work in Catalan, Spanish and English.',
    h1:['More customers in the Maresme.','And none slipping away.'],
    lead:'We are a marketing, sales and technology team helping companies in Mataró and across the county attract customers, answer them right away and close more sales, with every euro measured.',
    l_prob:'Where customers are lost', l_svc:'How it works', l_who:'Who it is for', l_area:'Where we work', l_faq:'Frequently asked questions',
    problems:[['Contacts left waiting','In the Maresme many people ask outside office hours: the tourist booking at night, someone looking at cars on a Sunday, or the customer from elsewhere asking for an offer. If nobody answers, they buy from whoever replies first.'],['Quotes that go cold','The offer is sent and nobody writes again. Follow-up depends on who happens to remember, and the customer ends up choosing someone else.'],['Acquisition without measurement','Money goes into Google, social media or trade fairs, but nobody can say what each customer costs or which channel to strengthen.']],
    who:['Industry, textiles and distribution selling to other businesses','Car dealerships and garages','Clinics and health centres','Hotels, campsites and restaurants on the coast','Estate agencies and professional services'],
    area:'We work with companies across the Maresme: ',
    area2:'Our office is in Barcelona (Carrer de Mallorca, 312), about half an hour from Mataró. We come to see you when needed and handle the rest by video call and WhatsApp.',
    faq:[['Where do you start?','By looking at where your company’s contacts are lost today: how long replies take, what happens to quotes once sent and where customers come from. We fix the most expensive leak first, before investing more in attracting contacts.'],['How much does it cost?','We scope it as a fixed project, from €5,000, live in 3 to 4 weeks. The price depends on the channels and systems to be connected, and you know it before we start.'],['What experience do you have?','We grew a group of clinics from 3 to more than 50 centres, where every unanswered enquiry was a patient who went elsewhere. We apply the same to industry, distribution, automotive, healthcare and services.'],['Do you use artificial intelligence?','Yes, where it helps sell: to reply instantly on WhatsApp, classify contacts and connect systems. AI and the CRM are the tools; what we measure is customers and sales.'],['Do you have an office in Mataró?','Our office is in Barcelona, about half an hour from Mataró. We work with companies across the Maresme in person when needed, and by video call, WhatsApp and email.'],['Do you work in English?','Yes. We work in Catalan, Spanish and English.']]
  }
];
// Ilustraciones de la página de Mataró y el Maresme: los 4 pasos (es + ca + en)
function howLocal(lang){
  const ca = lang==='ca';
  const L = ca ? {
    t1:'Atraure', p1:'Campanyes a Google i a les xarxes per a qui ja busca el que vens al Maresme, i pàgines que converteixen. Cada client, amb el seu cost.',
    a1:'Contactes de Google, Instagram i LinkedIn entren en un sol lloc amb el cost per client mesurat',
    ch:['Google','Instagram','LinkedIn'], c1:'Contactes del mes', pill1:'Cost per client, mesurat',
    t2:'Atendre', p2:'Qui escriu dissabte a la nit o a l’hora de dinar rep resposta al moment per WhatsApp, en català o en castellà.',
    a2:'Un client escriu per WhatsApp dissabte a la nit i rep resposta al moment',
    q:['Hola, feu enviaments','a Calella?'], qt:'dissabte 21:15', r:['Sí, en 24 h. Et passo','el pressupost per','aquí mateix?'], rt:'Resposta al moment',
    t3:'Convertir', p3:'Cada pressupost té seguiment automàtic al CRM: recordatori al client i avís al comercial abans que es refredi.',
    a3:'Seguiment d’un pressupost: enviat, recordatori automàtic i avís al comercial',
    c3:'Pressupost · Calella', tl:[['Dia 0','Pressupost enviat'],['Dia 3','Recordatori automàtic'],['Dia 7','Avís al comercial']],
    t4:'Automatitzar', p4:'Agents d’IA i integracions que connecten el web, WhatsApp, el CRM i l’ERP perquè ningú hagi de teclejar dues vegades.',
    a4:'Un agent d’IA connecta el web, WhatsApp, el CRM i l’ERP',
    nodes:['Web','WhatsApp','CRM','ERP'], hub:['Agent','d’IA'], pill4:'Sense teclejar dades',
    more:'Més informació →'
  } : lang==='en' ? {
    t1:'Attract', p1:'Google and social campaigns for people already looking for what you sell in the Maresme, and pages that convert. Every customer, with its cost.',
    a1:'Contacts from Google, Instagram and LinkedIn come into one place with the cost per customer measured',
    ch:['Google','Instagram','LinkedIn'], c1:'Contacts this month', pill1:'Cost per customer, measured',
    t2:'Answer', p2:'Whoever writes on Saturday night or at lunchtime gets an instant reply on WhatsApp, in Catalan, Spanish or English.',
    a2:'A customer writes on WhatsApp on Saturday night and gets an instant reply',
    q:['Hi, do you deliver','to Calella?'], qt:'Saturday 21:15', r:['Yes, within 24 h. Shall','I send the quote','right here?'], rt:'Instant reply',
    t3:'Convert', p3:'Every quote gets automatic follow-up in the CRM: a reminder to the customer and an alert to the sales rep before it goes cold.',
    a3:'Follow-up of a quote: sent, automatic reminder and alert to the sales rep',
    c3:'Quote · Calella', tl:[['Day 0','Quote sent'],['Day 3','Automatic reminder'],['Day 7','Alert to sales rep']],
    t4:'Automate', p4:'AI agents and integrations connecting the website, WhatsApp, the CRM and the ERP so nobody types the same thing twice.',
    a4:'An AI agent connects the website, WhatsApp, the CRM and the ERP',
    nodes:['Web','WhatsApp','CRM','ERP'], hub:['AI','agent'], pill4:'No retyping data',
    more:'Learn more →'
  } : {
    t1:'Atraer', p1:'Campañas en Google y redes para quien ya busca lo que vendes en el Maresme, y páginas que convierten. Cada cliente, con su coste.',
    a1:'Contactos de Google, Instagram y LinkedIn entran en un solo sitio con el coste por cliente medido',
    ch:['Google','Instagram','LinkedIn'], c1:'Contactos del mes', pill1:'Coste por cliente, medido',
    t2:'Atender', p2:'Quien escribe el sábado por la noche o a la hora de comer recibe respuesta al momento por WhatsApp, en catalán o en castellano.',
    a2:'Un cliente escribe por WhatsApp el sábado por la noche y recibe respuesta al momento',
    q:['Hola, ¿hacéis envíos','a Calella?'], qt:'sábado 21:15', r:['Sí, en 24 h. ¿Te paso','el presupuesto por','aquí mismo?'], rt:'Respuesta al momento',
    t3:'Convertir', p3:'Cada presupuesto tiene seguimiento automático en el CRM: recordatorio al cliente y aviso al comercial antes de que se enfríe.',
    a3:'Seguimiento de un presupuesto: enviado, recordatorio automático y aviso al comercial',
    c3:'Presupuesto · Calella', tl:[['Día 0','Presupuesto enviado'],['Día 3','Recordatorio automático'],['Día 7','Aviso al comercial']],
    t4:'Automatizar', p4:'Agentes de IA e integraciones que conectan la web, WhatsApp, el CRM y el ERP para que nadie teclee dos veces lo mismo.',
    a4:'Un agente de IA conecta la web, WhatsApp, el CRM y el ERP',
    nodes:['Web','WhatsApp','CRM','ERP'], hub:['Agente','de IA'], pill4:'Sin teclear datos',
    more:'Ver más →'
  };
  const nodePos = [[22,34],[206,34],[22,154],[206,154]];
  return [
    [L.t1, L.p1, ilSvg(L.a1,
      L.ch.map((c,i)=>{const y=36+i*56;return '<rect x="22" y="'+y+'" width="104" height="38" rx="10" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="2"/>'+
        '<text x="74" y="'+(y+23)+'" font-size="10" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+c+'</text>'+
        '<path d="M126 '+(y+19)+' C150 '+(y+19)+' 150 106 172 106" stroke="'+IL.ink+'" stroke-width="1.5" fill="none"/>';}).join('')+
      ilCard(172,46,128,120,L.c1)+
      '<circle cx="190" cy="92" r="6" fill="'+IL.y+'"/>'+ilBar(202,88,80)+'<circle cx="190" cy="114" r="6" fill="'+IL.dim+'"/>'+ilBar(202,110,62)+'<circle cx="190" cy="136" r="6" fill="'+IL.dim+'"/>'+ilBar(202,132,70)+
      ilPill(150,182,150,L.pill1,IL.y,IL.ink)), 'captacion-leads.html'],
    [L.t2, L.p2, ilSvg(L.a2, ilPhone(ca?'Client':lang==='en'?'Customer':'Cliente',
      '<rect x="98" y="86" width="118" height="44" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,104,L.q,10,IL.ink,14)+
      '<text x="206" y="142" font-size="8" fill="'+IL.muted+'" text-anchor="end">'+L.qt+'</text>'+
      '<rect x="104" y="150" width="120" height="56" rx="10" fill="'+IL.ink+'"/>'+ilLines(114,167,L.r,10,IL.paper,14)+
      '<circle cx="134" cy="218" r="4" fill="'+IL.y+'"/><text x="142" y="221" font-size="8" fill="'+IL.muted+'">'+L.rt+'</text>')), 'automatizacion-whatsapp.html'],
    [L.t3, L.p3, ilSvg(L.a3,
      ilCard(26,22,268,186,L.c3)+
      '<path d="M54 70v88" stroke="'+IL.ink+'" stroke-opacity=".2" stroke-width="2"/>'+
      L.tl.map((r,i)=>{const y=70+i*44, last=i===2;return (last?'<circle cx="54" cy="'+y+'" r="8" fill="'+IL.y+'" stroke="'+IL.ink+'" stroke-width="1.5"/>':ilCheck(54,y))+
        '<text x="72" y="'+(y-2)+'" font-size="9" fill="'+IL.muted+'">'+r[0]+'</text>'+
        '<text x="72" y="'+(y+11)+'" font-size="11" font-weight="700" fill="'+IL.ink+'">'+r[1]+'</text>';}).join('')+
      '<rect x="190" y="58" width="88" height="24" rx="8" fill="'+IL.ink+'"/><text x="234" y="74" font-size="9" font-weight="700" text-anchor="middle" fill="'+IL.paper+'">CRM</text>'), 'implantacion-crm.html'],
    [L.t4, L.p4, ilSvg(L.a4,
      nodePos.map((p,i)=>'<path d="M'+(p[0]+46)+' '+(p[1]+19)+' L160 115" stroke="'+IL.ink+'" stroke-width="1.5" stroke-dasharray="'+(i%2?'0':'4 3')+'" fill="none"/>').join('')+
      nodePos.map((p,i)=>'<rect x="'+p[0]+'" y="'+p[1]+'" width="92" height="38" rx="10" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="2"/>'+
        '<text x="'+(p[0]+46)+'" y="'+(p[1]+23)+'" font-size="10" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+L.nodes[i]+'</text>').join('')+
      '<rect x="114" y="88" width="92" height="54" rx="12" fill="'+IL.ink+'"/><circle cx="130" cy="115" r="6" fill="'+IL.y+'"/>'+
      ilLines(142,111,L.hub,10,IL.paper,14)+
      ilPill(104,202,112,L.pill4,IL.y,IL.ink)), 'agentes-ia.html']
  ].map(h=>[h[0], h[1]+' <a class="row-more" href="/'+(lang==='es'?h[3]:h[3].replace('.html','-'+lang+'.html'))+'">'+L.more+'</a>', h[2]]);
}
function localPage(L){
  const t = T[L.lang], pad = i => '0'+(i+1), home = HOME_OF[L.lang];
  const towns = MARESME_TOWNS.slice(0,-1).join(', ')+({ca:' i ',en:' and ',es:' y '})[L.lang]+MARESME_TOWNS[MARESME_TOWNS.length-1]+'.';
  const body = '<header class="hero page-hero" id="top"><div class="wrap"><p class="label"><a href="'+home+'#serveis">'+t.nav[0]+'</a> / '+L.crumb+'</p>'+
    '<h1><b class="ln"><i>'+L.h1[0]+'</i></b> <b class="ln dim"><i>'+L.h1[1]+'</i></b></h1><p class="lead" data-in style="--d:.45s">'+L.lead+'</p>'+
    heroCta(L.lang, L.lang==='en'?'Mataró page':'web de Mataró')+'</div></header>\n'+
    '<main id="main">\n'+
    '<section><div class="wrap"><h2 class="label" data-in>'+L.l_prob+'</h2><div class="rows plain">'+L.problems.map((p,i)=>'<article class="row" data-in style="--d:'+(i*.08)+'s"><span class="row-n">'+pad(i)+'</span><h3>'+p[0]+'</h3><p>'+p[1]+'</p></article>').join('')+'</div></div></section>\n'+
    '<section id="serveis"><div class="wrap"><h2 class="label" data-in>'+L.l_svc+'</h2><div class="steps">'+howLocal(L.lang).map((h,i)=>'<div class="step" data-in style="--d:'+(i*.1)+'s">'+h[2]+'<span>'+pad(i)+'</span><h3>'+h[0]+'</h3><p>'+h[1]+'</p></div>').join('')+'</div></div></section>\n'+
    '<section><div class="wrap"><h2 class="label" data-in>'+L.l_who+'</h2><ul class="checks">'+L.who.map((x,i)=>'<li data-in style="--d:'+(i*.05)+'s">'+x+'</li>').join('')+'</ul></div></section>\n'+
    '<section id="maresme"><div class="wrap"><h2 class="label" data-in>'+L.l_area+'</h2><div class="prose"><p data-in>'+L.area+towns+'</p><p data-in>'+L.area2+'</p></div></div></section>\n'+
    workSection(L.lang, null, 'proces')+
    (GUIDE_LINKS[L.lang] ? '<section id="guias"><div class="wrap"><h2 class="label" data-in>'+({ca:'Guies',en:'Guides',es:'Guías'})[L.lang]+'</h2><div class="prose"><ul>'+GUIDE_LINKS[L.lang].map(g=>'<li data-in><a href="/'+g[0]+'">'+g[1]+'</a></li>').join('')+'</ul></div></div></section>\n' : '')+
    '<section id="faq"><div class="wrap"><h2 class="label" data-in>'+L.l_faq+'</h2><div class="rows plain">'+L.faq.map((q,i)=>'<article class="row" data-in style="--d:'+(i*.08)+'s"><span class="row-n">'+pad(i)+'</span><h3>'+q[0]+'</h3><p>'+q[1]+'</p></article>').join('')+'</div></div></section>\n'+
    placeSection(L.lang)+
    '<section class="contact" id="contacte"><div class="wrap"><h2 data-in>'+MIN[L.lang].contact+'</h2><p class="lead" data-in style="--d:.1s">'+t.cta_p+'</p><div class="hero-cta" data-in style="--d:.2s">'+contactButtons(L.lang, ({ca:'empreses de Mataró i el Maresme',en:'companies in Mataró and the Maresme',es:'empresas de Mataró y el Maresme'})[L.lang], 'contacto-local')+'</div></div></section>\n'+
    '</main>';
  const ld = {"@context":"https://schema.org","@graph":[
    {"@type":"ProfessionalService","@id":BASE+'/#org',"name":"Polar Consulting Group","url":BASE+'/',"email":EMAIL,"telephone":"+"+WA,"image":BASE+'/'+OG_IMAGE,"logo":BASE+'/logo.png',"priceRange":"€€",
     "address":{"@type":"PostalAddress","streetAddress":ADDR.street,"postalCode":ADDR.postal,"addressLocality":"Barcelona","addressRegion":"Catalunya","addressCountry":"ES"},"hasMap":MAPS_URL,
     "areaServed":[{"@type":"AdministrativeArea","name":"Maresme"}].concat(MARESME_TOWNS.map(n=>({"@type":"City","name":n}))),
     "availableLanguage":["ca","es","en"]},
    {"@type":"WebPage","url":BASE+'/'+L.file,"name":L.title,"description":L.desc,"inLanguage":L.lang,"about":{"@id":BASE+'/#org'}},
    {"@type":"FAQPage","mainEntity":L.faq.map(q=>({"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}))}
  ]};
  return docPage({lang:L.lang, file:L.file, title:L.title, desc:L.desc, body, ld, alts:LOCAL_ALTS});
}


// ---------- Articles / guides (es + ca), same pattern as LOCAL ----------
// Ilustraciones de la guía «Cuánto cuesta automatizar WhatsApp» (es + ca)
function howWaCost(lang){
  const ca = lang==='ca';
  const L = ca ? {
    t1:'Meta cobra per missatge', p1:'Només paguen els missatges que envia l’empresa. Les respostes de servei tenen 1.000 missatges gratis al mes.',
    c1:'Missatges de l’empresa', r1:[['Servei','1.000 gratis al mes'],['Utilitat','recordatoris i avisos'],['Màrqueting','campanyes i ofertes'],['Autenticació','codis d’accés']],
    a1:'Tipus de missatge que cobra Meta: servei, utilitat, màrqueting i autenticació',
    t2:'La finestra de 24 hores', p2:'Quan el client escriu, s’obre una finestra de 24 h per respondre lliurement. Fora d’ella, només plantilles aprovades.',
    c2:['El client escriu','Finestra de 24 h','Després: només plantilles','Respostes de servei','Plantilla aprovada'],
    a2:'Després del missatge del client hi ha 24 hores per respondre; després només es poden enviar plantilles',
    t3:'Posada en marxa', p3:'Un pagament únic: número verificat, assistent entrenat, connexió amb el CRM i proves amb l’equip.',
    c3:['Projecte · 3-4 setmanes','Número verificat a l’API','Assistent entrenat','CRM connectat','Proves amb l’equip'],
    a3:'Llista de la posada en marxa: número verificat, assistent, CRM i proves',
    t4:'El cost de cada mes', p4:'Missatges de Meta, consum d’IA i llicències, al cost. A més, el manteniment, amb una quota fixa.',
    c4:['Cada mes',['API de Meta','Consum d’IA','Plataforma o CRM','Manteniment'],'Al cost','Quota'],
    a4:'Partides mensuals: API de Meta, consum d’IA i plataforma al cost, i manteniment amb quota'
  } : lang==='en' ? {
    t1:'Meta charges per message', p1:'Only the messages the business sends are charged. Service replies get 1,000 free messages a month.',
    c1:'Messages from the business', r1:[['Service','1,000 free a month'],['Utility','reminders and notices'],['Marketing','campaigns and offers'],['Authentication','access codes']],
    a1:'Message types Meta charges for: service, utility, marketing and authentication',
    t2:'The 24-hour window', p2:'When the customer writes, a 24-hour window opens to reply freely. Outside it, only approved templates.',
    c2:['The customer writes','24-hour window','After: templates only','Service replies','Approved template'],
    a2:'After the customer’s message there are 24 hours to reply; after that only templates can be sent',
    t3:'Set-up', p3:'A one-off payment: verified number, trained assistant, CRM connection and tests with the team.',
    c3:['Project · 3-4 weeks','Number verified on the API','Assistant trained','CRM connected','Tests with the team'],
    a3:'Set-up checklist: verified number, assistant, CRM and tests',
    t4:'The cost each month', p4:'Meta messages, AI usage and licences, at cost. Plus maintenance, for a fixed fee.',
    c4:['Each month',['Meta API','AI usage','Platform or CRM','Maintenance'],'At cost','Fee'],
    a4:'Monthly items: Meta API, AI usage and platform at cost, and maintenance for a fee'
  } : {
    t1:'Meta cobra por mensaje', p1:'Solo pagan los mensajes que envía la empresa. Las respuestas de servicio tienen 1.000 mensajes gratis al mes.',
    c1:'Mensajes de la empresa', r1:[['Servicio','1.000 gratis al mes'],['Utilidad','recordatorios y avisos'],['Marketing','campañas y ofertas'],['Autenticación','códigos de acceso']],
    a1:'Tipos de mensaje que cobra Meta: servicio, utilidad, marketing y autenticación',
    t2:'La ventana de 24 horas', p2:'Cuando el cliente escribe, se abre una ventana de 24 h para responder libremente. Fuera de ella, solo plantillas aprobadas.',
    c2:['El cliente escribe','Ventana de 24 h','Después: solo plantillas','Respuestas de servicio','Plantilla aprobada'],
    a2:'Tras el mensaje del cliente hay 24 horas para responder; después solo se pueden enviar plantillas',
    t3:'Puesta en marcha', p3:'Un pago único: número verificado, asistente entrenado, conexión con el CRM y pruebas con el equipo.',
    c3:['Proyecto · 3-4 semanas','Número verificado en la API','Asistente entrenado','CRM conectado','Pruebas con el equipo'],
    a3:'Lista de la puesta en marcha: número verificado, asistente, CRM y pruebas',
    t4:'El coste de cada mes', p4:'Mensajes de Meta, consumo de IA y licencias, al coste. Además, el mantenimiento, con una cuota fija.',
    c4:['Cada mes',['API de Meta','Consumo de IA','Plataforma o CRM','Mantenimiento'],'Al coste','Cuota'],
    a4:'Partidas mensuales: API de Meta, consumo de IA y plataforma al coste, y mantenimiento con cuota'
  };
  return [
    [L.t1, L.p1, ilSvg(L.a1,
      ilCard(26,22,268,186,L.c1)+
      L.r1.map((r,i)=>{const y=60+i*36;return '<rect x="40" y="'+(y-4)+'" width="240" height="28" rx="7" fill="'+IL.soft+'"/>'+
        ilPill(48,y,96,r[0],i===0?IL.y:IL.paper,IL.ink)+(i===0?'':'<rect x="48" y="'+y+'" width="96" height="20" rx="10" fill="none" stroke="'+IL.ink+'" stroke-opacity=".25"/>')+
        '<text x="156" y="'+(y+14)+'" font-size="10" fill="'+(i===0?IL.ink:IL.muted)+'"'+(i===0?' font-weight="700"':'')+'>'+r[1]+'</text>';}).join(''))],
    [L.t2, L.p2, ilSvg(L.a2,
      '<text x="34" y="62" font-size="11" font-weight="700" fill="'+IL.ink+'">'+L.c2[0]+'</text>'+
      '<path d="M40 70v28" stroke="'+IL.ink+'" stroke-width="1.5"/>'+
      '<rect x="34" y="100" width="170" height="22" rx="11" fill="'+IL.y+'"/><circle cx="45" cy="111" r="5" fill="'+IL.ink+'"/>'+
      '<text x="124" y="115" font-size="10" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+L.c2[1]+'</text>'+
      '<path d="M206 111h82" stroke="'+IL.muted+'" stroke-width="2" stroke-dasharray="4 4"/>'+
      '<text x="288" y="94" font-size="9" text-anchor="end" fill="'+IL.muted+'">'+L.c2[2]+'</text>'+
      '<rect x="34" y="146" width="128" height="40" rx="10" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-opacity=".25"/>'+ilCheck(52,166)+
      '<text x="66" y="170" font-size="9" font-weight="700" fill="'+IL.ink+'">'+L.c2[3]+'</text>'+
      '<rect x="176" y="146" width="112" height="40" rx="10" fill="'+IL.ink+'"/>'+
      '<text x="232" y="170" font-size="9" font-weight="700" text-anchor="middle" fill="'+IL.paper+'">'+L.c2[4]+'</text>')],
    [L.t3, L.p3, ilSvg(L.a3,
      ilCard(36,22,248,186,L.c3[0])+
      L.c3.slice(1).map((x,i)=>{const y=70+i*34;return '<rect x="50" y="'+(y-13)+'" width="220" height="26" rx="7" fill="'+IL.soft+'"/>'+ilCheck(66,y)+
        '<text x="82" y="'+(y+4)+'" font-size="10" font-weight="600" fill="'+IL.ink+'">'+x+'</text>';}).join(''))],
    [L.t4, L.p4, ilSvg(L.a4,
      ilCard(26,22,268,186,L.c4[0])+
      L.c4[1].map((x,i)=>{const y=60+i*36, last=i===3;return '<text x="42" y="'+(y+10)+'" font-size="10" font-weight="600" fill="'+IL.ink+'">'+x+'</text>'+
        ilBar(42,y+16,[120,70,90,150][i],last?IL.ink:IL.dim)+
        ilPill(214,y+2,64,last?L.c4[3]:L.c4[2],last?IL.y:IL.soft,IL.ink);}).join(''))]
  ];
}
// Ilustraciones de la guía «CRM industrial» (es + ca)
function howCrmIndustrial(lang){
  const ca = lang==='ca';
  const L = ca ? {
    t1:'L’ERP i el CRM parlen entre ells', p1:'Clients, tarifes, comandes i factures se sincronitzen sols. Ningú tecleja dues vegades.',
    c1:['ERP',['Clients','Tarifes','Comandes','Factures'],'CRM',['Comptes','Ofertes','Visites','Avisos']], a1:'L’ERP i el CRM sincronitzen clients, tarifes, comandes i factures en tots dos sentits',
    t2:'Cada oferta, amb el seu seguiment', p2:'Versions, preu especial i validesa en un sol lloc. Si una oferta s’encalla, el comercial rep l’avís.',
    c2:'Oferta · v3', r2:[['Versió 1','enviada'],['Versió 2','preu especial'],['Versió 3','pendent de resposta']], w2:'Avís: 7 dies sense resposta',
    a2:'Oferta amb tres versions i un avís al comercial quan fa dies que no té resposta',
    t3:'Un compte, totes les persones', p3:'Compres, qualitat, enginyeria i direcció del mateix client, amb l’historial de cadascú en una vista.',
    c3:['Client industrial',['Compres','Qualitat','Enginyeria','Direcció']], a3:'Un compte de client agrupa les persones de compres, qualitat, enginyeria i direcció',
    t4:'Avís quan un client compra menys', p4:'El CRM creua les comandes de l’ERP i avisa abans que un client important se’n vagi.',
    c4:['Freqüència de compra','Client en risc','Trucar aquesta setmana'], a4:'Gràfic de comandes d’un client que baixen i avís de client en risc'
  } : lang==='en' ? {
    t1:'The ERP and the CRM talk to each other', p1:'Customers, price lists, orders and invoices sync automatically. Nobody types anything twice.',
    c1:['ERP',['Customers','Price lists','Orders','Invoices'],'CRM',['Accounts','Quotes','Visits','Alerts']], a1:'The ERP and the CRM sync customers, price lists, orders and invoices in both directions',
    t2:'Every quote, with its follow-up', p2:'Versions, special price and validity in one place. If a quote stalls, the sales rep gets the alert.',
    c2:'Quote · v3', r2:[['Version 1','sent'],['Version 2','special price'],['Version 3','awaiting reply']], w2:'Alert: 7 days with no reply',
    a2:'A quote with three versions and an alert to the sales rep when it has gone days without a reply',
    t3:'One account, all the people', p3:'Purchasing, quality, engineering and management at the same customer, with each person’s history in one view.',
    c3:['Industrial customer',['Purchasing','Quality','Engineering','Management']], a3:'One customer account groups the people in purchasing, quality, engineering and management',
    t4:'An alert when a customer buys less', p4:'The CRM cross-checks ERP orders and warns you before an important customer leaves.',
    c4:['Purchase frequency','Customer at risk','Call this week'], a4:'Chart of a customer’s falling orders and a customer-at-risk alert'
  } : {
    t1:'El ERP y el CRM hablan entre sí', p1:'Clientes, tarifas, pedidos y facturas se sincronizan solos. Nadie teclea dos veces.',
    c1:['ERP',['Clientes','Tarifas','Pedidos','Facturas'],'CRM',['Cuentas','Ofertas','Visitas','Avisos']], a1:'El ERP y el CRM sincronizan clientes, tarifas, pedidos y facturas en los dos sentidos',
    t2:'Cada oferta, con su seguimiento', p2:'Versiones, precio especial y validez en un solo sitio. Si una oferta se atasca, el comercial recibe el aviso.',
    c2:'Oferta · v3', r2:[['Versión 1','enviada'],['Versión 2','precio especial'],['Versión 3','pendiente de respuesta']], w2:'Aviso: 7 días sin respuesta',
    a2:'Oferta con tres versiones y un aviso al comercial cuando lleva días sin respuesta',
    t3:'Una cuenta, todas las personas', p3:'Compras, calidad, ingeniería y dirección del mismo cliente, con el historial de cada uno en una vista.',
    c3:['Cliente industrial',['Compras','Calidad','Ingeniería','Dirección']], a3:'Una cuenta de cliente agrupa a las personas de compras, calidad, ingeniería y dirección',
    t4:'Aviso cuando un cliente compra menos', p4:'El CRM cruza los pedidos del ERP y avisa antes de que un cliente importante se vaya.',
    c4:['Frecuencia de compra','Cliente en riesgo','Llamar esta semana'], a4:'Gráfico de pedidos de un cliente que bajan y aviso de cliente en riesgo'
  };
  return [
    [L.t1, L.p1, ilSvg(L.a1,
      ilCard(20,26,108,178,L.c1[0])+L.c1[1].map((x,i)=>'<rect x="32" y="'+(66+i*32)+'" width="84" height="22" rx="6" fill="'+IL.soft+'"/><text x="42" y="'+(81+i*32)+'" font-size="9.5" font-weight="600" fill="'+IL.ink+'">'+x+'</text>').join('')+
      ilCard(192,26,108,178,L.c1[2])+L.c1[3].map((x,i)=>'<rect x="204" y="'+(66+i*32)+'" width="84" height="22" rx="6" fill="'+(i===1?IL.y:IL.soft)+'"/><text x="214" y="'+(81+i*32)+'" font-size="9.5" font-weight="600" fill="'+IL.ink+'">'+x+'</text>').join('')+
      '<path d="M134 100h50" stroke="'+IL.ink+'" stroke-width="2"/><path d="M178 94l7 6-7 6" stroke="'+IL.ink+'" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+
      '<path d="M186 132h-50" stroke="'+IL.ink+'" stroke-width="2"/><path d="M142 126l-7 6 7 6" stroke="'+IL.ink+'" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+
      '<circle cx="160" cy="116" r="10" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="1.5"/><path d="M155 116a5 5 0 0 1 9-3M165 116a5 5 0 0 1-9 3" stroke="'+IL.ink+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>')],
    [L.t2, L.p2, ilSvg(L.a2,
      ilCard(26,22,268,186,L.c2)+
      L.r2.map((r,i)=>{const y=52+i*38, last=i===2;return '<rect x="40" y="'+y+'" width="240" height="30" rx="8" fill="'+(last?IL.paper:IL.soft)+'"'+(last?' stroke="'+IL.ink+'" stroke-width="1.5"':'')+'/>'+
        (last?'<circle cx="56" cy="'+(y+15)+'" r="7" fill="'+IL.y+'" stroke="'+IL.ink+'" stroke-width="1.5"/>':ilCheck(56,y+15))+
        '<text x="72" y="'+(y+19)+'" font-size="10" font-weight="700" fill="'+IL.ink+'">'+r[0]+'</text>'+
        '<text x="268" y="'+(y+19)+'" font-size="9" text-anchor="end" fill="'+IL.muted+'">'+r[1]+'</text>';}).join('')+
      '<rect x="40" y="168" width="240" height="28" rx="10" fill="'+IL.ink+'"/>'+
      '<path d="M56 189c0-6 2.5-10 6.5-10s6.5 4 6.5 10l2 2.5H54z" fill="'+IL.y+'"/>'+
      '<text x="80" y="186" font-size="10" font-weight="700" fill="'+IL.paper+'">'+L.w2+'</text>')],
    [L.t3, L.p3, ilSvg(L.a3,
      '<rect x="104" y="86" width="112" height="58" rx="12" fill="'+IL.ink+'"/>'+
      '<rect x="120" y="100" width="22" height="30" rx="3" fill="'+IL.y+'"/><rect x="146" y="108" width="16" height="22" rx="3" fill="'+IL.paper+'" fill-opacity=".85"/>'+
      '<text x="168" y="112" font-size="9" font-weight="700" fill="'+IL.paper+'">'+L.c3[0].split(' ')[0]+'</text><text x="168" y="125" font-size="9" fill="'+IL.paper+'" fill-opacity=".75">'+L.c3[0].split(' ').slice(1).join(' ')+'</text>'+
      [[22,26],[198,26],[22,160],[198,160]].map((pos,i)=>{const cx=pos[0]+50, cy=pos[1]+22;
        return '<path d="M'+cx+' '+(i<2?cy+22:cy-22)+'L'+(i%2?190:130)+' '+(i<2?86:144)+'" stroke="'+IL.ink+'" stroke-opacity=".3" stroke-width="1.5"/>'+
        '<rect x="'+pos[0]+'" y="'+pos[1]+'" width="100" height="44" rx="10" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="1.5"/>'+
        '<circle cx="'+(pos[0]+20)+'" cy="'+(pos[1]+22)+'" r="9" fill="'+IL.dim+'"/>'+
        '<text x="'+(pos[0]+36)+'" y="'+(pos[1]+19)+'" font-size="9.5" font-weight="700" fill="'+IL.ink+'">'+L.c3[1][i]+'</text>'+ilBar(pos[0]+36,pos[1]+26,50);}).join(''))],
    [L.t4, L.p4, ilSvg(L.a4,
      ilCard(26,22,268,186,L.c4[0])+
      [70,64,72,60,48,38,26].map((h,i)=>{const x=46+i*26;return '<rect x="'+x+'" y="'+(140-h)+'" width="16" height="'+h+'" rx="3" fill="'+(i>3?IL.ink:IL.dim)+'"/>';}).join('')+
      '<line x1="40" y1="141" x2="230" y2="141" stroke="'+IL.ink+'" stroke-opacity=".2"/>'+
      '<path d="M230 66L214 108" stroke="'+IL.ink+'" stroke-width="1.5" stroke-dasharray="3 3"/>'+
      '<rect x="196" y="40" width="86" height="24" rx="12" fill="'+IL.y+'"/><text x="239" y="56" font-size="9" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+L.c4[1]+'</text>'+
      '<rect x="40" y="158" width="240" height="34" rx="10" fill="'+IL.soft+'"/>'+ilCheck(58,175)+
      '<text x="74" y="179" font-size="10" font-weight="700" fill="'+IL.ink+'">'+L.c4[2]+'</text>')]
  ];
}
const ART_WA_ALTS = [['es','cuanto-cuesta-automatizar-whatsapp.html'],['ca','cuanto-cuesta-automatizar-whatsapp-ca.html'],['en','cuanto-cuesta-automatizar-whatsapp-en.html']];
const ART_CRM_ALTS = [['es','crm-empresas-industriales.html'],['ca','crm-empresas-industriales-ca.html'],['en','crm-empresas-industriales-en.html']];
const ARTICLES = [
  { lang:'es', file:'crm-empresas-industriales.html', topic:'el CRM industrial', alts:ART_CRM_ALTS, crumb:'Guías', date:'2026-12-09', updated:'2026-12-16', dateText:'9 de diciembre de 2026 · actualizada el 16 de diciembre de 2026', how:howCrmIndustrial('es'), l_how:'Cómo funciona un CRM industrial bien conectado',
    title:'CRM industrial: cómo elegir el CRM para tu empresa industrial | Polar',
    desc:'Qué debe tener un CRM industrial: conexión con el ERP, ofertas con versiones, cuentas con varios contactos, agentes y avisos de clientes en riesgo. 8 criterios y preguntas para el proveedor.',
    h1:['CRM industrial:','cómo elegir sin equivocarte.'],
    lead:'Una empresa industrial no vende como una tienda online. Ciclos largos, ofertas técnicas, pocos clientes que pesan mucho y un ERP que ya manda. Esta guía explica qué pedirle a un CRM en ese contexto y cómo evitar que acabe abandonado.',
    l_faq:'Preguntas frecuentes', l_related:'Sigue leyendo',
    body:
'<h2>Por qué la venta industrial necesita otro CRM</h2>'+
'<p>La mayoría de CRM se diseñan pensando en embudos rápidos: llega un lead, se le llama, se cierra o se descarta. En una empresa industrial, textil o de distribución el día a día es distinto:</p>'+
'<ul><li><strong>Ciclos largos.</strong> Entre la primera visita y el primer pedido pueden pasar meses, con muestras, homologaciones y varias versiones de la oferta.</li>'+
'<li><strong>Pocas cuentas, mucho peso.</strong> Perder un cliente grande se nota en la cuenta de resultados. Lo importante es detectar a tiempo que un cliente compra menos, no solo captar leads nuevos.</li>'+
'<li><strong>Varias personas por cliente.</strong> Compras, calidad, ingeniería y dirección intervienen en la misma decisión, cada una con sus preguntas.</li>'+
'<li><strong>El ERP ya existe.</strong> Clientes, artículos, tarifas, pedidos y facturas viven en el ERP. Si el CRM no habla con él, el equipo teclea dos veces y deja de usarlo.</li></ul>'+
'<p>Por eso la pregunta no es qué CRM es el mejor, sino qué CRM encaja con tu forma de vender y con los sistemas que ya tienes.</p>'+
'<h2>Antes de mirar programas: dibuja tu proceso comercial</h2>'+
'<p>Antes de pedir una sola demo, escribe en una página cómo vendéis hoy. Basta con responder a cinco preguntas:</p>'+
'<ol><li>¿De dónde llegan los clientes nuevos? Ferias, agentes, web, recomendaciones, licitaciones.</li>'+
'<li>¿Qué pasos hay entre el primer contacto y el pedido? Visita, muestra, oferta, negociación, alta de cliente.</li>'+
'<li>¿Quién hace cada paso? Comerciales propios, agentes externos, oficina técnica, administración.</li>'+
'<li>¿Qué información se pierde hoy? Ofertas sin seguimiento, notas de visita en libretas, correos que solo ve una persona.</li>'+
'<li>¿Qué quiere ver la dirección cada lunes? Cartera de ofertas abiertas, previsión de pedidos, clientes en riesgo.</li></ol>'+
'<p>Con esa página en la mano, cualquier demo se convierte en una comprobación: ¿resuelve esto o no?</p>'+
'<h2>Ocho criterios para elegir un CRM industrial</h2>'+
'<h3>1. Integración con el ERP</h3>'+
'<p>Es el criterio que más proyectos hunde. Comprueba qué datos se sincronizan y en qué sentido: clientes y contactos, artículos y tarifas, pedidos, facturas, riesgo o crédito disponible. Pregunta si existe un conector para tu ERP (Sage, a3, Business Central, SAP Business One, Ekon…) o si habrá que desarrollarlo, y quién lo mantendrá cuando cambie una versión.</p>'+
'<h3>2. Ofertas y presupuestos</h3>'+
'<p>En industria la oferta es el centro de la venta. El CRM debe guardar las versiones, las tarifas especiales por cliente y la fecha de validez, y avisar cuando una oferta lleva días sin respuesta. Si las ofertas se siguen haciendo en Excel fuera del CRM, nadie sabrá qué hay abierto.</p>'+
'<h3>3. Cuentas con varios contactos y centros</h3>'+
'<p>Un mismo cliente puede tener varias plantas, varios compradores y una central que negocia. El CRM debe agrupar todo eso en una cuenta, con el historial de visitas, llamadas, correos y pedidos en una sola vista.</p>'+
'<h3>4. Uso en movilidad</h3>'+
'<p>Los comerciales registran la visita en el coche o en el stand de la feria, o no la registran. Prueba la aplicación móvil con un comercial real antes de decidir: si apuntar una visita le cuesta más de un minuto, no lo hará.</p>'+
'<h3>5. Agentes y distribuidores</h3>'+
'<p>Si vendes a través de agentes externos, necesitas permisos por zona o por cartera: que cada agente vea sus clientes y sus ofertas, y que tú veas lo que hace cada uno.</p>'+
'<h3>6. Postventa e incidencias</h3>'+
'<p>Reclamaciones de calidad, devoluciones y entregas fuera de plazo afectan a la siguiente venta. Tenerlas en el mismo CRM permite al comercial llegar a la visita sabiendo qué ha pasado.</p>'+
'<h3>7. Informes que respondan a preguntas reales</h3>'+
'<p>Más allá del embudo, pide tres informes: ofertas abiertas por comercial y antigüedad, previsión de pedidos del trimestre y clientes cuya frecuencia de compra ha caído. Este último cruza datos del ERP y suele ser el que más dinero salva.</p>'+
'<h3>8. Coste total, no solo licencias</h3>'+
'<p>El precio por usuario es la parte pequeña. Suma la implantación, la integración con el ERP, la migración de datos, la formación y el mantenimiento del conector. Compara opciones por coste total a tres años.</p>'+
'<h2>Tres caminos posibles</h2>'+
'<ul><li><strong>El módulo CRM de tu ERP.</strong> No hay integración que mantener porque los datos ya están ahí. A cambio, suele ser menos cómodo para el comercial y más pobre en automatización y en móvil.</li>'+
'<li><strong>Un CRM generalista</strong> (HubSpot, Salesforce, Pipedrive, Zoho y similares). Buena experiencia de uso, aplicaciones móviles cuidadas y muchas integraciones. Exige conectar bien el ERP y adaptar el embudo a la venta industrial.</li>'+
'<li><strong>Un CRM vertical</strong> pensado para un sector concreto. Puede traer de serie lo que necesitas, pero comprueba su conexión con tu ERP y la solidez del proveedor a largo plazo.</li></ul>'+
'<p>No hay una respuesta única. Una empresa con un ERP moderno y pocos comerciales puede quedarse con el módulo del ERP; una con agentes, ferias y captación digital suele necesitar un CRM generalista bien conectado.</p>'+
'<h2>Errores que hacen que el CRM acabe abandonado</h2>'+
'<ul><li>Elegir por la demo más vistosa en lugar de por el proceso que dibujaste.</li>'+
'<li>Migrar años de Excel sin limpiar: duplicados y contactos que ya no existen hacen desconfiar del sistema desde el primer día.</li>'+
'<li>No decidir quién registra qué. Si no está claro, nadie lo hace.</li>'+
'<li>Dejar la integración con el ERP para una segunda fase que nunca llega.</li>'+
'<li>Pedir al comercial que rellene veinte campos. Empieza con los mínimos y añade solo lo que alguien vaya a usar.</li></ul>'+
'<h2>Preguntas para hacer a cualquier proveedor</h2>'+
'<ol><li>¿Qué datos se sincronizan con mi ERP, en qué sentido y cada cuánto?</li>'+
'<li>¿Cómo se gestionan las versiones de una oferta y las tarifas especiales por cliente?</li>'+
'<li>¿Puede un agente externo ver solo su cartera?</li>'+
'<li>¿Qué pasa con mis datos si dejo de usar el CRM? ¿Puedo exportarlos completos?</li>'+
'<li>¿Cuál es el coste total a tres años con implantación, integración y formación incluidas?</li>'+
'<li>¿Puedo hablar con una empresa industrial que ya lo use?</li></ol>'+
'<h2>Cómo lo hacemos en Polar</h2>'+
'<p>Empezamos por el proceso comercial y por el ERP, no por el programa. Con eso proponemos la opción que encaja, la configuramos, la conectamos con el ERP, la web y WhatsApp, migramos los datos limpios y formamos al equipo. El objetivo no es tener un programa más, sino que ninguna oferta ni ningún cliente se pierda por falta de seguimiento. Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas. Puedes ver el detalle en <a href="/implantacion-crm.html">implantación de CRM para empresas</a>, y si te preocupa lo que pasa antes del CRM, lee <a href="/por-que-se-pierden-los-leads.html">por qué se pierden los leads que llegan por la web</a>. Si tu empresa está en Mataró o el Maresme, mira también <a href="/consultoria-ia-mataro.html">cómo trabajamos con empresas del Maresme</a>.</p>',
    faq:[['¿Qué es un CRM industrial?','Es un CRM configurado para cómo vende una empresa industrial o de distribución: ciclos largos, ofertas técnicas con varias versiones, clientes con varias plantas y contactos, agentes externos y un ERP que ya tiene clientes, tarifas y pedidos. Puede ser un CRM generalista bien adaptado, el módulo del ERP o un CRM vertical.'],
         ['¿Cuánto tiempo lleva implantar un CRM en una empresa industrial?','Depende sobre todo de la integración con el ERP y del estado de los datos. Lo recomendable es implantarlo por fases: primero cuentas, contactos y ofertas, y después automatizaciones e informes.'],
         ['¿Puedo usar el módulo CRM de mi ERP en lugar de un CRM aparte?','Sí, y a veces es la mejor opción. Conviene probarlo con los comerciales, sobre todo en el móvil, y comprobar si cubre ofertas, agentes y postventa.'],
         ['¿Qué pasa con los datos que tenemos en Excel?','Se pueden migrar, pero antes hay que limpiarlos: eliminar duplicados, unificar nombres de empresa y descartar contactos que ya no existen.']]
  },
  { lang:'ca', file:'crm-empresas-industriales-ca.html', topic:'el CRM industrial', alts:ART_CRM_ALTS, crumb:'Guies', date:'2026-12-09', updated:'2026-12-16', dateText:'9 de desembre de 2026 · actualitzada el 16 de desembre de 2026', how:howCrmIndustrial('ca'), l_how:'Com funciona un CRM industrial ben connectat',
    title:'CRM industrial: com triar el CRM per a la teva empresa industrial | Polar',
    desc:'Què ha de tenir un CRM industrial: connexió amb l’ERP, ofertes amb versions, comptes amb diversos contactes, agents i avisos de clients en risc. 8 criteris i preguntes per al proveïdor.',
    h1:['CRM industrial:','com triar sense equivocar-se.'],
    lead:'Una empresa industrial no ven com una botiga en línia. Cicles llargs, ofertes tècniques, pocs clients que pesen molt i un ERP que ja mana. Aquesta guia explica què demanar a un CRM en aquest context i com evitar que acabi abandonat.',
    l_faq:'Preguntes freqüents', l_related:'Continua llegint',
    body:
'<h2>Per què la venda industrial necessita un altre CRM</h2>'+
'<p>La majoria de CRM estan pensats per a embuts ràpids: arriba un lead, se’l truca, es tanca o es descarta. En una empresa industrial, tèxtil o de distribució el dia a dia és diferent:</p>'+
'<ul><li><strong>Cicles llargs.</strong> Entre la primera visita i la primera comanda poden passar mesos, amb mostres, homologacions i diverses versions de l’oferta.</li>'+
'<li><strong>Pocs comptes, molt de pes.</strong> Perdre un client gran es nota al compte de resultats. L’important és detectar a temps que un client compra menys, no només captar leads nous.</li>'+
'<li><strong>Diverses persones per client.</strong> Compres, qualitat, enginyeria i direcció intervenen en la mateixa decisió, cadascuna amb les seves preguntes.</li>'+
'<li><strong>L’ERP ja existeix.</strong> Clients, articles, tarifes, comandes i factures viuen a l’ERP. Si el CRM no hi parla, l’equip tecleja dues vegades i el deixa de fer servir.</li></ul>'+
'<p>Per això la pregunta no és quin CRM és el millor, sinó quin CRM encaixa amb la vostra manera de vendre i amb els sistemes que ja teniu.</p>'+
'<h2>Abans de mirar programes: dibuixa el procés comercial</h2>'+
'<p>Abans de demanar cap demo, escriu en una pàgina com veneu avui. N’hi ha prou de respondre cinc preguntes:</p>'+
'<ol><li>D’on arriben els clients nous? Fires, agents, web, recomanacions, licitacions.</li>'+
'<li>Quins passos hi ha entre el primer contacte i la comanda? Visita, mostra, oferta, negociació, alta de client.</li>'+
'<li>Qui fa cada pas? Comercials propis, agents externs, oficina tècnica, administració.</li>'+
'<li>Quina informació es perd avui? Ofertes sense seguiment, notes de visita en llibretes, correus que només veu una persona.</li>'+
'<li>Què vol veure la direcció cada dilluns? Cartera d’ofertes obertes, previsió de comandes, clients en risc.</li></ol>'+
'<p>Amb aquesta pàgina a la mà, qualsevol demo es converteix en una comprovació: resol això o no?</p>'+
'<h2>Vuit criteris per triar un CRM industrial</h2>'+
'<h3>1. Integració amb l’ERP</h3>'+
'<p>És el criteri que enfonsa més projectes. Comprova quines dades se sincronitzen i en quin sentit: clients i contactes, articles i tarifes, comandes, factures, risc o crèdit disponible. Pregunta si hi ha un connector per al vostre ERP (Sage, a3, Business Central, SAP Business One, Ekon…) o si caldrà desenvolupar-lo, i qui el mantindrà quan canviï una versió.</p>'+
'<h3>2. Ofertes i pressupostos</h3>'+
'<p>A la indústria l’oferta és el centre de la venda. El CRM ha de guardar les versions, les tarifes especials per client i la data de validesa, i avisar quan una oferta fa dies que no té resposta. Si les ofertes es continuen fent en Excel fora del CRM, ningú sabrà què hi ha obert.</p>'+
'<h3>3. Comptes amb diversos contactes i centres</h3>'+
'<p>Un mateix client pot tenir diverses plantes, diversos compradors i una central que negocia. El CRM ho ha d’agrupar tot en un compte, amb l’historial de visites, trucades, correus i comandes en una sola vista.</p>'+
'<h3>4. Ús en mobilitat</h3>'+
'<p>Els comercials registren la visita al cotxe o a l’estand de la fira, o no la registren. Prova l’aplicació mòbil amb un comercial real abans de decidir: si apuntar una visita li costa més d’un minut, no ho farà.</p>'+
'<h3>5. Agents i distribuïdors</h3>'+
'<p>Si veneu a través d’agents externs, necessiteu permisos per zona o per cartera: que cada agent vegi els seus clients i les seves ofertes, i que vosaltres vegeu què fa cadascun.</p>'+
'<h3>6. Postvenda i incidències</h3>'+
'<p>Reclamacions de qualitat, devolucions i lliuraments fora de termini afecten la venda següent. Tenir-les al mateix CRM permet al comercial arribar a la visita sabent què ha passat.</p>'+
'<h3>7. Informes que responguin preguntes reals</h3>'+
'<p>Més enllà de l’embut, demana tres informes: ofertes obertes per comercial i antiguitat, previsió de comandes del trimestre i clients que han reduït la freqüència de compra. Aquest últim creua dades de l’ERP i sol ser el que salva més diners.</p>'+
'<h3>8. Cost total, no només llicències</h3>'+
'<p>El preu per usuari és la part petita. Suma-hi la implantació, la integració amb l’ERP, la migració de dades, la formació i el manteniment del connector. Compara les opcions pel cost total a tres anys.</p>'+
'<h2>Tres camins possibles</h2>'+
'<ul><li><strong>El mòdul CRM del vostre ERP.</strong> No hi ha integració per mantenir perquè les dades ja hi són. A canvi, sol ser menys còmode per al comercial i més pobre en automatització i en mòbil.</li>'+
'<li><strong>Un CRM generalista</strong> (HubSpot, Salesforce, Pipedrive, Zoho i similars). Bona experiència d’ús, aplicacions mòbils cuidades i moltes integracions. Exigeix connectar bé l’ERP i adaptar l’embut a la venda industrial.</li>'+
'<li><strong>Un CRM vertical</strong> pensat per a un sector concret. Pot portar de sèrie el que necessiteu, però comproveu la connexió amb el vostre ERP i la solidesa del proveïdor a llarg termini.</li></ul>'+
'<p>No hi ha una resposta única. Una empresa amb un ERP modern i pocs comercials es pot quedar amb el mòdul de l’ERP; una amb agents, fires i captació digital sol necessitar un CRM generalista ben connectat.</p>'+
'<h2>Errors que fan que el CRM acabi abandonat</h2>'+
'<ul><li>Triar per la demo més vistosa en lloc del procés que has dibuixat.</li>'+
'<li>Migrar anys d’Excel sense netejar: duplicats i contactes que ja no existeixen fan desconfiar del sistema des del primer dia.</li>'+
'<li>No decidir qui registra què. Si no està clar, ningú ho fa.</li>'+
'<li>Deixar la integració amb l’ERP per a una segona fase que no arriba mai.</li>'+
'<li>Demanar al comercial que ompli vint camps. Comença pels mínims i afegeix només el que algú farà servir.</li></ul>'+
'<h2>Preguntes per fer a qualsevol proveïdor</h2>'+
'<ol><li>Quines dades se sincronitzen amb el meu ERP, en quin sentit i cada quant?</li>'+
'<li>Com es gestionen les versions d’una oferta i les tarifes especials per client?</li>'+
'<li>Un agent extern pot veure només la seva cartera?</li>'+
'<li>Què passa amb les meves dades si deixo de fer servir el CRM? Les puc exportar completes?</li>'+
'<li>Quin és el cost total a tres anys amb implantació, integració i formació incloses?</li>'+
'<li>Puc parlar amb una empresa industrial que ja el faci servir?</li></ol>'+
'<h2>Com ho fem a Polar</h2>'+
'<p>Comencem pel procés comercial i per l’ERP, no pel programa. A partir d’aquí proposem l’opció que encaixa, la configurem, la connectem amb l’ERP, el web i WhatsApp, migrem les dades netes i formem l’equip. L’objectiu no és tenir un programa més, sinó que cap oferta ni cap client es perdi per falta de seguiment. Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes. Pots veure el detall a <a href="/implantacion-crm.html">implantació de CRM per a empreses</a> (en castellà), i si et preocupa el que passa abans del CRM, llegeix <a href="/por-que-se-pierden-los-leads-ca.html">per què es perden els leads que arriben pel web</a>. Si la teva empresa és a Mataró o al Maresme, mira també <a href="/consultoria-ia-mataro-ca.html">com treballem amb empreses del Maresme</a>.</p>',
    faq:[['Què és un CRM industrial?','És un CRM configurat per a com ven una empresa industrial o de distribució: cicles llargs, ofertes tècniques amb diverses versions, clients amb diverses plantes i contactes, agents externs i un ERP que ja té clients, tarifes i comandes. Pot ser un CRM generalista ben adaptat, el mòdul de l’ERP o un CRM vertical.'],
         ['Quant de temps es triga a implantar un CRM en una empresa industrial?','Depèn sobretot de la integració amb l’ERP i de l’estat de les dades. El recomanable és implantar-lo per fases: primer comptes, contactes i ofertes, i després automatitzacions i informes.'],
         ['Puc fer servir el mòdul CRM del meu ERP en lloc d’un CRM a part?','Sí, i de vegades és la millor opció. Convé provar-lo amb els comercials, sobretot al mòbil, i comprovar si cobreix ofertes, agents i postvenda.'],
         ['Què passa amb les dades que tenim en Excel?','Es poden migrar, però abans s’han de netejar: eliminar duplicats, unificar noms d’empresa i descartar contactes que ja no existeixen.']]
  }
  ,
  { lang:'en', file:'crm-empresas-industriales-en.html', topic:'industrial CRM', alts:ART_CRM_ALTS, crumb:'Guides', date:'2026-12-09', updated:'2026-12-16', dateText:'9 December 2026 · updated 16 December 2026', how:howCrmIndustrial('en'), l_how:'How a well-connected industrial CRM works',
    title:'Industrial CRM: how to choose the CRM for your industrial company | Polar',
    desc:'What an industrial CRM needs: ERP connection, quotes with versions, accounts with several contacts, agents and at-risk customer alerts. 8 criteria and questions for the vendor.',
    h1:['Industrial CRM:','how to choose without getting it wrong.'],
    lead:'An industrial company doesn’t sell like an online shop. Long cycles, technical quotes, a few customers that weigh a lot and an ERP that already runs the show. This guide explains what to ask of a CRM in that context and how to keep it from being abandoned.',
    l_faq:'Frequently asked questions', l_related:'Keep reading',
    body:
'<h2>Why industrial sales need a different CRM</h2>'+
'<p>Most CRMs are designed around fast funnels: a lead comes in, gets a call, and is closed or discarded. In an industrial, textile or distribution company, day-to-day reality is different:</p>'+
'<ul><li><strong>Long cycles.</strong> Months can pass between the first visit and the first order, with samples, approvals and several versions of the quote.</li>'+
'<li><strong>Few accounts, a lot of weight.</strong> Losing a large customer shows in the income statement. What matters is spotting in time that a customer is buying less, not just winning new leads.</li>'+
'<li><strong>Several people per customer.</strong> Purchasing, quality, engineering and management all take part in the same decision, each with their own questions.</li>'+
'<li><strong>The ERP already exists.</strong> Customers, items, price lists, orders and invoices live in the ERP. If the CRM doesn’t talk to it, the team types everything twice and stops using it.</li></ul>'+
'<p>So the question is not which CRM is best, but which CRM fits the way you sell and the systems you already have.</p>'+
'<h2>Before looking at software: draw your sales process</h2>'+
'<p>Before asking for a single demo, write down on one page how you sell today. Answering five questions is enough:</p>'+
'<ol><li>Where do new customers come from? Trade fairs, agents, website, referrals, tenders.</li>'+
'<li>What steps lie between first contact and the order? Visit, sample, quote, negotiation, customer set-up.</li>'+
'<li>Who does each step? In-house reps, external agents, the technical office, administration.</li>'+
'<li>What information is lost today? Quotes with no follow-up, visit notes in notebooks, emails only one person sees.</li>'+
'<li>What does management want to see every Monday? Open quotes, order forecast, customers at risk.</li></ol>'+
'<p>With that page in hand, any demo becomes a check: does it solve this or not?</p>'+
'<h2>Eight criteria for choosing an industrial CRM</h2>'+
'<h3>1. ERP integration</h3>'+
'<p>This is the criterion that sinks the most projects. Check which data is synced and in which direction: customers and contacts, items and price lists, orders, invoices, credit risk or available credit. Ask whether a connector exists for your ERP (Sage, a3, Business Central, SAP Business One, Ekon…) or whether it will have to be built, and who will maintain it when a version changes.</p>'+
'<h3>2. Quotes</h3>'+
'<p>In industry the quote is the centre of the sale. The CRM must keep the versions, customer-specific prices and the validity date, and flag when a quote has gone days without a reply. If quotes are still made in Excel outside the CRM, nobody will know what is open.</p>'+
'<h3>3. Accounts with several contacts and sites</h3>'+
'<p>One customer may have several plants, several buyers and a head office that negotiates. The CRM must group all of that under one account, with the history of visits, calls, emails and orders in a single view.</p>'+
'<h3>4. Use on the move</h3>'+
'<p>Sales reps log the visit in the car or at the trade-fair stand, or they don’t log it at all. Try the mobile app with a real rep before deciding: if noting a visit takes more than a minute, they won’t do it.</p>'+
'<h3>5. Agents and distributors</h3>'+
'<p>If you sell through external agents, you need permissions by area or by portfolio: each agent sees their own customers and quotes, and you see what each of them is doing.</p>'+
'<h3>6. After-sales and incidents</h3>'+
'<p>Quality complaints, returns and late deliveries affect the next sale. Having them in the same CRM lets the rep arrive at the visit knowing what has happened.</p>'+
'<h3>7. Reports that answer real questions</h3>'+
'<p>Beyond the funnel, ask for three reports: open quotes by rep and age, the quarter’s order forecast, and customers whose purchase frequency has dropped. The last one cross-checks ERP data and is usually the one that saves the most money.</p>'+
'<h3>8. Total cost, not just licences</h3>'+
'<p>The price per user is the small part. Add implementation, ERP integration, data migration, training and connector maintenance. Compare options by total cost over three years.</p>'+
'<h2>Three possible routes</h2>'+
'<ul><li><strong>Your ERP’s CRM module.</strong> There is no integration to maintain because the data is already there. In exchange, it is usually less comfortable for the rep and weaker on automation and mobile.</li>'+
'<li><strong>A general-purpose CRM</strong> (HubSpot, Salesforce, Pipedrive, Zoho and the like). Good user experience, polished mobile apps and many integrations. It requires connecting the ERP properly and adapting the pipeline to industrial sales.</li>'+
'<li><strong>A vertical CRM</strong> designed for one specific sector. It may come with what you need out of the box, but check its connection to your ERP and the vendor’s long-term solidity.</li></ul>'+
'<p>There is no single answer. A company with a modern ERP and few reps can stay with the ERP module; one with agents, trade fairs and digital acquisition usually needs a well-connected general-purpose CRM.</p>'+
'<h2>Mistakes that get a CRM abandoned</h2>'+
'<ul><li>Choosing by the flashiest demo instead of by the process you drew.</li>'+
'<li>Migrating years of Excel without cleaning: duplicates and contacts that no longer exist breed distrust in the system from day one.</li>'+
'<li>Not deciding who logs what. If it isn’t clear, nobody does it.</li>'+
'<li>Leaving ERP integration for a second phase that never comes.</li>'+
'<li>Asking the rep to fill in twenty fields. Start with the minimum and add only what someone will actually use.</li></ul>'+
'<h2>Questions to ask any vendor</h2>'+
'<ol><li>Which data is synced with my ERP, in which direction and how often?</li>'+
'<li>How are quote versions and customer-specific prices handled?</li>'+
'<li>Can an external agent see only their own portfolio?</li>'+
'<li>What happens to my data if I stop using the CRM? Can I export all of it?</li>'+
'<li>What is the total cost over three years, including implementation, integration and training?</li>'+
'<li>Can I talk to an industrial company that already uses it?</li></ol>'+
'<h2>How we do it at Polar</h2>'+
'<p>We start with the sales process and the ERP, not with the software. From there we propose the option that fits, configure it, connect it to the ERP, the website and WhatsApp, migrate clean data and train the team. The goal is not to have one more program, but to make sure no quote and no customer is lost for lack of follow-up. We scope it as a fixed project, from €5,000, live in 3 to 4 weeks. You can see the detail in <a href="/implantacion-crm-en.html">CRM implementation for businesses</a>, and if what worries you is what happens before the CRM, read <a href="/'+pageFile('G_LEADS','en')+'">why leads that arrive through the website get lost</a>'+(EN_PAGES.G_LEADS?'':' (in Spanish)')+'. If your company is in Mataró or the Maresme, also see <a href="/consultoria-ia-mataro-en.html">how we work with companies in the Maresme</a>.</p>',
    faq:[['What is an industrial CRM?','It is a CRM configured for the way an industrial or distribution company sells: long cycles, technical quotes with several versions, customers with several plants and contacts, external agents and an ERP that already holds customers, price lists and orders. It can be a well-adapted general-purpose CRM, the ERP module or a vertical CRM.'],
         ['How long does it take to implement a CRM in an industrial company?','It depends mostly on the ERP integration and the state of the data. The recommended approach is to implement in phases: first accounts, contacts and quotes, then automations and reports.'],
         ['Can I use my ERP’s CRM module instead of a separate CRM?','Yes, and sometimes it is the best option. It is worth trying it with the sales reps, especially on mobile, and checking whether it covers quotes, agents and after-sales.'],
         ['What about the data we have in Excel?','It can be migrated, but it has to be cleaned first: removing duplicates, unifying company names and discarding contacts that no longer exist.']]
  },
  { lang:'en', file:'cuanto-cuesta-automatizar-whatsapp-en.html', topic:'what WhatsApp automation costs', alts:ART_WA_ALTS, crumb:'Guides', date:'2026-12-11', dateText:'11 December 2026', how:howWaCost('en'), l_how:'What the cost is made of',
    title:'What it costs to automate WhatsApp in a business (2026) | Polar Consulting Group',
    desc:'What you pay when you automate a business WhatsApp: Meta’s per-message rate in Spain, AI usage, platform, set-up and maintenance. With a worked example.',
    h1:['What it costs to automate WhatsApp','in a business.'],
    lead:'Automating WhatsApp has two kinds of cost: what you pay once to set it up and what you pay each month to use it. This guide breaks down both, with Meta’s current rates for Spain and a worked example.',
    l_faq:'Frequently asked questions',
    body:
'<h2>The four items</h2>'+
'<p>When a company asks for a price to automate its WhatsApp, it usually gets a single figure that mixes very different things. It pays to separate them, because each depends on something different:</p>'+
'<ol><li><strong>The messages.</strong> Meta charges for every message the business sends through the official WhatsApp Business API. It depends on the type of message and the volume.</li>'+
'<li><strong>AI usage.</strong> If an AI assistant replies on the company’s behalf, the language model is paid per use. It depends on how many conversations it handles and how long they are.</li>'+
'<li><strong>The platform and the CRM.</strong> The software where conversations and contacts live. It depends on the vendor and the number of users.</li>'+
'<li><strong>Set-up and maintenance.</strong> The work of configuring, connecting, testing and then adjusting. It depends on the scope of the project.</li></ol>'+
'<p>The first three are third-party costs and should be billed at cost, with no hidden mark-up. The fourth is the work of the team that implements it.</p>'+
'<h2>What Meta charges: price per message</h2>'+
'<p>Since July 2025, Meta has charged for every delivered message, according to its category and the recipient’s country. Messages that customers write to the business cost nothing. These are the rates for Spanish numbers in force since 1 October 2026, in euros and excluding VAT:</p>'+
'<ul><li><strong>Marketing</strong> (campaigns, offers, news): €0.0585 per message.</li>'+
'<li><strong>Utility</strong> (confirmations, appointment reminders, order notices): €0.0166 per message.</li>'+
'<li><strong>Authentication</strong> (access codes): €0.0166 per message.</li>'+
'<li><strong>Service</strong> (replies to what the customer asks): the first 1,000 messages a month on each number are free; after that, €0.0166 per message.</li></ul>'+
'<p>Meta revises its rates several times a year: in 2026 it changed them in January, April, July and October. Before budgeting, check them on <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" target="_blank" rel="noopener">Meta’s pricing page</a>.</p>'+
'<h3>The 24-hour window</h3>'+
'<p>Every time a customer writes, a 24-hour window opens in which the business can reply with free-form messages, which count as service. Once those 24 hours have passed, only templates approved by Meta can be sent, and they are charged as marketing, utility or authentication. That is why an assistant that replies straight away not only serves customers better: it also spends less.</p>'+
'<h3>Free messages from ads</h3>'+
'<p>If the customer arrives from a Facebook or Instagram ad with a WhatsApp button, for 7 days every message the business sends them is free, marketing ones included. If you already invest in advertising, it is a way to make following up those contacts cheaper.</p>'+
'<h2>A worked example</h2>'+
'<p>Imagine a company with a single WhatsApp number that in one month sends 2,500 replies to customer enquiries, 800 appointment reminders and a campaign to 2,000 contacts. It is an example to understand the calculation, not any client’s case:</p>'+
'<ul><li>Service replies: 1,000 free and 1,500 × €0.0166 = €24.90.</li>'+
'<li>Reminders (utility): 800 × €0.0166 = €13.28.</li>'+
'<li>Campaign (marketing): 2,000 × €0.0585 = €117.00.</li>'+
'<li><strong>Meta total: €155.18 a month, excluding VAT.</strong></li></ul>'+
'<p>The lesson is clear: serving customers costs little; what weighs on the bill is campaigns. Before sending a campaign to the whole database, it is worth segmenting it.</p>'+
'<h2>AI usage</h2>'+
'<p>The assistant that replies for the business uses a language model that is paid per use, according to the text it reads and writes. Long conversations or ones with documents cost more than quick questions about opening hours. The sensible thing is to set a monthly spending cap, review usage in the first weeks and adjust the assistant’s instructions so it gets to the point.</p>'+
'<p>Since July 2026, Meta has also offered its own AI agent inside WhatsApp, which charges by usage and which Meta itself estimates at around 4 or 5 euro cents per message. It can work for simple cases, but it is worth comparing with an assistant connected to your CRM and your systems.</p>'+
'<h2>The platform and the CRM</h2>'+
'<p>To use the API you need a platform where the team sees conversations, assigns them and closes them. It can be Meta’s API connected directly to your CRM or an intermediary provider. Some providers charge a monthly fee per user and others add a surcharge to each message. Always ask them to separate Meta’s rate from the provider’s margin: it is the way to compare offers.</p>'+
'<p>If conversations also have to end up in a CRM, count its licences too. If you don’t have one yet, read <a href="/crm-empresas-industriales-en.html">how to choose a CRM</a> before deciding.</p>'+
'<h2>Set-up and maintenance</h2>'+
'<p>Set-up includes registering and verifying the number on the API, training the assistant with the company’s information, the reminder and follow-up templates, the connection to the CRM and the calendar, and tests with the team before opening it to customers. Afterwards it needs maintenance: reviewing conversations, adjusting replies, updating information and keeping an eye on Meta’s changes.</p>'+
'<p>At Polar we scope it as a fixed project, from €5,000, live in 3 to 4 weeks, followed by a monthly maintenance fee. Meta messages, AI usage and licences are billed separately, at cost. You can see the detail in <a href="/automatizacion-whatsapp-en.html">WhatsApp automation for businesses</a>.</p>'+
'<h2>What about the free WhatsApp Business app?</h2>'+
'<p>The phone app is free and works for a small team that replies by hand. It does not let you connect an AI assistant or a CRM reliably, and when several people answer the same number you lose track of who replied to what. When enquiries take up hours every week or arrive out of hours, the API pays for itself.</p>'+
'<h2>Five ways to keep the bill from running away</h2>'+
'<ol><li>Reply within the 24 hours, when messages count as service.</li>'+
'<li>Segment campaigns instead of sending them to the whole database.</li>'+
'<li>Make use of the 7 free days for contacts who arrive from ads.</li>'+
'<li>Use utility templates only for notices the customer expects, such as an appointment confirmation.</li>'+
'<li>Review the report of messages by category and the AI usage every month.</li></ol>'+
'<p>If your company is in Mataró or the Maresme, also see <a href="/consultoria-ia-mataro-en.html">how we work with companies in the Maresme</a>.</p>',
    faq:[['How much does the WhatsApp API cost a business per month?','It depends on the number of messages and their type. Replies to customers are cheap (1,000 a month free per number and then €0.0166 each in Spain); marketing campaigns cost €0.0585 per message. On top of that come AI usage and the platform.'],
         ['Are the messages customers send charged too?','No. Meta only charges for the messages the business sends. The ones customers write are free.'],
         ['How long does it take to have WhatsApp automated?','A WhatsApp automation project is live in 3 to 4 weeks: number verification, assistant configuration, CRM connection and tests with the team.']]
  },
  { lang:'es', file:'cuanto-cuesta-automatizar-whatsapp.html', topic:'cuánto cuesta automatizar WhatsApp', alts:ART_WA_ALTS, crumb:'Guías', date:'2026-12-11', dateText:'11 de diciembre de 2026', how:howWaCost('es'), l_how:'De qué se compone el coste',
    title:'Cuánto cuesta automatizar WhatsApp en una empresa (2026) | Polar Consulting Group',
    desc:'Qué se paga al automatizar el WhatsApp de una empresa: tarifa de Meta por mensaje en España, consumo de IA, plataforma, puesta en marcha y mantenimiento. Con un ejemplo de cálculo.',
    h1:['Cuánto cuesta automatizar WhatsApp','en una empresa.'],
    lead:'Automatizar WhatsApp tiene dos tipos de coste: lo que se paga una vez para ponerlo en marcha y lo que se paga cada mes por usarlo. Esta guía desglosa los dos con la tarifa actual de Meta para España y un ejemplo de cálculo.',
    l_faq:'Preguntas frecuentes',
    body:
'<h2>Las cuatro partidas</h2>'+
'<p>Cuando una empresa pide precio para automatizar su WhatsApp suele recibir una cifra única que mezcla cosas muy distintas. Conviene separarlas, porque cada una depende de algo diferente:</p>'+
'<ol><li><strong>Los mensajes.</strong> Meta cobra por cada mensaje que la empresa envía a través de la API oficial de WhatsApp Business. Depende del tipo de mensaje y del volumen.</li>'+
'<li><strong>El consumo de IA.</strong> Si un asistente de IA responde por la empresa, el modelo de lenguaje se paga por uso. Depende de cuántas conversaciones atiende y de lo largas que son.</li>'+
'<li><strong>La plataforma y el CRM.</strong> El software donde viven las conversaciones y los contactos. Depende del proveedor y del número de usuarios.</li>'+
'<li><strong>La puesta en marcha y el mantenimiento.</strong> El trabajo de configurar, conectar, probar y después ajustar. Depende del alcance del proyecto.</li></ol>'+
'<p>Las tres primeras son costes de terceros y deberían facturarse al coste, sin recargo escondido. La cuarta es el trabajo del equipo que lo implanta.</p>'+
'<h2>Lo que cobra Meta: precio por mensaje</h2>'+
'<p>Desde julio de 2025, Meta cobra por cada mensaje entregado, según su categoría y el país del destinatario. Los mensajes que escriben los clientes a la empresa no cuestan nada. Estas son las tarifas para números de España vigentes desde el 1 de octubre de 2026, en euros y sin IVA:</p>'+
'<ul><li><strong>Marketing</strong> (campañas, ofertas, novedades): 0,0585 € por mensaje.</li>'+
'<li><strong>Utilidad</strong> (confirmaciones, recordatorios de cita, avisos de pedido): 0,0166 € por mensaje.</li>'+
'<li><strong>Autenticación</strong> (códigos de acceso): 0,0166 € por mensaje.</li>'+
'<li><strong>Servicio</strong> (respuestas a lo que pregunta el cliente): los primeros 1.000 mensajes al mes de cada número son gratis; a partir de ahí, 0,0166 € por mensaje.</li></ul>'+
'<p>Meta revisa las tarifas varias veces al año: en 2026 las cambió en enero, abril, julio y octubre. Antes de presupuestar, compruébalas en la <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" target="_blank" rel="noopener">página de precios de Meta</a>.</p>'+
'<h3>La ventana de 24 horas</h3>'+
'<p>Cada vez que un cliente escribe, se abre una ventana de 24 horas en la que la empresa puede responder con mensajes libres, que cuentan como servicio. Pasadas esas 24 horas, solo se pueden enviar plantillas aprobadas por Meta, que se cobran como marketing, utilidad o autenticación. Por eso un asistente que responde al momento no solo atiende mejor: también gasta menos.</p>'+
'<h3>Mensajes gratis desde anuncios</h3>'+
'<p>Si el cliente llega desde un anuncio de Facebook o Instagram con botón de WhatsApp, durante 7 días todos los mensajes que le envíe la empresa son gratis, también los de marketing. Si ya inviertes en publicidad, es una forma de abaratar el seguimiento de esos contactos.</p>'+
'<h2>Un ejemplo de cálculo</h2>'+
'<p>Imagina una empresa con un solo número de WhatsApp que en un mes envía 2.500 respuestas a consultas de clientes, 800 recordatorios de cita y una campaña a 2.000 contactos. Es un ejemplo para entender el cálculo, no el caso de ningún cliente:</p>'+
'<ul><li>Respuestas de servicio: 1.000 gratis y 1.500 × 0,0166 € = 24,90 €.</li>'+
'<li>Recordatorios (utilidad): 800 × 0,0166 € = 13,28 €.</li>'+
'<li>Campaña (marketing): 2.000 × 0,0585 € = 117,00 €.</li>'+
'<li><strong>Total de Meta: 155,18 € al mes, sin IVA.</strong></li></ul>'+
'<p>La lección es clara: atender a los clientes cuesta poco; lo que pesa en la factura son las campañas. Antes de enviar una campaña a toda la base de datos, merece la pena segmentarla.</p>'+
'<h2>El consumo de IA</h2>'+
'<p>El asistente que responde por la empresa usa un modelo de lenguaje que se paga por uso, según el texto que lee y escribe. Las conversaciones largas o con documentos cuestan más que las preguntas rápidas sobre horarios. Lo sensato es fijar un límite de gasto mensual, revisar el consumo las primeras semanas y ajustar las instrucciones del asistente para que vaya al grano.</p>'+
'<p>Desde julio de 2026, Meta ofrece además su propio agente de IA dentro de WhatsApp, que cobra por consumo y que la propia Meta estima en unos 4 o 5 céntimos por mensaje. Puede servir para casos sencillos, pero conviene compararlo con un asistente conectado a tu CRM y a tus sistemas.</p>'+
'<h2>La plataforma y el CRM</h2>'+
'<p>Para usar la API hace falta una plataforma donde el equipo vea las conversaciones, las asigne y las cierre. Puede ser la API de Meta conectada directamente a tu CRM o un proveedor intermediario. Algunos proveedores cobran una cuota mensual por usuario y otros añaden un recargo a cada mensaje. Pide siempre que te separen la tarifa de Meta del margen del proveedor: es la forma de comparar ofertas.</p>'+
'<p>Si además las conversaciones tienen que acabar en un CRM, cuenta también sus licencias. Si todavía no tienes uno, lee <a href="/crm-empresas-industriales.html">cómo elegir un CRM</a> antes de decidir.</p>'+
'<h2>La puesta en marcha y el mantenimiento</h2>'+
'<p>La puesta en marcha incluye el alta y la verificación del número en la API, el entrenamiento del asistente con la información de la empresa, las plantillas de recordatorio y seguimiento, la conexión con el CRM y la agenda, y las pruebas con el equipo antes de abrirlo a los clientes. Después hace falta mantenimiento: revisar conversaciones, ajustar respuestas, actualizar la información y vigilar los cambios de Meta.</p>'+
'<p>En Polar lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas, seguido de una cuota mensual de mantenimiento. Los mensajes de Meta, el consumo de IA y las licencias se facturan aparte, al coste. Tienes el detalle en <a href="/automatizacion-whatsapp.html">automatización de WhatsApp para empresas</a>.</p>'+
'<h2>¿Y la aplicación gratuita de WhatsApp Business?</h2>'+
'<p>La aplicación del móvil es gratis y sirve a un equipo pequeño que responde a mano. No permite conectar un asistente de IA ni un CRM de forma fiable, y cuando varias personas atienden el mismo número se pierde el control de quién ha respondido qué. Cuando las consultas ocupan horas cada semana o llegan fuera de horario, la API sale a cuenta.</p>'+
'<h2>Cinco formas de que la factura no se dispare</h2>'+
'<ol><li>Responder dentro de las 24 horas, cuando los mensajes cuentan como servicio.</li>'+
'<li>Segmentar las campañas en lugar de enviarlas a toda la base de datos.</li>'+
'<li>Aprovechar los 7 días gratis de los contactos que llegan desde anuncios.</li>'+
'<li>Usar plantillas de utilidad solo para avisos que el cliente espera, como la confirmación de una cita.</li>'+
'<li>Revisar cada mes el informe de mensajes por categoría y el consumo de IA.</li></ol>'+
'<p>Si tu empresa está en Mataró o el Maresme, mira también <a href="/consultoria-ia-mataro.html">cómo trabajamos con empresas del Maresme</a>.</p>',
    faq:[['¿Cuánto cuesta al mes la API de WhatsApp para una empresa?','Depende del número de mensajes y de su tipo. Las respuestas a clientes son baratas (1.000 al mes gratis por número y después 0,0166 € cada una en España); las campañas de marketing cuestan 0,0585 € por mensaje. A eso se suman el consumo de IA y la plataforma.'],
         ['¿Los mensajes que envían los clientes también se pagan?','No. Meta solo cobra los mensajes que envía la empresa. Los que escriben los clientes son gratis.'],
         ['¿Cuánto se tarda en tener el WhatsApp automatizado?','Un proyecto de automatización de WhatsApp está en marcha en 3 o 4 semanas: verificación del número, configuración del asistente, conexión con el CRM y pruebas con el equipo.']]
  },
  { lang:'ca', file:'cuanto-cuesta-automatizar-whatsapp-ca.html', topic:'quant costa automatitzar WhatsApp', alts:ART_WA_ALTS, crumb:'Guies', date:'2026-12-11', dateText:'11 de desembre de 2026', how:howWaCost('ca'), l_how:'De què es compon el cost',
    title:'Quant costa automatitzar WhatsApp en una empresa (2026) | Polar Consulting Group',
    desc:'Què es paga en automatitzar el WhatsApp d’una empresa: tarifa de Meta per missatge a Espanya, consum d’IA, plataforma, posada en marxa i manteniment. Amb un exemple de càlcul.',
    h1:['Quant costa automatitzar WhatsApp','en una empresa.'],
    lead:'Automatitzar WhatsApp té dos tipus de cost: el que es paga una vegada per posar-lo en marxa i el que es paga cada mes per fer-lo servir. Aquesta guia desglossa tots dos amb la tarifa actual de Meta per a Espanya i un exemple de càlcul.',
    l_faq:'Preguntes freqüents',
    body:
'<h2>Les quatre partides</h2>'+
'<p>Quan una empresa demana preu per automatitzar el WhatsApp sol rebre una xifra única que barreja coses molt diferents. Convé separar-les, perquè cadascuna depèn d’una cosa diferent:</p>'+
'<ol><li><strong>Els missatges.</strong> Meta cobra per cada missatge que l’empresa envia a través de l’API oficial de WhatsApp Business. Depèn del tipus de missatge i del volum.</li>'+
'<li><strong>El consum d’IA.</strong> Si un assistent d’IA respon per l’empresa, el model de llenguatge es paga per ús. Depèn de quantes converses atén i de com són de llargues.</li>'+
'<li><strong>La plataforma i el CRM.</strong> El programari on viuen les converses i els contactes. Depèn del proveïdor i del nombre d’usuaris.</li>'+
'<li><strong>La posada en marxa i el manteniment.</strong> La feina de configurar, connectar, provar i després ajustar. Depèn de l’abast del projecte.</li></ol>'+
'<p>Les tres primeres són costos de tercers i s’haurien de facturar al cost, sense recàrrec amagat. La quarta és la feina de l’equip que ho implanta.</p>'+
'<h2>El que cobra Meta: preu per missatge</h2>'+
'<p>Des del juliol de 2025, Meta cobra per cada missatge lliurat, segons la categoria i el país del destinatari. Els missatges que escriuen els clients a l’empresa no costen res. Aquestes són les tarifes per a números d’Espanya vigents des de l’1 d’octubre de 2026, en euros i sense IVA:</p>'+
'<ul><li><strong>Màrqueting</strong> (campanyes, ofertes, novetats): 0,0585 € per missatge.</li>'+
'<li><strong>Utilitat</strong> (confirmacions, recordatoris de cita, avisos de comanda): 0,0166 € per missatge.</li>'+
'<li><strong>Autenticació</strong> (codis d’accés): 0,0166 € per missatge.</li>'+
'<li><strong>Servei</strong> (respostes al que pregunta el client): els primers 1.000 missatges al mes de cada número són gratis; a partir d’aquí, 0,0166 € per missatge.</li></ul>'+
'<p>Meta revisa les tarifes diverses vegades l’any: el 2026 les va canviar al gener, a l’abril, al juliol i a l’octubre. Abans de pressupostar, comprova-les a la <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" target="_blank" rel="noopener">pàgina de preus de Meta</a>.</p>'+
'<h3>La finestra de 24 hores</h3>'+
'<p>Cada vegada que un client escriu, s’obre una finestra de 24 hores en què l’empresa pot respondre amb missatges lliures, que compten com a servei. Passades aquestes 24 hores, només es poden enviar plantilles aprovades per Meta, que es cobren com a màrqueting, utilitat o autenticació. Per això un assistent que respon al moment no només atén millor: també gasta menys.</p>'+
'<h3>Missatges gratis des d’anuncis</h3>'+
'<p>Si el client arriba des d’un anunci de Facebook o Instagram amb botó de WhatsApp, durant 7 dies tots els missatges que li enviï l’empresa són gratis, també els de màrqueting. Si ja inverteixes en publicitat, és una manera d’abaratir el seguiment d’aquests contactes.</p>'+
'<h2>Un exemple de càlcul</h2>'+
'<p>Imagina una empresa amb un sol número de WhatsApp que en un mes envia 2.500 respostes a consultes de clients, 800 recordatoris de cita i una campanya a 2.000 contactes. És un exemple per entendre el càlcul, no el cas de cap client:</p>'+
'<ul><li>Respostes de servei: 1.000 gratis i 1.500 × 0,0166 € = 24,90 €.</li>'+
'<li>Recordatoris (utilitat): 800 × 0,0166 € = 13,28 €.</li>'+
'<li>Campanya (màrqueting): 2.000 × 0,0585 € = 117,00 €.</li>'+
'<li><strong>Total de Meta: 155,18 € al mes, sense IVA.</strong></li></ul>'+
'<p>La lliçó és clara: atendre els clients costa poc; el que pesa a la factura són les campanyes. Abans d’enviar una campanya a tota la base de dades, val la pena segmentar-la.</p>'+
'<h2>El consum d’IA</h2>'+
'<p>L’assistent que respon per l’empresa fa servir un model de llenguatge que es paga per ús, segons el text que llegeix i escriu. Les converses llargues o amb documents costen més que les preguntes ràpides sobre horaris. El més assenyat és fixar un límit de despesa mensual, revisar el consum les primeres setmanes i ajustar les instruccions de l’assistent perquè vagi al gra.</p>'+
'<p>Des del juliol de 2026, Meta ofereix a més el seu propi agent d’IA dins de WhatsApp, que cobra per consum i que la mateixa Meta estima en uns 4 o 5 cèntims per missatge. Pot servir per a casos senzills, però convé comparar-lo amb un assistent connectat al teu CRM i als teus sistemes.</p>'+
'<h2>La plataforma i el CRM</h2>'+
'<p>Per fer servir l’API cal una plataforma on l’equip vegi les converses, les assigni i les tanqui. Pot ser l’API de Meta connectada directament al teu CRM o un proveïdor intermediari. Alguns proveïdors cobren una quota mensual per usuari i d’altres afegeixen un recàrrec a cada missatge. Demana sempre que et separin la tarifa de Meta del marge del proveïdor: és la manera de comparar ofertes.</p>'+
'<p>Si, a més, les converses han d’acabar en un CRM, compta-hi també les llicències. Si encara no en tens cap, llegeix <a href="/crm-empresas-industriales-ca.html">com triar un CRM</a> abans de decidir.</p>'+
'<h2>La posada en marxa i el manteniment</h2>'+
'<p>La posada en marxa inclou l’alta i la verificació del número a l’API, l’entrenament de l’assistent amb la informació de l’empresa, les plantilles de recordatori i seguiment, la connexió amb el CRM i l’agenda, i les proves amb l’equip abans d’obrir-lo als clients. Després cal manteniment: revisar converses, ajustar respostes, actualitzar la informació i vigilar els canvis de Meta.</p>'+
'<p>A Polar ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes, seguit d’una quota mensual de manteniment. Els missatges de Meta, el consum d’IA i les llicències es facturen a part, al cost. Tens el detall a <a href="/automatizacion-whatsapp.html">automatització de WhatsApp per a empreses</a> (en castellà).</p>'+
'<h2>I l’aplicació gratuïta de WhatsApp Business?</h2>'+
'<p>L’aplicació del mòbil és gratis i serveix a un equip petit que respon a mà. No permet connectar un assistent d’IA ni un CRM de manera fiable, i quan diverses persones atenen el mateix número es perd el control de qui ha respost què. Quan les consultes ocupen hores cada setmana o arriben fora d’horari, l’API surt a compte.</p>'+
'<h2>Cinc maneres que la factura no es dispari</h2>'+
'<ol><li>Respondre dins de les 24 hores, quan els missatges compten com a servei.</li>'+
'<li>Segmentar les campanyes en lloc d’enviar-les a tota la base de dades.</li>'+
'<li>Aprofitar els 7 dies gratis dels contactes que arriben des d’anuncis.</li>'+
'<li>Fer servir plantilles d’utilitat només per a avisos que el client espera, com la confirmació d’una cita.</li>'+
'<li>Revisar cada mes l’informe de missatges per categoria i el consum d’IA.</li></ol>'+
'<p>Si la teva empresa és a Mataró o al Maresme, mira també <a href="/consultoria-ia-mataro-ca.html">com treballem amb empreses del Maresme</a>.</p>',
    faq:[['Quant costa al mes l’API de WhatsApp per a una empresa?','Depèn del nombre de missatges i del tipus. Les respostes a clients són barates (1.000 al mes gratis per número i després 0,0166 € cadascuna a Espanya); les campanyes de màrqueting costen 0,0585 € per missatge. A això s’hi sumen el consum d’IA i la plataforma.'],
         ['Els missatges que envien els clients també es paguen?','No. Meta només cobra els missatges que envia l’empresa. Els que escriuen els clients són gratis.'],
         ['Quant es triga a tenir el WhatsApp automatitzat?','Un projecte d’automatització de WhatsApp està en marxa en 3 o 4 setmanes: verificació del número, configuració de l’assistent, connexió amb el CRM i proves amb l’equip.']]
  }
];
// Ilustraciones de la guía «Por qué se pierden los leads que llegan por la web» (es + ca)
function howLeadsLost(lang){
  const ca = lang==='ca';
  const L = ca ? {
    t1:'Resposta al mateix minut', p1:'Cada consulta rep una resposta útil quan arriba, també a la nit i el cap de setmana.',
    c1:'Safata d’entrada', r1:[['Formulari web','divendres 19:42'],['WhatsApp','dissabte 11:05'],['Correu','diumenge 22:18']], ok:'Resposta enviada',
    a1:'Safata amb consultes del formulari, WhatsApp i correu, totes respostes al moment',
    t2:'Cada contacte té responsable', p2:'La consulta arriba a la persona que toca, amb les dades, i ella rep l’avís al moment.',
    c2:['Consulta nova',['Comercial zona','Exportació','Postvenda'],'Avís al moment'],
    a2:'Una consulta nova s’assigna a un comercial, que rep un avís',
    t3:'Seguiment que no depèn de la memòria', p3:'Després del pressupost, el sistema recorda, escriu i crea la tasca. Si el client respon, s’atura.',
    c3:['Pressupost enviat',[['Dia 0','Pressupost enviat'],['Dia 3','Recordatori automàtic'],['Dia 7','Tasca: trucar']],'Si respon, s’atura'],
    a3:'Línia de temps del seguiment: pressupost, recordatori automàtic i trucada',
    t4:'Saber d’on ve cada venda', p4:'Cada contacte guarda el seu origen fins a la venda: saps quin canal paga i quin s’ha de parar.',
    c4:['Origen de cada venda',['Google','Xarxes socials','WhatsApp','Recomanació'],'Mesurat'],
    a4:'Quadre amb l’origen de cada venda per canal'
  } : lang==='en' ? {
    t1:'A reply within the same minute', p1:'Every enquiry gets a useful reply when it arrives, at night and at the weekend too.',
    c1:'Inbox', r1:[['Web form','Friday 19:42'],['WhatsApp','Saturday 11:05'],['Email','Sunday 22:18']], ok:'Reply sent',
    a1:'Inbox with enquiries from the form, WhatsApp and email, all answered straight away',
    t2:'Every contact has an owner', p2:'The enquiry reaches the right person, with the details, and they get the alert straight away.',
    c2:['New enquiry',['Area sales rep','Export','After-sales'],'Instant alert'],
    a2:'A new enquiry is assigned to a sales rep, who receives an alert',
    t3:'Follow-up that doesn’t depend on memory', p3:'After the quote, the system reminds, writes and creates the task. If the customer replies, it stops.',
    c3:['Quote sent',[['Day 0','Quote sent'],['Day 3','Automatic reminder'],['Day 7','Task: call']],'If they reply, it stops'],
    a3:'Follow-up timeline: quote, automatic reminder and call',
    t4:'Knowing where each sale comes from', p4:'Every contact keeps its source through to the sale: you know which channel pays and which to stop.',
    c4:['Source of each sale',['Google','Social media','WhatsApp','Referral'],'Measured'],
    a4:'Table with the source of each sale by channel'
  } : {
    t1:'Respuesta en el mismo minuto', p1:'Cada consulta recibe una respuesta útil cuando llega, también de noche y en fin de semana.',
    c1:'Bandeja de entrada', r1:[['Formulario web','viernes 19:42'],['WhatsApp','sábado 11:05'],['Email','domingo 22:18']], ok:'Respuesta enviada',
    a1:'Bandeja con consultas del formulario, WhatsApp y email, todas respondidas al momento',
    t2:'Cada contacto tiene responsable', p2:'La consulta llega a la persona que toca, con los datos, y ella recibe el aviso al momento.',
    c2:['Consulta nueva',['Comercial zona','Exportación','Posventa'],'Aviso al momento'],
    a2:'Una consulta nueva se asigna a un comercial, que recibe un aviso',
    t3:'Seguimiento que no depende de la memoria', p3:'Tras el presupuesto, el sistema recuerda, escribe y crea la tarea. Si el cliente responde, se para.',
    c3:['Presupuesto enviado',[['Día 0','Presupuesto enviado'],['Día 3','Recordatorio automático'],['Día 7','Tarea: llamar']],'Si responde, se para'],
    a3:'Línea de tiempo del seguimiento: presupuesto, recordatorio automático y llamada',
    t4:'Saber de dónde viene cada venta', p4:'Cada contacto guarda su origen hasta la venta: sabes qué canal paga y cuál hay que parar.',
    c4:['Origen de cada venta',['Google','Redes sociales','WhatsApp','Recomendación'],'Medido'],
    a4:'Cuadro con el origen de cada venta por canal'
  };
  return [
    [L.t1, L.p1, ilSvg(L.a1,
      ilCard(26,22,268,186,L.c1)+
      L.r1.map((r,i)=>{const y=58+i*46;return '<rect x="40" y="'+y+'" width="240" height="36" rx="8" fill="'+IL.soft+'"/>'+
        '<text x="52" y="'+(y+15)+'" font-size="10" font-weight="700" fill="'+IL.ink+'">'+r[0]+'</text>'+
        '<text x="52" y="'+(y+28)+'" font-size="9" fill="'+IL.muted+'">'+r[1]+'</text>'+
        ilCheck(164,y+18)+'<text x="176" y="'+(y+21)+'" font-size="9" font-weight="700" fill="'+IL.ink+'">'+L.ok+'</text>';}).join(''))],
    [L.t2, L.p2, ilSvg(L.a2,
      '<rect x="26" y="74" width="104" height="82" rx="12" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="2"/>'+
      '<text x="40" y="98" font-size="10" font-weight="700" fill="'+IL.ink+'">'+L.c2[0]+'</text>'+ilBar(40,110,74)+ilBar(40,124,56)+ilBar(40,138,66)+
      L.c2[1].map((x,i)=>{const y=32+i*70, on=i===0;return '<path d="M130 115 C150 115 150 '+(y+17)+' 170 '+(y+17)+'" stroke="'+(on?IL.ink:IL.dim)+'" stroke-width="'+(on?2:1.5)+'" fill="none"'+(on?'':' stroke-dasharray="4 4"')+'/>'+
        '<rect x="170" y="'+y+'" width="124" height="34" rx="10" fill="'+(on?IL.ink:IL.paper)+'"'+(on?'':' stroke="'+IL.ink+'" stroke-opacity=".25"')+'/>'+
        '<circle cx="188" cy="'+(y+17)+'" r="7" fill="'+(on?IL.y:IL.dim)+'"/>'+
        '<text x="202" y="'+(y+21)+'" font-size="10" font-weight="700" fill="'+(on?IL.paper:IL.muted)+'">'+x+'</text>';}).join('')+
      ilPill(170,74,124,L.c2[2],IL.y,IL.ink))],
    [L.t3, L.p3, ilSvg(L.a3,
      ilCard(26,22,268,186,L.c3[0])+
      '<path d="M54 64v100" stroke="'+IL.ink+'" stroke-opacity=".2" stroke-width="2"/>'+
      L.c3[1].map((r,i)=>{const y=64+i*44, last=i===2;return (last?'<circle cx="54" cy="'+y+'" r="8" fill="'+IL.y+'" stroke="'+IL.ink+'" stroke-width="1.5"/>':ilCheck(54,y))+
        '<text x="72" y="'+(y-2)+'" font-size="9" fill="'+IL.muted+'">'+r[0]+'</text>'+
        '<text x="72" y="'+(y+11)+'" font-size="11" font-weight="700" fill="'+IL.ink+'">'+r[1]+'</text>';}).join('')+
      '<rect x="72" y="178" width="140" height="20" rx="10" fill="'+IL.soft+'"/><text x="142" y="192" font-size="9" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+L.c3[2]+'</text>')],
    [L.t4, L.p4, ilSvg(L.a4,
      ilCard(26,22,268,186,L.c4[0])+
      L.c4[1].map((x,i)=>{const y=60+i*36;return '<text x="42" y="'+(y+10)+'" font-size="10" font-weight="600" fill="'+IL.ink+'">'+x+'</text>'+
        ilBar(42,y+16,[150,110,130,80][i],i===0?IL.ink:IL.dim);}).join('')+
      ilPill(214,34,64,L.c4[2],IL.y,IL.ink))]
  ];
}
const ART_LEADS_ALTS = [['es','por-que-se-pierden-los-leads.html'],['ca','por-que-se-pierden-los-leads-ca.html'],['en','por-que-se-pierden-los-leads-en.html']];
const ARTICLE_LEADS = [
  { lang:'es', file:'por-que-se-pierden-los-leads.html', topic:'los leads que se pierden en la web', alts:ART_LEADS_ALTS, crumb:'Guías', date:'2026-12-14', dateText:'14 de diciembre de 2026', how:howLeadsLost('es'), l_how:'Cómo evitarlo, en cuatro pasos',
    title:'Por qué se pierden los leads que llegan por la web (y cómo evitarlo) | Polar Consulting Group',
    desc:'Los cinco sitios donde una empresa pierde los contactos que ya le han escrito: el buzón compartido, la respuesta tardía, el formulario, el presupuesto sin seguimiento y la falta de medición. Y cómo arreglarlo.',
    h1:['Por qué se pierden los leads','que llegan por la web.'],
    lead:'Muchas empresas creen que necesitan más contactos cuando el problema está en los que ya tienen. Esta guía explica dónde se pierde un cliente que ya ha escrito, cómo comprobarlo en tu empresa en un cuarto de hora y qué cambiar para que no vuelva a pasar.',
    l_faq:'Preguntas frecuentes',
    body:
'<h2>El cliente más barato es el que ya te ha escrito</h2>'+
'<p>Conseguir que alguien rellene un formulario, escriba al WhatsApp o mande un email cuesta dinero: anuncios, ferias, la web, el trabajo de años en la marca. Cuando ese contacto no recibe respuesta a tiempo, o recibe una y nadie vuelve a escribirle, todo ese esfuerzo se pierde sin hacer ruido. No aparece en ningún informe, porque nadie apunta lo que no se cierra.</p>'+
'<p>Por eso, antes de invertir más en captar, conviene mirar qué pasa con lo que ya entra. Casi siempre hay fugas en los mismos cinco sitios.</p>'+
'<h2>Los cinco sitios donde se pierde un lead</h2>'+
'<h3>1. El buzón que es de todos y de nadie</h3>'+
'<p>El formulario de la web envía un email a info@ o a contacto@, que leen tres o cuatro personas. Cada una piensa que otra lo ha contestado. Los lunes se revisa con calma, el resto de la semana según el trabajo que haya. Cuando por fin alguien responde, no queda registrado quién lo hizo ni qué se dijo.</p>'+
'<h3>2. La respuesta que llega al día siguiente</h3>'+
'<p>Quien busca un proveedor, una residencia, un coche o una reparación no suele preguntar a una sola empresa: pregunta a varias el mismo día y avanza con la primera que le da una respuesta útil. Una consulta que llega un viernes a las siete de la tarde y se contesta el lunes a media mañana compite en desventaja. No hace falta que la respuesta sea el presupuesto final; basta con que sea útil y diga qué pasa a continuación.</p>'+
'<h3>3. El formulario que no dice qué pasará</h3>'+
'<p>“Un asesor contactará contigo lo antes posible” no dice cuándo ni cómo. El cliente no sabe si esperar una llamada, un email o nada, y sigue buscando. Un formulario genérico para todo (clientes, proveedores, currículums, distribuidores) además obliga a alguien a leer cada mensaje, decidir a quién va y reenviarlo a mano.</p>'+
'<h3>4. El presupuesto enviado y olvidado</h3>'+
'<p>Es la fuga más cara, porque llega al final, cuando el cliente ya ha mostrado interés. Se envía el presupuesto y se espera. Si el cliente no responde, el seguimiento depende de que el comercial se acuerde entre todo lo demás. Muchas veces el cliente no ha dicho que no: simplemente se le ha pasado y nadie se lo ha recordado.</p>'+
'<h3>5. Nadie sabe cuántos entraron ni de dónde</h3>'+
'<p>Si preguntas cuántos contactos llegaron por la web el mes pasado, cuántos se convirtieron en cliente y qué canal trajo a cada uno, la respuesta suele ser una estimación. Sin ese dato no se puede saber qué campaña paga y cuál hay que parar, ni detectar a tiempo que se está perdiendo una parte de los contactos.</p>'+
'<h2>Una prueba de quince minutos</h2>'+
'<p>No hace falta una auditoría para saber si tu empresa tiene estas fugas. Prueba esto:</p>'+
'<ol><li>Rellena tu propio formulario de contacto un viernes por la tarde, con otro nombre, y anota cuándo y cómo te responden.</li>'+
'<li>Escribe al WhatsApp de la empresa fuera del horario de oficina y mira qué recibe el cliente.</li>'+
'<li>Pide la lista de presupuestos enviados el último mes sin respuesta y pregunta a quién le tocaba hacer el seguimiento.</li>'+
'<li>Pregunta cuántos contactos entraron por la web ese mes y cuántos son hoy clientes.</li></ol>'+
'<p>Si alguna respuesta es “depende”, “no lo sé” o “eso lo lleva cada uno”, ahí hay clientes que se están yendo.</p>'+
'<h2>Cómo se arregla</h2>'+
'<p>La solución no es contratar a más gente para vigilar el buzón. Es que el sistema haga lo repetitivo y deje a las personas lo que necesita criterio:</p>'+
'<ul><li><strong>Respuesta inmediata en todos los canales.</strong> Formulario, WhatsApp y email reciben al momento una respuesta útil: qué ha recibido la empresa, qué pasa ahora y, si encaja, una propuesta de llamada o de cita. Con un asistente de IA bien entrenado se pueden resolver además las preguntas habituales (horarios, disponibilidad, plazos) sin esperar a nadie.</li>'+
'<li><strong>Un responsable para cada contacto.</strong> Cada consulta se clasifica (cliente nuevo, distribuidor, posventa, exportación) y llega a la persona que toca, que recibe el aviso en el móvil. El resto deja de leer lo que no le corresponde.</li>'+
'<li><strong>Seguimiento automático.</strong> Después de cada presupuesto se programan los recordatorios y la tarea de llamar. Si el cliente responde, la secuencia se para. Nadie tiene que acordarse.</li>'+
'<li><strong>Todo en un CRM, con su origen.</strong> Cada contacto guarda de dónde vino y en qué punto está. Así se sabe cuánto cuesta cada cliente y qué canal funciona.</li></ul>'+
'<h2>Lo que no hace falta</h2>'+
'<p>No hace falta rehacer la web, cambiar de ERP ni implantar un CRM enorme. En la mayoría de empresas basta con conectar lo que ya existe (el formulario, el WhatsApp, el email y, si lo hay, el CRM) y añadir las reglas de respuesta, asignación y seguimiento. Si todavía no tenéis CRM, lee antes <a href="/crm-empresas-industriales.html">cómo elegir un CRM</a>; si la mayoría de consultas os llegan por WhatsApp, mira <a href="/cuanto-cuesta-automatizar-whatsapp.html">cuánto cuesta automatizar WhatsApp</a>.</p>'+
'<h2>Cómo lo hacemos en Polar</h2>'+
'<p>Somos un equipo de marketing, ventas y tecnología que viene de hacer crecer un grupo de clínicas de 3 a más de 50 centros, donde cada consulta sin respuesta era un paciente que se iba a otro sitio. Empezamos por mirar dónde se pierden hoy los contactos de tu empresa y arreglamos primero la fuga más cara. Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas. Tienes el detalle en <a href="/captacion-leads.html">captación de leads</a>, <a href="/automatizacion-whatsapp.html">automatización de WhatsApp</a> e <a href="/implantacion-crm.html">implantación de CRM</a>. Si tu empresa está en Mataró o el Maresme, mira también <a href="/consultoria-ia-mataro.html">cómo trabajamos con empresas del Maresme</a>.</p>',
    faq:[['¿Cuánto tiempo es razonable para responder a un lead de la web?','Lo antes posible y, como mínimo, el mismo día. Si el equipo no puede responder en ese plazo, una respuesta automática útil (qué se ha recibido, qué pasará y cuándo) evita que el cliente siga buscando mientras tanto.'],
         ['¿Una respuesta automática no queda fría?','Depende de lo que diga. “Hemos recibido tu mensaje” no ayuda; una respuesta que resuelve la pregunta habitual o propone una hora para llamar, sí. Lo delicado siempre pasa a una persona.'],
         ['¿Hace falta un CRM para no perder leads?','Para medir y hacer seguimiento de forma fiable, sí, aunque puede ser sencillo. Lo importante es que los contactos entren solos y que las tareas de seguimiento se creen sin que nadie tenga que teclearlas.']]
  },
  { lang:'en', file:'por-que-se-pierden-los-leads-en.html', topic:'leads that get lost on the website', alts:ART_LEADS_ALTS, crumb:'Guides', date:'2026-12-14', dateText:'14 December 2026', how:howLeadsLost('en'), l_how:'How to prevent it, in four steps',
    title:'Why leads that arrive through the website get lost (and how to prevent it) | Polar Consulting Group',
    desc:'The five places where a company loses contacts who have already written in: the shared inbox, the late reply, the form, the quote with no follow-up and the lack of measurement. And how to fix it.',
    h1:['Why leads get lost','when they arrive through the website.'],
    lead:'Many companies think they need more contacts when the problem lies in the ones they already have. This guide explains where a customer who has already written in gets lost, how to check it in your company in a quarter of an hour and what to change so it doesn’t happen again.',
    l_faq:'Frequently asked questions',
    body:
'<h2>The cheapest customer is the one who has already written to you</h2>'+
'<p>Getting someone to fill in a form, message your WhatsApp or send an email costs money: ads, trade fairs, the website, years of work on the brand. When that contact doesn’t get a reply in time, or gets one and nobody writes again, all that effort is lost without a sound. It doesn’t show up in any report, because nobody records what isn’t closed.</p>'+
'<p>So before investing more in acquisition, it is worth looking at what happens to what already comes in. The leaks are almost always in the same five places.</p>'+
'<h2>The five places where a lead gets lost</h2>'+
'<h3>1. The inbox that belongs to everyone and no one</h3>'+
'<p>The website form sends an email to info@ or contact@, which three or four people read. Each one thinks someone else has answered it. On Mondays it gets a careful look; the rest of the week it depends on the workload. When someone finally replies, there is no record of who did it or what was said.</p>'+
'<h3>2. The reply that arrives the next day</h3>'+
'<p>Someone looking for a supplier, a care home, a car or a repair rarely asks just one company: they ask several on the same day and move forward with the first one that gives a useful answer. An enquiry that arrives on a Friday at seven in the evening and is answered mid-morning on Monday competes at a disadvantage. The reply doesn’t have to be the final quote; it is enough for it to be useful and say what happens next.</p>'+
'<h3>3. The form that doesn’t say what will happen</h3>'+
'<p>“An adviser will contact you as soon as possible” says neither when nor how. The customer doesn’t know whether to expect a call, an email or nothing, and keeps looking. A generic form for everything (customers, suppliers, CVs, distributors) also forces someone to read every message, decide who it goes to and forward it by hand.</p>'+
'<h3>4. The quote sent and forgotten</h3>'+
'<p>This is the most expensive leak, because it comes at the end, when the customer has already shown interest. The quote is sent and then everyone waits. If the customer doesn’t reply, follow-up depends on the sales rep remembering amid everything else. Often the customer hasn’t said no: it simply slipped their mind and nobody reminded them.</p>'+
'<h3>5. Nobody knows how many came in or from where</h3>'+
'<p>If you ask how many contacts arrived through the website last month, how many became customers and which channel brought each one, the answer is usually an estimate. Without that figure you can’t know which campaign pays and which to stop, or notice in time that part of the contacts is being lost.</p>'+
'<h2>A fifteen-minute test</h2>'+
'<p>You don’t need an audit to know whether your company has these leaks. Try this:</p>'+
'<ol><li>Fill in your own contact form on a Friday afternoon, under another name, and note when and how you get a reply.</li>'+
'<li>Message the company WhatsApp outside office hours and see what the customer receives.</li>'+
'<li>Ask for the list of quotes sent in the last month with no reply and ask whose job the follow-up was.</li>'+
'<li>Ask how many contacts came in through the website that month and how many are customers today.</li></ol>'+
'<p>If any answer is “it depends”, “I don’t know” or “everyone handles that their own way”, there are customers leaving right there.</p>'+
'<h2>How to fix it</h2>'+
'<p>The solution is not to hire more people to watch the inbox. It is for the system to do the repetitive part and leave people what needs judgement:</p>'+
'<ul><li><strong>An immediate reply on every channel.</strong> Form, WhatsApp and email get a useful reply straight away: what the company has received, what happens now and, if it fits, a proposed call or appointment. A well-trained AI assistant can also resolve the usual questions (opening hours, availability, lead times) without waiting for anyone.</li>'+
'<li><strong>An owner for every contact.</strong> Each enquiry is classified (new customer, distributor, after-sales, export) and reaches the right person, who gets the alert on their phone. Everyone else stops reading what isn’t theirs.</li>'+
'<li><strong>Automatic follow-up.</strong> After every quote, the reminders and the call task are scheduled. If the customer replies, the sequence stops. Nobody has to remember.</li>'+
'<li><strong>Everything in a CRM, with its source.</strong> Each contact keeps where it came from and what stage it is at. That way you know what each customer costs and which channel works.</li></ul>'+
'<h2>What you don’t need</h2>'+
'<p>You don’t need to rebuild the website, change ERP or roll out a huge CRM. In most companies it is enough to connect what already exists (the form, WhatsApp, email and, if there is one, the CRM) and add the rules for reply, assignment and follow-up. If you don’t have a CRM yet, first read <a href="/crm-empresas-industriales-en.html">how to choose a CRM</a>; if most enquiries reach you through WhatsApp, see <a href="/cuanto-cuesta-automatizar-whatsapp-en.html">what it costs to automate WhatsApp</a>.</p>'+
'<h2>How we do it at Polar</h2>'+
'<p>We are a marketing, sales and technology team that comes from growing a clinic group from 3 to more than 50 centres, where every unanswered enquiry was a patient who went somewhere else. We start by looking at where your company’s contacts are being lost today and fix the most expensive leak first. We scope it as a fixed project, from €5,000, live in 3 to 4 weeks. You can see the detail in <a href="/captacion-leads-en.html">lead generation</a>, <a href="/automatizacion-whatsapp-en.html">WhatsApp automation</a> and <a href="/implantacion-crm-en.html">CRM implementation</a>. If your company is in Mataró or the Maresme, also see <a href="/consultoria-ia-mataro-en.html">how we work with companies in the Maresme</a>.</p>',
    faq:[['How long is reasonable to reply to a website lead?','As soon as possible and, at the very least, the same day. If the team can’t reply within that time, a useful automatic reply (what has been received, what will happen and when) keeps the customer from carrying on looking in the meantime.'],
         ['Doesn’t an automatic reply feel cold?','It depends on what it says. “We have received your message” doesn’t help; a reply that answers the usual question or proposes a time for a call does. Anything delicate always goes to a person.'],
         ['Do you need a CRM to stop losing leads?','To measure and follow up reliably, yes, although it can be a simple one. What matters is that contacts come in automatically and that follow-up tasks are created without anyone having to type them.']]
  },
  { lang:'ca', file:'por-que-se-pierden-los-leads-ca.html', topic:'els leads que es perden al web', alts:ART_LEADS_ALTS, crumb:'Guies', date:'2026-12-14', dateText:'14 de desembre de 2026', how:howLeadsLost('ca'), l_how:'Com evitar-ho, en quatre passos',
    title:'Per què es perden els leads que arriben pel web (i com evitar-ho) | Polar Consulting Group',
    desc:'Els cinc llocs on una empresa perd els contactes que ja li han escrit: la bústia compartida, la resposta tardana, el formulari, el pressupost sense seguiment i la manca de mesura. I com arreglar-ho.',
    h1:['Per què es perden els leads','que arriben pel web.'],
    lead:'Moltes empreses creuen que necessiten més contactes quan el problema és als que ja tenen. Aquesta guia explica on es perd un client que ja ha escrit, com comprovar-ho a la teva empresa en un quart d’hora i què canviar perquè no torni a passar.',
    l_faq:'Preguntes freqüents',
    body:
'<h2>El client més barat és el que ja t’ha escrit</h2>'+
'<p>Aconseguir que algú ompli un formulari, escrigui al WhatsApp o enviï un correu costa diners: anuncis, fires, el web, la feina d’anys en la marca. Quan aquest contacte no rep resposta a temps, o en rep una i ningú li torna a escriure, tot aquest esforç es perd sense fer soroll. No apareix en cap informe, perquè ningú apunta el que no es tanca.</p>'+
'<p>Per això, abans d’invertir més a captar, convé mirar què passa amb el que ja entra. Gairebé sempre hi ha fuites als mateixos cinc llocs.</p>'+
'<h2>Els cinc llocs on es perd un lead</h2>'+
'<h3>1. La bústia que és de tothom i de ningú</h3>'+
'<p>El formulari del web envia un correu a info@ o a contacte@, que llegeixen tres o quatre persones. Cadascuna pensa que una altra l’ha contestat. Els dilluns es revisa amb calma, la resta de la setmana segons la feina que hi hagi. Quan finalment algú respon, no queda registrat qui ho ha fet ni què s’ha dit.</p>'+
'<h3>2. La resposta que arriba l’endemà</h3>'+
'<p>Qui busca un proveïdor, una residència, un cotxe o una reparació no sol preguntar a una sola empresa: en pregunta a diverses el mateix dia i avança amb la primera que li dona una resposta útil. Una consulta que arriba un divendres a les set de la tarda i es contesta el dilluns a mig matí competeix en desavantatge. No cal que la resposta sigui el pressupost final; n’hi ha prou que sigui útil i que digui què passa a continuació.</p>'+
'<h3>3. El formulari que no diu què passarà</h3>'+
'<p>“Un assessor es posarà en contacte amb tu tan aviat com sigui possible” no diu quan ni com. El client no sap si ha d’esperar una trucada, un correu o res, i continua buscant. Un formulari genèric per a tot (clients, proveïdors, currículums, distribuïdors) a més obliga algú a llegir cada missatge, decidir a qui va i reenviar-lo a mà.</p>'+
'<h3>4. El pressupost enviat i oblidat</h3>'+
'<p>És la fuita més cara, perquè arriba al final, quan el client ja ha mostrat interès. S’envia el pressupost i s’espera. Si el client no respon, el seguiment depèn que el comercial se’n recordi enmig de tota la resta. Moltes vegades el client no ha dit que no: simplement se li ha passat i ningú li ho ha recordat.</p>'+
'<h3>5. Ningú sap quants n’han entrat ni d’on</h3>'+
'<p>Si preguntes quants contactes van arribar pel web el mes passat, quants s’han convertit en clients i quin canal va portar cadascun, la resposta sol ser una estimació. Sense aquesta dada no es pot saber quina campanya paga i quina s’ha d’aturar, ni detectar a temps que s’està perdent una part dels contactes.</p>'+
'<h2>Una prova de quinze minuts</h2>'+
'<p>No cal una auditoria per saber si la teva empresa té aquestes fuites. Prova això:</p>'+
'<ol><li>Omple el teu propi formulari de contacte un divendres a la tarda, amb un altre nom, i apunta quan i com et responen.</li>'+
'<li>Escriu al WhatsApp de l’empresa fora de l’horari d’oficina i mira què rep el client.</li>'+
'<li>Demana la llista de pressupostos enviats l’últim mes sense resposta i pregunta a qui li tocava fer el seguiment.</li>'+
'<li>Pregunta quants contactes van entrar pel web aquell mes i quants són avui clients.</li></ol>'+
'<p>Si alguna resposta és “depèn”, “no ho sé” o “això ho porta cadascú”, aquí hi ha clients que se’n van.</p>'+
'<h2>Com s’arregla</h2>'+
'<p>La solució no és contractar més gent per vigilar la bústia. És que el sistema faci la feina repetitiva i deixi a les persones el que necessita criteri:</p>'+
'<ul><li><strong>Resposta immediata a tots els canals.</strong> Formulari, WhatsApp i correu reben al moment una resposta útil: què ha rebut l’empresa, què passa ara i, si encaixa, una proposta de trucada o de cita. Amb un assistent d’IA ben entrenat també es poden resoldre les preguntes habituals (horaris, disponibilitat, terminis) sense esperar ningú.</li>'+
'<li><strong>Un responsable per a cada contacte.</strong> Cada consulta es classifica (client nou, distribuïdor, postvenda, exportació) i arriba a la persona que toca, que rep l’avís al mòbil. La resta deixa de llegir el que no li correspon.</li>'+
'<li><strong>Seguiment automàtic.</strong> Després de cada pressupost es programen els recordatoris i la tasca de trucar. Si el client respon, la seqüència s’atura. Ningú no se n’ha de recordar.</li>'+
'<li><strong>Tot en un CRM, amb el seu origen.</strong> Cada contacte guarda d’on va venir i en quin punt és. Així se sap quant costa cada client i quin canal funciona.</li></ul>'+
'<h2>El que no cal</h2>'+
'<p>No cal refer el web, canviar d’ERP ni implantar un CRM enorme. A la majoria d’empreses n’hi ha prou de connectar el que ja existeix (el formulari, el WhatsApp, el correu i, si n’hi ha, el CRM) i afegir-hi les regles de resposta, assignació i seguiment. Si encara no teniu CRM, llegiu abans <a href="/crm-empresas-industriales-ca.html">com triar un CRM</a>; si la majoria de consultes us arriben per WhatsApp, mireu <a href="/cuanto-cuesta-automatizar-whatsapp-ca.html">quant costa automatitzar WhatsApp</a>.</p>'+
'<h2>Com ho fem a Polar</h2>'+
'<p>Som un equip de màrqueting, vendes i tecnologia que ve de fer créixer un grup de clíniques de 3 a més de 50 centres, on cada consulta sense resposta era un pacient que se n’anava a un altre lloc. Comencem per mirar on es perden avui els contactes de la teva empresa i arreglem primer la fuita més cara. Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes. Tens el detall a <a href="/captacion-leads.html">captació de leads</a>, <a href="/automatizacion-whatsapp.html">automatització de WhatsApp</a> i <a href="/implantacion-crm.html">implantació de CRM</a> (en castellà). Si la teva empresa és a Mataró o al Maresme, mira també <a href="/consultoria-ia-mataro-ca.html">com treballem amb empreses del Maresme</a>.</p>',
    faq:[['Quant temps és raonable per respondre un lead del web?','Com més aviat millor i, com a mínim, el mateix dia. Si l’equip no pot respondre en aquest termini, una resposta automàtica útil (què s’ha rebut, què passarà i quan) evita que el client continuï buscant mentrestant.'],
         ['Una resposta automàtica no queda freda?','Depèn del que digui. “Hem rebut el teu missatge” no ajuda; una resposta que resol la pregunta habitual o proposa una hora per trucar, sí. El que és delicat sempre passa a una persona.'],
         ['Cal un CRM per no perdre leads?','Per mesurar i fer el seguiment de manera fiable, sí, encara que pot ser senzill. L’important és que els contactes entrin sols i que les tasques de seguiment es creïn sense que ningú les hagi de teclejar.']]
  }
];
ARTICLES.push(...ARTICLE_LEADS);
// ---------- Guía: leads en concesionarios (es + ca) ----------
function howDealer(lang){
  const ca = lang==='ca';
  const L = ca ? {
    t1:'Resposta encara que l’exposició estigui tancada', p1:'Qui pregunta per un model a migdia o diumenge rep resposta al moment i una proposta de visita.',
    a1:'Un client pregunta per WhatsApp per un model diumenge i rep resposta al moment',
    q:['Teniu el model en','híbrid per provar?'], qt:'diumenge 12:40', r:['Sí, a Mataró. Et va','bé dissabte a les','10:30 o a les 12:00?'], rt:'Resposta · 12:40',
    t2:'Prova reservada i recordada', p2:'La prova queda a l’agenda del centre amb el model i el comercial, i el client rep el recordatori el dia abans.',
    a2:'Prova de conducció reservada dissabte amb recordatori al client',
    c2:'Agenda de proves', days:['Dj','Dv','Ds','Dg'], slot:'10:30', rem:['Recordatori enviat','divendres, 10:30'],
    t3:'Cada lead al comercial que toca', p3:'Web, portals de vehicles d’ocasió i WhatsApp entren al mateix lloc i van al comercial de la marca i del centre.',
    a3:'Leads de la web, dels portals i de WhatsApp assignats al comercial del centre',
    src:['Web de la marca','Portals d’ocasió','WhatsApp'], to:['Comercial','Mataró · nous'], pill:'Avís al moment',
    t4:'Oferta amb seguiment fins a la decisió', p4:'Després de l’oferta i la taxació, el sistema recorda, escriu i crea la trucada. Si el client respon, s’atura.',
    a4:'Línia de temps del seguiment d’una oferta: oferta, missatge i trucada',
    c4:'Oferta enviada', tl:[['Dia 0','Oferta i taxació'],['Dia 2','Missatge amb el dubte resolt'],['Dia 5','Tasca: trucar']], stop:'Si respon, s’atura'
  } : lang==='en' ? {
    t1:'A reply even when the showroom is closed', p1:'Anyone asking about a model at lunchtime or on a Sunday gets a reply straight away and a proposed visit.',
    a1:'A customer asks about a model on WhatsApp on a Sunday and gets a reply straight away',
    q:['Do you have the','hybrid to test drive?'], qt:'Sunday 12:40', r:['Yes, in Mataró. Does','Saturday at 10:30','or 12:00 suit you?'], rt:'Reply · 12:40',
    t2:'Test drive booked and reminded', p2:'The test drive goes into the site’s calendar with the model and the salesperson, and the customer gets the reminder the day before.',
    a2:'Test drive booked for Saturday with a reminder to the customer',
    c2:'Test drive calendar', days:['Th','Fr','Sa','Su'], slot:'10:30', rem:['Reminder sent','Friday, 10:30'],
    t3:'Every lead to the right salesperson', p3:'Website, used-car portals and WhatsApp come into the same place and go to the salesperson for that brand and site.',
    a3:'Leads from the website, the portals and WhatsApp assigned to the site’s salesperson',
    src:['Brand website','Used-car portals','WhatsApp'], to:['Salesperson','Mataró · new cars'], pill:'Instant alert',
    t4:'An offer followed up until the decision', p4:'After the offer and the valuation, the system reminds, writes and creates the call. If the customer replies, it stops.',
    a4:'Follow-up timeline for an offer: offer, message and call',
    c4:'Offer sent', tl:[['Day 0','Offer and valuation'],['Day 2','Message answering the doubt'],['Day 5','Task: call']], stop:'If they reply, it stops'
  } : {
    t1:'Respuesta aunque la exposición esté cerrada', p1:'Quien pregunta por un modelo a mediodía o en domingo recibe respuesta al momento y una propuesta de visita.',
    a1:'Un cliente pregunta por WhatsApp por un modelo en domingo y recibe respuesta al momento',
    q:['¿Tenéis el modelo en','híbrido para probar?'], qt:'domingo 12:40', r:['Sí, en Mataró. ¿Te va','bien el sábado a las','10:30 o a las 12:00?'], rt:'Respuesta · 12:40',
    t2:'Prueba reservada y recordada', p2:'La prueba queda en la agenda del centro con el modelo y el comercial, y el cliente recibe el recordatorio el día antes.',
    a2:'Prueba de conducción reservada el sábado con recordatorio al cliente',
    c2:'Agenda de pruebas', days:['J','V','S','D'], slot:'10:30', rem:['Recordatorio enviado','viernes, 10:30'],
    t3:'Cada lead al comercial que toca', p3:'Web, portales de vehículos de ocasión y WhatsApp entran en el mismo sitio y van al comercial de la marca y del centro.',
    a3:'Leads de la web, de los portales y de WhatsApp asignados al comercial del centro',
    src:['Web de la marca','Portales de ocasión','WhatsApp'], to:['Comercial','Mataró · nuevos'], pill:'Aviso al momento',
    t4:'Oferta con seguimiento hasta la decisión', p4:'Tras la oferta y la tasación, el sistema recuerda, escribe y crea la llamada. Si el cliente responde, se para.',
    a4:'Línea de tiempo del seguimiento de una oferta: oferta, mensaje y llamada',
    c4:'Oferta enviada', tl:[['Día 0','Oferta y tasación'],['Día 2','Mensaje con la duda resuelta'],['Día 5','Tarea: llamar']], stop:'Si responde, se para'
  };
  return [
    [L.t1, L.p1, ilSvg(L.a1, ilPhone(ca?'Client':lang==='en'?'Customer':'Cliente',
      '<rect x="98" y="86" width="118" height="44" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,104,L.q,10,IL.ink,14)+
      '<text x="206" y="142" font-size="8" fill="'+IL.muted+'" text-anchor="end">'+L.qt+'</text>'+
      '<rect x="104" y="150" width="120" height="56" rx="10" fill="'+IL.ink+'"/>'+ilLines(114,167,L.r,10,IL.paper,14)+
      '<circle cx="150" cy="218" r="4" fill="'+IL.y+'"/><text x="158" y="221" font-size="8" fill="'+IL.muted+'">'+L.rt+'</text>'))],
    [L.t2, L.p2, ilSvg(L.a2,
      ilCard(36,22,248,186,L.c2)+
      L.days.map((d,i)=>{const x=54+i*54, on=i===2;return '<rect x="'+x+'" y="62" width="46" height="62" rx="8" fill="'+(on?IL.y:IL.soft)+'"/>'+
        '<text x="'+(x+23)+'" y="82" font-size="11" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+d+'</text>'+
        (on?'<text x="'+(x+23)+'" y="108" font-size="10" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+L.slot+'</text>':'<rect x="'+(x+10)+'" y="102" width="26" height="6" rx="3" fill="'+IL.dim+'"/>');}).join('')+
      '<line x1="54" y1="140" x2="266" y2="140" stroke="'+IL.ink+'" stroke-opacity=".12"/>'+
      '<path d="M62 174c0-9 4-15 10-15s10 6 10 15l3 4H59z" fill="'+IL.ink+'"/><circle cx="72" cy="182" r="3" fill="'+IL.ink+'"/>'+
      ilLines(96,166,L.rem,11,IL.ink,16))],
    [L.t3, L.p3, ilSvg(L.a3,
      L.src.map((s,i)=>{const y=40+i*56;return '<rect x="22" y="'+y+'" width="118" height="38" rx="10" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-width="2"/>'+
        '<text x="36" y="'+(y+23)+'" font-size="10" font-weight="700" fill="'+IL.ink+'">'+s+'</text>'+
        '<path d="M140 '+(y+19)+' C162 '+(y+19)+' 162 115 184 115" stroke="'+IL.ink+'" stroke-width="1.5" fill="none"/>';}).join('')+
      '<rect x="184" y="86" width="116" height="58" rx="12" fill="'+IL.ink+'"/>'+
      '<circle cx="204" cy="115" r="9" fill="'+IL.y+'"/>'+ilLines(220,111,L.to,10,IL.paper,14)+
      ilPill(184,156,116,L.pill,IL.y,IL.ink))],
    [L.t4, L.p4, ilSvg(L.a4,
      ilCard(26,22,268,186,L.c4)+
      '<path d="M54 64v100" stroke="'+IL.ink+'" stroke-opacity=".2" stroke-width="2"/>'+
      L.tl.map((r,i)=>{const y=64+i*44, last=i===2;return (last?'<circle cx="54" cy="'+y+'" r="8" fill="'+IL.y+'" stroke="'+IL.ink+'" stroke-width="1.5"/>':ilCheck(54,y))+
        '<text x="72" y="'+(y-2)+'" font-size="9" fill="'+IL.muted+'">'+r[0]+'</text>'+
        '<text x="72" y="'+(y+11)+'" font-size="11" font-weight="700" fill="'+IL.ink+'">'+r[1]+'</text>';}).join('')+
      '<rect x="72" y="178" width="140" height="20" rx="10" fill="'+IL.soft+'"/><text x="142" y="192" font-size="9" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+L.stop+'</text>')]
  ];
}
const ART_DEALER_ALTS = [['es','leads-concesionarios.html'],['ca','leads-concesionarios-ca.html'],['en','leads-concesionarios-en.html']];
ARTICLES.push(
  { lang:'es', file:'leads-concesionarios.html', topic:'leads en concesionarios', alts:ART_DEALER_ALTS, crumb:'Guías', date:'2026-12-17', dateText:'17 de diciembre de 2026', how:howDealer('es'), l_how:'Cómo funciona, en cuatro pasos',
    title:'Leads en concesionarios: cómo no perder al cliente que pregunta por un coche | Polar Consulting Group',
    desc:'Dónde pierde un concesionario al cliente que ya ha preguntado por un coche (formulario, mediodía, domingo, tasación, prueba y oferta sin seguimiento) y cómo evitarlo con respuesta al momento, cita y seguimiento.',
    h1:['Leads en concesionarios:','que no se escape quien pregunta por un coche.'],
    lead:'Un concesionario invierte en la marca, en los portales y en la exposición para que alguien pregunte por un coche. Esta guía explica en qué momentos se pierde ese cliente después de preguntar, cómo comprobarlo en un cuarto de hora y qué cambiar para que no vuelva a pasar.',
    l_faq:'Preguntas frecuentes',
    body:
'<h2>El cliente ya ha elegido a quién preguntar</h2>'+
'<p>Quien entra en la web de un concesionario o en un portal de vehículos de ocasión ya ha hecho buena parte de la búsqueda: sabe qué modelo le interesa, ha comparado precios y tiene una idea de lo que vale su coche actual. Cuando pregunta, normalmente no pregunta solo a un concesionario. Escribe a dos o tres el mismo día y sigue adelante con el que le da antes una respuesta útil y una hora para venir a verlo.</p>'+
'<p>Por eso, en este sector la venta se decide muchas veces en las primeras horas después de la consulta, no en la exposición. Y casi todas las fugas se repiten en los mismos seis momentos.</p>'+
'<h2>Los seis momentos donde se pierde un cliente</h2>'+
'<h3>1. El formulario que promete una llamada</h3>'+
'<p>“Un asesor contactará contigo lo antes posible” es el mensaje más habitual en las webs de concesionarios. El cliente no sabe si le llamarán en diez minutos o el lunes, ni a qué número, y mientras tanto sigue preguntando en otros sitios. Si además la llamada llega cuando está trabajando y no la coge, el contacto se enfría sin que nadie lo apunte.</p>'+
'<h3>2. Mediodía, tarde y domingo</h3>'+
'<p>Muchas exposiciones cierran a mediodía y los domingos, que es justo cuando mucha gente tiene tiempo para mirar coches desde el sofá. Una consulta que llega el domingo a las doce y se contesta el lunes a media mañana compite en desventaja con el concesionario que ha respondido en el momento.</p>'+
'<h3>3. Un teléfono por centro y llamadas que nadie devuelve</h3>'+
'<p>Cuando un grupo tiene varios centros o varias marcas, cada uno con su teléfono, el cliente llama al que encuentra primero. Si no es el centro que tiene el coche, le pasan, le dicen que le llamarán o le dan otro número. Las llamadas perdidas fuera de horario rara vez quedan registradas con el nombre de quien llamó y el coche que buscaba.</p>'+
'<h3>4. La tasación del usado que tarda</h3>'+
'<p>Para muchos compradores, cuánto le darán por su coche decide la compra tanto como el precio del nuevo. Si para tener una cifra orientativa hay que esperar a que un tasador mire las fotos o venir en persona, el cliente que solo quería una idea se va con quien se la da antes. No hace falta dar el precio final por mensaje; sí recoger los datos y las fotos al momento y decir cuándo llegará la valoración.</p>'+
'<h3>5. La prueba sin confirmar</h3>'+
'<p>Una prueba de conducción acordada por teléfono y sin recordatorio es una prueba que puede no pasar. El cliente se olvida, cambia de planes o se queda con otra opción, y el comercial descubre el hueco cuando ya no puede llenarlo.</p>'+
'<h3>6. La oferta enviada y olvidada</h3>'+
'<p>Es la fuga más cara, porque el cliente ya ha venido, ha probado el coche y tiene una oferta. Si no responde, el seguimiento depende de que el comercial se acuerde entre las ventas del día, las entregas y la posventa. Muchas veces el cliente no ha dicho que no: tenía una duda sobre la financiación o el plazo de entrega y nadie se la resolvió a tiempo.</p>'+
'<h2>Una prueba de quince minutos</h2>'+
'<p>Antes de cambiar nada, comprobad cómo lo vive el cliente:</p>'+
'<ol><li>Rellenad el formulario de vuestra propia web un sábado por la tarde, con otro nombre, preguntando por un modelo concreto. Anotad cuándo y cómo os responden.</li>'+
'<li>Escribid al WhatsApp o llamad al centro a mediodía o en domingo y mirad qué recibe el cliente.</li>'+
'<li>Pedid la lista de ofertas entregadas el último mes que siguen sin respuesta y preguntad quién tenía que hacer el seguimiento.</li>'+
'<li>Preguntad cuántos leads entraron el mes pasado desde la web, los portales y el teléfono, y cuántos acabaron en venta.</li></ol>'+
'<p>Si alguna respuesta es “depende del comercial”, “no lo sabemos” o “eso lo mira cada centro”, ahí hay ventas que se están yendo a otro concesionario.</p>'+
'<h2>Cómo se arregla</h2>'+
'<p>No se trata de tener a alguien pegado al teléfono, sino de que el sistema haga lo repetitivo y deje al comercial lo que necesita criterio:</p>'+
'<ul><li><strong>Respuesta al momento, a cualquier hora.</strong> Un WhatsApp con un asistente de IA entrenado con vuestro stock, horarios y condiciones responde lo habitual (si hay unidades, versiones, horarios, documentación), recoge los datos del usado y propone una hora para venir. Lo que necesita una persona, como el precio final o la financiación, pasa al comercial.</li>'+
'<li><strong>Prueba reservada y recordada.</strong> La prueba se reserva en la agenda del centro con el modelo y el comercial, y el cliente recibe el recordatorio el día antes con la dirección.</li>'+
'<li><strong>Un sitio para todos los leads.</strong> Web, portales, WhatsApp y llamadas perdidas entran en el mismo lugar y se asignan al comercial de la marca y del centro, que recibe el aviso al momento.</li>'+
'<li><strong>Seguimiento de cada oferta.</strong> Tras la oferta se programan el mensaje y la llamada. Si el cliente responde, la secuencia se para. Así ninguna oferta se queda sin respuesta porque el comercial estaba con otra entrega.</li>'+
'<li><strong>Origen de cada venta.</strong> Cada lead guarda de dónde vino, para saber qué portal o qué campaña trae ventas y cuál solo trae consultas.</li></ul>'+
'<h2>Si la marca ya os da un CRM</h2>'+
'<p>Muchos concesionarios trabajan con el sistema de gestión de leads que impone la marca y con su propio DMS. No hace falta sustituirlos. Lo que falta casi siempre es lo que pasa antes y después: la respuesta inmediata por WhatsApp, la reserva de la prueba, los leads de los portales de ocasión y el seguimiento de las ofertas. Se conecta con lo que ya tenéis para que el comercial no tenga que copiar datos de un sitio a otro.</p>'+
'<h2>Cómo lo hacemos en Polar</h2>'+
'<p>Somos un equipo de marketing, ventas y tecnología que viene de hacer crecer un grupo de clínicas de 3 a más de 50 centros, un negocio que, como un concesionario, vive de citas y de responder antes que la competencia. Empezamos por mirar dónde se pierden hoy los leads de vuestro concesionario y arreglamos primero la fuga más cara. Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas. Tenéis el detalle en <a href="/automatizacion-whatsapp.html">automatización de WhatsApp</a> e <a href="/implantacion-crm.html">implantación de CRM</a>; para el coste de los mensajes, mirad <a href="/cuanto-cuesta-automatizar-whatsapp.html">cuánto cuesta automatizar WhatsApp</a>, y para el resto de sectores, <a href="/por-que-se-pierden-los-leads.html">por qué se pierden los leads que llegan por la web</a>. Si estáis en Mataró o el Maresme, mirad también <a href="/consultoria-ia-mataro.html">cómo trabajamos con empresas del Maresme</a>.</p>',
    faq:[['¿Qué pasa si la marca ya nos obliga a usar su CRM de leads?','Se mantiene. Lo que añadimos es la respuesta inmediata, la reserva de la prueba y el seguimiento de las ofertas, conectados con ese sistema para que los datos no se copien a mano.'],
         ['¿El asistente de WhatsApp da precios y financiación?','Puede dar la información pública que decidáis (versiones, disponibilidad, horarios, documentación). El precio final, la tasación definitiva y la financiación los da siempre el comercial, que recibe la conversación con todos los datos.'],
         ['¿Cuánto cuesta ponerlo en marcha?','Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas. Los mensajes de WhatsApp que cobra Meta van aparte; están explicados en nuestra guía de costes de WhatsApp.']]
  },
  { lang:'en', file:'leads-concesionarios-en.html', topic:'car dealership leads', alts:ART_DEALER_ALTS, crumb:'Guides', date:'2026-12-17', dateText:'17 December 2026', how:howDealer('en'), l_how:'How it works, in four steps',
    title:'Dealership leads: how not to lose the customer who asks about a car | Polar Consulting Group',
    desc:'Where a car dealership loses the customer who has already asked about a car (form, lunchtime, Sunday, valuation, test drive and offer with no follow-up) and how to prevent it with an instant reply, an appointment and follow-up.',
    h1:['Dealership leads:','don’t let the person asking about a car slip away.'],
    lead:'A dealership invests in the brand, the portals and the showroom so that someone asks about a car. This guide explains at which moments that customer is lost after asking, how to check it in a quarter of an hour and what to change so it doesn’t happen again.',
    l_faq:'Frequently asked questions',
    body:
'<h2>The customer has already chosen who to ask</h2>'+
'<p>Anyone who lands on a dealership’s website or a used-car portal has already done a good part of the search: they know which model interests them, have compared prices and have an idea of what their current car is worth. When they ask, they don’t usually ask just one dealership. They write to two or three on the same day and go ahead with the one that first gives them a useful answer and a time to come and see it.</p>'+
'<p>That is why, in this sector, the sale is often decided in the first hours after the enquiry, not in the showroom. And almost all the leaks recur at the same six moments.</p>'+
'<h2>The six moments where a customer is lost</h2>'+
'<h3>1. The form that promises a call</h3>'+
'<p>“An adviser will contact you as soon as possible” is the most common message on dealership websites. The customer doesn’t know whether they will be called in ten minutes or on Monday, or on which number, and meanwhile keeps asking elsewhere. If the call also comes while they are at work and they don’t pick up, the contact goes cold without anyone noting it.</p>'+
'<h3>2. Lunchtime, evenings and Sunday</h3>'+
'<p>Many showrooms close at lunchtime and on Sundays, which is exactly when a lot of people have time to look at cars from the sofa. An enquiry that arrives on Sunday at noon and is answered mid-morning on Monday competes at a disadvantage against the dealership that replied on the spot.</p>'+
'<h3>3. One phone per site and calls nobody returns</h3>'+
'<p>When a group has several sites or several brands, each with its own phone, the customer calls the first one they find. If it isn’t the site that has the car, they are transferred, told they will be called back or given another number. Missed calls out of hours are rarely logged with the name of the caller and the car they were after.</p>'+
'<h3>4. The trade-in valuation that takes too long</h3>'+
'<p>For many buyers, what they will get for their car decides the purchase as much as the price of the new one. If getting a rough figure means waiting for a valuer to look at the photos or coming in person, the customer who only wanted an idea goes with whoever gives it first. You don’t need to give the final price by message; you do need to collect the details and photos straight away and say when the valuation will arrive.</p>'+
'<h3>5. The unconfirmed test drive</h3>'+
'<p>A test drive agreed by phone with no reminder is a test drive that may not happen. The customer forgets, changes plans or goes with another option, and the salesperson discovers the gap when it can no longer be filled.</p>'+
'<h3>6. The offer sent and forgotten</h3>'+
'<p>This is the most expensive leak, because the customer has already come in, driven the car and has an offer. If they don’t reply, follow-up depends on the salesperson remembering amid the day’s sales, handovers and after-sales. Often the customer hasn’t said no: they had a doubt about the finance or the delivery time and nobody resolved it in time.</p>'+
'<h2>A fifteen-minute test</h2>'+
'<p>Before changing anything, check how the customer experiences it:</p>'+
'<ol><li>Fill in the form on your own website on a Saturday afternoon, under another name, asking about a specific model. Note when and how you get a reply.</li>'+
'<li>Message the WhatsApp or call the site at lunchtime or on a Sunday and see what the customer receives.</li>'+
'<li>Ask for the list of offers handed over in the last month that still have no reply and ask who was meant to follow up.</li>'+
'<li>Ask how many leads came in last month from the website, the portals and the phone, and how many ended in a sale.</li></ol>'+
'<p>If any answer is “it depends on the salesperson”, “we don’t know” or “each site looks after that”, there are sales going to another dealership right there.</p>'+
'<h2>How to fix it</h2>'+
'<p>It isn’t about having someone glued to the phone, but about the system doing the repetitive part and leaving the salesperson what needs judgement:</p>'+
'<ul><li><strong>An instant reply, at any hour.</strong> A WhatsApp with an AI assistant trained on your stock, opening hours and terms answers the usual questions (whether there are units, versions, opening hours, paperwork), collects the trade-in details and proposes a time to come in. What needs a person, such as the final price or the finance, goes to the salesperson.</li>'+
'<li><strong>Test drive booked and reminded.</strong> The test drive is booked in the site’s calendar with the model and the salesperson, and the customer gets the reminder the day before with the address.</li>'+
'<li><strong>One place for all leads.</strong> Website, portals, WhatsApp and missed calls come into the same place and are assigned to the salesperson for that brand and site, who gets the alert straight away.</li>'+
'<li><strong>Follow-up on every offer.</strong> After the offer, the message and the call are scheduled. If the customer replies, the sequence stops. That way no offer goes unanswered because the salesperson was busy with another handover.</li>'+
'<li><strong>Source of each sale.</strong> Every lead keeps where it came from, so you know which portal or campaign brings sales and which only brings enquiries.</li></ul>'+
'<h2>If the brand already gives you a CRM</h2>'+
'<p>Many dealerships work with the lead management system the brand imposes and with their own DMS. There is no need to replace them. What is almost always missing is what happens before and after: the instant reply on WhatsApp, the test drive booking, the leads from used-car portals and the follow-up on offers. It is connected to what you already have so the salesperson doesn’t have to copy data from one place to another.</p>'+
'<h2>How we do it at Polar</h2>'+
'<p>We are a marketing, sales and technology team that comes from growing a clinic group from 3 to more than 50 centres, a business that, like a dealership, lives on appointments and on replying before the competition. We start by looking at where your dealership’s leads are being lost today and fix the most expensive leak first. We scope it as a fixed project, from €5,000, live in 3 to 4 weeks. You can see the detail in <a href="/automatizacion-whatsapp-en.html">WhatsApp automation</a> and <a href="/implantacion-crm-en.html">CRM implementation</a>; for the cost of messages, see <a href="/cuanto-cuesta-automatizar-whatsapp-en.html">what it costs to automate WhatsApp</a>, and for other sectors, <a href="/por-que-se-pierden-los-leads-en.html">why leads that arrive through the website get lost</a>. If you are in Mataró or the Maresme, also see <a href="/consultoria-ia-mataro-en.html">how we work with companies in the Maresme</a>.</p>',
    faq:[['What if the brand already requires us to use its lead CRM?','It stays. What we add is the instant reply, the test drive booking and the follow-up on offers, connected to that system so data isn’t copied by hand.'],
         ['Does the WhatsApp assistant give prices and finance?','It can give the public information you decide on (versions, availability, opening hours, paperwork). The final price, the definitive valuation and the finance always come from the salesperson, who receives the conversation with all the details.'],
         ['How much does it cost to set up?','We scope it as a fixed project, from €5,000, live in 3 to 4 weeks. The WhatsApp messages Meta charges for are separate; they are explained in our WhatsApp cost guide.']]
  },
  { lang:'ca', file:'leads-concesionarios-ca.html', topic:'leads en concessionaris', alts:ART_DEALER_ALTS, crumb:'Guies', date:'2026-12-17', dateText:'17 de desembre de 2026', how:howDealer('ca'), l_how:'Com funciona, en quatre passos',
    title:'Leads en concessionaris: com no perdre el client que pregunta per un cotxe | Polar Consulting Group',
    desc:'On perd un concessionari el client que ja ha preguntat per un cotxe (formulari, migdia, diumenge, taxació, prova i oferta sense seguiment) i com evitar-ho amb resposta al moment, cita i seguiment.',
    h1:['Leads en concessionaris:','que no se n’escapi qui pregunta per un cotxe.'],
    lead:'Un concessionari inverteix en la marca, en els portals i en l’exposició perquè algú pregunti per un cotxe. Aquesta guia explica en quins moments es perd aquest client després de preguntar, com comprovar-ho en un quart d’hora i què canviar perquè no torni a passar.',
    l_faq:'Preguntes freqüents',
    body:
'<h2>El client ja ha triat a qui preguntar</h2>'+
'<p>Qui entra al web d’un concessionari o a un portal de vehicles d’ocasió ja ha fet bona part de la recerca: sap quin model li interessa, ha comparat preus i té una idea del que val el seu cotxe actual. Quan pregunta, normalment no ho fa a un sol concessionari. N’escriu a dos o tres el mateix dia i tira endavant amb el que li dona abans una resposta útil i una hora per venir a veure’l.</p>'+
'<p>Per això, en aquest sector la venda es decideix moltes vegades en les primeres hores després de la consulta, no a l’exposició. I gairebé totes les fuites es repeteixen en els mateixos sis moments.</p>'+
'<h2>Els sis moments on es perd un client</h2>'+
'<h3>1. El formulari que promet una trucada</h3>'+
'<p>“Un assessor es posarà en contacte amb tu tan aviat com sigui possible” és el missatge més habitual als webs de concessionaris. El client no sap si el trucaran d’aquí a deu minuts o dilluns, ni des de quin número, i mentrestant continua preguntant en altres llocs. Si a més la trucada arriba quan és a la feina i no l’agafa, el contacte es refreda sense que ningú ho apunti.</p>'+
'<h3>2. Migdia, tarda i diumenge</h3>'+
'<p>Moltes exposicions tanquen al migdia i els diumenges, que és just quan molta gent té temps per mirar cotxes des del sofà. Una consulta que arriba diumenge a les dotze i es contesta dilluns a mig matí competeix en desavantatge amb el concessionari que ha respost al moment.</p>'+
'<h3>3. Un telèfon per centre i trucades que ningú torna</h3>'+
'<p>Quan un grup té diversos centres o diverses marques, cadascun amb el seu telèfon, el client truca al primer que troba. Si no és el centre que té el cotxe, el passen, li diuen que el trucaran o li donen un altre número. Les trucades perdudes fora d’horari poques vegades queden registrades amb el nom de qui ha trucat i el cotxe que buscava.</p>'+
'<h3>4. La taxació del vehicle usat que triga</h3>'+
'<p>Per a molts compradors, quant li donaran pel seu cotxe decideix la compra tant com el preu del nou. Si per tenir una xifra orientativa cal esperar que un taxador miri les fotos o venir en persona, el client que només volia una idea se’n va amb qui la hi dona abans. No cal donar el preu final per missatge; sí recollir les dades i les fotos al moment i dir quan arribarà la valoració.</p>'+
'<h3>5. La prova sense confirmar</h3>'+
'<p>Una prova de conducció acordada per telèfon i sense recordatori és una prova que pot no passar. El client se n’oblida, canvia de plans o es queda amb una altra opció, i el comercial descobreix el forat quan ja no el pot omplir.</p>'+
'<h3>6. L’oferta enviada i oblidada</h3>'+
'<p>És la fuita més cara, perquè el client ja ha vingut, ha provat el cotxe i té una oferta. Si no respon, el seguiment depèn que el comercial se’n recordi enmig de les vendes del dia, els lliuraments i la postvenda. Moltes vegades el client no ha dit que no: tenia un dubte sobre el finançament o el termini de lliurament i ningú no li va resoldre a temps.</p>'+
'<h2>Una prova de quinze minuts</h2>'+
'<p>Abans de canviar res, comproveu com ho viu el client:</p>'+
'<ol><li>Ompliu el formulari del vostre propi web un dissabte a la tarda, amb un altre nom, preguntant per un model concret. Apunteu quan i com us responen.</li>'+
'<li>Escriviu al WhatsApp o truqueu al centre al migdia o diumenge i mireu què rep el client.</li>'+
'<li>Demaneu la llista d’ofertes lliurades l’últim mes que continuen sense resposta i pregunteu qui havia de fer el seguiment.</li>'+
'<li>Pregunteu quants leads van entrar el mes passat des del web, els portals i el telèfon, i quants van acabar en venda.</li></ol>'+
'<p>Si alguna resposta és “depèn del comercial”, “no ho sabem” o “això ho mira cada centre”, aquí hi ha vendes que se’n van a un altre concessionari.</p>'+
'<h2>Com s’arregla</h2>'+
'<p>No es tracta de tenir algú enganxat al telèfon, sinó que el sistema faci la feina repetitiva i deixi al comercial el que necessita criteri:</p>'+
'<ul><li><strong>Resposta al moment, a qualsevol hora.</strong> Un WhatsApp amb un assistent d’IA entrenat amb el vostre estoc, horaris i condicions respon el que és habitual (si hi ha unitats, versions, horaris, documentació), recull les dades del vehicle usat i proposa una hora per venir. El que necessita una persona, com el preu final o el finançament, passa al comercial.</li>'+
'<li><strong>Prova reservada i recordada.</strong> La prova es reserva a l’agenda del centre amb el model i el comercial, i el client rep el recordatori el dia abans amb l’adreça.</li>'+
'<li><strong>Un lloc per a tots els leads.</strong> Web, portals, WhatsApp i trucades perdudes entren al mateix lloc i s’assignen al comercial de la marca i del centre, que rep l’avís al moment.</li>'+
'<li><strong>Seguiment de cada oferta.</strong> Després de l’oferta es programen el missatge i la trucada. Si el client respon, la seqüència s’atura. Així cap oferta no es queda sense resposta perquè el comercial era amb un altre lliurament.</li>'+
'<li><strong>Origen de cada venda.</strong> Cada lead guarda d’on va venir, per saber quin portal o quina campanya porta vendes i quin només porta consultes.</li></ul>'+
'<h2>Si la marca ja us dona un CRM</h2>'+
'<p>Molts concessionaris treballen amb el sistema de gestió de leads que imposa la marca i amb el seu propi DMS. No cal substituir-los. El que falta gairebé sempre és el que passa abans i després: la resposta immediata per WhatsApp, la reserva de la prova, els leads dels portals d’ocasió i el seguiment de les ofertes. Es connecta amb el que ja teniu perquè el comercial no hagi de copiar dades d’un lloc a un altre.</p>'+
'<h2>Com ho fem a Polar</h2>'+
'<p>Som un equip de màrqueting, vendes i tecnologia que ve de fer créixer un grup de clíniques de 3 a més de 50 centres, un negoci que, com un concessionari, viu de cites i de respondre abans que la competència. Comencem per mirar on es perden avui els leads del vostre concessionari i arreglem primer la fuita més cara. Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes. Teniu el detall a <a href="/automatizacion-whatsapp.html">automatització de WhatsApp</a> i <a href="/implantacion-crm.html">implantació de CRM</a> (en castellà); per al cost dels missatges, mireu <a href="/cuanto-cuesta-automatizar-whatsapp-ca.html">quant costa automatitzar WhatsApp</a>, i per a la resta de sectors, <a href="/por-que-se-pierden-los-leads-ca.html">per què es perden els leads que arriben pel web</a>. Si sou a Mataró o al Maresme, mireu també <a href="/consultoria-ia-mataro-ca.html">com treballem amb empreses del Maresme</a>.</p>',
    faq:[['Què passa si la marca ja ens obliga a fer servir el seu CRM de leads?','Es manté. El que hi afegim és la resposta immediata, la reserva de la prova i el seguiment de les ofertes, connectats amb aquest sistema perquè les dades no es copiïn a mà.'],
         ['L’assistent de WhatsApp dona preus i finançament?','Pot donar la informació pública que decidiu (versions, disponibilitat, horaris, documentació). El preu final, la taxació definitiva i el finançament els dona sempre el comercial, que rep la conversa amb totes les dades.'],
         ['Quant costa posar-ho en marxa?','Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes. Els missatges de WhatsApp que cobra Meta van a part; estan explicats a la nostra guia de costos de WhatsApp.']]
  }
);
// ---------- Guía «Presupuestos por WhatsApp» (es + ca) ----------
function howQuote(lang){
  const ca = lang==='ca';
  const L = ca ? {
    t1:'El client demana preu', p1:'L’assistent respon al moment i pregunta només el que cal per pressupostar: quantitat, mesures, termini.',
    a1:'Un client demana preu per WhatsApp i l’empresa li pregunta les dades per pressupostar',
    head:'La teva empresa', q:['Preu per a 500','unitats, si us plau?'], r:['Ho preparem. Per a','quina data el','necessiteu?'], rt:'Resposta al moment',
    t2:'Pressupost enviat i apuntat', p2:'Surt per WhatsApp i queda al CRM amb l’import, la data i el comercial. Ningú l’ha de copiar a mà.',
    a2:'Fitxa del pressupost al CRM amb origen WhatsApp, import, data i comercial',
    c2:'CRM · Pressupostos', row:'Pressupost · WhatsApp', st:'ENVIAT', f:['Import','Data d’enviament','Comercial'],
    t3:'Seguiment programat', p3:'Recordatori breu, una pregunta concreta i, si no hi ha resposta, una tasca per trucar. Si el client respon, s’atura.',
    a3:'Línia de temps del seguiment d’un pressupost: enviament, pregunta i trucada',
    c3:'Pressupost enviat', tl:[['Dia 0','Enviament i confirmació'],['Dia 2','Pregunta concreta'],['Dia 5','Tasca: trucar']], stop:'Si respon, s’atura',
    t4:'Avís quan el client respon', p4:'Quan contesta, el comercial ho rep amb tota la conversa i el pressupost al davant, i el CRM actualitza l’estat.',
    a4:'El client respon i el comercial rep un avís amb el pressupost i l’estat actualitzat',
    q4:['Podem ajustar','el termini?'], al:['Avís al comercial','El client ha respost'], p4s:['En negociació','Acceptat','Perdut']
  } : {
    t1:'El cliente pide precio', p1:'El asistente responde al momento y pregunta solo lo necesario para presupuestar: cantidad, medidas, plazo.',
    a1:'Un cliente pide precio por WhatsApp y la empresa le pregunta los datos para presupuestar',
    head:'Tu empresa', q:['¿Precio para 500','unidades, por favor?'], r:['Lo preparamos. ¿Para','qué fecha lo','necesitáis?'], rt:'Respuesta al momento',
    t2:'Presupuesto enviado y apuntado', p2:'Sale por WhatsApp y queda en el CRM con el importe, la fecha y el comercial. Nadie tiene que copiarlo a mano.',
    a2:'Ficha del presupuesto en el CRM con origen WhatsApp, importe, fecha y comercial',
    c2:'CRM · Presupuestos', row:'Presupuesto · WhatsApp', st:'ENVIADO', f:['Importe','Fecha de envío','Comercial'],
    t3:'Seguimiento programado', p3:'Recordatorio breve, una pregunta concreta y, si no hay respuesta, una tarea para llamar. Si el cliente responde, se para.',
    a3:'Línea de tiempo del seguimiento de un presupuesto: envío, pregunta y llamada',
    c3:'Presupuesto enviado', tl:[['Día 0','Envío y confirmación'],['Día 2','Pregunta concreta'],['Día 5','Tarea: llamar']], stop:'Si responde, se para',
    t4:'Aviso cuando el cliente responde', p4:'Cuando contesta, el comercial lo recibe con toda la conversación y el presupuesto delante, y el CRM actualiza el estado.',
    a4:'El cliente responde y el comercial recibe un aviso con el presupuesto y el estado actualizado',
    q4:['¿Podemos ajustar','el plazo?'], al:['Aviso al comercial','El cliente ha respondido'], p4s:['En negociación','Aceptado','Perdido']
  };
  return [
    [L.t1, L.p1, ilSvg(L.a1, ilPhone(L.head,
      '<rect x="98" y="86" width="110" height="40" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,103,L.q,10,IL.ink,14)+
      '<rect x="110" y="136" width="114" height="58" rx="10" fill="'+IL.ink+'"/>'+ilLines(120,153,L.r,10,IL.paper,14)+
      '<circle cx="134" cy="208" r="4" fill="'+IL.y+'"/><text x="142" y="211" font-size="8" fill="'+IL.muted+'">'+L.rt+'</text>'))],
    [L.t2, L.p2, ilSvg(L.a2,
      ilCard(26,22,268,186,L.c2)+
      '<rect x="40" y="62" width="240" height="40" rx="8" fill="'+IL.soft+'"/>'+
      '<circle cx="58" cy="82" r="9" fill="'+IL.dim+'"/><text x="74" y="86" font-size="10" font-weight="700" fill="'+IL.ink+'">'+L.row+'</text>'+
      ilPill(204,72,68,L.st,IL.y,IL.ink)+
      L.f.map((x,i)=>{const y=124+i*26;return '<text x="42" y="'+(y+4)+'" font-size="10" fill="'+IL.muted+'">'+x+'</text>'+ilBar(150,y-4,[96,70,84][i],i===0?IL.ink:IL.dim);}).join(''))],
    [L.t3, L.p3, ilSvg(L.a3,
      ilCard(26,22,268,186,L.c3)+
      '<path d="M54 64v100" stroke="'+IL.ink+'" stroke-opacity=".2" stroke-width="2"/>'+
      L.tl.map((r,i)=>{const y=64+i*44, last=i===2;return (last?'<circle cx="54" cy="'+y+'" r="8" fill="'+IL.y+'" stroke="'+IL.ink+'" stroke-width="1.5"/>':ilCheck(54,y))+
        '<text x="72" y="'+(y-2)+'" font-size="9" fill="'+IL.muted+'">'+r[0]+'</text>'+
        '<text x="72" y="'+(y+11)+'" font-size="11" font-weight="700" fill="'+IL.ink+'">'+r[1]+'</text>';}).join('')+
      '<rect x="72" y="178" width="140" height="20" rx="10" fill="'+IL.soft+'"/><text x="142" y="192" font-size="9" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">'+L.stop+'</text>')],
    [L.t4, L.p4, ilSvg(L.a4,
      '<rect x="22" y="30" width="122" height="44" rx="10" fill="'+IL.paper+'" stroke="'+IL.ink+'" stroke-opacity=".25"/>'+ilLines(34,48,L.q4,10,IL.ink,14)+
      '<path d="M84 76v18" stroke="'+IL.ink+'" stroke-width="1.5"/><path d="M79 90l5 6 5-6" stroke="'+IL.ink+'" stroke-width="1.5" fill="none"/>'+
      '<rect x="22" y="100" width="276" height="50" rx="12" fill="'+IL.ink+'"/>'+
      '<path d="M40 132c0-8 3-13 8-13s8 5 8 13l3 3H37z" fill="'+IL.y+'"/><circle cx="48" cy="139" r="2.5" fill="'+IL.y+'"/>'+
      ilLines(70,121,[L.al[0]],11,IL.paper,14)+'<text x="70" y="138" font-size="9" fill="'+IL.dim+'">'+L.al[1]+'</text>'+
      L.p4s.map((s,i)=>{const x=22+i*94, on=i===0;return '<rect x="'+x+'" y="166" width="88" height="24" rx="12" fill="'+(on?IL.y:IL.paper)+'"'+(on?'':' stroke="'+IL.ink+'" stroke-opacity=".25"')+'/>'+
        '<text x="'+(x+44)+'" y="182" font-size="9" font-weight="700" text-anchor="middle" fill="'+(on?IL.ink:IL.muted)+'">'+s+'</text>';}).join(''))]
  ];
}
const ART_QUOTE_ALTS = [['es','presupuestos-por-whatsapp.html'],['ca','presupuestos-por-whatsapp-ca.html']];
ARTICLES.push(
  { lang:'es', file:'presupuestos-por-whatsapp.html', topic:'presupuestos por WhatsApp', alts:ART_QUOTE_ALTS, crumb:'Guías', date:'2026-12-30', dateText:'30 de diciembre de 2026', how:howQuote('es'), l_how:'Cómo funciona, en cuatro pasos',
    title:'Presupuestos por WhatsApp: cómo enviarlos y seguirlos automáticamente | Polar',
    desc:'Cómo cotizar por WhatsApp sin perder presupuestos: qué datos pedir, cuándo se puede automatizar el precio, las reglas de la API de WhatsApp Business y un seguimiento que no molesta.',
    h1:['Presupuestos por WhatsApp:','que ninguno se quede sin respuesta.'],
    lead:'Cada vez más clientes piden precio por WhatsApp. El presupuesto sale rápido desde el móvil de un comercial y, a partir de ahí, nadie sabe si se envió, cuánto era ni si alguien lo siguió. Esta guía explica cómo ordenar ese camino y qué partes se pueden automatizar.',
    l_faq:'Preguntas frecuentes', l_related:'Sigue leyendo',
    body:
'<h2>Dónde se pierde un presupuesto que se pide por WhatsApp</h2>'+
'<p>Pedir precio por WhatsApp es cómodo para el cliente: escribe en dos líneas lo que necesita y espera respuesta. El problema está en lo que pasa dentro de la empresa. En la mayoría de casos que vemos, el camino es este:</p>'+
'<ul><li><strong>La consulta llega al móvil de una persona.</strong> Si está de visita, de vacaciones o simplemente ocupada, la consulta espera. Y quien pide precio suele preguntar a dos o tres proveedores a la vez.</li>'+
'<li><strong>Faltan datos para cotizar.</strong> Empieza un ir y venir de mensajes (¿qué medidas?, ¿qué cantidad?, ¿para cuándo?) que alarga días algo que podía estar resuelto en una hora.</li>'+
'<li><strong>El presupuesto se envía, pero no se apunta.</strong> Sale como PDF desde el WhatsApp del comercial y no queda en ningún sistema. La dirección no sabe cuántos presupuestos hay abiertos ni por qué importe.</li>'+
'<li><strong>Nadie lo sigue.</strong> Si el cliente no contesta, el comercial insiste una vez, cuando se acuerda. Muchos presupuestos que se dan por perdidos solo necesitaban una pregunta a tiempo.</li></ul>'+
'<p>Es la fuga más cara del proceso comercial: el cliente ya había levantado la mano y el trabajo de preparar la oferta ya estaba hecho.</p>'+
'<h2>Los cinco pasos de un presupuesto bien llevado</h2>'+
'<h3>1. Recoger los datos en la primera respuesta</h3>'+
'<p>La primera respuesta no tiene que dar el precio, pero sí llegar al momento y pedir de una vez todo lo que hace falta para darlo. Esa lista depende del negocio: en una empresa industrial serán referencia, cantidad, material y plazo de entrega; en una reforma, metros, ubicación y fotos; en un servicio, número de personas, fechas y lugar. Un asistente en WhatsApp puede hacer esas preguntas a cualquier hora y dejar la consulta completa al comercial.</p>'+
'<h3>2. Preparar el presupuesto</h3>'+
'<p>Hay tres formas, y muchas empresas combinan las tres según el producto:</p>'+
'<ul><li><strong>Precio automático.</strong> Cuando hay catálogo y tarifa cerradas (productos estándar, servicios con precio por unidad), el sistema puede calcularlo y enviarlo sin intervención, con las condiciones y la validez.</li>'+
'<li><strong>Plantilla con revisión.</strong> El sistema rellena el borrador con los datos recogidos y la tarifa del cliente, y el comercial lo revisa y lo aprueba con un clic.</li>'+
'<li><strong>Oferta técnica.</strong> Cuando el precio depende de una visita, de ingeniería o de una negociación, lo pone una persona. Aquí no se automatiza el precio, sino todo lo de alrededor: la recogida de datos, el registro y el seguimiento.</li></ul>'+
'<h3>3. Enviarlo y registrarlo a la vez</h3>'+
'<p>El presupuesto sale por WhatsApp, con PDF o enlace, y en ese mismo momento queda en el CRM con el importe, la fecha, el comercial y el origen de la consulta. Sin ese registro no hay seguimiento posible ni forma de saber qué se vende por este canal.</p>'+
'<h3>4. Seguir sin molestar</h3>'+
'<p>Un buen seguimiento es corto, útil y se para en cuanto el cliente responde. Un ejemplo que funciona en muchos sectores:</p>'+
'<ol><li><strong>Día del envío:</strong> confirmación de que lo ha recibido y a quién preguntar las dudas.</li>'+
'<li><strong>Dos días después:</strong> una pregunta concreta, no un “¿lo has visto?”. Por ejemplo, si el plazo le encaja o si quiere comparar dos opciones.</li>'+
'<li><strong>Cinco días después:</strong> una tarea para que el comercial llame. A esas alturas, una llamada aporta más que otro mensaje.</li>'+
'<li><strong>Antes de que caduque:</strong> aviso de la fecha de validez y una salida fácil (“¿lo dejamos para más adelante?”), que también da información.</li></ol>'+
'<h3>5. Avisar al comercial cuando hay respuesta</h3>'+
'<p>Cuando el cliente contesta, el comercial recibe el aviso con la conversación y el presupuesto delante, y el estado cambia en el CRM: en negociación, aceptado o perdido, con el motivo. Ese motivo es oro: dice si se pierde por precio, por plazo o por tardar en responder.</p>'+
'<h2>Las reglas de WhatsApp que hay que conocer</h2>'+
'<p>Para hacer todo esto con varias personas atendiendo el mismo número, un asistente y un CRM conectado hace falta la API oficial de WhatsApp Business; la aplicación del móvil no lo permite de forma fiable. Con la API hay tres reglas que marcan cómo se diseña el seguimiento:</p>'+
'<ul><li><strong>La ventana de 24 horas.</strong> Cuando el cliente escribe, la empresa puede responder libremente durante 24 horas. Pasado ese tiempo, solo puede escribirle con plantillas aprobadas por Meta.</li>'+
'<li><strong>Las plantillas se aprueban antes.</strong> Los mensajes de seguimiento de los días 2 y 5 se preparan como plantillas, con huecos para el nombre, el número de presupuesto o la fecha. Según cómo estén redactadas, Meta las clasifica como utilidad o como marketing, y cada categoría tiene su precio.</li>'+
'<li><strong>Hace falta permiso.</strong> El cliente tiene que haber aceptado recibir mensajes de la empresa por WhatsApp. Si ha sido él quien ha pedido el presupuesto por ese canal, lo natural es pedírselo en la primera respuesta y dejarlo registrado.</li></ul>'+
'<p>El coste de los mensajes es bajo comparado con el de un presupuesto perdido. Tienes el detalle de tarifas en <a href="/cuanto-cuesta-automatizar-whatsapp.html">cuánto cuesta automatizar WhatsApp</a>.</p>'+
'<h2>Qué medir</h2>'+
'<p>Con cada presupuesto registrado, cinco datos bastan para saber si el canal funciona y dónde se atasca:</p>'+
'<ul><li>Presupuestos pedidos y enviados por semana.</li>'+
'<li>Tiempo desde la consulta hasta el envío del presupuesto.</li>'+
'<li>Porcentaje de presupuestos con respuesta del cliente.</li>'+
'<li>Porcentaje aceptado e importe ganado.</li>'+
'<li>Motivos de pérdida.</li></ul>'+
'<p>Si además sabes de dónde vino cada consulta (anuncio, web, ficha de Google, recomendación), puedes calcular cuánto cuesta cada cliente en cada canal, que es lo que decide dónde invertir.</p>'+
'<h2>Errores habituales</h2>'+
'<ul><li>Enviar presupuestos desde los móviles personales: cuando un comercial se va, se lleva las conversaciones.</li>'+
'<li>Automatizar el precio de productos que en realidad necesitan revisión, y acabar enviando ofertas que hay que corregir.</li>'+
'<li>Seguimientos genéricos y demasiado seguidos, que hacen que el cliente silencie el chat.</li>'+
'<li>Medir solo lo que se vende y no lo que se pierde ni por qué.</li></ul>'+
'<h2>Cómo lo hacemos en Polar</h2>'+
'<p>Somos un equipo de marketing, ventas y tecnología que viene de hacer crecer un grupo de clínicas de 3 a más de 50 centros, donde cada consulta y cada presupuesto sin seguir era un paciente que se iba a otro sitio. Empezamos por ver cómo se piden y se envían hoy vuestros presupuestos, y con eso montamos el circuito completo: <a href="/automatizacion-whatsapp.html">WhatsApp con respuesta al momento</a>, <a href="/implantacion-crm.html">CRM con seguimiento automático</a> y medición de cada presupuesto hasta la venta. Lo planteamos como un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas.</p>'+
'<p>Si quieres ver antes en qué puntos se te escapan clientes, haz el <a href="/cuantos-clientes-pierdes.html">autodiagnóstico de 2 minutos</a>. Y si tu empresa está en Mataró o el Maresme, mira <a href="/consultoria-ia-mataro.html">cómo trabajamos con empresas del Maresme</a>.</p>',
    faq:[['¿Se puede cotizar por WhatsApp de forma automática?','Sí, cuando hay catálogo y tarifa cerradas: el sistema calcula el precio con los datos que da el cliente y envía el presupuesto con sus condiciones. Cuando el precio depende de una visita o de una oferta técnica, se automatizan la recogida de datos, el registro en el CRM y el seguimiento, y el precio lo pone el comercial.'],
         ['¿Puedo hacer seguimiento de un presupuesto por WhatsApp pasadas 24 horas?','Sí, con la API oficial de WhatsApp Business y una plantilla aprobada por Meta, siempre que el cliente haya aceptado recibir mensajes de la empresa. Dentro de las 24 horas siguientes a su último mensaje se le puede responder libremente.'],
         ['¿Sirve la aplicación gratuita de WhatsApp Business?','Para un equipo pequeño que responde a mano, sí. No permite conectar de forma fiable un asistente ni un CRM, ni programar seguimientos con plantillas, y cuando varias personas usan el mismo número se pierde el control de qué presupuesto lleva cada una.'],
         ['¿Cuánto se tarda en tenerlo funcionando?','Un proyecto de presupuestos por WhatsApp con CRM y seguimiento está en marcha en 3 o 4 semanas: número verificado en la API, preguntas y plantillas, conexión con el CRM y pruebas con el equipo.']]
  },
  { lang:'ca', file:'presupuestos-por-whatsapp-ca.html', topic:'pressupostos per WhatsApp', alts:ART_QUOTE_ALTS, crumb:'Guies', date:'2026-12-30', dateText:'30 de desembre de 2026', how:howQuote('ca'), l_how:'Com funciona, en quatre passos',
    title:'Pressupostos per WhatsApp: com enviar-los i seguir-los automàticament | Polar',
    desc:'Com pressupostar per WhatsApp sense perdre pressupostos: quines dades demanar, quan es pot automatitzar el preu, les regles de l’API de WhatsApp Business i un seguiment que no molesta.',
    h1:['Pressupostos per WhatsApp:','que cap no quedi sense resposta.'],
    lead:'Cada vegada més clients demanen preu per WhatsApp. El pressupost surt ràpid des del mòbil d’un comercial i, a partir d’aquí, ningú no sap si es va enviar, quant era ni si algú el va seguir. Aquesta guia explica com ordenar aquest camí i quines parts es poden automatitzar.',
    l_faq:'Preguntes freqüents', l_related:'Continua llegint',
    body:
'<h2>On es perd un pressupost que es demana per WhatsApp</h2>'+
'<p>Demanar preu per WhatsApp és còmode per al client: escriu en dues línies el que necessita i espera resposta. El problema és el que passa dins l’empresa. En la majoria de casos que veiem, el camí és aquest:</p>'+
'<ul><li><strong>La consulta arriba al mòbil d’una persona.</strong> Si és de visita, de vacances o simplement ocupada, la consulta espera. I qui demana preu sol preguntar a dos o tres proveïdors alhora.</li>'+
'<li><strong>Falten dades per pressupostar.</strong> Comença un anar i venir de missatges (quines mides?, quina quantitat?, per a quan?) que allarga dies una cosa que podia estar resolta en una hora.</li>'+
'<li><strong>El pressupost s’envia, però no s’apunta.</strong> Surt com a PDF des del WhatsApp del comercial i no queda en cap sistema. La direcció no sap quants pressupostos hi ha oberts ni per quin import.</li>'+
'<li><strong>Ningú no el segueix.</strong> Si el client no contesta, el comercial insisteix una vegada, quan se’n recorda. Molts pressupostos que es donen per perduts només necessitaven una pregunta a temps.</li></ul>'+
'<p>És la fuga més cara del procés comercial: el client ja havia aixecat la mà i la feina de preparar l’oferta ja estava feta.</p>'+
'<h2>Els cinc passos d’un pressupost ben portat</h2>'+
'<h3>1. Recollir les dades a la primera resposta</h3>'+
'<p>La primera resposta no ha de donar el preu, però sí arribar al moment i demanar d’una vegada tot el que cal per donar-lo. Aquesta llista depèn del negoci: en una empresa industrial seran referència, quantitat, material i termini d’entrega; en una reforma, metres, ubicació i fotos; en un servei, nombre de persones, dates i lloc. Un assistent a WhatsApp pot fer aquestes preguntes a qualsevol hora i deixar la consulta completa al comercial.</p>'+
'<h3>2. Preparar el pressupost</h3>'+
'<p>Hi ha tres maneres, i moltes empreses combinen les tres segons el producte:</p>'+
'<ul><li><strong>Preu automàtic.</strong> Quan hi ha catàleg i tarifa tancats (productes estàndard, serveis amb preu per unitat), el sistema el pot calcular i enviar sense intervenció, amb les condicions i la validesa.</li>'+
'<li><strong>Plantilla amb revisió.</strong> El sistema omple l’esborrany amb les dades recollides i la tarifa del client, i el comercial el revisa i l’aprova amb un clic.</li>'+
'<li><strong>Oferta tècnica.</strong> Quan el preu depèn d’una visita, d’enginyeria o d’una negociació, el posa una persona. Aquí no s’automatitza el preu, sinó tot el que l’envolta: la recollida de dades, el registre i el seguiment.</li></ul>'+
'<h3>3. Enviar-lo i registrar-lo alhora</h3>'+
'<p>El pressupost surt per WhatsApp, amb PDF o enllaç, i en aquell mateix moment queda al CRM amb l’import, la data, el comercial i l’origen de la consulta. Sense aquest registre no hi ha seguiment possible ni manera de saber què es ven per aquest canal.</p>'+
'<h3>4. Seguir sense molestar</h3>'+
'<p>Un bon seguiment és curt, útil i s’atura així que el client respon. Un exemple que funciona en molts sectors:</p>'+
'<ol><li><strong>Dia de l’enviament:</strong> confirmació que l’ha rebut i a qui preguntar els dubtes.</li>'+
'<li><strong>Dos dies després:</strong> una pregunta concreta, no un “l’has vist?”. Per exemple, si el termini li encaixa o si vol comparar dues opcions.</li>'+
'<li><strong>Cinc dies després:</strong> una tasca perquè el comercial truqui. En aquest punt, una trucada aporta més que un altre missatge.</li>'+
'<li><strong>Abans que caduqui:</strong> avís de la data de validesa i una sortida fàcil (“ho deixem per més endavant?”), que també dona informació.</li></ol>'+
'<h3>5. Avisar el comercial quan hi ha resposta</h3>'+
'<p>Quan el client contesta, el comercial rep l’avís amb la conversa i el pressupost al davant, i l’estat canvia al CRM: en negociació, acceptat o perdut, amb el motiu. Aquest motiu és or: diu si es perd per preu, per termini o per trigar a respondre.</p>'+
'<h2>Les regles de WhatsApp que cal conèixer</h2>'+
'<p>Per fer tot això amb diverses persones atenent el mateix número, un assistent i un CRM connectat cal l’API oficial de WhatsApp Business; l’aplicació del mòbil no ho permet de manera fiable. Amb l’API hi ha tres regles que marquen com es dissenya el seguiment:</p>'+
'<ul><li><strong>La finestra de 24 hores.</strong> Quan el client escriu, l’empresa pot respondre lliurement durant 24 hores. Passat aquest temps, només li pot escriure amb plantilles aprovades per Meta.</li>'+
'<li><strong>Les plantilles s’aproven abans.</strong> Els missatges de seguiment dels dies 2 i 5 es preparen com a plantilles, amb espais per al nom, el número de pressupost o la data. Segons com estiguin redactades, Meta les classifica com a utilitat o com a màrqueting, i cada categoria té el seu preu.</li>'+
'<li><strong>Cal permís.</strong> El client ha d’haver acceptat rebre missatges de l’empresa per WhatsApp. Si ha estat ell qui ha demanat el pressupost per aquest canal, el natural és demanar-l’hi a la primera resposta i deixar-ho registrat.</li></ul>'+
'<p>El cost dels missatges és baix comparat amb el d’un pressupost perdut. Tens el detall de tarifes a <a href="/cuanto-cuesta-automatizar-whatsapp-ca.html">quant costa automatitzar WhatsApp</a>.</p>'+
'<h2>Què mesurar</h2>'+
'<p>Amb cada pressupost registrat, cinc dades n’hi ha prou per saber si el canal funciona i on s’encalla:</p>'+
'<ul><li>Pressupostos demanats i enviats per setmana.</li>'+
'<li>Temps des de la consulta fins a l’enviament del pressupost.</li>'+
'<li>Percentatge de pressupostos amb resposta del client.</li>'+
'<li>Percentatge acceptat i import guanyat.</li>'+
'<li>Motius de pèrdua.</li></ul>'+
'<p>Si a més saps d’on va venir cada consulta (anunci, web, fitxa de Google, recomanació), pots calcular quant costa cada client a cada canal, que és el que decideix on invertir.</p>'+
'<h2>Errors habituals</h2>'+
'<ul><li>Enviar pressupostos des dels mòbils personals: quan un comercial se’n va, s’emporta les converses.</li>'+
'<li>Automatitzar el preu de productes que en realitat necessiten revisió, i acabar enviant ofertes que s’han de corregir.</li>'+
'<li>Seguiments genèrics i massa seguits, que fan que el client silenciï el xat.</li>'+
'<li>Mesurar només el que es ven i no el que es perd ni per què.</li></ul>'+
'<h2>Com ho fem a Polar</h2>'+
'<p>Som un equip de màrqueting, vendes i tecnologia que ve de fer créixer un grup de clíniques de 3 a més de 50 centres, on cada consulta i cada pressupost sense seguir era un pacient que se n’anava a un altre lloc. Comencem per veure com es demanen i s’envien avui els vostres pressupostos, i amb això muntem el circuit complet: <a href="/automatizacion-whatsapp-ca.html">WhatsApp amb resposta al moment</a>, <a href="/implantacion-crm-ca.html">CRM amb seguiment automàtic</a> i mesura de cada pressupost fins a la venda. Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes.</p>'+
'<p>Si vols veure abans en quins punts se t’escapen clients, fes l’<a href="/cuantos-clientes-pierdes-ca.html">autodiagnòstic de 2 minuts</a>. I si la teva empresa és a Mataró o al Maresme, mira <a href="/consultoria-ia-mataro-ca.html">com treballem amb empreses del Maresme</a>.</p>',
    faq:[['Es pot pressupostar per WhatsApp de manera automàtica?','Sí, quan hi ha catàleg i tarifa tancats: el sistema calcula el preu amb les dades que dona el client i envia el pressupost amb les condicions. Quan el preu depèn d’una visita o d’una oferta tècnica, s’automatitzen la recollida de dades, el registre al CRM i el seguiment, i el preu el posa el comercial.'],
         ['Puc fer seguiment d’un pressupost per WhatsApp passades 24 hores?','Sí, amb l’API oficial de WhatsApp Business i una plantilla aprovada per Meta, sempre que el client hagi acceptat rebre missatges de l’empresa. Dins les 24 hores següents al seu últim missatge se li pot respondre lliurement.'],
         ['Serveix l’aplicació gratuïta de WhatsApp Business?','Per a un equip petit que respon a mà, sí. No permet connectar de manera fiable un assistent ni un CRM, ni programar seguiments amb plantilles, i quan diverses persones fan servir el mateix número es perd el control de quin pressupost porta cadascuna.'],
         ['Quant es triga a tenir-ho funcionant?','Un projecte de pressupostos per WhatsApp amb CRM i seguiment està en marxa en 3 o 4 setmanes: número verificat a l’API, preguntes i plantilles, connexió amb el CRM i proves amb l’equip.']]
  }
);
const GUIDE_LINKS = { es:[['presupuestos-por-whatsapp.html','Presupuestos por WhatsApp: cómo enviarlos y seguirlos automáticamente'],['leads-concesionarios.html','Leads en concesionarios: cómo no perder al cliente que pregunta por un coche'],['por-que-se-pierden-los-leads.html','Por qué se pierden los leads que llegan por la web'],['cuanto-cuesta-automatizar-whatsapp.html','Cuánto cuesta automatizar WhatsApp en una empresa'],['crm-empresas-industriales.html','CRM para empresas industriales: cómo elegir']], ca:[['presupuestos-por-whatsapp-ca.html','Pressupostos per WhatsApp: com enviar-los i seguir-los automàticament'],['leads-concesionarios-ca.html','Leads en concessionaris: com no perdre el client que pregunta per un cotxe'],['por-que-se-pierden-los-leads-ca.html','Per què es perden els leads que arriben pel web'],['cuanto-cuesta-automatizar-whatsapp-ca.html','Quant costa automatitzar WhatsApp en una empresa'],['crm-empresas-industriales-ca.html','CRM per a empreses industrials: com triar']], en:[['leads-concesionarios-en.html','Dealership leads: how not to lose the customer who asks about a car'],['por-que-se-pierden-los-leads-en.html','Why leads that arrive through the website get lost'],['cuanto-cuesta-automatizar-whatsapp-en.html','What it costs to automate WhatsApp in a business'],['crm-empresas-industriales-en.html','CRM for industrial companies: how to choose']] };
function articlePage(A){
  const t = T[A.lang], pad = i => '0'+(i+1), home = HOME_OF[A.lang], local = LOCAL_LINK[A.lang];
  const body = '<header class="hero page-hero" id="top"><div class="wrap"><p class="label"><a href="'+home+'">Polar</a> / '+A.crumb+'</p>'+
    '<h1><b class="ln"><i>'+A.h1[0]+'</i></b> <b class="ln dim"><i>'+A.h1[1]+'</i></b></h1><p class="lead" data-in style="--d:.45s">'+A.lead+'</p>'+
    '<p class="label" data-in style="--d:.5s"><time datetime="'+A.date+'">'+A.dateText+'</time></p></div></header>\n'+
    '<main id="main">\n'+
    (A.how ? '<section id="como-funciona"><div class="wrap"><h2 class="label" data-in>'+A.l_how+'</h2><div class="steps">'+A.how.map((h,i)=>'<div class="step" data-in style="--d:'+(i*.1)+'s">'+h[2]+'<span>'+pad(i)+'</span><h3>'+h[0]+'</h3><p>'+h[1]+'</p></div>').join('')+'</div></div></section>\n' : '')+
    '<section><div class="wrap"><article class="prose">'+A.body+'</article></div></section>\n'+
    guideCta(A.lang, A.topic)+
    '<section id="faq"><div class="wrap"><h2 class="label" data-in>'+A.l_faq+'</h2><div class="rows plain">'+A.faq.map((q,i)=>'<article class="row" data-in style="--d:'+(i*.08)+'s"><span class="row-n">'+pad(i)+'</span><h3>'+q[0]+'</h3><p>'+q[1]+'</p></article>').join('')+'</div></div></section>\n'+
    '<section class="contact" id="contacte"><div class="wrap"><h2 data-in>'+MIN[A.lang].contact+'</h2><p class="lead" data-in style="--d:.1s">'+t.cta_p+'</p><div class="hero-cta" data-in style="--d:.2s">'+contactButtons(A.lang, A.topic, 'contacto-guia')+'</div></div></section>\n'+
    '</main>';
  const url = BASE+'/'+A.file;
  const ld = {"@context":"https://schema.org","@graph":[
    {"@type":"Article","headline":A.h1.join(' '),"description":A.desc,"inLanguage":A.lang,"datePublished":A.date,"dateModified":A.updated||A.date,"mainEntityOfPage":url,"image":BASE+'/'+OG_IMAGE,
     "author":{"@type":"Organization","name":"Polar Consulting Group","url":BASE+'/'},"publisher":{"@type":"Organization","name":"Polar Consulting Group","logo":{"@type":"ImageObject","url":BASE+'/logo.png'}}},
    {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Polar Consulting Group","item":BASE+home},{"@type":"ListItem","position":2,"name":A.h1.join(' '),"item":url}]},
    {"@type":"FAQPage","mainEntity":A.faq.map(q=>({"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}))}
  ]};
  return docPage({lang:A.lang, file:A.file, title:A.title, desc:A.desc, body, ld, alts:A.alts});
}

// ---------- Autodiagnóstico «¿Cuántos clientes pierdes?» (es + ca) ----------
// 6 preguntas; el resultado se calcula en el navegador y no se envía nada salvo que el visitante abra WhatsApp.
const QUIZ_ALTS = [['es','cuantos-clientes-pierdes.html'],['ca','cuantos-clientes-pierdes-ca.html'],['en','cuantos-clientes-pierdes-en.html']];
const QUIZ_LINK = { es:['cuantos-clientes-pierdes.html','¿Cuántos clientes pierdes? Autodiagnóstico'], ca:['cuantos-clientes-pierdes-ca.html','Quants clients perds? Autodiagnòstic'], en:['cuantos-clientes-pierdes-en.html','How many customers are you losing? Self-check'] };
const QUIZ = {
  es:{ file:'cuantos-clientes-pierdes.html', crumb:'Autodiagnóstico', topic:'el autodiagnóstico',
    title:'¿Cuántos clientes pierdes? Autodiagnóstico en 2 minutos | Polar Consulting Group',
    desc:'Seis preguntas para ver en qué puntos se escapan los clientes de tu empresa: tiempo de respuesta, consultas fuera de horario, registro, seguimiento de presupuestos y coste por cliente.',
    h1:['¿Cuántos clientes pierdes?','Compruébalo en 2 minutos.'],
    lead:'Seis preguntas sobre qué pasa hoy con cada contacto que llega a tu empresa. Al final ves en qué puntos se escapan clientes y por dónde empezaríamos. Se calcula en tu navegador: no guardamos ni enviamos nada.',
    l_quiz:'Autodiagnóstico', l_how:'Cómo funciona', l_points:'Los cinco puntos de fuga', l_faq:'Preguntas frecuentes',
    q:[
      {k:'resp', t:'¿Cuánto tardáis en responder a una consulta nueva?', s:'Primera respuesta', o:[['Menos de 5 minutos',0],['Menos de 1 hora',1],['El mismo día',1],['Más de un día',1]]},
      {k:'night', t:'¿Qué pasa con las consultas que llegan de noche o en fin de semana?', s:'Fuera de horario', o:[['Se responden al momento',0],['Se responden al día siguiente',1],['Depende de quién las vea',1]]},
      {k:'crm', t:'¿Dónde queda registrado cada contacto?', s:'Registro', o:[['En un CRM, automáticamente',0],['En un CRM, a mano',1],['En Excel, el correo o el móvil',1],['No se registra',1]]},
      {k:'follow', t:'Enviáis un presupuesto y el cliente no contesta. ¿Qué pasa?', s:'Presupuestos sin respuesta', o:[['Hay un seguimiento automático',0],['El comercial insiste cuando puede',1],['No se le vuelve a escribir',1]]},
      {k:'cost', t:'¿Sabéis cuánto os cuesta conseguir un cliente en cada canal?', s:'Coste por cliente', o:[['Sí, por canal',0],['Más o menos',1],['No',1]]}
    ],
    ch:{t:'¿Por dónde os llegan las consultas?', h:'Puedes marcar varias', o:['WhatsApp','Formulario de la web','Teléfono','Email','Anuncios','Recomendación']},
    r:{kicker:'Tu resultado', of:'de 5', unit:'puntos de fuga', none:'Responde las cinco primeras preguntas para ver tu resultado.', partial:'Llevas {n} de 5 respuestas.',
       lv:['Pocos puntos de fuga. Aun así, en 20 minutos revisamos si se puede atraer más con el mismo presupuesto.','Hay puntos concretos donde se escapan clientes. Suelen ser los más rápidos de arreglar.','Se están escapando clientes en varios puntos del camino. Antes de invertir más en atraer, conviene tapar estas fugas.'],
       start:'Por dónde empezaríamos', ok:'Lo que ya tenéis bien',
       wa:'Enviarnos el resultado por WhatsApp', call:'Llamar', note:'Orientativo, a partir de tus respuestas. No guardamos ni enviamos nada: el mensaje solo sale si abres WhatsApp y lo envías tú.'},
    fix:{resp:['Respuesta al momento','Un asistente contesta cada consulta en el primer minuto, pregunta lo necesario y avisa al comercial.','automatizacion-whatsapp.html'],
         night:['Atención también de noche y en fin de semana','Las consultas fuera de horario reciben respuesta y, si hace falta, cita para el primer hueco del lunes.','automatizacion-whatsapp.html'],
         crm:['Cada contacto, en el CRM sin teclear','Web, WhatsApp, teléfono y anuncios entran solos en el CRM con su origen.','implantacion-crm.html'],
         follow:['Seguimiento automático de presupuestos','Recordatorios y mensajes programados para que ningún presupuesto se quede sin respuesta.','implantacion-crm.html'],
         cost:['Coste por cliente medido','Cada lead se sigue del anuncio a la venta para saber qué canal trae clientes y cuál hay que parar.','captacion-leads.html']},
    m:{hi:'Hola, hemos hecho el autodiagnóstico «¿Cuántos clientes pierdes?» en polarconsultinggroup.com.', res:'Resultado: {n} de 5 puntos de fuga.', ch:'Nos llegan consultas por', ask:'¿Lo vemos en una llamada de 20 minutos?'},
    how:[['Respondes seis preguntas','Sobre lo que pasa hoy con cada contacto: cuánto tardáis, qué pasa de noche, dónde se apunta, quién sigue los presupuestos y qué sabéis del coste por cliente.'],
         ['Ves dónde se escapan','El resultado marca cada punto donde se pierde un cliente y lo que ya tenéis bien. Se calcula en tu navegador.'],
         ['Nos lo envías por WhatsApp','Si quieres, el resultado sale en un mensaje ya escrito. Lo envías tú; sin formularios ni registros.'],
         ['Llamada de 20 minutos','Revisamos contigo el resultado y te decimos por dónde empezaríamos. Si encaja, proyecto cerrado desde 5.000 €.']],
    il:{a1:'Una pregunta del autodiagnóstico con varias respuestas', q1:'¿Cuánto tardáis', q1b:'en responder?', a2:'Recorrido de un contacto con los puntos donde se escapa marcados', steps:['Respuesta','Fuera de horario','Registro','Seguimiento','Coste'], leak:'Fuga', a3:'El resultado del autodiagnóstico enviado por WhatsApp', head:'Polar', msg:['Hemos hecho el','autodiagnóstico.','¿Lo vemos?'], rep:['Claro. ¿Os va','bien mañana?'], a4:'Llamada de 20 minutos para revisar el resultado', c4:'Llamada · 20 min', l4:['Dónde se escapan','Por dónde empezar','Qué cuesta'] },
    points:'<h2>Los cinco puntos de fuga</h2>'+
      '<p>Casi todas las empresas que facturan varios millones invierten en que les llegue gente: comerciales, ferias, web, anuncios, catálogo. Lo que pasa después de que alguien pregunta suele estar menos cuidado. Este autodiagnóstico mira solo eso: el camino entre la primera consulta y la venta, y los cinco puntos donde más a menudo se pierde un cliente que ya había levantado la mano.</p>'+
      '<h3>1. La primera respuesta</h3><p>Quien pide un presupuesto rara vez pregunta a una sola empresa. Si escribe a las 10:15 y la respuesta llega a las 13:00, lo normal es que ya esté hablando con otro. No hace falta que la primera respuesta cierre nada: basta con que llegue en el primer minuto, confirme que se ha recibido, pregunte lo que el comercial necesitará saber y diga cuándo le llamarán.</p>'+
      '<h3>2. Las consultas fuera de horario</h3><p>Muchas consultas llegan cuando el equipo no está: a última hora de la tarde, el sábado por la mañana, en agosto. El gerente que mira proveedores el domingo por la noche escribe a dos o tres empresas. La que le contesta esa misma noche con una cita para el lunes a las 9:30 parte con ventaja.</p>'+
      '<h3>3. Dónde se apunta cada contacto</h3><p>Si los contactos viven en el correo de cada comercial, en el WhatsApp de su móvil y en un Excel que se actualiza los viernes, no hay forma de saber cuántos llegaron, cuántos se atendieron y cuántos se quedaron por el camino. Un CRM solo funciona si los contactos entran solos, con su origen, sin que nadie tenga que copiarlos.</p>'+
      '<h3>4. Los presupuestos sin respuesta</h3><p>Es la fuga más cara, porque el cliente ya estaba interesado y el trabajo de preparar la oferta ya está hecho. Cuando el cliente no contesta, la mayoría de equipos insiste una vez, como mucho, y cuando se acuerda. Un seguimiento programado (un recordatorio al comercial a los tres días, un mensaje a la semana) recupera presupuestos que se daban por perdidos.</p>'+
      '<h3>5. El coste de cada cliente</h3><p>Sin saber cuánto cuesta un cliente en cada canal, el presupuesto de marketing se reparte por costumbre. Medirlo exige seguir cada contacto desde el anuncio o la página por la que entró hasta la factura. Con ese dato se decide dónde poner el siguiente euro y qué hay que parar.</p>'+
      '<p>Venimos de hacer crecer un grupo de clínicas de 3 a más de 50 centros, donde cada consulta sin respuesta era un paciente que se iba a otro sitio. Revisamos estos cinco puntos en cada empresa con la que empezamos a trabajar, porque suelen ser los más rápidos de arreglar. Si quieres profundizar, lee <a href="/por-que-se-pierden-los-leads.html">por qué se pierden los leads que llegan por la web</a>.</p>',
    faq:[['¿Qué hacéis con mis respuestas?','Nada: el resultado se calcula en tu navegador y no se guarda ni se envía a ningún sitio. Solo nos llega si pulsas el botón de WhatsApp y envías tú el mensaje ya escrito.'],
         ['¿Qué quiere decir un punto de fuga?','Un momento del camino entre la primera consulta y la venta en el que, por cómo se trabaja hoy, es fácil que un cliente interesado se vaya a otra empresa. No es una cifra de clientes perdidos: para calcularla hacen falta los datos de tu empresa, y eso es lo que miramos en la llamada.'],
         ['¿Qué pasa en la llamada de 20 minutos?','Repasamos tu resultado, te preguntamos cómo llegan hoy los clientes y te decimos por dónde empezaríamos. Si encaja, te proponemos un proyecto cerrado, desde 5.000 €, en marcha en 3 o 4 semanas. Si no encaja, te lo decimos.'],
         ['¿Para qué empresas tiene sentido?','Para empresas que ya reciben consultas cada semana (por web, WhatsApp, teléfono o comerciales) y facturan varios millones: industria, distribución, salud, automoción, inmobiliaria y servicios, en Mataró, el Maresme y Barcelona.']] },
  ca:{ file:'cuantos-clientes-pierdes-ca.html', crumb:'Autodiagnòstic', topic:'l’autodiagnòstic',
    title:'Quants clients perds? Autodiagnòstic en 2 minuts | Polar Consulting Group',
    desc:'Sis preguntes per veure en quins punts s’escapen els clients de la teva empresa: temps de resposta, consultes fora d’horari, registre, seguiment de pressupostos i cost per client.',
    h1:['Quants clients perds?','Comprova-ho en 2 minuts.'],
    lead:'Sis preguntes sobre què passa avui amb cada contacte que arriba a la teva empresa. Al final veus en quins punts s’escapen clients i per on començaríem. Es calcula al teu navegador: no desem ni enviem res.',
    l_quiz:'Autodiagnòstic', l_how:'Com funciona', l_points:'Els cinc punts de fuga', l_faq:'Preguntes freqüents',
    q:[
      {k:'resp', t:'Quant trigueu a respondre una consulta nova?', s:'Primera resposta', o:[['Menys de 5 minuts',0],['Menys d’1 hora',1],['El mateix dia',1],['Més d’un dia',1]]},
      {k:'night', t:'Què passa amb les consultes que arriben de nit o el cap de setmana?', s:'Fora d’horari', o:[['Es responen al moment',0],['Es responen l’endemà',1],['Depèn de qui les vegi',1]]},
      {k:'crm', t:'On queda registrat cada contacte?', s:'Registre', o:[['En un CRM, automàticament',0],['En un CRM, a mà',1],['En un Excel, el correu o el mòbil',1],['No es registra',1]]},
      {k:'follow', t:'Envieu un pressupost i el client no contesta. Què passa?', s:'Pressupostos sense resposta', o:[['Hi ha un seguiment automàtic',0],['El comercial insisteix quan pot',1],['No se li torna a escriure',1]]},
      {k:'cost', t:'Sabeu quant us costa aconseguir un client a cada canal?', s:'Cost per client', o:[['Sí, per canal',0],['Més o menys',1],['No',1]]}
    ],
    ch:{t:'Per on us arriben les consultes?', h:'Pots marcar-ne diverses', o:['WhatsApp','Formulari del web','Telèfon','Email','Anuncis','Recomanació']},
    r:{kicker:'El teu resultat', of:'de 5', unit:'punts de fuga', none:'Respon les cinc primeres preguntes per veure el teu resultat.', partial:'Portes {n} de 5 respostes.',
       lv:['Pocs punts de fuga. Tot i així, en 20 minuts revisem si es pot atreure més amb el mateix pressupost.','Hi ha punts concrets on s’escapen clients. Solen ser els més ràpids d’arreglar.','S’estan escapant clients en diversos punts del camí. Abans d’invertir més a atreure, convé tapar aquestes fugues.'],
       start:'Per on començaríem', ok:'El que ja teniu bé',
       wa:'Envia’ns el resultat per WhatsApp', call:'Trucar', note:'Orientatiu, a partir de les teves respostes. No desem ni enviem res: el missatge només surt si obres WhatsApp i l’envies tu.'},
    fix:{resp:['Resposta al moment','Un assistent contesta cada consulta el primer minut, pregunta el necessari i avisa el comercial.','automatizacion-whatsapp-ca.html'],
         night:['Atenció també de nit i el cap de setmana','Les consultes fora d’horari reben resposta i, si cal, cita per al primer forat del dilluns.','automatizacion-whatsapp-ca.html'],
         crm:['Cada contacte, al CRM sense teclejar','Web, WhatsApp, telèfon i anuncis entren sols al CRM amb el seu origen.','implantacion-crm-ca.html'],
         follow:['Seguiment automàtic de pressupostos','Recordatoris i missatges programats perquè cap pressupost quedi sense resposta.','implantacion-crm-ca.html'],
         cost:['Cost per client mesurat','Cada lead se segueix de l’anunci a la venda per saber quin canal porta clients i quin cal aturar.','captacion-leads-ca.html']},
    m:{hi:'Hola, hem fet l’autodiagnòstic «Quants clients perds?» a polarconsultinggroup.com.', res:'Resultat: {n} de 5 punts de fuga.', ch:'Ens arriben consultes per', ask:'Ho mirem en una trucada de 20 minuts?'},
    how:[['Respons sis preguntes','Sobre què passa avui amb cada contacte: quant trigueu, què passa de nit, on s’apunta, qui segueix els pressupostos i què sabeu del cost per client.'],
         ['Veus on s’escapen','El resultat marca cada punt on es perd un client i el que ja teniu bé. Es calcula al teu navegador.'],
         ['Ens l’envies per WhatsApp','Si vols, el resultat surt en un missatge ja escrit. L’envies tu; sense formularis ni registres.'],
         ['Trucada de 20 minuts','Revisem amb tu el resultat i et diem per on començaríem. Si encaixa, projecte tancat des de 5.000 €.']],
    il:{a1:'Una pregunta de l’autodiagnòstic amb diverses respostes', q1:'Quant trigueu', q1b:'a respondre?', a2:'Recorregut d’un contacte amb els punts on s’escapa marcats', steps:['Resposta','Fora d’horari','Registre','Seguiment','Cost'], leak:'Fuga', a3:'El resultat de l’autodiagnòstic enviat per WhatsApp', head:'Polar', msg:['Hem fet','l’autodiagnòstic.','Ho mirem?'], rep:['És clar. Us va','bé demà?'], a4:'Trucada de 20 minuts per revisar el resultat', c4:'Trucada · 20 min', l4:['On s’escapen','Per on començar','Què costa'] },
    points:'<h2>Els cinc punts de fuga</h2>'+
      '<p>Gairebé totes les empreses que facturen diversos milions inverteixen perquè els arribi gent: comercials, fires, web, anuncis, catàleg. El que passa després que algú pregunta sol estar menys cuidat. Aquest autodiagnòstic mira només això: el camí entre la primera consulta i la venda, i els cinc punts on més sovint es perd un client que ja havia aixecat la mà.</p>'+
      '<h3>1. La primera resposta</h3><p>Qui demana un pressupost poques vegades pregunta a una sola empresa. Si escriu a les 10:15 i la resposta arriba a les 13:00, el normal és que ja estigui parlant amb un altre. No cal que la primera resposta tanqui res: n’hi ha prou que arribi el primer minut, confirmi que s’ha rebut, pregunti el que el comercial necessitarà saber i digui quan el trucaran.</p>'+
      '<h3>2. Les consultes fora d’horari</h3><p>Moltes consultes arriben quan l’equip no hi és: a última hora de la tarda, el dissabte al matí, a l’agost. El gerent que mira proveïdors diumenge a la nit escriu a dues o tres empreses. La que li contesta aquella mateixa nit amb una cita per al dilluns a les 9:30 surt amb avantatge.</p>'+
      '<h3>3. On s’apunta cada contacte</h3><p>Si els contactes viuen al correu de cada comercial, al WhatsApp del seu mòbil i en un Excel que s’actualitza els divendres, no hi ha manera de saber quants en van arribar, quants es van atendre i quants es van quedar pel camí. Un CRM només funciona si els contactes hi entren sols, amb el seu origen, sense que ningú els hagi de copiar.</p>'+
      '<h3>4. Els pressupostos sense resposta</h3><p>És la fuga més cara, perquè el client ja estava interessat i la feina de preparar l’oferta ja està feta. Quan el client no contesta, la majoria d’equips insisteixen una vegada, com a molt, i quan se’n recorden. Un seguiment programat (un recordatori al comercial al cap de tres dies, un missatge a la setmana) recupera pressupostos que es donaven per perduts.</p>'+
      '<h3>5. El cost de cada client</h3><p>Sense saber quant costa un client a cada canal, el pressupost de màrqueting es reparteix per costum. Mesurar-ho exigeix seguir cada contacte des de l’anunci o la pàgina per on va entrar fins a la factura. Amb aquesta dada es decideix on posar el següent euro i què cal aturar.</p>'+
      '<p>Venim de fer créixer un grup de clíniques de 3 a més de 50 centres, on cada consulta sense resposta era un pacient que se n’anava a un altre lloc. Revisem aquests cinc punts a cada empresa amb què comencem a treballar, perquè solen ser els més ràpids d’arreglar. Si vols aprofundir-hi, llegeix <a href="/por-que-se-pierden-los-leads-ca.html">per què es perden els leads que arriben pel web</a>.</p>',
    faq:[['Què feu amb les meves respostes?','Res: el resultat es calcula al teu navegador i no es desa ni s’envia enlloc. Només ens arriba si prems el botó de WhatsApp i envies tu el missatge ja escrit.'],
         ['Què vol dir un punt de fuga?','Un moment del camí entre la primera consulta i la venda en què, per com es treballa avui, és fàcil que un client interessat se’n vagi a una altra empresa. No és una xifra de clients perduts: per calcular-la calen les dades de la teva empresa, i això és el que mirem a la trucada.'],
         ['Què passa a la trucada de 20 minuts?','Repassem el teu resultat, et preguntem com arriben avui els clients i et diem per on començaríem. Si encaixa, et proposem un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes. Si no encaixa, t’ho diem.'],
         ['Per a quines empreses té sentit?','Per a empreses que ja reben consultes cada setmana (pel web, WhatsApp, telèfon o comercials) i facturen diversos milions: indústria, distribució, salut, automoció, immobiliària i serveis, a Mataró, el Maresme i Barcelona.']] },
  en:{ file:'cuantos-clientes-pierdes-en.html', crumb:'Self-check', topic:'the self-check',
    title:'How many customers are you losing? A 2-minute self-check | Polar Consulting Group',
    desc:'Six questions to see where your company’s customers slip away: response time, out-of-hours enquiries, record-keeping, quote follow-up and cost per customer.',
    h1:['How many customers are you losing?','Find out in 2 minutes.'],
    lead:'Six questions about what happens today to every contact that reaches your company. At the end you see where customers slip away and where we would start. It is calculated in your browser: we store and send nothing.',
    l_quiz:'Self-check', l_how:'How it works', l_points:'The five leak points', l_faq:'Frequently asked questions',
    q:[
      {k:'resp', t:'How long do you take to reply to a new enquiry?', s:'First reply', o:[['Under 5 minutes',0],['Under 1 hour',1],['The same day',1],['More than a day',1]]},
      {k:'night', t:'What happens to enquiries that arrive at night or at the weekend?', s:'Out of hours', o:[['They are answered right away',0],['They are answered the next day',1],['It depends on who sees them',1]]},
      {k:'crm', t:'Where is each contact recorded?', s:'Record-keeping', o:[['In a CRM, automatically',0],['In a CRM, by hand',1],['In Excel, email or a phone',1],['It isn’t recorded',1]]},
      {k:'follow', t:'You send a quote and the customer doesn’t reply. What happens?', s:'Unanswered quotes', o:[['There is automatic follow-up',0],['The rep chases when they can',1],['Nobody writes again',1]]},
      {k:'cost', t:'Do you know what it costs you to win a customer in each channel?', s:'Cost per customer', o:[['Yes, by channel',0],['More or less',1],['No',1]]}
    ],
    ch:{t:'How do enquiries reach you?', h:'You can tick several', o:['WhatsApp','Website form','Phone','Email','Ads','Referral']},
    r:{kicker:'Your result', of:'of 5', unit:'leak points', none:'Answer the first five questions to see your result.', partial:'You have answered {n} of 5.',
       lv:['Few leak points. Even so, in 20 minutes we can check whether you could attract more with the same budget.','There are specific points where customers slip away. They are usually the quickest to fix.','Customers are slipping away at several points along the way. Before investing more in attracting them, it is worth plugging these leaks.'],
       start:'Where we would start', ok:'What you already do well',
       wa:'Send us the result on WhatsApp', call:'Call', note:'Indicative, based on your answers. We store and send nothing: the message only goes out if you open WhatsApp and send it yourself.'},
    fix:{resp:['Instant reply','An assistant answers every enquiry within the first minute, asks what is needed and alerts the sales rep.','automatizacion-whatsapp-en.html'],
         night:['Cover at night and at weekends too','Out-of-hours enquiries get a reply and, if needed, an appointment for the first slot on Monday.','automatizacion-whatsapp-en.html'],
         crm:['Every contact in the CRM, with no typing','Website, WhatsApp, phone and ads go into the CRM automatically, with their source.','implantacion-crm-en.html'],
         follow:['Automatic quote follow-up','Reminders and scheduled messages so no quote goes unanswered.','implantacion-crm-en.html'],
         cost:['Cost per customer measured','Every lead is tracked from the ad to the sale so you know which channel brings customers and which to stop.','captacion-leads-en.html']},
    m:{hi:'Hi, we took the “How many customers are you losing?” self-check at polarconsultinggroup.com.', res:'Result: {n} of 5 leak points.', ch:'Enquiries reach us via', ask:'Shall we go through it on a 20-minute call?'},
    how:[['You answer six questions','About what happens today to each contact: how long you take, what happens at night, where it is noted down, who follows up quotes and what you know about cost per customer.'],
         ['You see where they slip away','The result marks every point where a customer is lost and what you already do well. It is calculated in your browser.'],
         ['You send it to us on WhatsApp','If you like, the result goes into a ready-written message. You send it; no forms, no sign-ups.'],
         ['A 20-minute call','We go through the result with you and tell you where we would start. If it fits, a fixed project from €5,000.']],
    il:{a1:'A self-check question with several answers', q1:'How long do you', q1b:'take to reply?', a2:'A contact’s journey with the points where it slips away marked', steps:['Reply','Out of hours','Record','Follow-up','Cost'], leak:'Leak', a3:'The self-check result sent on WhatsApp', head:'Polar', msg:['We took the','self-check.','Shall we talk?'], rep:['Sure. Does','tomorrow suit?'], a4:'A 20-minute call to go through the result', c4:'Call · 20 min', l4:['Where they slip away','Where to start','What it costs'] },
    points:'<h2>The five leak points</h2>'+
      '<p>Almost every company turning over several million invests in getting people to come to it: sales reps, trade fairs, website, ads, catalogue. What happens after someone asks is usually less well looked after. This self-check looks only at that: the path between the first enquiry and the sale, and the five points where a customer who had already put their hand up is most often lost.</p>'+
      '<h3>1. The first reply</h3><p>Whoever asks for a quote rarely asks just one company. If they write at 10:15 and the reply arrives at 13:00, they are probably already talking to someone else. The first reply doesn’t need to close anything: it only has to arrive within the first minute, confirm receipt, ask what the sales rep will need to know and say when they will be called.</p>'+
      '<h3>2. Out-of-hours enquiries</h3><p>Many enquiries arrive when the team isn’t there: late in the afternoon, on Saturday morning, in August. The manager looking at suppliers on Sunday night writes to two or three companies. The one that answers that same night with an appointment for Monday at 9:30 starts with an advantage.</p>'+
      '<h3>3. Where each contact is noted down</h3><p>If contacts live in each rep’s inbox, in the WhatsApp on their phone and in an Excel file updated on Fridays, there is no way of knowing how many arrived, how many were dealt with and how many fell by the wayside. A CRM only works if contacts come in automatically, with their source, without anyone having to copy them.</p>'+
      '<h3>4. Unanswered quotes</h3><p>It is the most expensive leak, because the customer was already interested and the work of preparing the offer is already done. When the customer doesn’t reply, most teams chase once at most, and only when they remember. Scheduled follow-up (a reminder to the rep after three days, a message after a week) recovers quotes that had been written off.</p>'+
      '<h3>5. The cost of each customer</h3><p>Without knowing what a customer costs in each channel, the marketing budget is split out of habit. Measuring it means tracking each contact from the ad or page it came in through all the way to the invoice. That figure decides where to put the next euro and what to stop.</p>'+
      '<p>We grew a group of clinics from 3 to more than 50 centres, where every unanswered enquiry was a patient who went elsewhere. We review these five points in every company we start working with, because they are usually the quickest to fix. To go deeper, read <a href="/'+pageFile('G_LEADS','en')+'">why leads that arrive through the website get lost</a>'+(EN_PAGES.G_LEADS?'':' (in Spanish)')+'.</p>',
    faq:[['What do you do with my answers?','Nothing: the result is calculated in your browser and is neither stored nor sent anywhere. It only reaches us if you press the WhatsApp button and send the ready-written message yourself.'],
         ['What does a leak point mean?','A moment on the path between the first enquiry and the sale where, given how things work today, an interested customer can easily go to another company. It is not a count of lost customers: working that out needs your company’s data, and that is what we look at on the call.'],
         ['What happens on the 20-minute call?','We go through your result, ask how customers reach you today and tell you where we would start. If it fits, we propose a fixed project, from €5,000, live in 3 to 4 weeks. If it doesn’t fit, we tell you.'],
         ['Which companies is it for?','Companies that already receive enquiries every week (through the website, WhatsApp, phone or sales reps) and turn over several million: industry, distribution, healthcare, automotive, real estate and services, in Mataró, the Maresme and Barcelona.']] }
};
function howQuiz(lang){
  const Q = QUIZ[lang], L = Q.il, opts = Q.q[0].o;
  return [
    [Q.how[0][0], Q.how[0][1], ilSvg(L.a1,
      ilCard(26,22,268,186,'')+'<text x="44" y="52" font-size="14" font-weight="700" fill="'+IL.ink+'">'+L.q1+'</text><text x="44" y="70" font-size="14" font-weight="700" fill="'+IL.ink+'">'+L.q1b+'</text>'+
      opts.map((o,i)=>{const y=88+i*28;return (i===2?ilPill(44,y,150,o[0],IL.ink,IL.paper):ilPill(44,y,150,o[0],IL.paper,IL.ink)+'<rect x="44" y="'+y+'" width="150" height="20" rx="10" fill="none" stroke="'+IL.ink+'" stroke-opacity=".25"/>');}).join('')+
      '<circle cx="246" cy="62" r="18" fill="'+IL.y+'"/><text x="246" y="67" font-size="13" font-weight="700" text-anchor="middle" fill="'+IL.ink+'">1/6</text>')],
    [Q.how[1][0], Q.how[1][1], ilSvg(L.a2,
      ilCard(26,22,268,186,'')+'<line x1="52" y1="52" x2="52" y2="180" stroke="'+IL.ink+'" stroke-opacity=".18" stroke-width="2"/>'+
      L.steps.map((s,i)=>{const y=52+i*32, bad=(i===0||i===3);return (bad?'<circle cx="52" cy="'+y+'" r="8" fill="'+IL.y+'" stroke="'+IL.ink+'" stroke-width="1.5"/>':ilCheck(52,y))+
        '<text x="70" y="'+(y+4)+'" font-size="11" font-weight="'+(bad?'700':'500')+'" fill="'+IL.ink+'">'+s+'</text>'+(bad?ilPill(214,y-10,60,L.leak,IL.ink,IL.paper):'');}).join(''))],
    [Q.how[2][0], Q.how[2][1], ilSvg(L.a3, ilPhone(L.head,
      '<rect x="112" y="84" width="112" height="56" rx="10" fill="'+IL.ink+'"/>'+ilLines(122,102,L.msg,10,IL.paper,14)+
      '<rect x="98" y="150" width="104" height="40" rx="10" fill="'+IL.soft+'"/>'+ilLines(108,167,L.rep,10,IL.ink,14)+
      '<rect x="112" y="200" width="112" height="20" rx="10" fill="'+IL.y+'"/>'+ilBar(124,206,60,IL.ink)))],
    [Q.how[3][0], Q.how[3][1], ilSvg(L.a4,
      ilCard(36,22,248,186,'')+ilPill(56,40,120,L.c4,IL.y,IL.ink)+
      L.l4.map((x,i)=>{const y=92+i*34;return '<rect x="52" y="'+(y-14)+'" width="216" height="28" rx="7" fill="'+IL.soft+'"/>'+ilCheck(70,y)+'<text x="86" y="'+(y+4)+'" font-size="11" fill="'+IL.ink+'">'+x+'</text>';}).join(''))]
  ];
}
function quizPage(lang){
  const Q = QUIZ[lang], t = T[lang], pad = i => '0'+(i+1), home = HOME_OF[lang];
  const radios = (q,qi) => '<fieldset class="fld"><legend><span>'+pad(qi)+' · '+q.t+'</span></legend><div class="chips">'+q.o.map((o,i)=>'<label class="chip"><input type="radio" name="lq-'+q.k+'" value="'+i+'"><span>'+o[0]+'</span></label>').join('')+'</div></fieldset>';
  const data = {wa:WA, q:Q.q.map(q=>({k:q.k, s:q.s, o:q.o})), ch:Q.ch.o, r:Q.r, fix:Q.fix, m:Q.m};
  const body = '<header class="hero page-hero" id="top"><div class="wrap"><p class="label"><a href="'+home+'">Polar</a> / '+Q.crumb+'</p>'+
    '<h1><b class="ln"><i>'+Q.h1[0]+'</i></b> <b class="ln dim"><i>'+Q.h1[1]+'</i></b></h1><p class="lead" data-in style="--d:.45s">'+Q.lead+'</p>'+
    '<div class="hero-cta" data-in style="--d:.55s"><a href="#autodiagnostico" class="btn btn-ink">'+({ca:'Començar',en:'Start',es:'Empezar'})[lang]+' ↓</a></div></div></header>\n'+
    '<main id="main">\n'+
    '<section class="diag" id="autodiagnostico"><div class="wrap"><p class="section-label" data-in>'+Q.l_quiz+'</p>'+
    '<div class="diag-grid" data-in style="--d:.1s"><form class="diag-form" id="lq-form" novalidate onsubmit="return false">'+
      Q.q.map(radios).join('')+
      '<fieldset class="fld"><legend><span>06 · '+Q.ch.t+'</span><output>'+Q.ch.h+'</output></legend><div class="chips">'+Q.ch.o.map((o,i)=>'<label class="chip"><input type="checkbox" name="lq-ch" value="'+i+'"><span>'+o+'</span></label>').join('')+'</div></fieldset>'+
    '</form>'+
    '<aside class="diag-result" id="lq-result" aria-live="polite"><p class="diag-kicker">'+Q.r.kicker+'</p>'+
      '<p class="diag-big"><span id="lq-n">–</span><small>'+Q.r.of+' '+Q.r.unit+'</small></p>'+
      '<p class="diag-sub" id="lq-sub">'+Q.r.none+'</p>'+
      '<div id="lq-start" hidden><p class="diag-kicker diag-kicker-2">'+Q.r.start+'</p><ol class="diag-actions" id="lq-actions"></ol></div>'+
      '<div id="lq-okwrap" hidden><p class="diag-kicker diag-kicker-2">'+Q.r.ok+'</p><p class="diag-sub" id="lq-ok"></p></div>'+
      '<div class="diag-cta"><a id="lq-wa" href="https://wa.me/'+WA+'?text='+encodeURIComponent(Q.m.hi+' '+Q.m.ask)+'" class="btn btn-wa" target="_blank" rel="noopener" data-cta="autodiagnostico">'+WAICON+' '+Q.r.wa+'</a>'+
      '<a href="tel:+'+WA+'" class="btn btn-line" data-cta="autodiagnostico">'+Q.r.call+' '+WA_DISPLAY+'</a></div>'+
      '<p class="diag-note">'+Q.r.note+'</p>'+
    '</aside></div></div>'+
    '<script type="application/json" id="lq-data">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</'+'script></section>\n'+
    '<section id="como-funciona"><div class="wrap"><h2 class="label" data-in>'+Q.l_how+'</h2><div class="steps">'+howQuiz(lang).map((h,i)=>'<div class="step" data-in style="--d:'+(i*.1)+'s">'+h[2]+'<span>'+pad(i)+'</span><h3>'+h[0]+'</h3><p>'+h[1]+'</p></div>').join('')+'</div></div></section>\n'+
    '<section><div class="wrap"><article class="prose">'+Q.points+'</article></div></section>\n'+
    guideCta(lang, Q.topic)+
    '<section id="faq"><div class="wrap"><h2 class="label" data-in>'+Q.l_faq+'</h2><div class="rows plain">'+Q.faq.map((q,i)=>'<article class="row" data-in style="--d:'+(i*.08)+'s"><span class="row-n">'+pad(i)+'</span><h3>'+q[0]+'</h3><p>'+q[1]+'</p></article>').join('')+'</div></div></section>\n'+
    '</main>';
  const url = BASE+'/'+Q.file;
  const ld = {"@context":"https://schema.org","@graph":[
    {"@type":"WebPage","url":url,"name":Q.title,"description":Q.desc,"inLanguage":lang,"publisher":{"@type":"Organization","name":"Polar Consulting Group","url":BASE+'/'}},
    {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Polar Consulting Group","item":BASE+home},{"@type":"ListItem","position":2,"name":Q.h1[0],"item":url}]},
    {"@type":"FAQPage","mainEntity":Q.faq.map(q=>({"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}))}
  ]};
  return docPage({lang, file:Q.file, title:Q.title, desc:Q.desc, body, ld, alts:QUIZ_ALTS});
}

// ---------- Legal page (Spanish). Draft: have it reviewed before relying on it. ----------
function legalPage(lang){
  if(lang && lang!=='es') return legalPageTr(lang);
  const owner = 'POLAR CONSULTING GROUP 33 SL', addr = 'Carrer Mallorca 312, 2-1, 08037 Barcelona';
  const body = '<header class="hero page-hero" id="top"><div class="wrap"><h1><b class="ln"><i>Aviso legal,</i></b> <b class="ln dim"><i>privacidad y cookies.</i></b></h1></div></header>\n<main id="main"><section><div class="wrap prose">'+
  '<h2 id="aviso">Aviso legal</h2>'+
  '<p>Este sitio web, polarconsultinggroup.com, es titularidad de '+owner+', con NIF B75764274 y domicilio en '+addr+'. Puedes contactar en <a href="mailto:'+EMAIL+'">'+EMAIL+'</a>.</p>'+
  '<p>El sitio informa sobre los servicios de consultoría tecnológica de la empresa. Los textos, el diseño y el código son propiedad de su titular o se usan con licencia, y no pueden reproducirse sin permiso.</p>'+
  '<p>La calculadora de diagnóstico ofrece estimaciones orientativas a partir de los datos que introduces y de los supuestos que se indican junto al resultado. No constituye un presupuesto ni una garantía de resultados.</p>'+
  '<p>Este sitio se rige por la legislación española.</p>'+
  '<h2 id="privacidad">Política de privacidad</h2>'+
  '<h3>Responsable</h3><p>'+owner+', NIF B75764274, '+addr+'. Contacto: <a href="mailto:'+EMAIL+'">'+EMAIL+'</a>.</p>'+
  '<h3>Qué datos tratamos</h3><ul><li>Los que nos envías con el formulario del diagnóstico: tu email, el nombre de tu empresa si lo indicas y las respuestas de la calculadora.</li><li>Los que nos facilitas al escribirnos por WhatsApp o por correo electrónico.</li><li>Datos de navegación recogidos con Google Analytics, solo si aceptas las cookies.</li></ul>'+
  '<h3>Para qué y con qué base</h3><p>Usamos tus datos para responder a tu solicitud y enviarte la información que pides, sobre la base de tu consentimiento y de la aplicación de medidas previas a un posible contrato. Los datos de navegación se usan para medir el uso de la web, sobre la base de tu consentimiento.</p>'+
  '<h3>Quién interviene</h3><p>Para prestar el servicio usamos proveedores que tratan datos por nuestra cuenta: Web3Forms (envío del formulario), Google (analítica), GitHub (alojamiento de la web), nuestro proveedor de correo electrónico y WhatsApp, si eliges escribirnos por ese canal. Algunos de ellos pueden tratar datos fuera del Espacio Económico Europeo. No vendemos ni cedemos tus datos a terceros para sus propios fines.</p>'+
  '<h3>Cuánto tiempo</h3><p>Conservamos tus datos mientras dure la relación contigo o hasta que nos pidas que los eliminemos, y después solo durante los plazos que exija la ley.</p>'+
  '<h3>Tus derechos</h3><p>Puedes acceder a tus datos, rectificarlos, suprimirlos, oponerte a su tratamiento, limitarlo o pedir su portabilidad escribiendo a <a href="mailto:'+EMAIL+'">'+EMAIL+'</a>. Puedes retirar tu consentimiento en cualquier momento. Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>'+
  '<h2 id="cookies">Política de cookies</h2>'+
  '<p>Este sitio no instala cookies de analítica hasta que las aceptas. Si aceptas, se carga Google Analytics, que usa cookies propias de este dominio (como <code>_ga</code>) para distinguir visitantes y medir el uso de la web.</p>'+
  '<p>Tu elección se guarda en el almacenamiento local de tu navegador con el nombre <code>polar-consent</code>, para no volver a preguntarte. La calculadora de diagnóstico funciona en tu navegador y no guarda nada.</p>'+
  '<p>Puedes cambiar tu elección cuando quieras con el enlace «Cookies» que aparece al pie de cada página, o borrando los datos de este sitio en tu navegador.</p>'+
  '</div></section></main>';
  return docPage({file:'legal.html', alts:LEGAL_ALTS, title:'Aviso legal, privacidad y cookies | Polar Consulting Group', desc:'Aviso legal, política de privacidad y política de cookies de polarconsultinggroup.com.', body});
}

function legalPageTr(lang){
  const owner = 'POLAR CONSULTING GROUP 33 SL', addr = 'Carrer Mallorca 312, 2-1, 08037 Barcelona', mail = '<a href="mailto:'+EMAIL+'">'+EMAIL+'</a>';
  const X = lang==='ca' ? {
    h1:['Avís legal,','privacitat i galetes.'], title:'Avís legal, privacitat i galetes | Polar Consulting Group', desc:'Avís legal, política de privacitat i política de galetes de polarconsultinggroup.com.',
    a_h:'Avís legal',
    a:['Aquest lloc web, polarconsultinggroup.com, és titularitat de '+owner+', amb NIF B75764274 i domicili a '+addr+'. Pots contactar a '+mail+'.',
       'El lloc informa sobre els serveis de consultoria tecnològica de l’empresa. Els textos, el disseny i el codi són propietat del seu titular o es fan servir amb llicència, i no es poden reproduir sense permís.',
       'La calculadora de diagnòstic ofereix estimacions orientatives a partir de les dades que introdueixes i dels supòsits que s’indiquen al costat del resultat. No constitueix un pressupost ni una garantia de resultats.',
       'Aquest lloc es regeix per la legislació espanyola.'],
    p_h:'Política de privacitat',
    r_h:'Responsable', r:owner+', NIF B75764274, '+addr+'. Contacte: '+mail+'.',
    d_h:'Quines dades tractem', d:['Les que ens envies amb el formulari del diagnòstic: el teu correu electrònic, el nom de la teva empresa si l’indiques i les respostes de la calculadora.','Les que ens facilites quan ens escrius per WhatsApp o per correu electrònic.','Dades de navegació recollides amb Google Analytics, només si acceptes les galetes.'],
    w_h:'Per a què i amb quina base', w:'Fem servir les teves dades per respondre a la teva sol·licitud i enviar-te la informació que demanes, sobre la base del teu consentiment i de l’aplicació de mesures prèvies a un possible contracte. Les dades de navegació es fan servir per mesurar l’ús del web, sobre la base del teu consentiment.',
    q_h:'Qui hi intervé', q:'Per prestar el servei fem servir proveïdors que tracten dades per compte nostre: Web3Forms (enviament del formulari), Google (analítica), GitHub (allotjament del web), el nostre proveïdor de correu electrònic i WhatsApp, si tries escriure’ns per aquest canal. Alguns d’ells poden tractar dades fora de l’Espai Econòmic Europeu. No venem ni cedim les teves dades a tercers per a les seves pròpies finalitats.',
    t_h:'Quant de temps', t:'Conservem les teves dades mentre duri la relació amb tu o fins que ens demanis que les eliminem, i després només durant els terminis que exigeixi la llei.',
    y_h:'Els teus drets', y:'Pots accedir a les teves dades, rectificar-les, suprimir-les, oposar-te al seu tractament, limitar-lo o demanar-ne la portabilitat escrivint a '+mail+'. Pots retirar el teu consentiment en qualsevol moment. Si creus que no hem atès bé la teva sol·licitud, pots reclamar davant l’Agència Espanyola de Protecció de Dades (aepd.es).',
    c_h:'Política de galetes',
    c:['Aquest lloc no instal·la galetes d’analítica fins que les acceptes. Si acceptes, es carrega Google Analytics, que fa servir galetes pròpies d’aquest domini (com <code>_ga</code>) per distingir visitants i mesurar l’ús del web.',
       'La teva elecció es desa a l’emmagatzematge local del teu navegador amb el nom <code>polar-consent</code>, per no tornar-t’ho a preguntar. La calculadora de diagnòstic funciona al teu navegador i no desa res.',
       'Pots canviar la teva elecció quan vulguis amb l’enllaç “Galetes” que apareix al peu de cada pàgina, o esborrant les dades d’aquest lloc al teu navegador.'],
    note:'Aquest text és una traducció. En cas de discrepància, preval la <a href="/legal.html" hreflang="es">versió en castellà</a>.'
  } : {
    h1:['Legal notice,','privacy and cookies.'], title:'Legal notice, privacy and cookies | Polar Consulting Group', desc:'Legal notice, privacy policy and cookie policy for polarconsultinggroup.com.',
    a_h:'Legal notice',
    a:['This website, polarconsultinggroup.com, is owned by '+owner+', with Spanish tax ID (NIF) B75764274 and registered address at '+addr+'. You can contact us at '+mail+'.',
       'The site provides information about the company’s technology consulting services. The texts, design and code belong to the owner or are used under licence, and may not be reproduced without permission.',
       'The diagnostic calculator gives indicative estimates based on the figures you enter and the assumptions shown next to the result. It is neither a quote nor a guarantee of results.',
       'This site is governed by Spanish law.'],
    p_h:'Privacy policy',
    r_h:'Data controller', r:owner+', NIF B75764274, '+addr+'. Contact: '+mail+'.',
    d_h:'What data we process', d:['The data you send us with the diagnostic form: your email, your company name if you give it and your answers to the calculator.','The data you give us when you write to us by WhatsApp or email.','Browsing data collected with Google Analytics, only if you accept cookies.'],
    w_h:'What for and on what basis', w:'We use your data to reply to your request and send you the information you ask for, on the basis of your consent and of taking steps prior to a possible contract. Browsing data is used to measure use of the website, on the basis of your consent.',
    q_h:'Who is involved', q:'To provide the service we use providers that process data on our behalf: Web3Forms (form delivery), Google (analytics), GitHub (website hosting), our email provider and WhatsApp, if you choose to write to us through that channel. Some of them may process data outside the European Economic Area. We do not sell or pass your data to third parties for their own purposes.',
    t_h:'How long', t:'We keep your data for as long as our relationship with you lasts or until you ask us to delete it, and afterwards only for the periods required by law.',
    y_h:'Your rights', y:'You can access your data, rectify it, erase it, object to its processing, restrict it or request its portability by writing to '+mail+'. You can withdraw your consent at any time. If you believe we have not handled your request properly, you can lodge a complaint with the Spanish Data Protection Agency (aepd.es).',
    c_h:'Cookie policy',
    c:['This site does not set analytics cookies until you accept them. If you accept, Google Analytics is loaded, which uses first-party cookies on this domain (such as <code>_ga</code>) to distinguish visitors and measure use of the website.',
       'Your choice is saved in your browser’s local storage under the name <code>polar-consent</code>, so we don’t ask you again. The diagnostic calculator runs in your browser and saves nothing.',
       'You can change your choice whenever you like with the “Cookies” link at the foot of every page, or by deleting this site’s data in your browser.'],
    note:'This text is a translation. In the event of any discrepancy, the <a href="/legal.html" hreflang="es">Spanish version</a> prevails.'
  };
  const ps = a => a.map(x=>'<p>'+x+'</p>').join('');
  const body = '<header class="hero page-hero" id="top"><div class="wrap"><h1><b class="ln"><i>'+X.h1[0]+'</i></b> <b class="ln dim"><i>'+X.h1[1]+'</i></b></h1></div></header>\n<main id="main"><section><div class="wrap prose">'+
  '<p><em>'+X.note+'</em></p>'+
  '<h2 id="aviso">'+X.a_h+'</h2>'+ps(X.a)+
  '<h2 id="privacidad">'+X.p_h+'</h2>'+
  '<h3>'+X.r_h+'</h3><p>'+X.r+'</p>'+
  '<h3>'+X.d_h+'</h3><ul>'+X.d.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+
  '<h3>'+X.w_h+'</h3><p>'+X.w+'</p>'+
  '<h3>'+X.q_h+'</h3><p>'+X.q+'</p>'+
  '<h3>'+X.t_h+'</h3><p>'+X.t+'</p>'+
  '<h3>'+X.y_h+'</h3><p>'+X.y+'</p>'+
  '<h2 id="cookies">'+X.c_h+'</h2>'+ps(X.c)+
  '</div></section></main>';
  return docPage({lang, file:LEGAL_FILE[lang], title:X.title, desc:X.desc, body, alts:LEGAL_ALTS});
}

function ld(lang){
  const m = META[lang];
  const obj = {
    "@context":"https://schema.org","@type":"ProfessionalService",
    "name":"Polar Consulting Group","description":m.desc,"url":URLS[lang],
    "email":EMAIL,"image":BASE+"/"+OG_IMAGE,"logo":BASE+"/logo.png","priceRange":"€€",
    "inLanguage":lang,
    "areaServed":[{"@type":"Country","name":"Spain"},{"@type":"Place","name":"Europe"},{"@type":"Country","name":"France"},{"@type":"Country","name":"Germany"},{"@type":"Country","name":"Netherlands"},{"@type":"Country","name":"Italy"},{"@type":"Country","name":"Portugal"},{"@type":"Country","name":"Ireland"},{"@type":"Country","name":"United Kingdom"},{"@type":"Country","name":"Switzerland"}],
    "address":{"@type":"PostalAddress","streetAddress":ADDR.street,"postalCode":ADDR.postal,"addressLocality":"Barcelona","addressRegion":"Catalunya","addressCountry":"ES"},"hasMap":MAPS_URL,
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
  const t=T[lang], m=META[lang], n=MIN[lang];
  const pad = i => '0'+(i+1);
  const more = i => { const sv = SERVICES.find(x => x.row===i); return sv ? ' <a class="row-more" href="/'+svcFile(sv,lang)+'">'+({es:'Ver más →',ca:'Veure’n més →',en:'Learn more →'})[lang]+'</a>' : ''; };
  const svc = t.svc.map((s,i) => '<article class="row" style="--i:'+i+'" data-n="'+pad(i)+'"><span class="row-n">'+pad(i)+'</span><h3>'+s[0]+'</h3><p>'+s[1]+more(i)+'</p><span class="row-count" aria-hidden="true">'+pad(i)+' / '+pad(t.svc.length-1)+'</span></article>').join('');
  const procIl = procIllustrations(lang);
  const proc = t.proc.map((s,i) => '<div class="step" data-in style="--d:'+(i*.1)+'s">'+procIl[i]+'<span>'+pad(i)+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>').join('');

  return '<!DOCTYPE html>\n<html lang="'+t.htmllang+'">\n<head>\n'+
  '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n'+
  '<title>'+m.title+'</title>\n'+
  '<meta name="description" content="'+m.desc+'">\n'+
  '<link rel="canonical" href="'+URLS[lang]+'">\n'+altLinks()+'\n'+
  (GSC_TOKEN ? '<meta name="google-site-verification" content="'+GSC_TOKEN+'">\n' : '')+
  '<meta name="theme-color" content="#ffffff">\n'+
  '<link rel="icon" type="image/svg+xml" href="/favicon.svg">\n'+
  '<link rel="icon" type="image/png" sizes="64x64" href="/favicon.png">\n'+
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'+
  '<meta property="og:type" content="website">\n'+
  '<meta property="og:locale" content="'+OGLOC[lang]+'">\n'+
  '<meta property="og:title" content="'+m.socialTitle+'">\n'+
  '<meta property="og:description" content="'+m.socialDesc+'">\n'+
  '<meta property="og:url" content="'+URLS[lang]+'">\n'+
  '<meta property="og:site_name" content="Polar Consulting Group">\n'+
  '<meta property="og:image" content="'+BASE+'/'+OG_IMAGE+'">\n'+
  '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'+
  '<meta name="twitter:card" content="summary_large_image">\n'+
  '<meta name="twitter:title" content="'+m.socialTitle+'">\n'+
  '<meta name="twitter:description" content="'+m.socialDesc+'">\n'+
  '<meta name="twitter:image" content="'+BASE+'/'+OG_IMAGE+'">\n'+
  '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'+
  '<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&display=swap" rel="stylesheet">\n'+
  '<script>document.documentElement.className="js ev-dark";setTimeout(function(){document.documentElement.classList.add("shown")},4000)</'+'script>\n'+
  '<script type="application/ld+json">'+ld(lang)+'</'+'script>\n'+
  '<link rel="stylesheet" href="/polar-experience.css?v='+assetVersion+'">\n<link rel="stylesheet" href="/everest.css?v='+assetVersion+'">\n'+
  '<link rel="preload" as="image" href="/everest-poster.jpg" media="(min-width:761px)">\n<link rel="preload" as="image" href="/everest-poster-m.jpg" media="(max-width:760px)">\n</head>\n<body>\n'+
  '<a href="#main" class="skip">'+t.skip+'</a>\n'+
  '<nav id="nav"><div class="wrap nav-in">'+
    navBrand('#everest')+
    '<div class="nav-right"><div class="lang" role="navigation" aria-label="Idioma">'+langSwitch(lang)+'</div>'+menuButton(lang)+'</div>'+
  '</div></nav>\n'+
  siteMenu(lang, '')+
  everestBlock(lang)+'\n'+
  immersiveHero(lang)+'\n'+
  '<main id="main">\n'+
  '<section class="statement"><div class="wrap"><p class="reveal" data-reveal>'+n.statement+'</p></div></section>\n'+
  caseSection(lang)+'\n'+
  homeQuizSection(lang)+
  aboutSection(lang)+'\n'+
  '<section id="serveis"><div class="wrap"><h2 class="label" data-in>'+t.nav[0]+'</h2><div class="rows">'+svc+'</div></div></section>\n'+
  '<section id="proces"><div class="wrap"><h2 class="label" data-in>'+t.nav[1]+'</h2><div class="steps">'+proc+'</div></div></section>\n'+
  workSection(lang)+
  diagSection(lang)+'\n'+
  placeSection(lang)+
  '<section class="contact" id="contacte"><div class="wrap"><h2 data-in>'+n.contact+'</h2><p class="lead" data-in style="--d:.1s">'+t.cta_p+'</p><div class="hero-cta" data-in style="--d:.2s">'+contactButtons(lang)+'</div></div></section>\n'+
  '</main>\n'+
  siteFooter(lang, '').replace('</body>','<script src="/three.min.js" defer></'+'script>\n<script src="/everest.js?v='+assetVersion+'" defer></'+'script>\n</body>');
}

Object.keys(FILES).forEach(function(lang){ fs.writeFileSync(FILES[lang], page(lang)); console.log('wrote', FILES[lang]); });

// es.html was the Spanish URL before Spanish became the default: keep it as a redirect to /
fs.writeFileSync('es.html', '<!DOCTYPE html>\n<html lang="es">\n<head>\n<meta charset="UTF-8">\n<title>Polar Consulting Group</title>\n<link rel="canonical" href="'+URLS.es+'">\n<meta http-equiv="refresh" content="0; url=/">\n</head>\n<body><a href="/">polarconsultinggroup.com</a></body>\n</html>\n'); console.log('wrote es.html (redirect)');

SERVICES.forEach(function(s){ ['es','ca','en'].forEach(function(l){ fs.writeFileSync(svcFile(s,l), servicePage(s,l)); console.log('wrote', svcFile(s,l)); }); });
fs.writeFileSync('legal.html', legalPage()); console.log('wrote legal.html');
['ca','en'].forEach(l=>{ fs.writeFileSync(LEGAL_FILE[l], legalPage(l)); console.log('wrote '+LEGAL_FILE[l]); });
LOCAL.forEach(function(L){ fs.writeFileSync(L.file, localPage(L)); console.log('wrote', L.file); });
LP.forEach(function(L){ fs.writeFileSync(L.file, lpPage(L)); console.log('wrote', L.file); });
ARTICLES.forEach(function(A){ fs.writeFileSync(A.file, articlePage(A)); console.log('wrote', A.file); });
['es','ca','en'].forEach(function(l){ fs.writeFileSync(QUIZ[l].file, quizPage(l)); console.log('wrote', QUIZ[l].file); });

const sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+
  ['es','ca','en'].map(function(l){
    var alts = ['es','ca','en'].map(function(x){return '    <xhtml:link rel="alternate" hreflang="'+x+'" href="'+URLS[x]+'"/>';}).join('\n')+'\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+URLS.es+'"/>';
    return '  <url>\n    <loc>'+URLS[l]+'</loc>\n'+alts+'\n    <changefreq>monthly</changefreq>\n    <priority>'+(l==='es'?'1.0':'0.8')+'</priority>\n  </url>';
  }).join('\n')+'\n'+
  SERVICES.map(function(s){ return ['es','ca','en'].map(function(l){ return '  <url>\n    <loc>'+BASE+'/'+svcFile(s,l)+'</loc>\n'+['es','ca','en'].map(function(x){return '    <xhtml:link rel="alternate" hreflang="'+x+'" href="'+BASE+'/'+svcFile(s,x)+'"/>';}).join('\n')+'\n    <changefreq>monthly</changefreq>\n    <priority>'+(l==='es'?'0.8':'0.7')+'</priority>\n  </url>'; }).join('\n'); }).join('\n')+'\n'+
  LOCAL.map(function(L){ return '  <url>\n    <loc>'+BASE+'/'+L.file+'</loc>\n'+LOCAL_ALTS.map(function(a){return '    <xhtml:link rel="alternate" hreflang="'+a[0]+'" href="'+BASE+'/'+a[1]+'"/>';}).join('\n')+'\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>'; }).join('\n')+'\n'+
  ['es','ca','en'].map(function(l){ return '  <url>\n    <loc>'+BASE+'/'+QUIZ[l].file+'</loc>\n'+QUIZ_ALTS.map(function(a){return '    <xhtml:link rel="alternate" hreflang="'+a[0]+'" href="'+BASE+'/'+a[1]+'"/>';}).join('\n')+'\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>'; }).join('\n')+'\n'+
  ARTICLES.map(function(A){ return '  <url>\n    <loc>'+BASE+'/'+A.file+'</loc>\n    <lastmod>'+(A.updated||A.date)+'</lastmod>\n'+A.alts.map(function(a){return '    <xhtml:link rel="alternate" hreflang="'+a[0]+'" href="'+BASE+'/'+a[1]+'"/>';}).join('\n')+'\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>'; }).join('\n')+'\n</urlset>\n';
fs.writeFileSync('sitemap.xml', sm); console.log('wrote sitemap.xml');

fs.writeFileSync('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: '+BASE+'/sitemap.xml\n'); console.log('wrote robots.txt');
console.log('done');
