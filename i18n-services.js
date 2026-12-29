// Polar — traducciones de las páginas de servicio (ca, en). El castellano vive en build.js (SERVICES, HOW_*, *_PROSE).
// Los enlaces internos de la prosa usan marcadores {LOCAL} {QUIZ} {G_WA} {G_LEADS} {G_CRM} que build.js resuelve por idioma.

const UI = {
  es:{ solve:'Qué resolvemos', how:'Cómo funciona', incl:'Qué incluye', guide:'Guía', faq:'Preguntas frecuentes' },
  ca:{ solve:'Què resolem', how:'Com funciona', incl:'Què inclou', guide:'Guia', faq:'Preguntes freqüents' },
  en:{ solve:'What we solve', how:'How it works', incl:'What’s included', guide:'Guide', faq:'Frequently asked questions' }
};

// Pasos «cómo funciona»: clave = título en castellano → [título, texto]
const HOW = {
  ca:{
    'El cliente escribe':['El client escriu','A qualsevol hora, al WhatsApp de la teva empresa. Sense formularis ni esperes.'],
    'La IA responde al momento':['La IA respon al moment','Amb la informació del teu negoci: horaris, serveis, disponibilitat. El que és delicat passa a una persona.'],
    'Cita y recordatorio':['Cita i recordatori','Reserva el forat a la teva agenda i envia el recordatori el dia abans perquè ningú falli.'],
    'Todo queda en tu CRM':['Tot queda al teu CRM','Cada conversa amb el seu estat, i avís al comercial quan cal una persona.'],
    'Los leads entran solos':['Els leads entren sols','Formularis del web, WhatsApp i anuncis arriben al CRM sense teclejar res.'],
    'Un embudo que se entiende':['Un embut que s’entén','Cada oportunitat a la seva fase, amb el seu import i el seu responsable, a la vista de tot l’equip.'],
    'Seguimiento automático':['Seguiment automàtic','El CRM crea les tasques i avisa quan un pressupost porta dies sense resposta.'],
    'Datos para decidir':['Dades per decidir','Quin canal porta clients, on es perden les vendes i quant hi ha en joc cada mes.'],
    'Campaña con objetivo':['Campanya amb objectiu','Anuncis a Google i xarxes adreçats a qui ja busca el que vens, a la teva zona.'],
    'Una página que convierte':['Una pàgina que converteix','Una pàgina d’aterratge per campanya, amb el missatge just i un formulari curt.'],
    'Cada lead, al momento':['Cada lead, al moment','Resposta automàtica a l’instant, registre al CRM i avís al comercial.'],
    'El coste por cliente, medido':['El cost per client, mesurat','De cada clic a cada venda: saps quina campanya paga i quina cal aturar.'],
    'Coste por cliente, no por clic':['Cost per client, no per clic','Els clics i els leads són el camí. El que es mesura és quant costa cada client que acaba comprant.'],
    'Respuesta en minutos':['Resposta en minuts','Un lead que espera hores ja ha demanat preu a un altre. La resposta forma part de la captació.'],
    'Seguimiento hasta la venta':['Seguiment fins a la venda','Cada lead té un estat al CRM i ningú es queda sense una segona trucada o un recordatori.'],
    'Todo a nombre de tu empresa':['Tot a nom de la teva empresa','Comptes d’anuncis, analítica, CRM i pàgines: són teus des del primer dia, i la inversió la pagues tu directament.'],
    'Respuesta en el primer minuto':['Resposta en el primer minut','També dissabte a la nit. La primera resposta decideix si el client continua amb tu o pregunta a un altre.'],
    'Cada conversación, con su origen':['Cada conversa, amb el seu origen','El contacte entra al CRM amb l’anunci o la pàgina d’on ve, el que busca i en quin punt és.'],
    'Ningún presupuesto sin seguir':['Cap pressupost sense seguir','Si el client no contesta, el recordatori surt sol i el comercial sap quan trucar.'],
    'Relevo a una persona, con contexto':['Relleu a una persona, amb context','El que demana criteri passa a l’equip amb la conversa resumida. Ningú torna a preguntar el mateix.'],
    'Llega el documento':['Arriba el document','Factures, albarans, comandes o correus: entren pel canal de sempre.'],
    'El agente lo lee':['L’agent el llegeix','N’extreu les dades que importen i les comprova amb les teves regles i les teves comandes.'],
    'Revisión donde hace falta':['Revisió on cal','El que quadra segueix sol; el que no, arriba a una persona amb el motiu.'],
    'Directo a tus sistemas':['Directe als teus sistemes','Les dades arriben a l’ERP, al CRM o al full de càlcul, i l’informe es prepara sol.']
  },
  en:{
    'El cliente escribe':['The customer writes','At any time, to your company’s WhatsApp. No forms, no waiting.'],
    'La IA responde al momento':['AI replies right away','With your business information: opening hours, services, availability. Anything sensitive goes to a person.'],
    'Cita y recordatorio':['Appointment and reminder','It books the slot in your calendar and sends the reminder the day before so nobody misses it.'],
    'Todo queda en tu CRM':['Everything lands in your CRM','Every conversation with its status, and an alert to the sales rep when a person is needed.'],
    'Los leads entran solos':['Leads come in by themselves','Website forms, WhatsApp and ads reach the CRM with nothing typed by hand.'],
    'Un embudo que se entiende':['A pipeline you can read','Every opportunity in its stage, with its value and its owner, visible to the whole team.'],
    'Seguimiento automático':['Automatic follow-up','The CRM creates the tasks and flags when a quote has gone days without a reply.'],
    'Datos para decidir':['Data to decide with','Which channel brings customers, where sales are lost and how much is at stake each month.'],
    'Campaña con objetivo':['A campaign with a goal','Ads on Google and social media aimed at people already looking for what you sell, in your area.'],
    'Una página que convierte':['A page that converts','One landing page per campaign, with the right message and a short form.'],
    'Cada lead, al momento':['Every lead, right away','Instant automatic reply, logged in the CRM and an alert to the sales rep.'],
    'El coste por cliente, medido':['Cost per customer, measured','From every click to every sale: you know which campaign pays and which to stop.'],
    'Coste por cliente, no por clic':['Cost per customer, not per click','Clicks and leads are the path. What gets measured is what each customer who ends up buying costs.'],
    'Respuesta en minutos':['A reply within minutes','A lead who waits for hours has already asked someone else for a price. The reply is part of acquisition.'],
    'Seguimiento hasta la venta':['Follow-up through to the sale','Every lead has a status in the CRM and nobody goes without a second call or a reminder.'],
    'Todo a nombre de tu empresa':['Everything in your company’s name','Ad accounts, analytics, CRM and pages: they are yours from day one, and you pay the ad spend directly.'],
    'Respuesta en el primer minuto':['A reply within the first minute','Saturday night included. The first reply decides whether the customer stays with you or asks someone else.'],
    'Cada conversación, con su origen':['Every conversation, with its source','The contact enters the CRM with the ad or page it came from, what it is looking for and where it stands.'],
    'Ningún presupuesto sin seguir':['No quote left unfollowed','If the customer doesn’t answer, the reminder goes out automatically and the rep knows when to call.'],
    'Relevo a una persona, con contexto':['Handover to a person, with context','Anything that needs judgement goes to the team with the conversation summarised. Nobody asks the same thing twice.'],
    'Llega el documento':['The document arrives','Invoices, delivery notes, orders or emails: they come in through the usual channel.'],
    'El agente lo lee':['The agent reads it','It extracts the data that matters and checks it against your rules and your orders.'],
    'Revisión donde hace falta':['Review where it is needed','What matches goes through automatically; what doesn’t reaches a person with the reason.'],
    'Directo a tus sistemas':['Straight into your systems','The data reaches the ERP, the CRM or the spreadsheet, and the report prepares itself.']
  }
};

// Rótulos de las ilustraciones: castellano → [catalán, inglés]. Los que no aparecen aquí se dejan igual (WhatsApp, CRM, horas…).
const SVG_PAIRS = {
  'Cliente':['Client','Customer'], 'Hola, ¿tenéis cita':['Hola, teniu cita','Hi, any slots'], 'el jueves?':['dijous?','on Thursday?'],
  'Un cliente escribe por WhatsApp a las 22:47':['Un client escriu per WhatsApp a les 22:47','A customer writes on WhatsApp at 22:47'],
  'Tu empresa':['La teva empresa','Your company'], '¿Cita el jueves?':['Cita dijous?','Slot on Thursday?'],
  'Sí: a las 10:00 o':['Sí: a les 10:00 o','Yes: at 10:00 or'], 'a las 17:30. ¿Cuál':['a les 17:30. Quina','at 17:30. Which'], 'te va mejor?':['et va millor?','suits you best?'],
  'IA · 22:47':['IA · 22:47','AI · 22:47'],
  'El asistente de IA responde en el mismo minuto':['L’assistent d’IA respon en el mateix minut','The AI assistant replies within the same minute'],
  'Agenda':['Agenda','Calendar'], 'L':['Dl','M'], 'M':['Dt','T'], 'X':['Dc','W'], 'J':['Dj','T'], 'V':['Dv','F'],
  'Recordatorio enviado':['Recordatori enviat','Reminder sent'], 'miércoles, 10:00':['dimecres, 10:00','Wednesday, 10:00'],
  'Cita reservada el jueves a las 10:00 con recordatorio':['Cita reservada dijous a les 10:00 amb recordatori','Appointment booked for Thursday at 10:00 with a reminder'],
  'Lead nuevo · WhatsApp':['Lead nou · WhatsApp','New lead · WhatsApp'], 'Cita jueves 10:00':['Cita dijous 10:00','Thursday 10:00 slot'],
  'CITA CONFIRMADA':['CITA CONFIRMADA','BOOKING CONFIRMED'], 'Aviso al comercial':['Avís al comercial','Alert to sales rep'], 'Llamar antes del jueves':['Trucar abans de dijous','Call before Thursday'],
  'El lead queda registrado en el CRM y se avisa al comercial':['El lead queda registrat al CRM i s’avisa el comercial','The lead is logged in the CRM and the sales rep is alerted'],
  'Anuncio':['Anunci','Ad'],
  'Contactos de la web, WhatsApp y anuncios entran en el CRM':['Contactes del web, WhatsApp i anuncis entren al CRM','Contacts from the website, WhatsApp and ads enter the CRM'],
  'Nuevo':['Nou','New'], 'Contacto':['Contacte','Contacted'], 'Propuesta':['Proposta','Proposal'], 'Ganado':['Guanyat','Won'],
  'Embudo comercial por fases con tarjetas':['Embut comercial per fases amb targetes','Sales pipeline by stage with cards'],
  'Tareas de hoy':['Tasques d’avui','Today’s tasks'], 'Llamar · lead de la web':['Trucar · lead del web','Call · website lead'],
  'Presupuesto sin respuesta':['Pressupost sense resposta','Unanswered quote'], '3 días · enviar recordatorio':['3 dies · enviar recordatori','3 days · send reminder'],
  'Tareas de seguimiento creadas automáticamente':['Tasques de seguiment creades automàticament','Follow-up tasks created automatically'],
  'Oportunidades por canal':['Oportunitats per canal','Opportunities by channel'], 'Anuncios':['Anuncis','Ads'], 'Referidos':['Referits','Referrals'],
  'Cuadro de mando con oportunidades por canal':['Quadre de comandament amb oportunitats per canal','Dashboard with opportunities by channel'],
  'mantenimiento industrial Mataró':['manteniment industrial Mataró','industrial maintenance Mataró'], 'Patrocinado':['Patrocinat','Sponsored'],
  'tuempresa.com':['latevaempresa.com','yourcompany.com'], 'Presupuesto en 24 h':['Pressupost en 24 h','Quote in 24 h'],
  'Anuncio en un buscador':['Anunci en un cercador','Search engine ad'],
  'Pide tu':['Demana el','Get your'], 'presupuesto':['pressupost','quote'], 'Enviar':['Envia','Send'],
  'Página de aterrizaje con formulario':['Pàgina d’aterratge amb formulari','Landing page with a form'],
  'Nuevo lead':['Nou lead','New lead'], 'Gracias. Te llamamos':['Gràcies. Et truquem','Thanks. We’ll call'], 'hoy antes de las 13 h.':['avui abans de les 13 h.','today before 1 pm.'],
  'Automático · al momento':['Automàtic · al moment','Automatic · instant'],
  'El lead recibe respuesta y el comercial un aviso':['El lead rep resposta i el comercial un avís','The lead gets a reply and the sales rep an alert'],
  'De clic a cliente':['De clic a client','From click to customer'], 'Clics':['Clics','Clicks'], 'Clientes':['Clients','Customers'], 'Coste por cliente':['Cost per client','Cost per customer'],
  'Embudo de clics, leads y clientes':['Embut de clics, leads i clients','Funnel of clicks, leads and customers'],
  'Informe del mes':['Informe del mes','Monthly report'], 'Coste por clic':['Cost per clic','Cost per click'], 'Coste por lead':['Cost per lead','Cost per lead'],
  'El dato que decide dónde va el siguiente euro':['La dada que decideix on va el següent euro','The figure that decides where the next euro goes'],
  'Informe con coste por clic, por lead y por cliente: el que importa es el coste por cliente':['Informe amb cost per clic, per lead i per client: el que importa és el cost per client','Report with cost per click, per lead and per customer: the one that matters is cost per customer'],
  'Hola, quería un':['Hola, voldria un','Hi, I’d like a'], 'presupuesto.':['pressupost.','quote.'], 'Recibido. Te':['Rebut. Et','Got it. We’ll'], 'llamamos hoy.':['truquem avui.','call you today.'],
  'Al momento':['Al moment','Right away'],
  'Un lead pide presupuesto y recibe respuesta al momento':['Un lead demana pressupost i rep resposta al moment','A lead asks for a quote and gets a reply right away'],
  'Recorrido de un lead':['Recorregut d’un lead','A lead’s journey'], 'Llamada hecha':['Trucada feta','Call made'], 'Propuesta enviada':['Proposta enviada','Proposal sent'],
  'Recordatorio automático':['Recordatori automàtic','Automatic reminder'], 'Venta registrada':['Venda registrada','Sale recorded'],
  'Recorrido de un lead: llamada, propuesta, recordatorio y venta':['Recorregut d’un lead: trucada, proposta, recordatori i venda','A lead’s journey: call, proposal, reminder and sale'],
  'Titular de las cuentas':['Titular dels comptes','Account owner'],
  'Cuentas de Google Ads, Meta, Analytics y CRM a nombre de la empresa':['Comptes de Google Ads, Meta, Analytics i CRM a nom de l’empresa','Google Ads, Meta, Analytics and CRM accounts in the company’s name'],
  'Sábado · noche':['Dissabte · nit','Saturday · night'], '¿Me pasáis precio':['Em passeu preu','Can I get a price'], 'para la semana?':['per a la setmana?','for next week?'],
  'Claro. Dos preguntas':['Sí. Dues preguntes','Sure. Two questions'], 'y te lo preparamos.':['i t’ho preparem.','and we’ll prepare it.'],
  'Un cliente escribe el sábado por la noche y recibe respuesta en el mismo minuto':['Un client escriu dissabte a la nit i rep resposta en el mateix minut','A customer writes on Saturday night and gets a reply within the same minute'],
  'Nuevo contacto · CRM':['Nou contacte · CRM','New contact · CRM'], 'Canal':['Canal','Channel'], 'Origen':['Origen','Source'], 'Anuncio de Google':['Anunci de Google','Google ad'],
  'Interés':['Interès','Interest'], 'Pide presupuesto':['Demana pressupost','Wants a quote'], 'Estado':['Estat','Status'], 'Cualificado':['Qualificat','Qualified'],
  'Ficha del contacto en el CRM con origen, interés y estado':['Fitxa del contacte al CRM amb origen, interès i estat','Contact record in the CRM with source, interest and status'],
  'Presupuesto':['Pressupost','Quote'], 'Enviado por WhatsApp':['Enviat per WhatsApp','Sent via WhatsApp'], 'El cliente responde':['El client respon','The customer replies'], 'Llamada del comercial':['Trucada del comercial','Call from the rep'],
  'Recorrido de un presupuesto: enviado, recordatorio automático, respuesta y llamada del comercial':['Recorregut d’un pressupost: enviat, recordatori automàtic, resposta i trucada del comercial','A quote’s journey: sent, automatic reminder, reply and call from the rep'],
  'Asistente':['Assistent','Assistant'], 'Comercial':['Comercial','Sales rep'], 'Resumen':['Resum','Summary'], 'Empresa del Maresme':['Empresa del Maresme','Maresme company'],
  'Quiere hablar hoy':['Vol parlar avui','Wants to talk today'], 'Llamar ahora':['Trucar ara','Call now'],
  'El asistente pasa la conversación a una persona del equipo con un resumen':['L’assistent passa la conversa a una persona de l’equip amb un resum','The assistant hands the conversation to a team member with a summary'],
  'FACTURA':['FACTURA','INVOICE'], 'Una factura llega por correo':['Una factura arriba per correu','An invoice arrives by email'],
  'Proveedor':['Proveïdor','Supplier'], 'Fecha':['Data','Date'], 'Importe':['Import','Amount'],
  'El agente de IA extrae los datos de la factura':['L’agent d’IA extreu les dades de la factura','The AI agent extracts the invoice data'],
  'Validación':['Validació','Validation'], 'Revisar: importe distinto':['Revisar: import diferent','Review: amount differs'],
  'del pedido · asignado a administración':['de la comanda · assignat a administració','from the order · assigned to admin'],
  'La mayoría se valida sola y una excepción pasa a revisión':['La majoria es valida sola i una excepció passa a revisió','Most are validated automatically and one exception goes to review'],
  'ERP · Facturas':['ERP · Factures','ERP · Invoices'], 'Informe':['Informe','Report'],
  'Los datos entran en el ERP y el informe se genera solo':['Les dades entren a l’ERP i l’informe es genera sol','The data goes into the ERP and the report generates itself']
};

const AGENCY_PROSE = {
  ca:`<h2>Agència de captació de clients: què cal demanar-li abans de contractar</h2>
<p>Una agència de captació de clients no t’hauria de vendre clics, seguidors ni leads solts. Hauria de respondre una pregunta: quants clients nous entren cada mes i quant costa cadascun. Si al final del primer trimestre ningú ho pot dir, la inversió s’ha fet a cegues, per bons que semblin els informes.</p>
<p>La majoria d’agències es queda a la primera meitat de la feina: munten campanyes i lliuren contactes. El que passa després (qui respon, quan, amb quin seguiment) queda fora. I és aquí on moltes empreses perden bona part del que paguen: formularis que es contesten l’endemà, pressupostos que ningú torna a seguir, trucades de dissabte que no agafa ningú. Atraure més contactes per perdre’ls igualment no fa créixer l’empresa.</p>
<h3>Cinc preguntes per a qualsevol agència</h3>
<ul><li><b>Què mesurareu?</b> Si la resposta és impressions, clics o cost per lead, demana també el cost per client i com el calculareu.</li>
<li><b>Què passa quan arriba un lead?</b> Qui respon, en quant de temps i què passa si és de nit o en cap de setmana.</li>
<li><b>On queda registrat cada contacte?</b> Sense un CRM connectat a les campanyes no es pot saber quin anunci acaba en venda.</li>
<li><b>De qui són els comptes?</b> Els de Google Ads, Meta, Analytics i el CRM han d’estar a nom de la teva empresa. Si un dia canvies de proveïdor, l’històric es queda amb tu.</li>
<li><b>Què es lliura i quan?</b> Un abast tancat, amb data i preu, es pot comparar. Una quota oberta sense lliurables, no.</li></ul>
<h3>Com ho fem a Polar</h3>
<p>Som un equip de màrqueting, vendes i tecnologia, i per això no separem la captació del que passa després. Comencem mirant d’on venen avui els teus clients i on es perden. Després muntem les campanyes i les pàgines, connectem cada lead a una resposta al moment per WhatsApp o per correu, el registrem al CRM amb el seu seguiment i mesurem el cost per client de cada canal. Venim de fer créixer un grup de clíniques de 3 a més de 50 centres, on cada consulta sense resposta era un pacient que se n’anava a un altre lloc: vam aprendre que la captació i l’atenció són la mateixa feina.</p>
<p>Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes. La inversió en anuncis va a part i la pagues directament a Google, Meta o LinkedIn. Treballem amb empreses de Barcelona, <a href="{LOCAL}">Mataró i el Maresme</a>, i si abans vols veure on se t’escapen els clients, fes l’<a href="{QUIZ}">autodiagnòstic de 2 minuts</a>.</p>`,
  en:`<h2>Customer acquisition agency: what to ask before you hire one</h2>
<p>A customer acquisition agency shouldn’t sell you clicks, followers or loose leads. It should answer one question: how many new customers come in each month and what each one costs. If nobody can say that by the end of the first quarter, the money has been spent blind, however good the reports look.</p>
<p>Most agencies stop halfway: they set up campaigns and hand over contacts. What happens next (who replies, when, with what follow-up) is left out. And that is where many companies lose a good part of what they pay for: forms answered the next day, quotes nobody follows up, Saturday calls nobody picks up. Attracting more contacts only to lose them the same way doesn’t grow the company.</p>
<h3>Five questions for any agency</h3>
<ul><li><b>What will you measure?</b> If the answer is impressions, clicks or cost per lead, also ask for the cost per customer and how it will be calculated.</li>
<li><b>What happens when a lead arrives?</b> Who replies, how quickly, and what happens at night or at the weekend.</li>
<li><b>Where is each contact recorded?</b> Without a CRM connected to the campaigns you can’t know which ad ends in a sale.</li>
<li><b>Who owns the accounts?</b> Google Ads, Meta, Analytics and the CRM must be in your company’s name. If you change provider one day, the history stays with you.</li>
<li><b>What is delivered, and when?</b> A fixed scope with a date and a price can be compared. An open-ended retainer with no deliverables can’t.</li></ul>
<h3>How we do it at Polar</h3>
<p>We are a marketing, sales and technology team, which is why we don’t separate acquisition from what happens afterwards. We start by looking at where your customers come from today and where they are lost. Then we set up the campaigns and pages, connect every lead to an instant reply by WhatsApp or email, log it in the CRM with its follow-up and measure the cost per customer for each channel. We grew a group of clinics from 3 to more than 50 centres, where every unanswered enquiry was a patient who went elsewhere: we learned that acquisition and customer service are the same job.</p>
<p>We scope it as a fixed project, from €5,000, live in 3 to 4 weeks. Ad spend is separate and you pay it directly to Google, Meta or LinkedIn. We work with companies in Barcelona, <a href="{LOCAL}">Mataró and the Maresme</a>, and if you’d first like to see where your customers are slipping away, take the <a href="{QUIZ}">2-minute self-check</a>.</p>`
};

const WA_PROSE = {
  ca:`<h2>WhatsApp per a empreses: on es perden més clients sense que ningú ho vegi</h2>
<p>Avui molts clients ja no omplen formularis ni truquen: escriuen per WhatsApp. És còmode per a ells i, si ningú ho ordena, és un forat per a l’empresa. El mòbil el porta una persona, les converses no queden registrades enlloc i no hi ha manera de saber quantes consultes van arribar la setmana passada, quantes es van respondre a temps i quantes van acabar en venda.</p>
<p>El problema gairebé mai és de ganes. És de mètode: una consulta que arriba a les 19:40 d’un divendres es contesta dilluns, quan el client ja ha demanat preu a dos competidors. Un pressupost enviat per WhatsApp es queda sense resposta i ningú el torna a mirar. Un comercial se’n va de vacances i les seves converses se’n van amb ell.</p>
<h3>Què ha de fer un WhatsApp que ven</h3>
<ul><li><b>Respondre en el primer minut, a qualsevol hora.</b> No amb un “et contestarem aviat”, sinó amb una resposta útil: el que pregunta, les dues o tres preguntes que necessita l’equip i el pas següent.</li>
<li><b>Registrar cada conversa al CRM.</b> Amb el seu origen (anunci, web, fitxa de Google), el que busca i en quin punt és. És l’única manera de saber quin canal porta clients.</li>
<li><b>Seguir el que es queda a mitges.</b> Pressupostos sense resposta, cites sense confirmar, clients que van dir “m’ho miro i et dic alguna cosa”. El recordatori surt sol i el comercial sap a qui trucar.</li>
<li><b>Passar a una persona el que demana criteri.</b> Una reclamació, una negociació o un client important van a l’equip amb la conversa resumida, perquè ningú hagi de tornar a preguntar.</li>
<li><b>Mesurar.</b> Quantes consultes entren, en quant de temps es responen i quantes acaben en venda, per canal i per persona.</li></ul>
<h3>L’aplicació del mòbil o l’API de WhatsApp Business</h3>
<p>L’aplicació de WhatsApp Business serveix per a un equip petit que respon a mà. Quan hi ha diverses persones atenent, campanyes que porten consultes o necessitat de mesurar, cal l’API oficial de WhatsApp Business: permet que diverses persones atenguin el mateix número, connectar un assistent d’IA, registrar-ho tot al CRM i enviar recordatoris amb plantilles aprovades per Meta. Meta cobra per missatge segons el tipus de conversa; tens el detall i un exemple de càlcul a <a href="{G_WA}">quant costa automatitzar WhatsApp en una empresa</a>.</p>
<h3>El que no ha de fer una automatització</h3>
<p>Inventar. L’assistent respon només amb la informació que valida l’empresa (serveis, horaris, zones, terminis, el que es pot i no es pot prometre) i, quan no sap alguna cosa, ho diu i avisa una persona. Tampoc ha de substituir el comercial: la seva feina és que el comercial parli amb clients que ja estan qualificats i en el moment en què tenen interès.</p>
<h3>Com ho fem a Polar</h3>
<p>No venem un chatbot: arreglem el punt on es perden els clients. Venim de fer créixer un grup de clíniques de 3 a més de 50 centres, on cada consulta sense resposta era un pacient que se n’anava a un altre lloc, i allà vam aprendre que l’atenció forma part de la venda. Comencem mirant com arriben avui les consultes i què se’n fa; després configurem el número a l’API, entrenem l’assistent amb la informació de la teva empresa, el connectem al CRM i a les campanyes, i el provem amb el teu equip abans d’obrir-lo als clients.</p>
<p>Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes. Els missatges de Meta i el consum d’IA es facturen a part, al cost. Treballem amb empreses de Barcelona, <a href="{LOCAL}">Mataró i el Maresme</a>. Si abans vols veure on se t’escapen els clients, fes l’<a href="{QUIZ}">autodiagnòstic de 2 minuts</a>; i si les consultes t’arriben sobretot pel web, llegeix <a href="{G_LEADS}">per què es perden els leads que arriben pel web</a>.</p>`,
  en:`<h2>WhatsApp for business: where most customers are lost without anyone noticing</h2>
<p>Many customers no longer fill in forms or call: they write on WhatsApp. It is convenient for them and, if nobody organises it, a hole for the company. The phone belongs to one person, conversations are recorded nowhere and there is no way of knowing how many enquiries came in last week, how many were answered in time and how many ended in a sale.</p>
<p>The problem is hardly ever a lack of will. It is method: an enquiry that arrives at 19:40 on a Friday gets answered on Monday, when the customer has already asked two competitors for a price. A quote sent by WhatsApp goes unanswered and nobody looks at it again. A sales rep goes on holiday and their conversations go with them.</p>
<h3>What a WhatsApp that sells has to do</h3>
<ul><li><b>Reply within the first minute, at any time.</b> Not with “we’ll get back to you soon”, but with a useful answer: what they asked, the two or three questions the team needs, and the next step.</li>
<li><b>Log every conversation in the CRM.</b> With its source (ad, website, Google listing), what the customer wants and where things stand. It is the only way to know which channel brings customers.</li>
<li><b>Follow up what is left hanging.</b> Unanswered quotes, unconfirmed appointments, customers who said “I’ll have a look and let you know”. The reminder goes out automatically and the rep knows who to call.</li>
<li><b>Hand over to a person whatever needs judgement.</b> A complaint, a negotiation or an important customer go to the team with the conversation summarised, so nobody has to ask again.</li>
<li><b>Measure.</b> How many enquiries come in, how quickly they are answered and how many end in a sale, by channel and by person.</li></ul>
<h3>The phone app or the WhatsApp Business API</h3>
<p>The WhatsApp Business app works for a small team replying by hand. As soon as several people are answering, campaigns are bringing enquiries or you need to measure, you need the official WhatsApp Business API: it lets several people answer the same number, connects an AI assistant, logs everything in the CRM and sends reminders with templates approved by Meta. Meta charges per message depending on the type of conversation; you will find the detail and a worked example in <a href="{G_WA}">what it costs to automate WhatsApp in a company</a>.</p>
<h3>What an automation must not do</h3>
<p>Make things up. The assistant answers only with information the company has approved (services, opening hours, areas, lead times, what can and cannot be promised) and, when it doesn’t know something, says so and alerts a person. Nor should it replace the sales rep: its job is to make sure the rep talks to customers who are already qualified, at the moment they are interested.</p>
<h3>How we do it at Polar</h3>
<p>We don’t sell a chatbot: we fix the point where customers are lost. We grew a group of clinics from 3 to more than 50 centres, where every unanswered enquiry was a patient who went elsewhere, and that is where we learned that customer service is part of the sale. We start by looking at how enquiries arrive today and what happens to them; then we set up the number on the API, train the assistant on your company’s information, connect it to the CRM and the campaigns, and test it with your team before opening it to customers.</p>
<p>We scope it as a fixed project, from €5,000, live in 3 to 4 weeks. Meta messages and AI usage are billed separately, at cost. We work with companies in Barcelona, <a href="{LOCAL}">Mataró and the Maresme</a>. If you’d first like to see where your customers are slipping away, take the <a href="{QUIZ}">2-minute self-check</a>; and if most of your enquiries come through the website, read <a href="{G_LEADS}">why leads that arrive through the website get lost</a>.</p>`
};

// Datos por servicio: clave = archivo en castellano
const SVC = {
  ca:{
    'automatizacion-whatsapp.html':{ topic:'automatització de WhatsApp', short:'Automatització de WhatsApp', guideKey:'G_WA',
      guide:'Quant costa automatitzar WhatsApp en una empresa: tarifa de Meta per missatge, consum d’IA, plataforma i un exemple de càlcul →',
      title:'Automatització de WhatsApp per a empreses: cap client sense resposta | Polar',
      desc:'WhatsApp per a empreses que respon en el primer minut, també de nit, registra cada conversa al CRM i segueix cada pressupost. Projecte tancat des de 5.000 €.',
      extraLabel:'Què ha de fer un WhatsApp que ven', prose:WA_PROSE.ca,
      h1:['Cada client que escriu,','atès al moment.'],
      lead:'Atendre és el segon pas per créixer: no serveix de res atraure clients si qui escriu per WhatsApp espera hores. Responem cada consulta en el primer minut, la registrem al teu CRM i la seguim fins que es tanca.',
      problems:[['Clients que se’n van amb un altre','Quan la primera resposta triga hores, el client ja ha demanat preu a la competència. De nit i en cap de setmana, encara més.'],['Converses que no veu ningú','El WhatsApp viu al mòbil d’una persona: no en queda registre, no se sap quantes consultes entren ni quantes acaben en venda.'],['Pressupostos que es queden a mitges','S’envia el preu, el client no contesta i ningú li torna a escriure. És la venda més fàcil i la que més es perd.']],
      faq:[['Què es pot automatitzar al WhatsApp d’una empresa?','El més habitual és la primera resposta a cada consulta, les preguntes repetides (horaris, disponibilitat, terminis, documentació), la qualificació del contacte, la reserva de cites, els recordatoris i el seguiment de pressupostos sense resposta. El que necessita criteri humà passa a una persona de l’equip amb tot el context de la conversa.'],['Cal l’API oficial de WhatsApp Business?','Per automatitzar amb garanties, sí. L’aplicació de WhatsApp Business del mòbil serveix per a un equip petit que respon a mà; l’API permet connectar el número a un assistent d’IA, al CRM i a diverses persones alhora. T’ajudem amb l’alta i la verificació del número.'],['L’assistent respon coses que no hauria de respondre?','L’assistent s’entrena només amb la informació que valida la teva empresa i té límits clars: si no sap alguna cosa o la consulta és delicada, la deriva a una persona. Revisem les converses les primeres setmanes per ajustar les respostes.'],['Quant es triga a posar-ho en marxa?','Un projecte d’automatització de WhatsApp està en marxa en 3 o 4 setmanes: diagnòstic, configuració de l’assistent, integració amb el CRM i proves amb l’equip abans d’obrir-lo als clients. Els costos de l’API de Meta i del consum d’IA van a part, al cost.'],['Quant costa?','Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes: diagnòstic, alta del número a l’API, assistent, integració amb el CRM i les campanyes, i proves amb l’equip. Els missatges de Meta i el consum d’IA es facturen a part, al cost.'],['Podem continuar fent servir el nostre número de sempre?','Normalment sí. El número es pot passar a l’API oficial de WhatsApp Business mantenint el nom de l’empresa; el que canvia és que ja no es fa servir des de l’aplicació del mòbil, sinó des d’una safata compartida on atén tot l’equip. Ho revisem al diagnòstic abans de tocar res.']],
      includes:['Assistent d’IA entrenat amb la informació del teu negoci','Qualificació de leads i avís al comercial','Reserva de cites i recordatoris automàtics','Seguiment de pressupostos i leads sense resposta','Integració amb el teu CRM i els teus formularis','Panell amb volum, temps de resposta i conversió'] },
    'implantacion-crm.html':{ topic:'implantació de CRM', short:'Implantació de CRM', guideKey:'G_CRM',
      guide:'Com triar un CRM per a una empresa industrial: criteris, errors freqüents i preguntes per al proveïdor →',
      title:'Implantació de CRM per a empreses | Polar Consulting Group',
      desc:'Implantem i connectem el teu CRM amb el web, WhatsApp i la publicitat perquè cada lead i cada venda quedin registrats sense feina manual.',
      h1:['Un CRM que el teu equip','fa servir de veritat.'],
      lead:'Implantem i connectem el teu CRM perquè cada lead, cada conversa i cada venda quedin registrats sense feina manual.',
      problems:[['Dades repartides','Excel, correu, WhatsApp i el cap de cada comercial: ningú té la foto completa.'],['Un CRM que ningú omple','Si registrar costa més que vendre, l’equip deixa de fer-lo servir.'],['Decisions a ull','Sense dades fiables no se sap quin canal porta clients ni on es perden les vendes.']],
      faq:[['Quin CRM recomaneu?','Depèn de com ven la teva empresa, dels sistemes que ja fas servir i de qui el farà servir cada dia. Treballem amb els CRM més estesos i triem amb tu el que encaixa, sense compromís amb cap fabricant. Si ja en tens un, normalment l’aprofitem.'],['Què passa amb les dades que tenim en Excel o en un altre programa?','Es migren i es netegen: duplicats, contactes sense empresa, camps buits. És una part del projecte que convé fer bé des del principi, perquè un CRM amb dades brutes es deixa de fer servir en poques setmanes.'],['Com aconseguiu que l’equip el faci servir?','Reduint el que cal teclejar a mà. Els leads del web, WhatsApp i la publicitat entren sols, les tasques de seguiment es creen automàticament i cada comercial veu només el que necessita. A més, formem l’equip amb els seus propis casos.'],['Quant dura la implantació?','La implantació està en marxa en 3 o 4 setmanes per a la majoria d’empreses. Si hi ha integració amb l’ERP o molt històric per migrar, ho planifiquem per fases perquè l’equip comenci a fer-lo servir com més aviat millor.']],
      includes:['Diagnòstic dels processos comercials','Configuració de l’embut, els camps i els permisos','Migració i neteja de dades','Integració amb web, formularis, WhatsApp i publicitat','Automatitzacions de seguiment i tasques','Quadres de comandament i formació a l’equip'] },
    'captacion-leads.html':{ topic:'captació de clients', short:'Captació de leads', guideKey:'G_LEADS',
      guide:'Per què es perden els leads que arriben pel web: els cinc llocs on s’escapa un client i com evitar-ho →',
      title:'Agència de captació de clients per a empreses | Polar Consulting Group',
      desc:'Agència de captació de clients que mesura el que importa: campanyes a Google i xarxes, pàgines que converteixen, resposta al moment a cada lead i el cost per client.',
      extraLabel:'Què cal demanar a una agència de captació', prose:AGENCY_PROSE.ca,
      h1:['Més clients.','I cadascun, mesurat.'],
      lead:'Atraure és el primer pas per créixer: campanyes adreçades a qui ja busca el que vens, pàgines que converteixen i cada lead seguit fins a la venda. Així saps quant costa cada client i on posar el següent euro.',
      problems:[['Entren pocs clients nous','El negoci viu del boca-orella i dels clients de sempre, i no hi ha cap canal que porti contactes nous cada setmana.'],['No se sap quant costa cada client','S’inverteix en publicitat, però ningú pot dir quina campanya acaba en venda i quina cal aturar.'],['Leads que es perden pel camí','Sovint no cal atraure’n més: els formularis que ja arriben es queden sense resposta a temps o sense seguiment.']],
      faq:[['Per on comenceu?','Per mirar d’on venen avui els teus clients, quant costa cadascun i on es perden els contactes que ja arriben. Si el forat és a la resposta o al seguiment, l’arreglem abans d’invertir més en anuncis: atraure més contactes per perdre’ls igualment no fa créixer l’empresa.'],['Quina experiència teniu en captació de clients?','Som un equip de màrqueting, vendes i tecnologia que ve de fer créixer un grup de clíniques de 3 a més de 50 centres, on cada consulta sense resposta era un pacient que se n’anava a un altre lloc. Apliquem el mateix a empreses d’indústria, distribució, salut, automoció i serveis.'],['Quant costa?','Ho plantegem com un projecte tancat, des de 5.000 €, en marxa en 3 o 4 setmanes: estratègia, campanyes, pàgines d’aterratge, mesurament i seguiment de cada lead. La inversió en anuncis va a part i es paga directament a Google, Meta o LinkedIn.'],['En quins canals feu campanyes?','Principalment Google Ads i Meta (Facebook i Instagram), i LinkedIn quan el client és una altra empresa. Triem els canals segons on busca el teu client, no segons una plantilla.'],['La inversió en anuncis està inclosa?','No. La inversió publicitària es paga directament a Google, Meta o LinkedIn i és teva: tu decideixes el pressupost i el veus als teus propis comptes. La nostra feina és l’estratègia, les campanyes, les pàgines d’aterratge i el mesurament.'],['Com mesureu si una campanya funciona?','Seguim cada lead des de l’anunci fins al CRM, de manera que se sap quant costa cada contacte i quants acaben en venda. Amb aquesta dada es decideix on invertir més i quines campanyes aturar.'],['Què passa amb els leads quan arriben?','Reben resposta automàtica al moment, queden registrats al CRM i el comercial rep un avís amb les dades. Molts pressupostos es perden perquè ningú torna a escriure: el seguiment automàtic evita aquest buit.'],['Quina diferència hi ha entre una agència de captació de clients i una agència de màrqueting?','Una agència de màrqueting sol mesurar la seva feina en abast, clics o leads. Una agència de captació de clients ha d’arribar fins a la venda: quants clients nous entren i quant costa cadascun. Per això, a més de les campanyes, ens ocupem de la resposta a cada lead, del CRM i del seguiment.'],['Treballeu amb empreses de fora de Barcelona?','Sí. La nostra oficina és a Barcelona (Carrer de Mallorca, 312) i treballem amb empreses de Mataró, el Maresme i la resta de Catalunya en persona quan cal, i per videotrucada i WhatsApp la resta del temps.']],
      includes:['Diagnòstic: d’on venen avui els teus clients i quant costen','Estratègia de canals i pressupost','Campanyes a Google, Meta i LinkedIn','Pàgines d’aterratge pensades per convertir','Resposta al moment i seguiment automàtic de cada lead','Cost per client mesurat, del clic a la venda'] },
    'agentes-ia.html':{ topic:'agents d’IA', short:'Agents d’IA',
      title:'Agents d’IA i automatització de processos | Polar Consulting Group',
      desc:'Construïm agents d’IA i automatitzacions a mida que s’encarreguen de les tasques repetitives de la teva empresa, amb revisió humana on cal.',
      h1:['Agents d’IA','que fan la feina.'],
      lead:'Construïm agents i automatitzacions a mida que s’encarreguen de les tasques repetitives de la teva empresa, amb revisió humana on cal.',
      problems:[['Hores en tasques repetitives','Copiar dades, classificar correus, preparar informes: feina necessària que no aporta marge.'],['Errors manuals','Cada dada teclejada a mà és una oportunitat d’equivocar-se.'],['Equips que no escalen','Si cada client nou exigeix més mans, créixer costa el mateix que es guanya.']],
      faq:[['Què és un agent d’IA en una empresa?','És un programa que fa una tasca completa seguint les teves regles: llegir un document, extreure’n les dades, comprovar-les i deixar-les al sistema que toca, o preparar un informe amb les dades de diverses fonts. On cal criteri, deixa la feina preparada perquè una persona la revisi.'],['Quins processos convé automatitzar primer?','Els que es repeteixen molt, segueixen regles clares i avui es fan copiant dades a mà: lectura de factures i albarans, pressupostos, classificació de correus, informes setmanals. Comencem calculant les hores que ocupen per prioritzar per impacte.'],['Es connecta amb el nostre ERP i els nostres programes?','Sí, sempre que el sistema permeti connexió per API, base de dades o exportació de fitxers. Ho comprovem al diagnòstic abans de comprometre res.'],['Què passa amb la confidencialitat de les dades?','Fem servir proveïdors d’IA amb condicions empresarials que no entrenen els seus models amb les teves dades, donem a cada agent només els permisos que necessita i deixem registre del que fa.']],
      includes:['Mapa de processos i càlcul de l’estalvi','Agents d’IA a mida per a atenció, vendes i administració','Lectura automàtica de factures i documents','Integració entre els teus sistemes: CRM, ERP i fulls de càlcul','Informes i quadres de comandament automàtics','Supervisió, mètriques i millora contínua'] }
  },
  en:{
    'automatizacion-whatsapp.html':{ topic:'WhatsApp automation', short:'WhatsApp automation', guideKey:'G_WA',
      guide:'What it costs to automate WhatsApp in a company: Meta’s per-message rate, AI usage, platform and a worked example →',
      title:'WhatsApp automation for businesses: no customer left unanswered | Polar',
      desc:'Business WhatsApp that replies within the first minute, nights included, logs every conversation in the CRM and follows up every quote. Fixed-scope project from €5,000.',
      extraLabel:'What a WhatsApp that sells has to do', prose:WA_PROSE.en,
      h1:['Every customer who writes,','answered right away.'],
      lead:'Answering is the second step to growth: attracting customers is pointless if the one who writes on WhatsApp waits for hours. We answer every enquiry within the first minute, log it in your CRM and follow it until it closes.',
      problems:[['Customers who go elsewhere','When the first reply takes hours, the customer has already asked a competitor for a price. Even more so at night and at weekends.'],['Conversations nobody sees','WhatsApp lives on one person’s phone: there is no record, and nobody knows how many enquiries come in or how many end in a sale.'],['Quotes left hanging','The price is sent, the customer doesn’t reply and nobody writes back. It is the easiest sale and the one most often lost.']],
      faq:[['What can be automated on a company’s WhatsApp?','Most often the first reply to every enquiry, repeated questions (opening hours, availability, lead times, paperwork), contact qualification, appointment booking, reminders and follow-up on unanswered quotes. Anything that needs human judgement goes to a team member with the full context of the conversation.'],['Do we need the official WhatsApp Business API?','To automate reliably, yes. The WhatsApp Business phone app works for a small team replying by hand; the API lets you connect the number to an AI assistant, to the CRM and to several people at once. We help you register and verify the number.'],['Will the assistant say things it shouldn’t?','The assistant is trained only on information your company approves and has clear limits: if it doesn’t know something or the enquiry is sensitive, it hands over to a person. We review conversations during the first weeks to fine-tune the answers.'],['How long does it take to go live?','A WhatsApp automation project is live in 3 to 4 weeks: assessment, assistant set-up, CRM integration and testing with your team before opening it to customers. Meta API and AI usage costs are billed separately, at cost.'],['How much does it cost?','We scope it as a fixed project, from €5,000, live in 3 to 4 weeks: assessment, registering the number on the API, the assistant, integration with your CRM and campaigns, and testing with your team. Meta messages and AI usage are billed separately, at cost.'],['Can we keep using our usual number?','Usually yes. The number can be moved to the official WhatsApp Business API while keeping the company name; what changes is that it is no longer used from the phone app but from a shared inbox where the whole team answers. We check this in the assessment before touching anything.']],
      includes:['AI assistant trained on your business information','Lead qualification and alert to the sales rep','Appointment booking and automatic reminders','Follow-up on unanswered quotes and leads','Integration with your CRM and your forms','Dashboard with volume, response times and conversion'] },
    'implantacion-crm.html':{ topic:'CRM implementation', short:'CRM implementation', guideKey:'G_CRM',
      guide:'How to choose a CRM for an industrial company: criteria, common mistakes and questions for the vendor →',
      title:'CRM implementation for businesses | Polar Consulting Group',
      desc:'We implement your CRM and connect it to your website, WhatsApp and advertising so every lead and every sale is recorded with no manual work.',
      h1:['A CRM your team','actually uses.'],
      lead:'We implement and connect your CRM so every lead, every conversation and every sale is recorded with no manual work.',
      problems:[['Scattered data','Excel, email, WhatsApp and each rep’s head: nobody has the full picture.'],['A CRM nobody fills in','If logging takes more effort than selling, the team stops using it.'],['Decisions by gut feel','Without reliable data you can’t tell which channel brings customers or where sales are lost.']],
      faq:[['Which CRM do you recommend?','It depends on how your company sells, the systems you already use and who will use it every day. We work with the most widely used CRMs and choose with you the one that fits, with no ties to any vendor. If you already have one, we usually build on it.'],['What happens to the data we keep in Excel or another tool?','It is migrated and cleaned: duplicates, contacts with no company, empty fields. It is a part of the project worth doing properly from the start, because a CRM with dirty data stops being used within weeks.'],['How do you get the team to use it?','By cutting what has to be typed by hand. Leads from the website, WhatsApp and advertising come in automatically, follow-up tasks are created automatically and each rep sees only what they need. We also train the team on their own cases.'],['How long does implementation take?','For most companies the implementation is live in 3 to 4 weeks. If there is an ERP integration or a lot of history to migrate, we plan it in phases so the team starts using it as soon as possible.']],
      includes:['Assessment of sales processes','Pipeline, fields and permissions set-up','Data migration and clean-up','Integration with website, forms, WhatsApp and advertising','Follow-up and task automations','Dashboards and team training'] },
    'captacion-leads.html':{ topic:'customer acquisition', short:'Lead generation', guideKey:'G_LEADS',
      guide:'Why leads that arrive through the website get lost: the five places a customer slips away and how to prevent it →',
      title:'Customer acquisition agency for businesses | Polar Consulting Group',
      desc:'A customer acquisition agency that measures what matters: Google and social campaigns, pages that convert, an instant reply to every lead and the cost per customer.',
      extraLabel:'What to ask an acquisition agency', prose:AGENCY_PROSE.en,
      h1:['More customers.','And each one, measured.'],
      lead:'Attracting is the first step to growth: campaigns aimed at people already looking for what you sell, pages that convert and every lead followed through to the sale. That way you know what each customer costs and where to put the next euro.',
      problems:[['Few new customers coming in','The business lives on word of mouth and long-standing customers, and no channel brings new contacts every week.'],['Nobody knows what each customer costs','Money goes into advertising, but nobody can say which campaign ends in a sale and which should be stopped.'],['Leads lost along the way','Often you don’t need to attract more: the forms already coming in go without a timely reply or without follow-up.']],
      faq:[['Where do you start?','By looking at where your customers come from today, what each one costs and where the contacts you already get are lost. If the gap is in the reply or the follow-up, we fix it before investing more in ads: attracting more contacts only to lose them the same way doesn’t grow the company.'],['What experience do you have in customer acquisition?','We are a marketing, sales and technology team that grew a group of clinics from 3 to more than 50 centres, where every unanswered enquiry was a patient who went elsewhere. We apply the same to companies in industry, distribution, healthcare, automotive and services.'],['How much does it cost?','We scope it as a fixed project, from €5,000, live in 3 to 4 weeks: strategy, campaigns, landing pages, measurement and follow-up of every lead. Ad spend is separate and paid directly to Google, Meta or LinkedIn.'],['Which channels do you run campaigns on?','Mainly Google Ads and Meta (Facebook and Instagram), and LinkedIn when the customer is another business. We choose channels based on where your customer searches, not on a template.'],['Is ad spend included?','No. Ad spend is paid directly to Google, Meta or LinkedIn and it is yours: you set the budget and see it in your own accounts. Our work is the strategy, the campaigns, the landing pages and the measurement.'],['How do you measure whether a campaign works?','We track every lead from the ad to the CRM, so you know what each contact costs and how many end in a sale. That figure decides where to invest more and which campaigns to stop.'],['What happens to leads when they arrive?','They get an automatic reply right away, are logged in the CRM and the sales rep gets an alert with the details. Many quotes are lost because nobody writes back: automatic follow-up closes that gap.'],['What is the difference between a customer acquisition agency and a marketing agency?','A marketing agency usually measures its work in reach, clicks or leads. A customer acquisition agency has to go all the way to the sale: how many new customers come in and what each one costs. That is why, besides the campaigns, we take care of the reply to every lead, the CRM and the follow-up.'],['Do you work with companies outside Barcelona?','Yes. Our office is in Barcelona (Carrer de Mallorca, 312) and we work with companies in Mataró, the Maresme and the rest of Catalonia in person when needed, and by video call and WhatsApp the rest of the time.']],
      includes:['Assessment: where your customers come from today and what they cost','Channel and budget strategy','Campaigns on Google, Meta and LinkedIn','Landing pages built to convert','Instant reply and automatic follow-up for every lead','Cost per customer measured, from click to sale'] },
    'agentes-ia.html':{ topic:'AI agents', short:'AI agents',
      title:'AI agents and process automation | Polar Consulting Group',
      desc:'We build custom AI agents and automations that take over your company’s repetitive tasks, with human review where it is needed.',
      h1:['AI agents','that do the work.'],
      lead:'We build custom agents and automations that take over your company’s repetitive tasks, with human review where it is needed.',
      problems:[['Hours on repetitive tasks','Copying data, sorting emails, preparing reports: necessary work that adds no margin.'],['Manual errors','Every figure typed by hand is a chance to get it wrong.'],['Teams that don’t scale','If every new customer needs more hands, growing costs as much as it earns.']],
      faq:[['What is an AI agent in a company?','It is a program that carries out a whole task following your rules: reading a document, extracting the data, checking it and putting it into the right system, or preparing a report with data from several sources. Where judgement is needed, it leaves the work ready for a person to review.'],['Which processes should be automated first?','Those repeated often, following clear rules and done today by copying data by hand: reading invoices and delivery notes, quotes, sorting emails, weekly reports. We start by calculating the hours they take so we can prioritise by impact.'],['Does it connect to our ERP and our software?','Yes, as long as the system allows a connection by API, database or file export. We check this in the assessment before committing to anything.'],['What about data confidentiality?','We use AI providers on business terms that do not train their models on your data, give each agent only the permissions it needs and keep a log of what it does.']],
      includes:['Process map and savings calculation','Custom AI agents for customer service, sales and administration','Automatic reading of invoices and documents','Integration between your systems: CRM, ERP and spreadsheets','Automatic reports and dashboards','Monitoring, metrics and continuous improvement'] }
  }
};

// Traduce los rótulos de una ilustración SVG (texto y aria-label / title) en una sola pasada
function trSvg(svg, lang){
  if (lang==='es') return svg;
  const i = lang==='ca' ? 0 : 1, t = s => (SVG_PAIRS[s] ? SVG_PAIRS[s][i] : s);
  return svg.replace(/>([^<>]+)</g, (m,s)=>'>'+t(s)+'<').replace(/aria-label="([^"]+)"/g, (m,s)=>'aria-label="'+t(s)+'"');
}
function trHow(how, lang){
  if (lang==='es' || !how) return how;
  return how.map(h=>{ const x=HOW[lang][h[0]]; if(!x) throw new Error('i18n-services: falta el paso «'+h[0]+'» en '+lang); return [x[0], x[1], trSvg(h[2], lang)]; });
}
module.exports = { UI, SVC, trHow, trSvg };
