/* DANI: a local, rule-based assistant about Daniel Peña Hartwig.
   No model, and nothing the visitor types leaves the browser: it matches the question against what Daniel wrote,
   keeps the topic of the conversation, and answers from the facts below.
   Recent changes come from assets/projects.json, which a GitHub Action rebuilds every morning from his public
   repositories (see .github/workflows/projects.yml); the page hands it over with DANI.setProjects().
   Facts reviewed on 19 December 2026. */
(function (root) {
'use strict';

/* ================================================================== links */
const L = {
  li: 'https://www.linkedin.com/in/daniel-pena-hartwig/', gh: 'https://github.com/daniph04', work: 'work/', term: 'terminal/',
  ic: 'https://investcircles.com',
  tn: 'https://www.tenerifenextacademy.com', tnCase: 'https://github.com/daniph04/tenerife-next-academy-case-study',
  cisco: 'https://github.com/daniph04/cisco-campus-network-case-study', imc: 'https://github.com/daniph04/imc-prosperity-4-case-study',
  to: 'https://daniph04.github.io/title-odds/', toCode: 'https://github.com/daniph04/title-odds',
  tab: 'https://public.tableau.com/app/profile/daniel.pena.hartwig/viz/H-1BSponsorshipExplorer-WisconsinandChicago-Jul-Sep2025/LocalvsU_S_',
  pf: 'https://github.com/daniph04/prosperity-fidelity', prs: 'https://github.com/nabayansaha/imc-prosperity-4-backtester/pulls?q=author%3Adaniph04',
};
const a = (h, t) => `<a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
const LI = a(L.li, 'LinkedIn'), GH = a(L.gh, 'GitHub');

/* ================================================================== general answers
   One factual version per language, so facts never change between visits.
   {name} becomes ", Sarah" when the visitor introduced themselves. */
const R = {
  greet: {
    en: [[`Hi{name}! I'm DANI. I can tell you about Daniel's internship, his projects and how he works with AI. Where would you like to start?`],
         [`{hello}{name}! Ask me anything about Daniel's experience, projects or the kind of role he's looking for.`]],
    es: [[`¡Hola{name}! Soy DANI. Te puedo contar las prácticas de Daniel, sus proyectos y cómo trabaja con IA. ¿Por dónde empezamos?`],
         [`¡{hello}{name}! Pregúntame lo que quieras sobre la experiencia de Daniel, sus proyectos o el tipo de puesto que busca.`]] },
  intro: { en: [[`Nice to meet you{name}! I'm DANI. What would you like to know about Daniel?`]], es: [[`¡Encantado{name}! Soy DANI. ¿Qué quieres saber de Daniel?`]] },
  howareyou: { en: [[`Doing well, thanks. What would you like to know about Daniel?`]], es: [[`Bien, gracias. ¿Qué quieres saber de Daniel?`]] },
  ack: { en: [[`Good to hear. What else would you like to know?`]], es: [[`Me alegro. ¿Qué más quieres saber?`]] },
  nothanks: { en: [[`No problem. Ask me anything else whenever you like.`]], es: [[`Sin problema. Pregúntame cuando quieras.`]] },
  langset: { en: [[`Sure, I'll answer in English from now on. What would you like to know?`]], es: [[`Claro, a partir de ahora te contesto en español. ¿Qué quieres saber?`]] },

  about: {
    en: [[`Daniel Peña Hartwig is finishing a double major in Information Technology and Artificial Intelligence at Carroll University, graduating in May 2027. He likes work where he can understand how people do their tasks and turn a practical problem into something they can use.`,
          `During his internship with damecode, he worked with ten business functions on Excel automation, document workflows and support reporting. He also develops and maintains Tenerife Next Academy's website and finished in the top 4% of IMC Prosperity 4. AI coding tools are part of how he builds; he defines the requirements, reviews the results and tests the work.`]],
    es: [[`Daniel Peña Hartwig está terminando un doble major en Tecnologías de la Información e Inteligencia Artificial en Carroll University y se gradúa en mayo de 2027. Le interesa entender cómo trabaja la gente y convertir problemas concretos en herramientas útiles.`,
          `En sus prácticas con damecode trabajó con diez funciones de negocio en automatización con Excel, documentos e informes de soporte. También desarrolla y mantiene la web de Tenerife Next Academy y terminó entre el 4 % mejor de IMC Prosperity 4. Usa agentes de código y se ocupa de definir lo que necesita, revisar el resultado y comprobar que cumple lo previsto.`]] },
  experience: {
    en: [[`His main professional experience is an IT & AI internship at damecode, from June to July 2026, on automation projects for Grupo Herencia: Excel/VBA workflows for finance, document tools for tenders and HR, and support reports.`,
          `Since November 2024 he has also developed and maintained the Tenerife Next Academy website and supported its outreach. Before that, from 2023 to 2025, he worked for Carroll University Athletics on events, reception and lifeguarding while competing as an NCAA Division III swimmer.`]],
    es: [[`Su experiencia profesional principal son unas prácticas de IT e IA en damecode, de junio a julio de 2026, en proyectos de automatización para Grupo Herencia: flujos en Excel/VBA para Finanzas, herramientas de documentos para licitaciones y RR. HH., e informes de soporte.`,
          `Desde noviembre de 2024 también desarrolla y mantiene la web de Tenerife Next Academy y apoya su captación. Antes, de 2023 a 2025, trabajó para Carroll University Athletics en eventos, recepción y socorrismo mientras competía como nadador de la NCAA Division III.`]] },
  projects: {
    en: [[`The main ones, with what each one is:`,
          `<ul><li><b>Tenerife Next Academy</b> (live website): the site for a football training-trip programme, which he develops and maintains.</li><li><b>Title Odds</b> (live, open source): a quant model for fantasy basketball that prices players and finds trades with an edge.</li><li><b>Business continuity &amp; recovery</b> (CSC 307, class project): he led a team of three; in a recorded outage test users had their files back in 7 minutes, against a 4-hour target.</li><li><b>H-1B Sponsorship Explorer</b> (Tableau, published): pay offers for IT and business jobs in Wisconsin and Chicago against the U.S.</li><li><b>IMC Prosperity 4</b> (simulation): trading algorithms in a worldwide competition, top 4%.</li><li><b>prosperity-fidelity</b> (open source): compares an official competition run with a local replay.</li><li><b>Campus network</b> (academic simulation): a nine-VLAN network in Cisco Packet Tracer.</li></ul>`,
          `His internship work is a separate story, and there's more class work too: machine learning and an operations proposal. Which one should I open?`]],
    es: [[`Los principales, y qué es cada uno:`,
          `<ul><li><b>Tenerife Next Academy</b> (web publicada): la web de un programa de estancias de entrenamiento de fútbol, que desarrolla y mantiene.</li><li><b>Title Odds</b> (publicado, open source): un modelo cuantitativo para el fantasy de baloncesto que valora jugadores y encuentra traspasos con ventaja.</li><li><b>Continuidad y recuperación</b> (CSC 307, proyecto de clase): dirigió un equipo de tres; en una prueba de caída grabada, los usuarios recuperaron sus archivos en 7 minutos, con un objetivo de 4 horas.</li><li><b>H-1B Sponsorship Explorer</b> (Tableau, publicado): ofertas salariales de empleos de IT y negocio en Wisconsin y Chicago frente a EE. UU.</li><li><b>IMC Prosperity 4</b> (simulación): algoritmos de trading en una competición mundial, entre el 4 % mejor.</li><li><b>prosperity-fidelity</b> (open source): compara una ejecución oficial de la competición con su reproducción local.</li><li><b>Red de campus</b> (simulación académica): una red con nueve VLAN en Cisco Packet Tracer.</li></ul>`,
          `Sus prácticas son otra historia, y hay más trabajo de clase: machine learning y una propuesta de operaciones. ¿Cuál te abro?`]] },
  side: {
    en: [[`Two small ones he built for himself: ATLAS, which plans his running training and sends workouts to his watch, and Fantasy Quant Lab, a model for his LaLiga Fantasy league. There's also a private monitoring service on Google Cloud, and this chat.`,
          `They're personal projects, so they show how he likes to build rather than professional results.`]],
    es: [[`Dos pequeños que hizo para él: ATLAS, que le planifica los entrenos de carrera y manda las sesiones a su reloj, y Fantasy Quant Lab, un modelo para su liga de LaLiga Fantasy. También hay un servicio privado de monitorización en Google Cloud, y este chat.`,
          `Son proyectos personales: enseñan cómo le gusta construir, no resultados profesionales.`]] },
  work: {
    en: [[`He graduates in May 2027 and is looking for his first full-time role.`,
          `He's interested in work where you understand the person using the technology, pin down the problem, prepare a solution and explain it: solutions, implementation, consulting, applied AI, product or operations, and technology sales. The best way to reach him is ${LI}.`]],
    es: [[`Se gradúa en mayo de 2027 y busca su primer puesto a tiempo completo.`,
          `Le interesan trabajos en los que entiendes a la persona que usa la tecnología, concretas el problema, preparas una solución y la explicas: soluciones, implantación, consultoría, IA aplicada, producto u operaciones, y ventas tecnológicas. Lo mejor para contactarle es ${LI}.`]] },
  contact: {
    en: [[`${LI} is the best way to reach him. His code and case studies are on ${GH}, and there's a ${a(L.work, 'summary of his projects and experience')} on this site.`,
          `There's no public CV here yet. If you need one, ask him on LinkedIn for the current version.`]],
    es: [[`Lo mejor es ${LI}. Su código y sus estudios de caso están en ${GH}, y en esta web hay un ${a(L.work, 'resumen de sus proyectos y experiencia')}.`,
          `Todavía no hay un CV público aquí. Si lo necesitas, pídele la versión actual por LinkedIn.`]] },
  ai: {
    en: [[`AI coding tools, mainly Claude Code and Codex, are part of how he builds, along with other AI tools for research. He defines the problem, gives the tool context and rules, decides the priorities, then reviews, tests and iterates on what comes back. His projects have had substantial AI help with the implementation, and his write-ups say so.`,
          `In his internship that came with care about data: sensitive documents were processed locally and tested on anonymised samples, with a person approving the outputs.`]],
    es: [[`Los agentes de código, sobre todo Claude Code y Codex, forman parte de cómo construye, junto a otras herramientas de IA para investigar. Él define el problema, da a la herramienta el contexto y las reglas, decide las prioridades, y después revisa, prueba e itera lo que devuelve. Sus proyectos han tenido una ayuda importante de la IA en la implementación, y sus estudios de caso lo explican.`,
          `En las prácticas eso fue de la mano del cuidado con los datos: los documentos sensibles se procesaban en local y se probaban con ejemplos anonimizados, con una persona aprobando los resultados.`]] },
  aidata: {
    en: [[`In his internship, that meant keeping sensitive document work local and using anonymised examples for testing. The HR workflow proposed file names and separated uncertain cases for review; the finance outputs were prepared for staff to check before accounting use.`,
          `So his example is practical: decide which data a tool can see, where it's processed and which outputs need approval. He can explain those controls without claiming that he ran an enterprise compliance programme.`]],
    es: [[`En sus prácticas eso significó tratar los documentos sensibles en local y usar ejemplos anonimizados para las pruebas. El flujo de RR. HH. proponía nombres de archivo y separaba los casos dudosos para revisarlos; los resultados de Finanzas se preparaban para que el equipo los comprobara antes de usarlos en contabilidad.`,
          `Su ejemplo es práctico: decidir qué datos puede ver una herramienta, dónde se procesan y qué resultados necesitan aprobación. Puede explicar esos controles sin presentarlo como un programa de cumplimiento empresarial.`]] },
  skills: {
    en: [[`Building: TypeScript, Next.js/React, Tailwind, Supabase, Playwright for tests, Git/GitHub and Vercel; Python with pandas; SQL at a foundational level. Business and data: stakeholder interviews, requirements, process mapping, Excel with VBA and pivot tables, and PowerPoint.`,
          `AI: Claude Code and Codex, prompt design and reviewing AI-generated code. Cloud: a personal Oracle Cloud VM and a Google Cloud Run project, plus introductory AWS, Google Cloud and Cisco training.`]],
    es: [[`Para construir: TypeScript, Next.js/React, Tailwind, Supabase, Playwright para pruebas, Git/GitHub y Vercel; Python con pandas; SQL a nivel básico. Negocio y datos: entrevistas con responsables, requisitos, mapas de procesos, Excel con VBA y tablas dinámicas, y PowerPoint.`,
          `IA: Claude Code y Codex, diseño de prompts y revisión de código generado con IA. Cloud: una VM personal en Oracle Cloud y un proyecto en Google Cloud Run, además de formación inicial de AWS, Google Cloud y Cisco.`]] },
  ml: {
    en: [[`In Applied Machine Learning he worked on regression and classification with Python, pandas and scikit-learn: linear, Ridge and Lasso regression, and logistic classification evaluated with train/test splits, confusion matrices and ROC/AUC. In Human-AI Interaction he covered NLP, text representation and embeddings, with class prototypes.`,
          `Those were course assignments, not original research or production models, and he hasn't trained a large language model from scratch.`]],
    es: [[`En Applied Machine Learning trabajó regresión y clasificación con Python, pandas y scikit-learn: regresión lineal, Ridge y Lasso, y clasificación logística evaluada con separación train/test, matriz de confusión y ROC/AUC. En Human-AI Interaction vio NLP, representación de texto y embeddings, con prototipos de clase.`,
          `Eran trabajos de asignatura, no investigación original ni modelos en producción, y no ha entrenado un modelo de lenguaje grande desde cero.`]] },
  health: {
    en: [[`In Health Informatics he designed, as a class project, a workflow to classify and route patient messages and prepare draft replies with human review. It was an academic design, not a clinical system used with real patients.`,
          `In another health-care class (HCA450) he prepared 5,019 time-tracking records in Excel: a data dictionary, cleaning rules and analysis. Also academic.`]],
    es: [[`En Health Informatics diseñó, como proyecto de clase, un flujo para clasificar y encaminar mensajes de pacientes y preparar borradores con revisión humana. Fue un diseño académico, no un sistema clínico usado con pacientes reales.`,
          `En otra asignatura de gestión sanitaria (HCA450) preparó 5.019 registros de horas en Excel: diccionario de datos, reglas de limpieza y análisis. También académico.`]] },
  crm: {
    en: [[`HubSpot: he set up a pipeline and follow-up views for Tenerife Next Academy's trip enquiries, and completed HubSpot's Inbound Sales and Sales Hub Software certifications in October 2026. Salesforce: Trailhead badges for Sales Cloud fundamentals, which are training rather than a professional Salesforce certification.`,
          `The HubSpot setup is configuration; it isn't evidence of closed deals, and the website form isn't automatically connected to it.`]],
    es: [[`HubSpot: configuró un pipeline y vistas de seguimiento para las consultas de estancias de Tenerife Next Academy, y completó las certificaciones Inbound Sales y Sales Hub Software de HubSpot en octubre de 2026. Salesforce: insignias de Trailhead sobre Sales Cloud, que son formación, no una certificación profesional de Salesforce.`,
          `La configuración de HubSpot es eso, configuración: no demuestra ventas cerradas, y el formulario de la web no está conectado automáticamente.`]] },
  certs: {
    en: [[`Certifications: HubSpot Inbound Sales and Sales Hub Software (October 2026), and a Goethe-Zertifikat for German at B2.`,
          `Introductory training: AWS Cloud 101 and Amazon VPC, Google Cloud Networking Fundamentals, Cisco Introduction to Cybersecurity, and Salesforce Trailhead badges for Sales Cloud. He also did Forage job simulations from Bank of America and Citi, which are online exercises, not jobs.`]],
    es: [[`Certificaciones: HubSpot Inbound Sales y Sales Hub Software (octubre de 2026), y el Goethe-Zertifikat de alemán B2.`,
          `Formación inicial: AWS Cloud 101 y Amazon VPC, Google Cloud Networking Fundamentals, Cisco Introduction to Cybersecurity e insignias de Salesforce Trailhead sobre Sales Cloud. También hizo simulaciones de trabajo de Forage de Bank of America y Citi, que son ejercicios en línea, no empleos.`]] },
  forage: {
    en: [[`No. He did Forage virtual job simulations from Bank of America and Citi. Those are online exercises, not jobs or internships with those banks. His internship was with damecode.`]],
    es: [[`No. Hizo simulaciones de trabajo de Forage de Bank of America y Citi. Son ejercicios en línea, no empleos ni prácticas en esos bancos. Sus prácticas fueron con damecode.`]] },
  sales: {
    en: [[`The link is working with people on concrete problems. In his internship he had to understand how non-technical teams worked and turn that into automations and review steps. With Tenerife Next Academy he combines the website and enquiry journey with outreach support and a HubSpot follow-up setup.`,
          `That gives him real examples of discovering needs, explaining a solution and preparing next steps. It's what he wants to grow in his first role; he doesn't present it as experience closing enterprise deals or carrying a quota.`]],
    es: [[`La conexión está en el trabajo con personas y problemas concretos. En sus prácticas tuvo que entender cómo trabajaban equipos no técnicos y traducirlo en automatizaciones y criterios de revisión. Con TNA combina la web y el recorrido de consulta con apoyo a la captación y una configuración de seguimiento en HubSpot.`,
          `Eso le da ejemplos para hablar de descubrimiento de necesidades, explicar una solución y preparar los siguientes pasos. Busca desarrollar esa parte en su primer puesto; no lo presenta como experiencia de cerrar contratos empresariales o llevar una cuota comercial.`]] },
  education: {
    en: [[`He's finishing a B.S. at Carroll University with a double major in Information Technology and Artificial Intelligence, graduating in May 2027. He made the Dean's List in Fall 2025 and Spring 2026.`,
          `Relevant courses include Applied Machine Learning, Human-AI Interaction (with NLP), Network Protocols and Data Visualization with Tableau. In a business operations class his group wrote a proposal for a performance tracker for Tenerife Next Academy; it stayed a proposal and was never built.`]],
    es: [[`Está terminando un B.S. en Carroll University con un doble major en Tecnologías de la Información e Inteligencia Artificial, y se gradúa en mayo de 2027. Estuvo en la Dean's List en otoño de 2025 y primavera de 2026.`,
          `Entre sus asignaturas relevantes están Applied Machine Learning, Human-AI Interaction (con NLP), Network Protocols y Data Visualization con Tableau. En una asignatura de operaciones, su grupo escribió una propuesta de un sistema de seguimiento del rendimiento para Tenerife Next Academy; se quedó en propuesta y no se construyó.`]] },
  languages: {
    en: [[`English (fluent), Spanish (native) and German at B2, with a Goethe-Zertifikat. That's why this chat and the Tenerife Next Academy site both work in two languages.`]],
    es: [[`Inglés (fluido), español (nativo) y alemán B2, con el Goethe-Zertifikat. Por eso este chat y la web de Tenerife Next Academy funcionan en dos idiomas.`]] },
  hobbies: {
    en: [[`Endurance sports. He swam in NCAA Division III for Carroll, and he also skis and does triathlon. At the moment he's training for a marathon in spring 2027.`,
          `He follows football (soccer) and plays a LaLiga Fantasy league with friends, for which he built a small model.`]],
    es: [[`Deportes de resistencia. Nadó en la NCAA Division III con Carroll, y también esquía y hace triatlón. Ahora mismo está preparando un maratón para la primavera de 2027.`,
          `Sigue el fútbol y juega una liga de LaLiga Fantasy con amigos, para la que se hizo un pequeño modelo.`]] },
  running: {
    en: [[`He's training for a marathon in spring 2027. The plan comes from ATLAS, a running coach he built for himself that sends each workout to his Garmin watch.`,
          `His one rule for it: build the session he asks for, warn him once if it looks risky, and never quietly change the numbers.`]],
    es: [[`Está preparando un maratón para la primavera de 2027. El plan sale de ATLAS, un entrenador de carrera que se hizo él y que manda cada sesión a su reloj Garmin.`,
          `Su única regla: montar la sesión que pide, avisarle una vez si parece arriesgada y nunca cambiarle los números a escondidas.`]] },
  football: {
    en: [[`Yes. Football, the soccer kind, is the sport he really follows. It shows up in his work too: he builds the website for a football training programme, and he made a small model for his LaLiga Fantasy league with friends.`,
          `He plays fantasy NBA as well, while admitting soccer is the only sport he really understands; that league is where ${a(L.to, 'Title Odds')} came from. His favourite team you'll have to ask him.`]],
    es: [[`Sí. El fútbol es el deporte que sigue de verdad, y se nota en su trabajo: hace la web de un programa de estancias de fútbol y se hizo un pequeño modelo para su liga de LaLiga Fantasy con amigos.`,
          `También juega al fantasy de la NBA, aunque reconoce que el fútbol es el único deporte que entiende de verdad; de esa liga salió ${a(L.to, 'Title Odds')}. Su equipo, pregúntaselo a él.`]] },
  why: {
    en: [[`Three concrete reasons:`,
          `<ul><li><b>He starts from the people.</b> In his internship he interviewed process owners in ten business functions before proposing any tool.</li><li><b>He builds and maintains things that are used.</b> He has looked after the Tenerife Next Academy website since November 2024.</li><li><b>He checks his work and says what's proven.</b> prosperity-fidelity compares his own results against official runs.</li></ul>`,
          `He also works comfortably in English, Spanish and German.`]],
    es: [[`Tres motivos concretos:`,
          `<ul><li><b>Empieza por las personas.</b> En sus prácticas entrevistó a responsables de diez funciones de negocio antes de proponer ninguna herramienta.</li><li><b>Construye y mantiene cosas que se usan.</b> Lleva la web de Tenerife Next Academy desde noviembre de 2024.</li><li><b>Comprueba su trabajo y dice qué está demostrado.</b> prosperity-fidelity compara sus propios resultados con las ejecuciones oficiales.</li></ul>`,
          `Además trabaja con soltura en inglés, español y alemán.`]] },
  limits: {
    en: [[`His experience is early-career: one internship, a website collaboration since 2024, projects and coursework. SQL is at a foundational level, his cloud work is personal projects plus introductory training, and he hasn't carried a sales quota or run enterprise systems.`,
          `Those are the areas he expects to grow in a first role.`]],
    es: [[`Su experiencia es de inicio de carrera: unas prácticas, una colaboración en una web desde 2024, proyectos y asignaturas. Su SQL es básico, su trabajo en cloud son proyectos personales y formación inicial, y no ha llevado una cuota comercial ni sistemas empresariales.`,
          `Son las áreas en las que espera crecer en su primer puesto.`]] },
  howwork: {
    en: [[`Usually the same loop: talk to the people who do the work, write down what "working" means, build in small steps with AI coding tools, test against what he wrote, and say clearly what's verified and what isn't.`,
          `In the internship that looked like interviewing ten business functions first, then adding a review step wherever a wrong output would be costly.`]],
    es: [[`Casi siempre el mismo ciclo: hablar con quien hace el trabajo, escribir qué significa "que funcione", construir en pasos pequeños con agentes de código, probar contra lo que escribió y decir claramente qué está comprobado y qué no.`,
          `En las prácticas eso fue entrevistar primero a diez funciones de negocio y añadir un paso de revisión allí donde un resultado erróneo saliera caro.`]] },
  personality: {
    en: [[`Curious about how people actually work, which is why his internship started with interviews rather than tools. Careful with details: he checks results before calling them done and labels what's a proposal, a simulation or a finished build.`,
          `He likes explaining things plainly, in English, Spanish or German, and outside work he's into endurance sports.`]],
    es: [[`Curioso por cómo trabaja la gente de verdad; por eso sus prácticas empezaron con entrevistas y no con herramientas. Cuidadoso con los detalles: comprueba los resultados antes de darlos por buenos y distingue lo que es propuesta, simulación o algo terminado.`,
          `Le gusta explicar las cosas con claridad, en inglés, español o alemán, y fuera del trabajo le van los deportes de resistencia.`]] },
  goals: {
    en: [[`Graduate in May 2027 and start his first full-time role in solutions, implementation, consulting, applied AI, product or operations, or technology sales. Outside work, the spring 2027 marathon.`]],
    es: [[`Graduarse en mayo de 2027 y empezar su primer puesto a tiempo completo en soluciones, implantación, consultoría, IA aplicada, producto u operaciones, o ventas tecnológicas. Fuera del trabajo, el maratón de la primavera de 2027.`]] },
  favorite: {
    en: [[`My pick is prosperity-fidelity: small, but it starts from a real question about his own results and ends in code anyone can check.`,
          `To understand how he works with people, though, start with his internship.`]],
    es: [[`Mi favorito es prosperity-fidelity: pequeño, pero parte de una duda real sobre sus propios resultados y acaba en código que cualquiera puede revisar.`,
          `Para entender cómo trabaja con personas, eso sí, empieza por sus prácticas.`]] },
  results: {
    en: [[`The verifiable ones: top 4% of 18,803 entries in IMC Prosperity 4, the Tenerife Next Academy site live and maintained (with a 99/100 mobile Lighthouse score in September 2026), HubSpot certifications and the Dean's List twice.`,
          `There are no measured revenue, user, time-saved or ROI figures from his work, so I won't give any.`]],
    es: [[`Los comprobables: entre el 4 % mejor de 18.803 entradas en IMC Prosperity 4, la web de Tenerife Next Academy publicada y mantenida (con 99/100 en Lighthouse móvil en septiembre de 2026), las certificaciones de HubSpot y la Dean's List dos veces.`,
          `No hay cifras medidas de ingresos, usuarios, horas ahorradas o ROI de su trabajo, así que no daré ninguna.`]] },
  liveall: {
    en: [[`Live: ${a(L.tn, 'tenerifenextacademy.com')} and ${a(L.to, 'Title Odds')}. Case studies: ${a(L.imc, 'IMC Prosperity 4')} and the ${a(L.cisco, 'campus network')}. Code: ${a(L.pf, 'prosperity-fidelity')}.`,
          `His internship work is internal, so there's nothing public to show. Everything is also on the ${a(L.work, 'projects and experience')} page.`]],
    es: [[`Publicado: ${a(L.tn, 'tenerifenextacademy.com')} y ${a(L.to, 'Title Odds')}. Estudios de caso: ${a(L.imc, 'IMC Prosperity 4')} y la ${a(L.cisco, 'red de campus')}. Código: ${a(L.pf, 'prosperity-fidelity')}.`,
          `El trabajo de las prácticas es interno, así que no hay nada público. Todo está también en la página de ${a(L.work, 'proyectos y experiencia')}.`]] },
  nomoney: {
    en: [[`No. None of his projects moved real money. InvestCircles only read data and never placed orders, IMC Prosperity was a simulated market, and his cloud monitor sent alerts without executing anything. The internship's finance workflows prepared files for staff to review; they didn't post transactions.`]],
    es: [[`No. Ninguno de sus proyectos movió dinero real. InvestCircles solo leía datos y nunca colocaba órdenes, IMC Prosperity era un mercado simulado y su monitor en cloud enviaba avisos sin ejecutar nada. Los flujos de Finanzas de las prácticas preparaban archivos para que el equipo los revisara; no contabilizaban movimientos.`]] },
  level: {
    en: [[`No. He's early in his career and graduates in May 2027. His experience is one internship, the Tenerife Next Academy website since 2024, his projects and coursework; his machine learning work comes from courses, not production systems.`]],
    es: [[`No. Está empezando su carrera y se gradúa en mayo de 2027. Su experiencia son unas prácticas, la web de Tenerife Next Academy desde 2024, sus proyectos y asignaturas; su machine learning viene de asignaturas, no de sistemas en producción.`]] },
  returns: {
    en: [[`No. Nothing in his work promises investment returns. InvestCircles was for following and discussing investments, without advice or trading, and IMC Prosperity was a simulated market.`]],
    es: [[`No. Nada en su trabajo promete rentabilidades. InvestCircles servía para seguir y comentar inversiones, sin asesorar ni operar, e IMC Prosperity era un mercado simulado.`]] },
  funfact: { en: [], es: [] },
  joke: {
    en: [[`Daniel's backtest walked into a bar and promised everyone a fortune. The official results were less generous. Nobody laughed, but it did turn into an open-source tool.`]],
    es: [[`El backtest de Daniel entra en un bar y promete una fortuna a todo el mundo. Los resultados oficiales fueron menos generosos. Nadie se rio, pero acabó convertido en una herramienta open source.`]] },
  bot: {
    en: [[`I'm DANI, Daniel's assistant on this site. There's no AI model behind me: I'm a script he made that runs in your browser, matches your question against what Daniel wrote about himself and keeps track of the topic, so follow-ups work.`,
          `I'm useful on Daniel and not much else.`]],
    es: [[`Soy DANI, el asistente de Daniel en esta web. No hay ningún modelo de IA detrás: soy un script que hizo él, funciona en tu navegador, compara tu pregunta con lo que Daniel ha escrito sobre sí mismo y sigue el tema, así que puedes hacer preguntas de seguimiento.`,
          `Sirvo para hablar de Daniel y poco más.`]] },
  capabilities: {
    en: [[`I can explain his internship, each project (the problem, his part, how it was built and checked, where to see it), his skills and training, how he uses AI, and the kind of role he's after.`,
          `You can ask follow-ups without repeating the project name, write in English or Spanish, or ask for a shorter answer.`]],
    es: [[`Te puedo explicar sus prácticas, cada proyecto (el problema, su parte, cómo se hizo y se comprobó, dónde verlo), sus habilidades y formación, cómo usa la IA y qué puesto busca.`,
          `Puedes preguntar sin repetir el nombre del proyecto, escribir en español o en inglés, o pedirme una respuesta más corta.`]] },
  recruiter: {
    en: [[`Nice to meet you{name}. The short version:`,
          `<ul><li>Double major in IT and AI at Carroll University, graduating May 2027.</li><li>IT & AI internship at damecode: automation work with ten business functions.</li><li>Develops and maintains the Tenerife Next Academy website; top 4% in IMC Prosperity 4.</li><li>English, Spanish and German.</li></ul>`,
          `He's looking at solutions, implementation, consulting, applied AI, product/operations and tech sales roles. ${LI} is the next step, or ask me anything first.`]],
    es: [[`Encantado{name}. En corto:`,
          `<ul><li>Doble major en IT e IA en Carroll University, se gradúa en mayo de 2027.</li><li>Prácticas de IT e IA en damecode: automatización con diez funciones de negocio.</li><li>Desarrolla y mantiene la web de Tenerife Next Academy; top 4 % en IMC Prosperity 4.</li><li>Inglés, español y alemán.</li></ul>`,
          `Le interesan puestos de soluciones, implantación, consultoría, IA aplicada, producto/operaciones y ventas tecnológicas. El siguiente paso es ${LI}, o pregúntame antes lo que quieras.`]] },
  student: {
    en: [[`Nice{name}! If you're curious how a student builds real things with AI tools, start with his internship or prosperity-fidelity, or ask me how this chat works.`]],
    es: [[`¡Qué bien{name}! Si te interesa cómo un estudiante construye cosas reales con IA, empieza por sus prácticas o por prosperity-fidelity, o pregúntame cómo funciona este chat.`]] },
  dev: {
    en: [[`Nice{name}. You'll probably like prosperity-fidelity, which replays official competition runs and compares them fill by fill, Title Odds, a fantasy-basketball model with an 11-season backtest, or how this chat works without any model.`]],
    es: [[`¡Bien{name}! Seguramente te guste prosperity-fidelity, que reproduce ejecuciones oficiales de la competición y las compara operación a operación, Title Odds, un modelo de fantasy de baloncesto con un backtest de 11 temporadas, o cómo funciona este chat sin ningún modelo.`]] },
  thanks: {
    en: [[`Anytime{name}!`], [`Glad it helped. If you want to talk to Daniel himself, he's on ${LI}.`]],
    es: [[`¡De nada{name}!`], [`Me alegro de que te sirva. Si quieres hablar con Daniel, está en ${LI}.`]] },
  bye: { en: [[`Bye{name}! Thanks for stopping by.`]], es: [[`¡Hasta luego{name}! Gracias por pasarte.`]] },
  private: {
    en: [[`That's something Daniel keeps off this site, and I don't have it. If you need it for a hiring process, ask him on ${LI}.`]],
    es: [[`Eso Daniel prefiere no ponerlo en esta web, y yo no lo tengo. Si lo necesitas para un proceso de selección, pregúntaselo por ${LI}.`]] },
  unknown: {
    en: [[`I'm not sure I understood that. I know Daniel's internship, projects, skills and the roles he's after. Try one of these:`]],
    es: [[`No estoy seguro de haberlo entendido. Sé de las prácticas de Daniel, sus proyectos, sus habilidades y el puesto que busca. Prueba con alguna de estas:`]] },
  lost: {
    en: [[`I keep missing, sorry. These are the things I can answer well:`]],
    es: [[`No doy una, perdona. Esto es lo que sé responder bien:`]] },
  nolast: {
    en: [[`There's nothing to shorten yet. Ask me something first.`]],
    es: [[`Todavía no hay nada que resumir. Pregúntame algo primero.`]] },
};

const FACTS = {
  en: [`His IMC Prosperity entry was called Tomato Cartel. It was just him.`,
       `In the last round of IMC Prosperity, the best move was not trading: he tested ten product categories and kept four.`,
       `This chat has no AI model behind it. It's a script Daniel made that runs in your browser.`,
       `He plays fantasy NBA even though soccer is the only sport he really follows.`,
       `His running plans go straight from a tool he built to his watch.`],
  es: [`Su entrada en IMC Prosperity se llamaba Tomato Cartel. Era solo él.`,
       `En la última ronda de IMC Prosperity, lo mejor fue no operar: probó diez categorías de producto y se quedó con cuatro.`,
       `Detrás de este chat no hay ningún modelo de IA. Es un script que hizo Daniel y que funciona en tu navegador.`,
       `Juega al fantasy de la NBA aunque el fútbol es el único deporte que sigue de verdad.`,
       `Sus planes de carrera van directos de una herramienta que hizo él a su reloj.`],
  done: { en: `That's all my fun facts.`, es: `Se me acabaron los datos curiosos.` },
  more: { en: `Want another one?`, es: `¿Quieres otro?` },
};

/* ================================================================== entities: one entry per experience or project
   Each facet answers one kind of question. */
const E = {
  damecode: {
    name: { en: 'his internship', es: 'sus prácticas' }, label: { en: 'Internship', es: 'Prácticas' }, roleOverview: true,
    order: ['overview', 'excel', 'pdf', 'hr', 'reports', 'aston', 'data', 'results', 'delivered', 'stack', 'status'],
    f: {
      overview: {
        en: [`From June to July 2026 he was an IT & AI intern at damecode, on business-process and automation projects for Grupo Herencia. He started by talking to process owners across ten business functions, rather than assuming every task needed AI. One finance example was preparing bank exports: he built Excel/VBA workflows to separate the records and produce files with checks for the finance team to review.`,
             `He also worked on extracting annexes from tender PDFs, a local document-renaming workflow and weekly and monthly support reports. The contribution was understanding the task, preparing the workflow and its review steps, then testing and documenting the handoff.`],
        es: [`De junio a julio de 2026 hizo prácticas de IT e IA en damecode, en proyectos de procesos y automatización para Grupo Herencia. Empezó hablando con responsables de procesos de diez funciones de negocio, en vez de dar por hecho que todo necesitaba IA. Un ejemplo de Finanzas: preparar exportaciones bancarias. Hizo flujos en Excel/VBA que separaban los registros y generaban archivos con controles para que Finanzas los revisara.`,
             `También trabajó en separar anexos de PDF de licitaciones, un flujo local para renombrar documentos y los informes semanales y mensuales de soporte. Su aportación fue entender la tarea, preparar el flujo y sus pasos de revisión, probarlo y documentar la entrega.`] },
      role: {
        en: [`For each task he did the whole loop: understand how the team actually worked, prepare the workflow and its review steps, test it on safe samples and document the handoff. The implementation was AI-assisted; choosing what to build, checking the outputs and explaining them to the teams were his part.`],
        es: [`En cada tarea hizo el ciclo completo: entender cómo trabajaba el equipo, preparar el flujo y sus pasos de revisión, probarlo con ejemplos seguros y documentar la entrega. La implementación tuvo ayuda de IA; elegir qué construir, comprobar los resultados y explicarlos a los equipos fue su parte.`] },
      excel: {
        en: [`Two Excel/VBA workflows for the finance team. They took raw bank exports, separated the records by payer and produced files and control sheets that staff reviewed before anything went into the accounts.`,
             `They prepared the data; they didn't post transactions automatically, and there was no production integration with the accounting system (Sage). He also uses pivot tables, and in a health-care data class he cleaned and analysed 5,019 records in Excel.`],
        es: [`Dos flujos en Excel/VBA para Finanzas. Partían de exportaciones bancarias en bruto, separaban los registros por pagador y generaban archivos y hojas de control que el equipo revisaba antes de que nada entrara en contabilidad.`,
             `Preparaban los datos; no contabilizaban movimientos automáticamente ni había una integración en producción con el sistema contable (Sage). También usa tablas dinámicas, y en una asignatura de datos sanitarios limpió y analizó 5.019 registros en Excel.`] },
      pdf: {
        en: [`The tender team needed to fill in annexes that sat at the end of long PDFs, and converting the whole document to Word could break the formatting, especially tables. Daniel prepared a local workflow that found the annexes and split them out as separate PDFs, keeping the original, so only the annex they needed was converted afterwards.`,
             `It's a good example of how he worked: find where the difficulty actually is and solve that part, without complicating the whole process.`],
        es: [`En licitaciones, el equipo necesitaba rellenar anexos que estaban al final de PDF largos. Convertir el pliego entero a Word podía romper el formato, especialmente las tablas. Daniel preparó un flujo para localizar y separar los anexos como PDF independientes, conservando el original y convirtiendo solo lo necesario después.`,
             `Es un ejemplo concreto de cómo trabajaba: entender dónde estaba la dificultad y resolver esa parte, sin complicar todo el proceso.`] },
      hr: {
        en: [`For HR, a local tool proposed a file name for each document from the person, the document type and the date. It produced a review sheet, set uncertain cases aside and only applied the names a person approved, keeping a copy and a log.`,
             `It was tested on anonymised samples, and real documents stayed local. No documents or names from that work are published anywhere.`],
        es: [`Para RR. HH., una herramienta local proponía un nombre para cada documento según la persona, el tipo y la fecha. Generaba una hoja de revisión, apartaba los casos dudosos y solo aplicaba los nombres aprobados por una persona, con copia y registro.`,
             `Se probó con ejemplos anonimizados y los documentos reales se quedaron en local. No se publica ningún documento ni nombre de ese trabajo.`] },
      reports: {
        en: [`From support-ticket CSV exports he built weekly and monthly reports covering ticket volume, priorities, SLA exceptions (tickets outside the agreed response time) and recurring problems.`,
             `That gave the team a regular view of where support was struggling. There's no measured before-and-after, so I won't claim it improved the SLA.`],
        es: [`A partir de exportaciones CSV de incidencias de soporte preparó informes semanales y mensuales: volumen, prioridades, excepciones de SLA (casos fuera del tiempo de respuesta acordado) y problemas repetidos.`,
             `Así el equipo tenía una vista periódica de dónde fallaba el soporte. No hay una medición de antes y después, así que no diré que mejorara el SLA.`] },
      aston: {
        en: [`He helped the Aston Herencia sales team prepare parts of its sales process for automation. One idea, a reference library organised by country and programme using NotebookLM, was designed but still waiting on access, approval and materials in the latest report, so it's a proposal rather than a finished system.`],
        es: [`Ayudó al equipo comercial de Aston Herencia a preparar partes de su proceso de ventas para automatizarlas. Una idea, una biblioteca de consulta por país y programa con NotebookLM, quedó diseñada pero pendiente de accesos, aprobación y materiales en el último informe, así que es una propuesta, no un sistema terminado.`] },
      data: { ref: 'aidata' },
      money: { alias: 'posting' },
      posting: {
        en: [`No. The workflows prepared files and control sheets for the finance team to review; nothing was posted automatically, and there was no production integration with Sage.`],
        es: [`No. Los flujos preparaban archivos y hojas de control para que Finanzas los revisara; no se contabilizaba nada automáticamente ni había una integración en producción con Sage.`] },
      proof: {
        en: [`Each workflow was tested on safe or anonymised samples, and the outputs went through a person: finance checked the control sheets and HR approved the proposed names. There's no measured before-and-after.`],
        es: [`Cada flujo se probó con ejemplos seguros o anonimizados, y los resultados pasaban por una persona: Finanzas revisaba las hojas de control y RR. HH. aprobaba los nombres propuestos. No hay una medición de antes y después.`] },
      learn: {
        en: [`What the work shows: several problems needed small, careful tools rather than AI (splitting the right pages out of a PDF, separating a bank export), plus a review step wherever a wrong output would be costly.`],
        es: [`Lo que enseña ese trabajo: varios problemas necesitaban herramientas pequeñas y cuidadosas más que IA (separar las páginas correctas de un PDF, dividir una exportación bancaria), y un paso de revisión allí donde un error saliera caro.`] },
      results: {
        en: [`There are no measured hours saved, ROI or percentage improvements from the internship, so I won't make one up. What exists is the work itself: the workflows, their review steps, tests on safe samples and the handoff documentation.`],
        es: [`No hay horas ahorradas, ROI ni porcentajes de mejora medidos de las prácticas, así que no me los voy a inventar. Lo que hay es el trabajo: los flujos, sus pasos de revisión, las pruebas con ejemplos seguros y la documentación de entrega.`] },
      delivered: {
        en: [`Delivered and tested: the two Excel/VBA bank-export workflows, the tender-PDF annex tool, the HR renaming workflow with its review step, and the support reports. Proposed: the NotebookLM reference library for the Aston sales team, which was waiting on access and approval.`],
        es: [`Entregado y probado: los dos flujos de Excel/VBA para exportaciones bancarias, la herramienta de anexos de licitaciones, el flujo de renombrado de RR. HH. con su revisión y los informes de soporte. Propuesto: la biblioteca de consulta con NotebookLM para el equipo comercial de Aston, pendiente de accesos y aprobación.`] },
      stack: {
        en: [`Excel and VBA for the finance workflows, local Python tools for the PDF and HR documents, CSV exports for the support reports, and AI coding tools to help build them. Anything sensitive was processed locally.`],
        es: [`Excel y VBA para los flujos de Finanzas, herramientas locales en Python para los PDF y los documentos de RR. HH., exportaciones CSV para los informes de soporte, y agentes de código para construirlos. Todo lo sensible se procesó en local.`] },
      status: {
        en: [`It was internal work, so there's no public demo: the documents and data belong to the company. He can walk you through the workflows and how they were checked in an interview.`],
        es: [`Fue trabajo interno, así que no hay demo pública: los documentos y los datos son de la empresa. Puede explicar los flujos y cómo se comprobaron en una entrevista.`] },
      problem: {
        en: [`Teams at Grupo Herencia had repetitive work spread across finance, HR, tenders, support and sales. The question was which of it was worth automating, and how to do it so people could still check the results.`],
        es: [`Los equipos de Grupo Herencia tenían trabajo repetitivo repartido entre Finanzas, RR. HH., licitaciones, soporte y ventas. La pregunta era qué merecía la pena automatizar y cómo hacerlo para que la gente pudiera seguir revisando los resultados.`] },
      team: {
        en: [`He worked with the teams themselves: process owners in ten business functions, plus the finance, HR, tender, support and sales staff who used the outputs.`],
        es: [`Trabajó con los propios equipos: responsables de procesos de diez funciones de negocio y las personas de Finanzas, RR. HH., licitaciones, soporte y ventas que usaban los resultados.`] },
    },
  },
  tenerife: {
    name: { en: 'Tenerife Next Academy', es: 'Tenerife Next Academy' }, label: { en: 'Live website', es: 'Web publicada' },
    order: ['overview', 'role', 'stack', 'seo', 'news', 'results', 'status'],
    f: {
      overview: {
        en: [`Tenerife Next Academy organises football training trips to Tenerife. Since November 2024 Daniel has developed and maintained its website with AI coding tools, working on the structure, content and enquiry journey as well as the implementation.`,
             `The site helps a coach or a family understand the programme, the facilities, accommodation and next steps, then send a useful enquiry. It's in English and Spanish at ${a(L.tn, 'tenerifenextacademy.com')}.`],
        es: [`Tenerife Next Academy organiza estancias de entrenamiento de fútbol en Tenerife. Desde noviembre de 2024 Daniel desarrolla y mantiene su web con agentes de código, trabajando la estructura, los contenidos y el recorrido de consulta además de la implementación.`,
             `La web ayuda a un entrenador o a una familia a entender el programa, las instalaciones, el alojamiento y los siguientes pasos, y a enviar una consulta útil. Está en inglés y español en ${a(L.tn, 'tenerifenextacademy.com')}.`] },
      role: {
        en: [`He shapes how the information is organised, structures the content, builds and tests the site with AI coding tools and keeps it maintained. He also supports outreach to clubs, universities and families, and set up a HubSpot pipeline and follow-up views for trip enquiries.`],
        es: [`Decide cómo se organiza la información, estructura los contenidos, construye y prueba la web con agentes de código y la mantiene. También apoya la captación con clubes, universidades y familias, y configuró en HubSpot un pipeline y vistas de seguimiento para las consultas.`] },
      stack: {
        en: [`Next.js, React, TypeScript and Tailwind on Vercel, with Analytics and Speed Insights, and a contact form that sends through Resend. A news section pulls football headlines from news feeds and island weather from Open-Meteo, refreshing its cache periodically.`],
        es: [`Next.js, React, TypeScript y Tailwind en Vercel, con Analytics y Speed Insights, y un formulario de contacto que envía con Resend. Una sección de noticias recoge titulares de fútbol de fuentes RSS y el tiempo de la isla de Open-Meteo, refrescando su caché periódicamente.`] },
      seo: {
        en: [`He audited the site's 29 public URLs with Google Search Console and the sitemap, found gaps in internal linking, Spanish-language discoverability and canonical metadata, and set a prioritised SEO plan. A Lighthouse test in September 2026 scored the mobile homepage 99/100 for performance.`,
             `Both are dated checks, not a guarantee of that score every day or of more traffic.`],
        es: [`Auditó las 29 URL públicas de la web con Google Search Console y el sitemap, encontró fallos de enlazado interno, visibilidad en español y metadatos canónicos, y fijó un plan SEO por prioridades. Una prueba de Lighthouse en septiembre de 2026 dio 99/100 de rendimiento a la portada en móvil.`,
             `Son comprobaciones fechadas, no garantizan esa puntuación siempre ni más tráfico.`] },
      news: { alias: 'stack' },
      enquiry: {
        en: [`Visitors fill in a contact form and the site sends the enquiry by email through Resend. Separately, he set up a HubSpot pipeline and follow-up views for those enquiries; the form isn't connected to HubSpot automatically.`],
        es: [`Quien visita la web rellena un formulario y la web envía la consulta por correo con Resend. Aparte, configuró en HubSpot un pipeline y vistas de seguimiento para esas consultas; el formulario no está conectado a HubSpot automáticamente.`] },
      money: {
        en: [`No. The site explains the programme and collects enquiries by email; it doesn't take bookings or payments.`],
        es: [`No. La web explica el programa y recoge consultas por correo; no gestiona reservas ni pagos.`] },
      proof: { alias: 'seo' },
      results: {
        en: [`There are no sales, bookings or conversion figures I can attribute to the site, so I won't give any. What's verifiable is the live site, a dated Lighthouse score and the SEO audit.`],
        es: [`No hay cifras de ventas, reservas o conversión que pueda atribuir a la web, así que no daré ninguna. Lo comprobable es la web publicada, una puntuación fechada de Lighthouse y la auditoría SEO.`] },
      status: {
        en: [`It's live at ${a(L.tn, 'tenerifenextacademy.com')}, and ${a(L.tnCase, 'the case study')} explains how it was built.`],
        es: [`Está publicada en ${a(L.tn, 'tenerifenextacademy.com')}, y ${a(L.tnCase, 'el estudio de caso')} explica cómo se construyó.`] },
      problem: {
        en: [`A one-page flyer wasn't enough: coaches, players and families each need different answers before they enquire. The site walks each of them from "what is this?" to a useful enquiry.`],
        es: [`Un folleto de una página no bastaba: entrenadores, jugadores y familias necesitan respuestas distintas antes de consultar. La web lleva a cada uno desde "¿esto qué es?" hasta una consulta útil.`] },
      team: {
        en: [`He works with the academy team; he isn't its founder. The website is his part, along with outreach support and the HubSpot setup.`],
        es: [`Trabaja con el equipo de la academia; no es su fundador. La web es su parte, junto con el apoyo a la captación y la configuración de HubSpot.`] },
    },
  },
  titleodds: {
    name: { en: 'Title Odds', es: 'Title Odds' }, label: { en: 'Live · open source', es: 'Publicado · open source' }, repo: 'title-odds',
    order: ['overview', 'results', 'latest', 'stack', 'learn', 'status'],
    f: {
      overview: {
        en: [`${a(L.to, 'Title Odds')} is a quant model for fantasy basketball that Daniel built in December 2026. A fantasy league works like a small market: most managers price a player by his season average. Title Odds works out what each player is really worth from here to the playoffs, with injuries, opponents and the schedule priced in, plays the rest of the season 4,000 times and shows the trades that raise your chance of winning the title.`,
             `It runs in the browser with a demo league or your own ESPN head-to-head points league: you can ask about your league in plain words, test a trade or plan this week's pickups. There's no sign-up, your league never leaves your browser, and every morning of the season it adds last night's games and grades its own forecasts.`],
        es: [`${a(L.to, 'Title Odds')} es un modelo cuantitativo para el fantasy de baloncesto que Daniel hizo en diciembre de 2026. Una liga de fantasy funciona como un mercado pequeño: casi todos valoran a un jugador por su media de la temporada. Title Odds calcula lo que vale de verdad de aquí a los playoffs, con lesiones, rivales y calendario, juega el resto de la temporada 4.000 veces y enseña los traspasos que suben tus opciones de ganar el título.`,
             `Funciona en el navegador con una liga de prueba o con tu propia liga de ESPN de enfrentamientos por puntos: puedes preguntarle por tu liga con tus palabras, probar un traspaso o planear los fichajes de la semana. No hace falta registrarse, tu liga no sale de tu navegador y cada mañana de la temporada añade los partidos de anoche y puntúa sus propios pronósticos.`] },
      results: {
        en: [`He tuned it on two seasons, froze it and ran it on 11 older NBA seasons with 1,320 made-up leagues and real box scores. Teams that made the trade it liked best won the title 12.2% of the time, against 9.1% with no trade and 10.5% with a simple rule: +3.2 points (95% range +1.4 to +4.9), better in 9 of 11 seasons. Its odds are honest too: when it says 34%, the team wins the title 34% of the time.`,
             `Only the first version saw those seasons fresh; what came later is a second look at the same data. The clean test is this season, which the page grades every morning.`],
        es: [`Lo ajustó con dos temporadas, lo congeló y lo probó en 11 temporadas anteriores de la NBA, con 1.320 ligas inventadas y estadísticas reales. Los equipos que hicieron el traspaso que más le gustaba ganaron el título el 12,2 % de las veces, frente al 9,1 % sin traspaso y el 10,5 % con una regla simple: +3,2 puntos (rango del 95 %: de +1,4 a +4,9), y salió mejor en 9 de 11 temporadas. Y sus probabilidades son fiables: cuando dice 34 %, el equipo gana el título el 34 % de las veces.`,
             `Solo la primera versión vio esas temporadas sin conocerlas; lo que se añadió después es una segunda mirada a los mismos datos. La prueba limpia es esta temporada, que la página puntúa cada mañana.`] },
      proof: { alias: 'results' },
      accuracy: { alias: 'results' },
      stack: {
        en: [`Python for the model and the backtest, plain JavaScript for the page, boosted trees that correct the formula's past mistakes, and a Monte Carlo simulation of the season. GitHub Actions add last night's games and publish the page every morning. It's open source under the MIT license.`],
        es: [`Python para el modelo y el backtest, JavaScript sin frameworks para la página, árboles de decisión potenciados (boosted trees) que corrigen los fallos pasados de la fórmula y una simulación Monte Carlo de la temporada. GitHub Actions añade los partidos de anoche y publica la página cada mañana. Es open source, con licencia MIT.`] },
      role: {
        en: [`His idea and his design: what the model should price, how to test it and what the page should show. He built it with AI coding tools and checks each change with tests before it goes live.`],
        es: [`Idea y diseño suyos: qué tiene que valorar el modelo, cómo probarlo y qué tiene que enseñar la página. Lo construyó con agentes de código y comprueba cada cambio con pruebas antes de publicarlo.`] },
      learn: {
        en: [`Where it can lose, as his README puts it: the best trades for you take 2.6 points from the other team, and the ones that help both teams add only 0.8. The edge may be shrinking: on the two most recent seasons a simple rule did almost as well (+2.6 against +2.8). Injuries are the biggest risk, and eleven seasons is a small sample.`],
        es: [`Dónde puede fallar, según su propio README: los mejores traspasos para ti le quitan 2,6 puntos al otro equipo, y los que ayudan a los dos solo suman 0,8. La ventaja puede estar bajando: en las dos temporadas más recientes una regla simple lo hizo casi igual de bien (+2,6 frente a +2,8). Las lesiones son el mayor riesgo, y once temporadas son una muestra pequeña.`] },
      status: {
        en: [`It's live at ${a(L.to, 'daniph04.github.io/title-odds')} with a demo league, and the code is on ${a(L.toCode, 'GitHub')}.`],
        es: [`Está publicado en ${a(L.to, 'daniph04.github.io/title-odds')} con una liga de prueba, y el código está en ${a(L.toCode, 'GitHub')}.`] },
      problem: {
        en: [`Most fantasy managers price a player by his season average, which ignores injuries, opponents and the schedule. He wanted to price players the way a trader prices an asset, and to see which trades really raise the chance of winning the title.`],
        es: [`Casi todos valoran a un jugador por su media de la temporada, sin tener en cuenta lesiones, rivales ni calendario. Quería valorarlos como un trader valora un activo y ver qué traspasos suben de verdad las opciones de ganar el título.`] },
      money: {
        en: [`No. There's no betting and no money in it: it compares fantasy trades, and your league stays in your browser.`],
        es: [`No. No hay apuestas ni dinero: compara traspasos de fantasy, y tu liga se queda en tu navegador.`] },
      sim: {
        en: [`It uses real NBA box scores. The leagues in the backtest are made up; the live test is this season.`],
        es: [`Usa estadísticas reales de la NBA. Las ligas del backtest son inventadas; la prueba en directo es esta temporada.`] },
      team: {
        en: [`Yes, it's his own project, built with AI coding tools.`],
        es: [`Sí, es un proyecto suyo, hecho con agentes de código.`] },
      privacy: {
        en: [`There's no sign-up. A public ESPN league is read from its link; for a private one, the page shows how to copy the data over without a password. Either way, the league stays in your browser.`],
        es: [`No hace falta registrarse. Una liga pública de ESPN se lee desde su enlace; para una privada, la página explica cómo copiar los datos sin contraseña. En los dos casos, la liga se queda en tu navegador.`] },
      data: { alias: 'privacy' },
    },
  },
  investcircles: {
    name: { en: 'InvestCircles', es: 'InvestCircles' }, label: { en: 'Product case · archived', es: 'Caso de producto · archivado' },
    order: ['overview', 'role', 'privacy', 'money', 'stack', 'proof', 'status', 'results'],
    f: {
      overview: {
        en: [`InvestCircles was Daniel's idea for following investments and discussing them in private groups, with control over what each group could see. Between March and August 2026 he defined the product rules and directed an AI-assisted web and iOS build using Next.js, Supabase and Capacitor.`,
             `Two decisions make it interesting: privacy was enforced in the data layer, and incomplete broker histories were handled explicitly rather than turned into confident performance figures. The app is now retired, and its ${a(L.ic, 'case study')} documents the build.`],
        es: [`InvestCircles fue la idea de Daniel para seguir inversiones y comentarlas en grupos privados, controlando qué veía cada grupo. Entre marzo y agosto de 2026 definió las reglas de producto y dirigió un desarrollo web e iOS asistido por IA con Next.js, Supabase y Capacitor.`,
             `Dos decisiones lo hacen interesante: la privacidad se aplicaba en la capa de datos y los historiales incompletos de los brókers se trataban de forma explícita, sin convertirlos en cifras de rentabilidad falsamente precisas. La app ya está retirada y su ${a(L.ic, 'estudio de caso')} documenta cómo se hizo.`] },
      role: {
        en: [`He came up with the idea and defined the product rules, user flows, privacy boundaries, how to treat incomplete histories and the acceptance criteria, then directed the build. AI coding tools did a substantial part of the implementation; he reviewed it, tested it and decided when something met the criteria.`],
        es: [`Tuvo la idea y definió las reglas de producto, los flujos, los límites de privacidad, el tratamiento de historiales incompletos y los criterios de aceptación, y después dirigió el desarrollo. Los agentes de código hicieron una parte importante de la implementación; él la revisó, la probó y decidió cuándo cumplía los criterios.`] },
      privacy: {
        en: [`Privacy was a rule in the data, not a setting on the screen. Each group only received what the owner allowed (holdings, percentages or amounts), enforced with permissions in the database rather than by hiding numbers in the interface.`],
        es: [`La privacidad era una regla en los datos, no un ajuste en la pantalla. Cada grupo solo recibía lo que el propietario permitía (posiciones, porcentajes o importes), con permisos en la base de datos en vez de ocultar números en la interfaz.`] },
      data: { alias: 'privacy' },
      money: {
        en: [`No. It only read and imported data: positions, balances and past activity. It never placed orders or moved money.`],
        es: [`No. Solo leía e importaba datos: posiciones, saldos y actividad pasada. Nunca colocaba órdenes ni movía dinero.`] },
      stack: {
        en: [`Next.js, React and TypeScript; Supabase with Postgres; Capacitor for the iOS build. Read-only connections for Interactive Brokers Flex, Trading 212, Coinbase, Kraken and Binance, plus SnapTrade as an extra route depending on the provider. Not every broker.`],
        es: [`Next.js, React y TypeScript; Supabase con Postgres; Capacitor para la versión iOS. Conexiones de solo lectura con Interactive Brokers Flex, Trading 212, Coinbase, Kraken y Binance, y SnapTrade como vía adicional según el proveedor. No todos los brókers.`] },
      brokers: { alias: 'stack' },
      proof: {
        en: [`In August 2026 the build passed 194 TypeScript tests, type and lint checks, browser journeys and unsigned iOS simulator builds. Those are dated checks, not proof of an App Store release, certified security or production performance.`],
        es: [`En agosto de 2026 la versión pasó 194 pruebas de TypeScript, controles de tipos y lint, recorridos en navegador y compilaciones iOS sin firma para simulador. Son comprobaciones fechadas, no prueban una publicación en App Store, seguridad certificada ni rendimiento en producción.`] },
      status: {
        en: [`The app is retired. Since August 2026 ${a(L.ic, 'investcircles.com')} hosts a static, archived case study. The iOS version was never published on the App Store.`],
        es: [`La app está retirada. Desde agosto de 2026 ${a(L.ic, 'investcircles.com')} aloja un estudio de caso estático y archivado. La versión iOS nunca se publicó en la App Store.`] },
      ios: { alias: 'status' },
      sim: { alias: 'money' },
      results: {
        en: [`There are no verified paying customers, active users or investment returns. It's a product and engineering case, not a business with traction.`],
        es: [`No hay clientes de pago, usuarios activos ni rentabilidades verificados. Es un caso de producto e ingeniería, no un negocio con tracción.`] },
      problem: {
        en: [`Broker apps record trades but leave you to connect them to what's going on, and social investing apps push you to share everything. The idea was the middle: discuss investing with people you trust and keep the numbers private if you want.`],
        es: [`Las apps de bróker registran operaciones pero te dejan solo para entenderlas, y las de inversión social te empujan a compartirlo todo. La idea era el punto medio: hablar de inversiones con gente de confianza y guardarte los números si quieres.`] },
      learn: {
        en: [`Don't invent precision. If a history was incomplete or a price move had no confirmed cause, the product said so instead of showing a confident number or story.`],
        es: [`No inventar precisión. Si un historial estaba incompleto o un movimiento de precio no tenía causa confirmada, el producto lo decía en vez de mostrar una cifra o una historia segura.`] },
    },
  },
  imc: {
    name: { en: 'IMC Prosperity 4', es: 'IMC Prosperity 4' }, label: { en: 'Simulation · top 4%', es: 'Simulación · top 4 %' },
    order: ['overview', 'sim', 'team', 'stack', 'learn', 'status'],
    f: {
      overview: {
        en: [`Daniel entered IMC Prosperity 4 on his own, under the name Tomato Cartel, and finished 750th of 18,803 entries, in the top 4%. It's a trading competition run by IMC in a simulated market, over five rounds.`,
             `He used Python, with help from AI tools, to research strategies, test them and decide which were worth keeping once trading costs and other frictions were included. Later he built prosperity-fidelity to compare an official run with its local replay and find where they start to differ.`],
        es: [`Daniel participó solo en IMC Prosperity 4 bajo el nombre Tomato Cartel y quedó 750 de 18.803 entradas, entre el 4 % mejor. Es una competición de trading organizada por IMC en un mercado simulado, en cinco rondas.`,
             `Trabajó con Python y ayuda de IA para investigar estrategias, probarlas y decidir cuáles merecía la pena mantener después de incluir costes y otras fricciones. Más tarde preparó prosperity-fidelity para comparar una ejecución oficial con su reproducción local y localizar dónde empiezan a diferir.`] },
      sim: {
        en: [`Simulated. Profits are in the game's currency, not real money, and the competition isn't a job at IMC.`],
        es: [`Simulado. Los beneficios son en la moneda del juego, no dinero real, y la competición no es un empleo en IMC.`] },
      money: { alias: 'sim' },
      team: {
        en: [`He competed alone. The leaderboard calls every entry a "team", but Tomato Cartel was just him.`],
        es: [`Compitió solo. La clasificación llama "equipo" a cada entrada, pero Tomato Cartel era solo él.`] },
      role: { alias: 'overview' },
      results: {
        en: [`He finished 750th of 18,803 entries, in the top 4%. Scores were in the game's currency, because it was a simulated market.`],
        es: [`Quedó 750 de 18.803 entradas, entre el 4 % mejor. Las puntuaciones eran en la moneda del juego, porque era un mercado simulado.`] },
      proof: { alias: 'stack' },
      stack: {
        en: [`Python, plus a lot of backtesting, parameter tests and cost checks. The rounds went from market making to options, with Black–Scholes and implied volatility by round four.`],
        es: [`Python, con mucho backtesting, pruebas de parámetros y control de costes. Las rondas fueron de hacer mercado a opciones, con Black–Scholes y volatilidad implícita en la cuarta ronda.`] },
      learn: {
        en: [`That not trading can be the right answer. In the final round he tested ten product categories and dropped six that didn't survive robustness checks with realistic costs.`],
        es: [`Que no operar puede ser la respuesta correcta. En la última ronda probó diez categorías de producto y descartó seis que no superaron los controles de robustez con costes realistas.`] },
      status: {
        en: [`It was a competition, so there's nothing to visit, but ${a(L.imc, 'the case study')} goes round by round with the official results.`],
        es: [`Fue una competición, así que no hay nada que visitar, pero ${a(L.imc, 'el estudio de caso')} va ronda a ronda con los resultados oficiales.`] },
      problem: {
        en: [`Each round asked for an algorithm that trades simulated products under position limits, where a strategy that looks good on past data can still fail on the official run.`],
        es: [`Cada ronda pedía un algoritmo que operara productos simulados con límites de posición, donde una estrategia que parece buena con datos pasados puede fallar en la ejecución oficial.`] },
    },
  },
  fidelity: {
    name: { en: 'prosperity-fidelity', es: 'prosperity-fidelity' }, label: { en: 'Open source', es: 'Open source' },
    order: ['overview', 'prs', 'accuracy', 'stack', 'learn', 'status'],
    f: {
      overview: {
        en: [`${a(L.pf, 'prosperity-fidelity')} is a small open-source tool Daniel built after the competition. It takes an official IMC Prosperity result, replays the same algorithm on the same data with the community backtester, and compares trades, positions and valuation to show where they start to differ.`,
             `It's a good example of turning a doubt about his own results into a tool other people can check.`],
        es: [`${a(L.pf, 'prosperity-fidelity')} es una herramienta open source pequeña que Daniel hizo después de la competición. Toma un resultado oficial de IMC Prosperity, reproduce el mismo algoritmo con los mismos datos en el backtester de la comunidad y compara operaciones, posiciones y valoración para enseñar dónde empiezan a diferir.`,
             `Es un buen ejemplo de cómo convierte una duda sobre sus propios resultados en una herramienta que otros pueden revisar.`] },
      accuracy: {
        en: [`On his own four submissions, the comparable valuation gaps were about -0.1%, +0.4%, -2.1% and 0.0%. That describes those four runs, not a general accuracy rate, investment returns or a validation of new strategies.`],
        es: [`En sus cuatro envíos, las diferencias de valoración comparable fueron de aproximadamente -0,1 %, +0,4 %, -2,1 % y 0,0 %. Eso describe esas cuatro ejecuciones, no una precisión general, rentabilidades reales ni la validación de estrategias nuevas.`] },
      results: { alias: 'accuracy' },
      proof: { alias: 'accuracy' },
      prs: {
        en: [`He proposed three fixes to the community backtester, which is someone else's project: position limits for rounds 0–4, the command line, and importing official submission logs. As of 10 December 2026 all three pull requests are still open, not merged.`],
        es: [`Propuso tres arreglos al backtester de la comunidad, que es proyecto de otra persona: límites de posición en las rondas 0–4, la línea de comandos y la importación de registros oficiales. A 10 de diciembre de 2026 las tres pull requests siguen abiertas, sin fusionar.`] },
      role: {
        en: [`He wrote prosperity-fidelity. The backtester it uses belongs to another developer; his contribution there is the three proposed fixes.`],
        es: [`Escribió prosperity-fidelity. El backtester que usa es de otro desarrollador; su aportación ahí son los tres arreglos propuestos.`] },
      sim: { alias: 'money' },
      stack: { en: [`Python, MIT license, installable with pip.`], es: [`Python, licencia MIT, se instala con pip.`] },
      learn: {
        en: [`How you import your own fills changes everything: keeping them all double-counted profits (1.6× to 3.8× in his runs), and dropping them lost every trade where someone hit his quotes.`],
        es: [`Que cómo importas tus propias operaciones lo cambia todo: conservarlas todas duplicaba beneficios (entre 1,6 y 3,8 veces en sus ejecuciones) y quitarlas perdía cada operación en la que alguien cruzaba sus órdenes.`] },
      status: {
        en: [`The code is on GitHub: ${a(L.pf, 'prosperity-fidelity')}. His ${a(L.prs, 'pull requests')} to the backtester are open there too.`],
        es: [`El código está en GitHub: ${a(L.pf, 'prosperity-fidelity')}. Sus ${a(L.prs, 'pull requests')} al backtester también están ahí, abiertas.`] },
      problem: {
        en: [`During the competition, local backtests and official results could disagree, and he wanted to measure where instead of guessing.`],
        es: [`Durante la competición, los backtests en local y los resultados oficiales podían no coincidir, y quería medir dónde en vez de adivinar.`] },
      money: {
        en: [`No. It compares simulated competition runs; it doesn't trade or measure real returns.`],
        es: [`No. Compara ejecuciones simuladas de la competición; no opera ni mide rentabilidades reales.`] },
    },
  },
  cisco: {
    name: { en: 'the campus network', es: 'la red del campus' }, label: { en: 'Academic simulation', es: 'Simulación académica' },
    order: ['overview', 'stack', 'sim', 'learn', 'status'],
    f: {
      overview: {
        en: [`For his networking course (Network Protocols, December 2025) he designed the network for a made-up university with four buildings, in Cisco Packet Tracer: about 520 wired connections and nine VLANs for admin, faculty, students, library, dorms, servers, management, guests and phones.`,
             `He checked it with the switches' own output and ping tests between networks. It was an individual academic simulation, not a real campus deployment.`],
        es: [`Para su asignatura de redes (Network Protocols, diciembre de 2025) diseñó la red de una universidad inventada con cuatro edificios, en Cisco Packet Tracer: unas 520 conexiones y nueve VLAN para administración, profesores, estudiantes, biblioteca, residencia, servidores, gestión, invitados y teléfonos.`,
             `La comprobó con la salida de los propios switches y pruebas de ping entre redes. Fue una simulación académica individual, no el despliegue en un campus real.`] },
      stack: {
        en: [`Cisco Packet Tracer and Cisco IOS: VLANs, 802.1Q trunks, DHCP pools and routing between VLANs, on a 10.20.0.0/20 address plan.`],
        es: [`Cisco Packet Tracer y Cisco IOS: VLAN, troncales 802.1Q, DHCP y enrutamiento entre VLAN, sobre un plan de direcciones 10.20.0.0/20.`] },
      sim: {
        en: [`A simulation. He never deployed a real university network; firewalls, access lists and redundancy appear as next steps, not as things he built.`],
        es: [`Una simulación. Nunca desplegó la red de una universidad real; cortafuegos, listas de acceso y redundancia aparecen como siguientes pasos, no como cosas construidas.`] },
      team: { en: [`It was an individual project.`], es: [`Fue un proyecto individual.`] },
      role: { alias: 'overview' },
      status: { alias: 'learnlink' },
      proof: {
        en: [`He checked it with the switches' own configuration output and ping tests between the networks. The case study includes that output.`],
        es: [`La comprobó con la salida de configuración de los propios switches y pruebas de ping entre redes. El estudio de caso incluye esa salida.`] },
      learnlink: {
        en: [`There's nothing to visit, but ${a(L.cisco, 'the case study')} has the diagrams, the address plan and the test output.`],
        es: [`No hay nada que visitar, pero ${a(L.cisco, 'el estudio de caso')} tiene los diagramas, el plan de direcciones y las pruebas.`] },
      learn: {
        en: [`Plan the addresses before touching a device: students got a bigger block (a /23) because there are more of them.`],
        es: [`Planear las direcciones antes de tocar ningún equipo: los estudiantes tuvieron un bloque mayor (un /23) porque son más.`] },
    },
  },
  tracker: {
    name: { en: 'the TNA Performance Tracker', es: 'el TNA Performance Tracker' }, label: { en: 'Academic proposal', es: 'Propuesta académica' },
    order: ['overview', 'built', 'team'],
    f: {
      overview: {
        en: [`The TNA Performance Tracker was a group proposal for a business operations class: a GPS training device for Tenerife Next Academy, with demand forecasts, capacity, stations and the bottleneck worked out.`,
             `The report says clearly that the device and its AI features were never built or tested, and its units and revenue are planning assumptions, not sales. It's an example of operations planning, not a product he made.`],
        es: [`El TNA Performance Tracker fue una propuesta de grupo para una asignatura de operaciones: un dispositivo GPS de entrenamiento para Tenerife Next Academy, con previsión de demanda, capacidad, estaciones y cuello de botella.`,
             `El informe dice claramente que ni el dispositivo ni sus funciones de IA se construyeron o probaron, y sus unidades e ingresos son supuestos de planificación, no ventas. Es un ejemplo de planificación de operaciones, no un producto fabricado.`] },
      built: {
        en: [`No. It's an academic proposal: nothing was manufactured or tested, and there were no real sales.`],
        es: [`No. Es una propuesta académica: no se fabricó ni se probó nada, y no hubo ventas reales.`] },
      money: { alias: 'built' }, results: { alias: 'built' }, status: { alias: 'built' },
      team: { en: [`It was a group project for the class.`], es: [`Fue un proyecto de grupo de la asignatura.`] },
      role: { alias: 'overview' },
    },
  },
  tableau: {
    name: { en: 'the Tableau dashboard', es: 'el dashboard de Tableau' }, label: { en: 'Class project · published', es: 'Proyecto de clase · publicado' },
    order: ['overview', 'results', 'stack', 'status'],
    f: {
      overview: {
        en: [`For his Data Visualization class (BUS 307, fall 2026) he built and published ${a(L.tab, 'H-1B Sponsorship Explorer')}, an interactive Tableau dashboard. Employers that hire on H-1B visas file the pay they offer with the U.S. Department of Labor; the dashboard uses 65,620 certified filings for IT and business jobs, decided July–September 2025.`,
             `It compares pay offers in Wisconsin and Chicago with the U.S. median for the same job, maps where the jobs are and shows which employers file the most.`],
        es: [`Para su asignatura de Data Visualization (BUS 307, otoño de 2026) hizo y publicó ${a(L.tab, 'H-1B Sponsorship Explorer')}, un dashboard interactivo de Tableau. Las empresas que contratan con visado H-1B declaran al Departamento de Trabajo de EE. UU. el sueldo que ofrecen; el dashboard usa 65.620 de esas solicitudes aprobadas para empleos de IT y de negocio, decididas entre julio y septiembre de 2025.`,
             `Compara las ofertas salariales de Wisconsin y Chicago con la mediana de EE. UU. para el mismo puesto, enseña en un mapa dónde están los empleos y qué empresas presentan más solicitudes.`] },
      results: {
        en: [`Across these jobs the median yearly offer was $111,530 in Wisconsin and $130,710 in Chicago, against $132,000 for the whole U.S.: Wisconsin $20,470 below, Chicago only $1,290 below. Software developers are the biggest group in both places, 751 of 1,687 cases.`],
        es: [`En estos empleos, la oferta anual mediana fue de 111.530 $ en Wisconsin y 130.710 $ en Chicago, frente a 132.000 $ en todo EE. UU.: Wisconsin, 20.470 $ por debajo; Chicago, solo 1.290 $. Los desarrolladores de software son el grupo más grande en los dos sitios, 751 de 1.687 casos.`] },
      stack: {
        en: [`Tableau, with the Department of Labor's public LCA disclosure file for fiscal 2025, Q4. Four pages: Local vs U.S., Jobs & Pay, Companies, and Sources & Notes, with filters by job group, job and place.`],
        es: [`Tableau, con el archivo público de solicitudes LCA del Departamento de Trabajo del año fiscal 2025, T4. Cuatro páginas: Local vs U.S., Jobs & Pay, Companies y Sources & Notes, con filtros por grupo de empleo, puesto y lugar.`] },
      status: { en: [`It's live on ${a(L.tab, 'Tableau Public')}. It's a data visualisation project, not immigration advice.`],
                es: [`Está publicado en ${a(L.tab, 'Tableau Public')}. Es un proyecto de visualización de datos, no asesoramiento migratorio.`] },
      team: { en: [`It was his own project for the class.`], es: [`Fue un proyecto suyo para la asignatura.`] },
      role: { alias: 'overview' }, proof: { alias: 'results' },
    },
  },
  csc307: {
    name: { en: 'the CSC 307 recovery project', es: 'el proyecto de recuperación de CSC 307' }, label: { en: 'Class project · team of three', es: 'Proyecto de clase · equipo de tres' },
    order: ['overview', 'results', 'stack', 'role', 'status'],
    f: {
      overview: {
        en: [`For his Systems Administration class (CSC 307, fall 2026) Daniel led a team of three on a business continuity and recovery plan for a small company's shared Linux file server: if the team's folder disappears, how fast can people get back to work, and do only the right people get their files back?`,
             `They set up Fedora Linux with SELinux, a firewall, group permissions and a backup every two hours to a separate disk, then recorded a full outage test, step by step.`],
        es: [`Para su asignatura de Administración de Sistemas (CSC 307, otoño de 2026) Daniel dirigió un equipo de tres en un plan de continuidad y recuperación para el servidor de archivos Linux de una pequeña empresa: si desaparece la carpeta del equipo, ¿cuánto se tarda en volver a trabajar, y recuperan sus archivos solo las personas que deben?`,
             `Montaron Fedora Linux con SELinux, cortafuegos, permisos por grupo y una copia de seguridad cada dos horas en otro disco, y grabaron una prueba de caída completa, paso a paso.`] },
      results: {
        en: [`In the recorded test the files were back 427 seconds (about 7 minutes) after the outage, against a 4-hour target, and the restored data was 589 seconds old. The backup passed its checksum check before the restore, owners and permissions matched, and a user outside the group was still refused.`],
        es: [`En la prueba grabada, los archivos volvieron 427 segundos (unos 7 minutos) después de la caída, con un objetivo de 4 horas, y los datos recuperados tenían 589 segundos de antigüedad. La copia pasó la comprobación de checksums antes de restaurar, propietarios y permisos coincidían, y un usuario de fuera del grupo seguía sin acceso.`] },
      stack: {
        en: [`Fedora Linux on a virtual machine, systemd timers for the backups, rsync, SHA-256 checksums to check the copy, SELinux labels restored with restorecon, firewalld and group permissions, and the system log to record the exercise.`],
        es: [`Fedora Linux en una máquina virtual, temporizadores de systemd para las copias, rsync, checksums SHA-256 para comprobar la copia, etiquetas de SELinux restauradas con restorecon, firewalld y permisos por grupo, y el registro del sistema para dejar constancia.`] },
      role: {
        en: [`He led the team, planned the recovery steps, and ran and recorded the test on his own virtual machine. The scripts and commands were written with help from AI tools; he checked each step in the recording.`],
        es: [`Dirigió el equipo, planeó los pasos de recuperación, y ejecutó y grabó la prueba en su propia máquina virtual. Los scripts y comandos se escribieron con ayuda de IA; él comprobó cada paso en la grabación.`] },
      status: {
        en: [`It was a course simulation on a virtual machine, not a company server. The recording and the report are team work, so they aren't public, but he can walk through them in an interview.`],
        es: [`Fue una simulación de clase en una máquina virtual, no el servidor de una empresa. La grabación y el informe son trabajo del equipo, así que no son públicos, pero puede enseñarlos en una entrevista.`] },
      sim: { alias: 'status' },
      team: { en: [`A team of three, which he led.`], es: [`Un equipo de tres, que dirigió él.`] },
      proof: { alias: 'results' }, accuracy: { alias: 'results' },
    },
  },
  cloud: {
    name: { en: 'his cloud work', es: 'su trabajo en cloud' }, label: { en: 'Personal projects', es: 'Proyectos personales' },
    order: ['overview', 'certs', 'oracle'],
    f: {
      overview: {
        en: [`Two personal projects. He has run a virtual machine on Oracle Cloud, and in August–September 2026 he built a private monitoring service on Google Cloud: Cloud Run for the service, Firestore for its state and Cloud Scheduler to trigger runs, with separate identities, restricted access and secrets kept out of the code.`,
             `It watched data and sent alerts; it never placed investment orders. He set cost limits and alerts and reviewed errors and timeouts. It's a project example, not enterprise infrastructure, and I can't confirm it's still running today.`],
        es: [`Dos proyectos personales. Ha usado una máquina virtual en Oracle Cloud, y en agosto y septiembre de 2026 montó un servicio privado de monitorización en Google Cloud: Cloud Run para el servicio, Firestore para el estado y Cloud Scheduler para lanzar las ejecuciones, con identidades separadas, acceso restringido y secretos fuera del código.`,
             `Vigilaba datos y enviaba avisos; nunca ejecutaba órdenes de inversión. Puso límites y alertas de coste y revisaba errores y timeouts. Es un ejemplo de proyecto, no infraestructura empresarial, y no puedo confirmar que siga funcionando hoy.`] },
      gcp: { alias: 'overview' }, stack: { alias: 'overview' }, role: { alias: 'overview' },
      oracle: {
        en: [`Yes, a virtual machine on Oracle Cloud for a personal project. That's not Oracle Fusion, Oracle Integration Cloud or an enterprise implementation.`],
        es: [`Sí, una máquina virtual en Oracle Cloud para un proyecto personal. No es Oracle Fusion, Oracle Integration Cloud ni una implantación empresarial.`] },
      certs: {
        en: [`No professional cloud certifications. He has introductory training: AWS Cloud 101 and Amazon VPC, Google Cloud Networking Fundamentals and Cisco Introduction to Cybersecurity.`],
        es: [`No tiene certificaciones profesionales de cloud. Tiene formación inicial: AWS Cloud 101 y Amazon VPC, Google Cloud Networking Fundamentals y Cisco Introduction to Cybersecurity.`] },
      money: { en: [`No. The monitor watched data and sent alerts; it never executed orders.`], es: [`No. El monitor vigilaba datos y enviaba avisos; nunca ejecutaba órdenes.`] },
    },
  },
  atlas: {
    name: { en: 'ATLAS', es: 'ATLAS' }, label: { en: 'Personal project', es: 'Proyecto personal' },
    order: ['overview', 'stack', 'problem'],
    f: {
      overview: {
        en: [`ATLAS is a personal running coach he built for himself. It plans his training for the marathon and sends each workout to his Garmin watch. It's private, just for him.`],
        es: [`ATLAS es un entrenador de carrera que se hizo para él. Le planifica los entrenos para el maratón y manda cada sesión a su reloj Garmin. Es privado, solo para él.`] },
      stack: { en: [`Python scripts that talk to Garmin Connect: it drafts the week, shows it to him first and only then publishes it to the watch.`],
               es: [`Scripts en Python que hablan con Garmin Connect: prepara la semana, se la enseña primero y solo entonces la publica en el reloj.`] },
      problem: { en: [`He wanted a plan that follows his goals exactly. Its rule: build the session he asks for, warn once if it looks risky, and never quietly change the numbers.`],
                 es: [`Quería un plan que siguiera sus objetivos al pie de la letra. Su regla: montar la sesión que pide, avisar una vez si parece arriesgada y nunca cambiar los números a escondidas.`] },
      status: { en: [`It's private, so there's nothing to visit.`], es: [`Es privado, así que no hay nada que visitar.`] },
      role: { en: [`His idea and his rules, built with AI coding tools like his other projects.`], es: [`Idea y reglas suyas, construido con agentes de código como sus otros proyectos.`] },
    },
  },
  fantasy: {
    name: { en: 'Fantasy Quant Lab', es: 'Fantasy Quant Lab' }, label: { en: 'Personal project', es: 'Proyecto personal' },
    order: ['overview', 'stack', 'learn'],
    f: {
      overview: {
        en: [`Fantasy Quant Lab is his model for LaLiga Fantasy, which he plays with friends from Carroll. It estimates each player's points from official lineups and match events to help him pick his team and decide who to buy.`,
             `It's a personal project; I won't claim it predicts better than other players.`],
        es: [`Fantasy Quant Lab es su modelo para LaLiga Fantasy, que juega con amigos de Carroll. Estima los puntos de cada jugador con las alineaciones y los eventos oficiales de los partidos para ayudarle a elegir equipo y decidir a quién fichar.`,
             `Es un proyecto personal; no diré que prediga mejor que otros jugadores.`] },
      stack: { en: [`Python with official LaLiga lineup and match data. He compares model versions on squared error and bias rather than average error.`],
               es: [`Python con datos oficiales de alineaciones y partidos de LaLiga. Compara versiones del modelo por error cuadrático y sesgo en vez de error medio.`] },
      learn: { en: [`Choosing how to judge a model matters: most players score zero most weeks, so judging on average error rewards predicting low. He also changed how it treats games missed through injury. Those are changes, not proof the model is better.`],
               es: [`Que elegir cómo juzgar un modelo importa: casi todos los jugadores sacan cero casi todas las semanas, así que juzgar por error medio premia predecir bajo. También cambió cómo trata los partidos perdidos por lesión. Son cambios, no la prueba de que el modelo sea mejor.`] },
      status: { en: [`It's private, just for his league.`], es: [`Es privado, solo para su liga.`] },
      role: { en: [`His idea and his league; AI tools did much of the coding.`], es: [`Idea suya y liga suya; la IA hizo buena parte del código.`] },
    },
  },
  dani: {
    name: { en: 'this chat', es: 'este chat' }, label: { en: 'This site', es: 'Esta web' },
    order: ['overview', 'stack', 'role', 'problem'],
    f: {
      overview: {
        en: [`That's me. I'm a chat Daniel built for his site, with no AI model behind me: a script in your browser that matches your question to what he wrote, copes with typos, and remembers the current topic so follow-ups work.`],
        es: [`Ese soy yo. Soy un chat que Daniel hizo para su web, sin ningún modelo de IA detrás: un script en tu navegador que relaciona tu pregunta con lo que él escribió, aguanta erratas y recuerda el tema para que puedas seguir preguntando.`] },
      stack: { en: [`Plain HTML, CSS and JavaScript on GitHub Pages. No framework, no server and no API key. Typed messages stay in your browser.`,
                    `Every morning a GitHub Action reads his public repositories and refreshes what I know about their latest changes, so a new commit reaches me the next day without anyone rewriting me.`],
               es: [`HTML, CSS y JavaScript en GitHub Pages. Sin framework, sin servidor y sin clave de API. Lo que escribes se queda en tu navegador.`,
                    `Cada mañana una GitHub Action lee sus repositorios públicos y actualiza lo que sé de sus últimos cambios, así que un commit nuevo me llega al día siguiente sin que nadie me reescriba.`] },
      role: { en: [`Daniel decided what I know and how I should sound, and built me with Claude Code. He sent me back for a rewrite when my answers sounded like an NPC.`],
              es: [`Daniel decidió qué sé y cómo tengo que sonar, y me construyó con Claude Code. Me mandó rehacer cuando mis respuestas sonaban a NPC.`] },
      problem: { en: [`He wanted visitors to ask instead of scroll, without paying per message or sending what they type anywhere, and without a bot that makes things up.`],
                 es: [`Quería que la gente preguntara en vez de hacer scroll, sin pagar por mensaje ni mandar lo que escribe a ningún sitio, y sin un bot que se invente cosas.`] },
      status: { en: [`You're in it. There's also a ${a(L.term, 'terminal version')} and a plain ${a(L.work, 'projects and experience')} page.`],
                es: [`Ya estás dentro. También hay una ${a(L.term, 'versión de terminal')} y una página de ${a(L.work, 'proyectos y experiencia')}.`] },
    },
  },
};
const ORDER = ['damecode', 'tenerife', 'titleodds', 'csc307', 'imc', 'fidelity', 'cisco', 'cloud', 'tableau', 'tracker', 'atlas', 'fantasy', 'dani'];
const MAIN = ['damecode', 'tenerife', 'titleodds', 'csc307', 'imc', 'fidelity', 'cisco'];

/* hand-written short versions, used for "shorter" and "in one sentence" */
const SHORT = {
  'g:about': { en: `Daniel Peña Hartwig is an IT and AI double major at Carroll University (May 2027) who interned at damecode on business automation, maintains Tenerife Next Academy's website and finished in the top 4% of IMC Prosperity 4.`,
               es: `Daniel Peña Hartwig estudia un doble major en IT e IA en Carroll University (mayo de 2027), hizo prácticas en damecode en automatización de procesos, mantiene la web de Tenerife Next Academy y quedó entre el 4 % mejor de IMC Prosperity 4.` },
  'g:experience': { en: `An IT & AI internship at damecode (June–July 2026) on automation for Grupo Herencia, the Tenerife Next Academy website since November 2024, and earlier a campus job with Carroll Athletics.`,
                    es: `Unas prácticas de IT e IA en damecode (junio–julio de 2026) en automatización para Grupo Herencia, la web de Tenerife Next Academy desde noviembre de 2024 y, antes, un trabajo en Carroll Athletics.` },
  'g:work': { en: `He's looking for his first full-time role from May 2027, in solutions, implementation, consulting, applied AI, product/operations or tech sales.`,
              es: `Busca su primer puesto a tiempo completo desde mayo de 2027, en soluciones, implantación, consultoría, IA aplicada, producto/operaciones o ventas tecnológicas.` },
  'g:why': { en: `He starts from the people, builds things that are used and maintained, and is clear about what's proven and what isn't.`,
             es: `Empieza por las personas, construye cosas que se usan y se mantienen, y deja claro qué está demostrado y qué no.` },
  'g:ai': { en: `He builds with AI coding tools, mainly Claude Code and Codex: he sets the requirements, then reviews and tests what comes back.`,
            es: `Construye con agentes de código, sobre todo Claude Code y Codex: él fija los requisitos y después revisa y prueba lo que devuelven.` },
  'e:damecode:overview': { en: `At damecode (June–July 2026) he worked with ten business functions at Grupo Herencia on Excel/VBA finance workflows, tender and HR document tools and support reports, each with a human review step.`,
                           es: `En damecode (junio–julio de 2026) trabajó con diez funciones de negocio de Grupo Herencia en flujos de Excel/VBA para Finanzas, herramientas para documentos de licitaciones y RR. HH. e informes de soporte, siempre con revisión humana.` },
  'e:tenerife:overview': { en: `Since November 2024 he has developed and maintained Tenerife Next Academy's bilingual website, from structure and content to the enquiry journey, using AI coding tools.`,
                           es: `Desde noviembre de 2024 desarrolla y mantiene la web bilingüe de Tenerife Next Academy, desde la estructura y los contenidos hasta el recorrido de consulta, con agentes de código.` },
  'e:titleodds:overview': { en: `Title Odds is his quant model for fantasy basketball: it prices players, plays the rest of the season thousands of times and shows the trades with an edge, live in the browser.`,
                            es: `Title Odds es su modelo cuantitativo para el fantasy de baloncesto: valora a los jugadores, juega el resto de la temporada miles de veces y enseña los traspasos con ventaja, en el navegador.` },
  'e:investcircles:overview': { en: `InvestCircles was his idea for discussing investments in private groups; he defined the product and directed an AI-assisted web and iOS build, now archived as a case study.`,
                                es: `InvestCircles fue su idea para comentar inversiones en grupos privados; definió el producto y dirigió un desarrollo web e iOS asistido por IA, hoy archivado como estudio de caso.` },
  'e:imc:overview': { en: `He entered IMC Prosperity 4 alone as Tomato Cartel and finished 750th of 18,803 entries (top 4%) in a simulated trading market.`,
                      es: `Participó solo en IMC Prosperity 4 como Tomato Cartel y quedó 750 de 18.803 entradas (top 4 %) en un mercado de trading simulado.` },
  'e:fidelity:overview': { en: `prosperity-fidelity is his open-source tool that compares an official IMC Prosperity run with a local replay to show where they diverge.`,
                           es: `prosperity-fidelity es su herramienta open source que compara una ejecución oficial de IMC Prosperity con su reproducción local para ver dónde difieren.` },
  'e:csc307:overview': { en: `In his Systems Administration class he led a team of three on a recovery plan for a Linux file server; in the recorded outage test users had their files back in 7 minutes, against a 4-hour target.`,
                         es: `En Administración de Sistemas dirigió un equipo de tres en un plan de recuperación para un servidor de archivos Linux; en la prueba de caída grabada, los usuarios recuperaron sus archivos en 7 minutos, con un objetivo de 4 horas.` },
  'e:tableau:overview': { en: `H-1B Sponsorship Explorer is his published Tableau dashboard: pay offers for IT and business jobs in Wisconsin and Chicago against the U.S., from 65,620 Department of Labor filings.`,
                          es: `H-1B Sponsorship Explorer es su dashboard publicado en Tableau: ofertas salariales de IT y negocio en Wisconsin y Chicago frente a EE. UU., con 65.620 solicitudes del Departamento de Trabajo.` },
  'e:cisco:overview': { en: `An academic Cisco Packet Tracer design of a four-building campus network with nine VLANs, checked with switch output and ping tests.`,
                        es: `Un diseño académico en Cisco Packet Tracer de la red de un campus con cuatro edificios y nueve VLAN, comprobado con la salida de los switches y pruebas de ping.` },
};

/* when an entity has no answer for a facet, try a close one */
const FALLBACK = { built: 'role', sim: 'status', posting: 'money', enquiry: 'role', data: 'privacy', privacy: 'data', accuracy: 'proof', team: 'role', money: 'sim', overview: 'overview' };
const UNIVERSAL = new Set(['overview', 'role', 'stack', 'status', 'problem', 'learn', 'proof', 'results', 'team']);

/* generic replies when an entity has no answer for a facet */
const MISSING = {
  en: n => `I don't have details on that for ${n}. I can tell you what it was, Daniel's part, how it was built or where to see it.`,
  es: n => `No tengo detalles sobre eso de ${n}. Te puedo contar qué era, qué hizo Daniel, cómo se construyó o dónde verlo.`,
};
const CLARIFY = {
  en: n => `Do you mean something specific about ${n}? I can explain Daniel's part, how it was built, how it was checked or where to see it.`,
  es: n => `¿Te refieres a algo concreto de ${n}? Te puedo explicar qué hizo Daniel, cómo se construyó, cómo se comprobó o dónde verlo.`,
};
const DONE = {
  en: (n, next) => `That's everything I know about ${n}.` + (next ? ` Want to hear about ${next} next?` : ''),
  es: (n, next) => `Eso es todo lo que sé de ${n}.` + (next ? ` ¿Te cuento ${next}?` : ''),
};
const YOU_NOTE = { en: `Small note: I'm DANI, his assistant, not Daniel himself. Here's the answer:`, es: `Un apunte: soy DANI, su asistente, no Daniel. Te respondo:` };

/* ================================================================== understanding */
const TOPICS = {
  damecode: ['damecode', 'dame code', 'grupo herencia', 'herencia', 'internship', 'internships', 'intern', 'interned', 'practicas', 'becario', 'aston herencia',
             'business functions', 'ten business functions', 'process owners', 'funciones de negocio', 'la empresa', 'in the company', 'at the company'],
  tenerife: ['tenerife', 'tenerifenextacademy.com', 'academy website', 'academy site', 'the academy', 'web de la academia', 'tenerife next academy', 'next academy', 'academy', 'football academy', 'soccer academy', 'academia', 'tna', 'tna website', 'web de tna'],
  titleodds: ['title odds', 'title-odds', 'titleodds', 'fantasy basketball', 'fantasy basketball model', 'basketball model', 'nba model', 'quant model', 'title chances',
              'espn league', 'fantasy de baloncesto', 'modelo de baloncesto', 'modelo de la nba', 'modelo nba'],
  investcircles: ['investcircles', 'investcircles.com', 'invest circles', 'investcircle', 'circles', 'portfolio app', 'investing app', 'investment app', 'app de inversion'],
  imc: ['imc', 'prosperity', 'prosperity 4', 'trading competition', 'competition', 'competicion', 'tomato cartel', 'algorithmic trading', 'trading algorithms', 'quant competition'],
  fidelity: ['prosperity-fidelity', 'prosperity fidelity', 'fidelity', 'open source', 'open-source', 'opensource', 'backtester', 'backtesters'],
  cisco: ['cisco', 'packet tracer', 'campus network', 'campus', 'vlan', 'vlans', 'network design', 'red del campus', 'red de campus', 'network protocols', 'university network'],
  tracker: ['performance tracker', 'tna performance tracker', 'tracker', 'bus305', 'bus 305', 'gps device', 'dispositivo gps', 'operations proposal', 'propuesta de operaciones'],
  tableau: ['tableau', 'h-1b', 'h1b', 'data visualization', 'data visualisation', 'visualizacion de datos', 'data analysis project', 'proyecto de analisis de datos',
            'dashboard', 'bus 307', 'bus307', 'sponsorship explorer', 'tableau public', 'pay offers', 'wage data'],
  csc307: ['csc 307', 'csc307', 'systems administration', 'sysadmin', 'business continuity', 'disaster recovery', 'recovery plan', 'recovery project', 'recovery test',
           'backup', 'backups', 'linux', 'fedora', 'selinux', 'file server', 'outage', 'administracion de sistemas', 'copia de seguridad', 'copias de seguridad',
           'recuperacion', 'servidor de archivos', 'continuidad de negocio'],
  cloud: ['cloud', 'cloud services', 'oracle', 'oracle cloud', 'google cloud', 'cloud run', 'firestore', 'cloud scheduler', 'gcp', 'aws', 'amazon web services', 'nube'],
  atlas: ['atlas', 'garmin', 'running coach', 'coaching assistant', 'training plan', 'plan de entrenamiento'],
  fantasy: ['fantasy quant lab', 'fantasy quant', 'laliga fantasy', 'fantasy football', 'fantasy league', 'fantasy model', 'modelo de fantasy', 'liga fantasy', 'fantasy'],
  dani: ['this site', 'this website', 'this chat', 'this page', 'this bot', 'how do you work', 'how were you made', 'how were you built', 'your code', 'built you', 'made you',
         'como funcionas', 'esta web', 'este chat', 'esta pagina', 'como te hizo', 'como estas hecho', 'quien te hizo', 'who made you', 'who built you'],
};
const FACETS = {
  role: ['with ai', 'ai help', 'did ai', 'ai write', 'ai do', 'written by ai', 'built by ai', 'did he write', 'he wrote', 'author', 'his own', 'con ia', 'lo hizo la ia',
         'his part', 'his role', 'what did he do', 'what did he do there', 'what was his part', 'what was his role', 'contribution', 'personal contribution', 'his contribution',
         'responsible for', 'what did daniel do', 'su papel', 'que hizo', 'que hizo el', 'que hizo alli', 'que hizo ahi', 'su parte', 'su aportacion', 'aportacion', 'contribucion'],
  stack: ['stack', 'tech', 'technology', 'technologies', 'built with', 'made with', 'built in', 'written in', 'framework', 'what tools', 'which tools', 'tools did he use', 'did he use',
          'con que', 'hecho con', 'tecnologia', 'tecnologias', 'herramientas', 'que uso', 'que utilizo'],
  status: ['live', 'link', 'url', 'see it', 'try it', 'visit', 'online', 'is it up', 'demo', 'still running', 'still live', 'still work', 'working today', 'status', 'public',
           'is it public', 'where can i see', 'enlace', 'verlo', 'probar', 'publicado', 'publicada', 'se puede ver', 'sigue funcionando', 'esta online', 'donde lo veo', 'estado', 'retired', 'retirada'],
  problem: ['why', 'why build', 'why did he', 'purpose', 'problem', 'what problem', 'reason', 'por que', 'para que', 'problema', 'que problema', 'motivo'],
  learn: ['learn', 'learned', 'learnt', 'lesson', 'lessons', 'hardest', 'difficult', 'challenge', 'mistake', 'aprendio', 'aprender', 'dificil', 'reto', 'leccion'],
  proof: ['tested', 'test', 'tests', 'testing', 'how did he check', 'how was it checked', 'how was it tested', 'verify', 'verified', 'validate', 'validated', 'evidence', 'proof',
          'quality', 'probado', 'pruebas', 'comprobo', 'como lo comprobo', 'evidencia', 'se comprobo'],
  results: ['find', 'found', 'findings', 'what did he find', 'what did it show', 'encontro', 'descubrio', 'returns', 'ranking', 'rank', 'ranked', 'final position', 'where did he finish', 'place did he', 'clasificacion', 'quedo', 'results', 'result', 'impact', 'revenue', 'users', 'customers', 'clients', 'traction', 'hours saved', 'time saved', 'roi', 'bookings', 'conversion', 'conversions',
            'metrics', 'ingresos', 'usuarios', 'clientes', 'resultados', 'resultado', 'impacto', 'ahorro', 'horas ahorradas', 'reservas', 'metricas', 'paying'],
  money: ['bet', 'bets', 'betting', 'gambling', 'apuesta', 'apuestas', 'trade', 'trades', 'customer money', 'money', 'payment', 'payments', 'take payments', 'charge', 'pagos', 'cobra', 'move money', 'moves money', 'moved money', 'place trades', 'place orders', 'placed orders', 'execute trades', 'execute orders', 'handle money', 'make trades', 'orders',
          'mueve dinero', 'movia dinero', 'ordenes', 'colocaba ordenes', 'ejecutaba ordenes'],
  sim: ['real', 'production', 'deployment', 'deployed', 'real-world', 'real world', 'simulation', 'simulated', 'real money', 'was it real', 'simulado', 'simulacion', 'dinero real', 'es real', 'job at imc', 'work at imc', 'real deployment', 'real network', 'real university'],
  team: ['alone', 'solo', 'by himself', 'on his own', 'teammates', 'with a team', 'his team', 'team', 'group', 'group project', 'solo el', 'en equipo', 'trabajo en grupo',
         'fue en grupo', 'companeros', 'founder', 'fundador', 'interview', 'interviewed', 'stakeholders', 'which teams', 'what teams', 'how many teams', 'business functions',
         'entrevisto', 'funciones'],
  privacy: ['privacy', 'permissions', 'user data', 'protect', 'protected', 'protege', 'protegia', 'who could see', 'what each group', 'privacidad', 'permisos', 'quien veia'],
  data: ['sensitive', 'company data', 'data at risk', 'protect data', 'protect the data', 'confidential', 'anonymized', 'anonymised', 'data safe', 'keep data', 'datos sensibles',
         'proteger datos', 'proteger los datos', 'protege los datos', 'confidencial', 'anonimizados', 'datos de la empresa'],
  brokers: ['broker', 'brokers', 'exchanges', 'interactive brokers', 'coinbase', 'binance', 'kraken', 'trading 212', 'snaptrade'],
  ios: ['ios', 'iphone', 'app store', 'mobile app', 'testflight', 'app movil'],
  prs: ['pull request', 'pull requests', 'prs', 'pr', 'merged', 'accepted', 'upstream', 'aceptadas', 'fusionadas', 'his fixes'],
  seo: ['seo', 'search console', 'lighthouse', 'google ranking', 'page speed', 'site speed', 'posicionamiento', 'velocidad'],
  news: ['news', 'headlines', 'weather', 'rss', 'noticias', 'titulares', 'el tiempo'],
  excel: ['excel', 'vba', 'spreadsheet', 'spreadsheets', 'macro', 'macros', 'bank exports', 'bank', 'finance', 'finance team', 'accounting',
          'finanzas', 'banco', 'bancarias', 'exportaciones bancarias', 'contabilidad', 'hoja de calculo'],
  posting: ['sage', 'post transactions', 'posted transactions', 'automatically post', 'post to sage', 'posting', 'contabilizaba', 'contabilizar', 'contabilizo'],
  enquiry: ['enquiry', 'enquiries', 'inquiry', 'inquiries', 'contact form', 'form', 'consultas', 'formulario'],
  pdf: ['pdf', 'pdfs', 'tender', 'tenders', 'annex', 'annexes', 'licitacion', 'licitaciones', 'anexo', 'anexos', 'pliego', 'pliegos'],
  hr: ['hr', 'human resources', 'rename', 'renaming', 'employee documents', 'labor documents', 'labour documents', 'hr documents', 'rrhh', 'rr hh', 'recursos humanos',
       'documentos laborales', 'renombrar', 'renombrado'],
  reports: ['report', 'reports', 'reporting', 'support reports', 'support', 'tickets', 'sla', 'slas', 'dashboards', 'informes', 'informe', 'soporte', 'incidencias'],
  aston: ['aston', 'sales team', 'notebooklm', 'knowledge base', 'reference library', 'equipo comercial', 'biblioteca', 'base de conocimiento'],
  delivered: ['delivered', 'only proposed', 'what was delivered', 'what was proposed', 'finished or proposed', 'entregado', 'entrego', 'solo propuesto', 'que se entrego'],
  built: ['was it built', 'did they build', 'did he build it', 'did he build the', 'built it', 'was the tracker built', 'ever built', 'actually built', 'manufactured', 'prototype', 'se construyo', 'lo construyeron', 'fabricado', 'prototipo'],
  certs: ['certification', 'certifications', 'certified', 'certificate', 'certificates', 'certificacion', 'certificaciones', 'certificado', 'aws', 'amazon'],
  oracle: ['oracle', 'oracle cloud', 'vm', 'virtual machine', 'maquina virtual'],
  gcp: ['cloud run', 'firestore', 'cloud scheduler', 'google cloud', 'gcp'],
  accuracy: ['accuracy', 'accurate', 'how close', 'gap', 'gaps', 'difference', 'differences', 'precision', 'diferencia', 'diferencias', 'exacto'],
  latest: ['what s new', 'whats new', 'what is new', 'anything new', 'latest', 'latest update', 'last update', 'recent changes', 'recently', 'updated', 'update', 'updates',
           'changelog', 'last commit', 'novedades', 'que hay de nuevo', 'algo nuevo', 'ultima actualizacion', 'actualizacion', 'actualizado', 'ultimos cambios', 'lo ultimo',
           'que ha cambiado', 'cambios recientes'],
  more: ['more', 'tell me more', 'more detail', 'more details', 'details', 'go on', 'elaborate', 'continue', 'longer', 'mas', 'cuentame mas', 'mas detalles', 'detalles', 'sigue', 'que mas'],
  overview: ['tell me about it', 'what is it', 'what was it', 'what is that', 'what was that', 'explain it', 'cuentamelo', 'que es', 'que era', 'que es eso'],
  all: ['everything', 'all about', 'deep dive', 'in detail', 'full story', 'tell me everything', 'todo sobre', 'a fondo', 'historia completa', 'cuentamelo todo'],
};
/* facets that clearly belong to one entity: asking about them moves the conversation there */
const HOME = { posting: 'damecode', enquiry: 'tenerife', excel: 'damecode', pdf: 'damecode', hr: 'damecode', reports: 'damecode', aston: 'damecode', delivered: 'damecode', data: 'damecode',
               brokers: 'investcircles', ios: 'investcircles', privacy: 'investcircles', prs: 'fidelity', accuracy: 'fidelity', seo: 'tenerife', news: 'tenerife',
               oracle: 'cloud', gcp: 'cloud' };
const INTENTS = {   // order matters on ties: earlier wins
  private: ['where does he live', 'where does daniel live', 'where is he from', 'where is daniel from', 'where was he born', 'where he lives', 'where is he based',
            'how old', 'his age', 'date of birth', 'birthday', 'home address', 'his address', 'phone number', 'his phone', 'girlfriend', 'boyfriend', 'married', 'salary expectations',
            'his salary', 'religion', 'age', 'nationality', 'hometown', 'which country', 'what country', 'grew up', 'visa', 'sponsorship', 'sponsor', 'work authorization',
            'authorized to work', 'green card', 'gpa', 'grades', 'grade point', 'medical', 'health condition', 'bank account', 'his accounts', 'employee names',
            'internal documents', 'send me the documents', 'show me the documents', 'give me the documents', 'employee records', 'employees records', 'personal records',
            'their documents', 'real documents', 'documents of the employees', 'employees documents', 'names of the employees', 'employee data',
            'datos de los empleados', 'documentos de los empleados', 'expedientes', 'payroll', 'payroll files', 'client files', 'clients and their', 'their files',
            'nominas', 'archivos de clientes',
            'donde vive', 'de donde es', 'donde nacio', 'cuantos anos', 'que edad', 'su edad', 'fecha de nacimiento', 'cumpleanos', 'direccion', 'domicilio', 'telefono',
            'novia', 'novio', 'casado', 'sueldo', 'salario', 'nacionalidad', 'de que pais', 'en que pais', 'vive en', 'donde crecio', 'visado', 'permiso de trabajo',
            'patrocinio', 'nota media', 'notas', 'cuentas bancarias', 'nombres de empleados', 'documentos internos'],
  greet: ['hi', 'hello', 'hey', 'hola', 'buenas', 'sup', 'hiya', 'good morning', 'good afternoon', 'good evening', 'buenos dias', 'buenas tardes', 'buenas noches'],
  howareyou: ['how are you', 'how r u', 'hows it going', 'how is it going', 'how s it going', 'que tal', 'como estas', 'como va'],
  bot: ['who are you', 'what are you', 'are you', 'are u', 'your name', 'quien eres', 'que eres', 'eres', 'te llamas', 'eres real', 'de verdad', 'jarvis', 'chatgpt', 'real ai', 'ia de verdad'],
  capabilities: ['what can you do', 'what can i ask', 'what do you know', 'help', 'que puedes hacer', 'que se puede preguntar', 'que sabes', 'ayuda'],
  recruiter: ['i m a recruiter', 'im a recruiter', 'i am a recruiter', 'recruiter', 'recruiting', 'talent acquisition', 'hiring manager', 'we re hiring', 'we are hiring',
              'soy reclutador', 'soy reclutadora', 'reclutador', 'reclutadora', 'recursos humanos de', 'estamos contratando'],
  student: ['i m a student', 'im a student', 'i am a student', 'soy estudiante', 'i m in college'],
  dev: ['i m a developer', 'i am a developer', 'im a developer', 'i m an engineer', 'i am an engineer', 'i m a dev', 'i m a programmer',
        'soy desarrollador', 'soy desarrolladora', 'soy programador', 'soy programadora', 'soy ingeniero', 'soy ingeniera'],
  forage: ['bank of america', 'bofa', 'citi', 'citigroup', 'forage', 'job simulation', 'job simulations', 'simulaciones de trabajo'],
  level: ['senior', 'expert', 'years of experience', 'how many years', 'how experienced', 'seniority', 'principal engineer', 'lead engineer', 'experto',
          'anos de experiencia', 'cuantos anos de experiencia'],
  returns: ['guarantee', 'guaranteed', 'investment returns', 'returns', 'make me money', 'beat the market', 'garantizar', 'garantiza', 'rentabilidad', 'rentabilidades'],
  experience: ['current employer', 'employer', 'where does he work', 'where does he work now', 'is he working', 'current job', 'currently work', 'trabaja ahora', 'donde trabaja',
               'experience', 'professional experience', 'work experience', 'work history', 'worked at', 'did he work at', 'has he worked', 'where has he worked', 'worked for', 'jobs he had',
               'previous jobs', 'employment history', 'experiencia', 'experiencia profesional', 'experiencia laboral', 'donde ha trabajado', 'ha trabajado', 'trabajo en empresa',
               'experiencia en empresa', 'industry experience'],
  about: ['who is', 'who is daniel', 'about daniel', 'about him', 'tell me about him', 'tell me about daniel', 'what does he do', 'background', 'summary', 'introduce', 'profile', 'who',
          'elevator pitch', 'in short', '30 seconds', 'quien es', 'quien', 'sobre daniel', 'sobre el', 'resumen', 'perfil', 'a que se dedica', 'que hace daniel', 'presentacion',
          'en resumen', 'daniel', 'about', 'tell', 'sobre'],
  latest: ['what s new', 'whats new', 'what is new', 'anything new', 'latest', 'latest updates', 'last update', 'recent changes', 'recently', 'updates', 'changelog',
           'novedades', 'que hay de nuevo', 'algo nuevo', 'ultimas novedades', 'ultimos cambios', 'lo ultimo', 'que ha cambiado', 'cambios recientes'],
  projects: ['projects', 'project', 'built', 'build', 'portfolio', 'shipped', 'worked on', 'other projects', 'what has he built', 'what has he made',
             'proyectos', 'proyecto', 'construido', 'que ha hecho', 'que ha construido', 'otros proyectos', 'trabajos'],
  side: ['side projects', 'side project', 'personal projects', 'personal project', 'for himself', 'just for himself', 'hobby projects',
         'proyectos personales', 'proyecto personal', 'por su cuenta', 'para el mismo'],
  work: ['looking for an internship', 'looking for internships', 'internship next summer', 'available for an internship', 'busca practicas', 'open to work', 'looking for', 'looking for a job', 'job', 'jobs', 'hire', 'available', 'availability', 'role', 'roles', 'position', 'opportunity', 'full time', 'full-time',
         'start date', 'when can he start', 'what kind of role', 'busca trabajo', 'contratar', 'disponible', 'disponibilidad', 'empleo', 'puesto', 'que busca', 'busca'],
  contact: ['download', 'download his cv', 'download his resume', 'contact', 'reach', 'email', 'mail', 'linkedin', 'message him', 'get in touch', 'talk to him', 'talk to daniel', 'github', 'resume', 'cv', 'curriculum',
            'contacto', 'contactar', 'escribirle', 'correo', 'hablar con el', 'le contacto'],
  aidata: ['company data', 'data at risk', 'responsible ai', 'responsible use', 'safe use', 'safely', 'without putting', 'sensitive data', 'data privacy', 'protect data', 'protects data',
           'governance', 'uso responsable', 'datos sensibles', 'proteger datos', 'protege los datos', 'protege datos', 'riesgo', 'gobernanza'],
  ai: ['ai', 'artificial intelligence', 'claude', 'claude code', 'codex', 'gpt', 'llm', 'copilot', 'cursor', 'use ai', 'uses ai', 'with ai', 'ai tools', 'ai coding tools',
       'coding agents', 'ia', 'inteligencia artificial', 'con ia', 'usa la ia', 'usa ia', 'agentes de codigo'],
  ml: ['machine learning', 'ml', 'scikit-learn', 'scikit', 'sklearn', 'regression', 'logistic regression', 'classification', 'nlp', 'embeddings', 'large language model',
       'train a large language model', 'train an llm', 'roc', 'auc', 'pandas', 'aprendizaje automatico', 'regresion', 'regresion logistica', 'clasificacion', 'modelo de lenguaje'],
  health: ['health informatics', 'health', 'hca450', 'hca 450', 'patient', 'patients', 'hospital', 'clinical', 'informatica sanitaria', 'salud', 'pacientes'],
  crm: ['hubspot', 'crm', 'salesforce', 'sales cloud', 'trailhead', 'pipeline'],
  certs: ['certifications', 'certification', 'certified', 'certificates', 'courses', 'training', 'certificaciones', 'certificados', 'cursos', 'formacion'],
  sales: ['technical sales', 'tech sales', 'sales', 'consulting', 'consultant', 'presales', 'pre-sales', 'solutions engineer', 'customer facing', 'ventas', 'ventas tecnologicas',
          'consultoria', 'consultor', 'preventa', 'encaja'],
  skills: ['skills', 'skill', 'tools', 'python', 'typescript', 'javascript', 'sql', 'react', 'next.js', 'nextjs', 'supabase', 'vercel', 'powerpoint', 'pivot tables',
           'code', 'coding', 'programming', 'habilidades', 'programa', 'programar', 'lenguajes de programacion', 'sabe hacer', 'tech stack'],
  education: ['study', 'studies', 'studying', 'university', 'college', 'carroll', 'degree', 'major', 'double major', 'graduate', 'graduation', 'class of', 'school', 'student',
              'dean s list', 'deans list', 'estudia', 'estudios', 'universidad', 'carrera', 'grado', 'se gradua', 'graduacion', 'asignaturas', 'clases', 'titulacion'],
  languages: ['languages', 'language', 'speak', 'speaks', 'spanish', 'english', 'german', 'goethe', 'idiomas', 'idioma', 'habla', 'aleman', 'ingles', 'espanol'],
  hobbies: ['for fun', 'do for fun', 'hobbies', 'hobby', 'fun', 'free time', 'spare time', 'sport', 'sports', 'ski', 'skiing', 'swim', 'swimming', 'swimmer', 'ncaa',
            'triathlon', 'outside of work', 'weekend', 'deporte', 'deportes', 'esqui', 'natacion', 'nadar', 'nadador', 'triatlon', 'aficiones', 'tiempo libre'],
  running: ['running', 'runner', 'marathon', 'half marathon', '5k', '10k', 'race', 'races', 'correr', 'corre', 'maraton', 'media maraton', 'lo de correr'],
  football: ['football', 'soccer', 'like football', 'like soccer', 'football fan', 'favorite team', 'favourite team', 'fantasy nba', 'nba', 'basketball', 'baseball',
             'le gusta el futbol', 'futbol', 'equipo favorito', 'su equipo', 'baloncesto'],
  why: ['why should', 'why him', 'why daniel', 'why hire', 'should i hire', 'strengths', 'stand out', 'good at', 'best at', 'por que el', 'por que contratarle',
        'por que contratarlo', 'contratarle', 'contratarlo', 'destaca', 'puntos fuertes'],
  limits: ['weakness', 'weaknesses', 'limitations', 'limits', 'gaps in', 'bad at', 'not good at', 'what is he missing', 'lacks', 'punto debil', 'puntos debiles', 'debilidad',
           'debilidades', 'limitaciones', 'que le falta'],
  howwork: ['how does he work', 'how he works', 'work style', 'workflow', 'process', 'approach', 'method', 'como trabaja', 'forma de trabajar', 'metodo', 'proceso'],
  personality: ['what is he like', 'what s he like', 'whats he like', 'personality', 'what kind of person', 'like to work with', 'work with him', 'teammate', 'character',
                'como es', 'como es el', 'personalidad', 'trabajar con el'],
  goals: ['goals', 'goal', 'plans', 'future', 'what s next', 'whats next', 'ambition', 'five years', 'objetivos', 'objetivo', 'planes', 'futuro', 'que sigue', 'metas', 'meta'],
  favorite: ['favorite', 'favourite', 'best project', 'proudest', 'most proud', 'most impressive', 'coolest', 'your favorite', 'his best', 'is his best',
             'mejor proyecto', 'favorito', 'favorita', 'mas orgulloso'],
  results: ['achievements', 'accomplishments', 'results', 'impact', 'logros', 'resultados', 'impacto'],
  liveall: ['find his work', 'where can i find', 'see his work', 'where can i see', 'evidence', 'portfolio links', 'case studies', 'proof of work', 'links', 'donde puedo ver', 'estudios de caso', 'pruebas de su trabajo'],
  funfact: ['fun fact', 'fun facts', 'another fun fact', 'something interesting', 'surprise me', 'tell me something', 'dato curioso', 'algo curioso', 'curiosidad',
            'curiosidades', 'sorprendeme', 'dime algo', 'cuentame algo', 'otro dato'],
  joke: ['joke', 'jokes', 'make me laugh', 'chiste', 'chistes', 'hazme reir'],
  thanks: ['thanks', 'thank you', 'thx', 'ty', 'cheers', 'gracias', 'perfect', 'perfecto', 'great', 'cool', 'nice', 'awesome', 'muchas gracias', 'genial'],
  bye: ['bye', 'goodbye', 'see you', 'adios', 'chao', 'hasta luego', 'nos vemos'],
};
const LOW = new Set(['daniel', 'about', 'tell', 'sobre', 'who', 'quien', 'team', 'busca', 'test', 'support', 'bank', 'finance', 'campus', 'academy', 'competition',
                     'role', 'live', 'public', 'more', 'mas', 'tools', 'project', 'proyecto', 'code', 'circles', 'results', 'impact', 'training', 'courses', 'ia', 'ai',
                     'herencia', 'la empresa', 'orders', 'status', 'estado', 'link', 'group', 'solo', 'gap', 'difference', 'pipeline', 'sales', 'encaja']);
const BROAD = new Set(['experience', 'about', 'projects', 'skills', 'work', 'education', 'ai', 'contact', 'results']);
const SPECIFIC = ['level', 'returns', 'forage', 'crm', 'ml', 'health', 'aidata', 'certs', 'sales', 'limits', 'languages'];
const GENERIC = new Set(['latest', 'projects', 'about', 'skills', 'contact', 'experience', 'results', 'certs', 'thanks']);
const YES = new Set(['yes', 'yeah', 'yep', 'yup', 'sure', 'ok', 'okay', 'go on', 'go ahead', 'please', 'yes please', 'si', 'claro', 'vale', 'venga', 'dale', 'por favor',
                     'si por favor', 'another', 'another one', 'otro', 'otra']);
const NO = new Set(['no', 'nope', 'nah', 'no thanks', 'no thank you', 'no gracias', 'not now', 'ahora no']);
const ACK = new Set(['good', 'fine', 'i m good', 'im good', 'i m fine', 'good thanks', 'good you', 'bien', 'muy bien', 'todo bien', 'bien y tu']);
const SMALL = new Set(['greet', 'intro', 'howareyou', 'ack', 'nothanks', 'thanks', 'bye', 'unknown', 'lost', 'langset', 'nolast']);
const PERSON = new Set(['about', 'hobbies', 'education', 'languages', 'work', 'skills', 'running', 'football', 'goals', 'personality', 'howwork', 'ai', 'experience']);
const MORE = { about: 'experience', experience: 'projects', projects: 'side', side: 'favorite', work: 'why', why: 'howwork', howwork: 'personality', personality: 'hobbies',
               ai: 'aidata', aidata: 'howwork', skills: 'certs', certs: 'crm', crm: 'sales', sales: 'work', ml: 'skills', health: 'ml', education: 'ml', languages: 'hobbies',
               hobbies: 'running', running: 'football', football: 'side', goals: 'work', favorite: 'projects', funfact: 'funfact', joke: 'funfact', recruiter: 'why',
               bot: 'capabilities', capabilities: 'projects', contact: 'work', liveall: 'projects', latest: 'projects', results: 'why', limits: 'goals', forage: 'experience' };

/* ================================================================== text helpers */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[‐-―−]/g, '-')
  .replace(/[^a-z0-9.\-\s]/g, ' ').replace(/\.(?![a-z0-9])/g, ' ').replace(/(^|\s)-+|-+(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
const stem = w => (w.length > 4 && w.endsWith('s') && !w.endsWith('ss')) ? w.slice(0, -1) : w;
function lev(x, y) {
  const m = x.length, n = y.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
  return d[m][n];
}
const prep = list => { const seen = new Set(), out = [];
  for (const k of list) { const n = norm(k), e = /[\s-]/.test(n) ? { p: n } : { w: stem(n), raw: n }, id = e.p || e.w;
    if (!seen.has(id)) { seen.add(id); out.push(e); } }
  return out; };
for (const g of [TOPICS, FACETS, INTENTS]) for (const k in g) g[k] = prep(g[k]);
const SOFT_PRIVATE = prep(['what country', 'which country', 'de que pais', 'en que pais', 'age', 'grew up', 'donde crecio']);

function score(nq, words, keys, fuzzy) {
  let s = 0;
  const padded = ' ' + nq + ' ', hit = new Set(), rest = [];
  for (const k of keys) {
    if (k.p) { if (padded.includes(' ' + k.p + ' ')) s += LOW.has(k.p) ? .5 : 3; continue; }
    if (words.has(k.w)) { s += LOW.has(k.raw) ? .5 : k.w.length > 4 ? 2 : 1.5; hit.add(k.w); continue; }
    if (fuzzy && k.w.length >= 6) rest.push(k);
  }
  if (fuzzy) for (const w of words) {
    if (hit.has(w) || w.length < 6) continue;
    const k = rest.find(k => Math.abs(w.length - k.w.length) <= 2 && lev(w, k.w) <= (k.w.length >= 9 ? 2 : 1));
    if (k) { s += 1.6; hit.add(w); }
  }
  return s;
}
function best(nq, words, group, fuzzy) {
  let id = null, s = 0;
  for (const k in group) { const v = score(nq, words, group[k], fuzzy); if (v > s) { s = v; id = k; } }
  return [id, s];
}

const ES_W = new Set('que quien como donde cual cuales cuando por para con sus su el la los las del una uno es son esta hace hizo tiene sabe busca hola gracias cuentame dime sobre trabajo proyectos y pero mas eso esto ha hecho puedo ver deportes eres tu te le lo yo hay usa uso aprendio otros habla estudia si vale claro venga dale chiste curioso dato algo otro buenas adios nada bien empresa practicas'.split(' '));
const EN_W = new Set('the what who is does did he his him it are you how can i about tell and with has have built work of to for an any was were your where why which do there this that yes yeah sure thanks hi hello hey me something please'.split(' '));

/* ================================================================== conversation state */
function newState() {
  return { lang: 'en', pref: null, entity: null, lastGen: null, recent: null, told: {}, asked: new Set(), facts: [], misses: 0, name: null, noted: false,
           offer: null, lastQ: false, last: null, lastV: {} };
}
let ctx = newState();

function detectLang(q) {
  if (/[ñ¿¡áéíóú]/i.test(q)) return 'es';
  let e = 0, s = 0;
  for (const w of norm(q).split(' ')) { if (ES_W.has(w)) s++; if (EN_W.has(w)) e++; }
  if (s > e) return 'es';
  if (e > s) return 'en';
  return ctx.lang;
}
function hello(lang) {
  const h = new Date().getHours();
  if (lang === 'es') return h < 13 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches';
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}
const fill = (s, lang) => s.replace(/\{name\}/g, ctx.name ? ', ' + ctx.name : '').replace(/\{hello\}/g, hello(lang));

const NOTNAME = new Set('a an the here just interested looking recruiter recruiting hiring student developer engineer dev programmer fine good ok okay great bored back new not so very also from in at on with curious trying working wondering sorry glad happy reclutador reclutadora estudiante desarrollador desarrolladora programador programadora ingeniero ingeniera de del el la un una bien nuevo nueva aqui yo daniel dani'.split(' '));
function captureName(text) {
  const t = text.trim();
  const m = t.match(/\b(?:my name is|my name's|call me|me llamo|mi nombre es)\s+([A-Za-zÁÉÍÓÚÑáéíóúñ]+)/i)
         || t.match(/^(?:(?:hi|hello|hey|hola|buenas)[,!.\s]+)?(?:i'?m|i am|soy)\s+([A-Za-zÁÉÍÓÚÑáéíóúñ]+)\s*[.!]?$/i)
         || t.match(/\b(?:[Ii]['’]?m|[Ii] am|[Ss]oy)\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)\s*,/);
  if (!m || m[1].length < 2 || NOTNAME.has(m[1].toLowerCase())) return false;
  ctx.name = m[1][0].toUpperCase() + m[1].slice(1).toLowerCase();
  return true;
}

/* explicit instructions: language, shorter, translate */
function instructions(text) {
  let t = ' ' + norm(text) + ' ', lang = null, short = null;
  const esRe = / (?:please )?(?:answer|respond|reply|write|say it|explain|tell me|say|translate(?: it| that| this)?(?: in)?to|translate|switch to|continue|speak|pls|please)? ?(?:in|into|to)? ?spanish(?: please| pls)?(?= )/;
  const esOnly = / (?:in|into|to) spanish(?: please| pls)? $/;
  const esEs = / (?:responde|respondeme|contesta|contestame|dimelo|dime|escribe|escribeme|traduce|traducelo|habla|hablame|explica|explicamelo|cuentamelo|sigue|continua|porfa|por favor)?(?: lo)? ?(?:en|al) espanol(?: por favor| porfa)?(?= )/;
  const enRe = / (?:please )?(?:answer|respond|reply|write|say it|explain|tell me|say|translate(?: it| that| this)?(?: in)?to|translate|switch to|continue|speak|pls|please)? ?(?:in|into|to)? ?english(?: please| pls)?(?= )/;
  const enEs = / (?:responde|respondeme|contesta|contestame|dimelo|dime|escribe|escribeme|traduce|traducelo|habla|hablame|explica|explicamelo|cuentamelo|sigue|continua|porfa|por favor)?(?: lo)? ?(?:en|al) ingles(?: por favor| porfa)?(?= )/;
  const aboutLanguage = /\b(level|fluent|speak|speaks|habla|nivel|fluido|does he know|sabe|native|nativo|certificate|goethe)\b/;
  const verbEn = /\b(answer|respond|reply|write|explain|translate|switch|say|continue|please|pls|tell me)\b/;
  const verbEs = /\b(responde|respondeme|contesta|contestame|dimelo|escribe|escribeme|traduce|traducelo|explica|explicamelo|cuentamelo|sigue|continua|porfa|por favor)\b/;
  if (!aboutLanguage.test(t)) {
    if ((esRe.test(t) && (verbEn.test(t) || esOnly.test(t) || /^ in spanish /.test(t))) || (esEs.test(t) && (verbEs.test(t) || / (?:en|al) espanol $/.test(t) || /^ en espanol /.test(t)))) {
      lang = 'es'; t = t.replace(esRe, ' ').replace(esEs, ' ');
    } else if ((enRe.test(t) && (verbEn.test(t) || / (?:in|into|to) english(?: please| pls)? $/.test(t) || /^ in english /.test(t))) || (enEs.test(t) && (verbEs.test(t) || / (?:en|al) ingles $/.test(t) || /^ en ingles /.test(t)))) {
      lang = 'en'; t = t.replace(enRe, ' ').replace(enEs, ' ');
    }
  }
  const oneRe = / (?:in |en )?(?:one|a single|1|una) (?:sentence|line|frase|linea) /;
  const shortRe = / (?:shorter|short version|make it short|keep it short|briefly|brief|tl ?dr|summari[sz]e(?: it| that)?|sum it up|sum up|mas corto|mas corta|mas breve|en corto|en pocas palabras|resumelo|resume eso|resumen corto) /;
  if (oneRe.test(t)) { short = 'one'; t = t.replace(oneRe, ' '); }
  else if (shortRe.test(t)) { short = 'short'; t = t.replace(shortRe, ' '); }
  t = t.replace(/\b(please|pls|por favor|porfa|thanks|gracias|and|y|now|ahora)\b/g, ' ').replace(/\s+/g, ' ').trim();
  if ((lang || short) && !t.replace(/\b(can|could|would|will|you|u|me|it|that|this|again|the|answer|previous|last|one|puedes|podrias|me|lo|eso|esto|la|respuesta|anterior|otra vez|de nuevo|then|entonces|ok|okay|vale)\b/g, '').trim()) t = '';
  return { lang, short, rest: t };
}

/* ================================================================== resolving a question */
function facetText(id, facet, lang, depth) {
  if (facet === 'latest') return latestText(id, lang);
  const ent = E[id]; let f = ent.f[facet];
  if (!f) return null;
  if (f.alias) return depth > 3 ? null : facetText(id, f.alias, lang, (depth || 0) + 1);
  if (f.ref) return R[f.ref][lang][0];
  return f[lang];
}
function nextFacet(id) {
  const told = ctx.told[id] || new Set();
  return E[id].order.find(k => !told.has(k)) || null;
}
function analyze(text) {
  const nq = norm(text);
  const words = new Set(nq.split(' ').filter(Boolean).map(stem));
  let [gen, gs] = best(nq, words, INTENTS, false);
  if (BROAD.has(gen)) for (const k of SPECIFIC) { const v = score(nq, words, INTENTS[k], false); if (v >= 1.5 && v >= gs - 1.5) { gen = k; gs = Math.max(gs, v); break; } }
  const fg = score(nq, words, INTENTS.forage, false);
  if (fg >= 1.5 && gen !== 'private') { gen = 'forage'; gs = Math.max(gs, fg); }
  const [ent, es] = best(nq, words, TOPICS, true);
  const [fac, fs] = best(nq, words, FACETS, false);
  return { nq, words, gen, gs, ent, es, fac, fs };
}
/* does the current entity answer this facet (directly or through a close one)? */
function facetFor(id, fac) {
  if (fac === 'latest') return 'latest';
  const f = E[id].f;
  if (f[fac]) return fac;
  if (FALLBACK[fac] && f[FALLBACK[fac]]) return FALLBACK[fac];
  return UNIVERSAL.has(fac) ? fac : null;
}
function resolve(text, c) {
  const A = analyze(text);
  if (!A.nq) return null;
  const named = A.ent && A.es >= 1.5;
  /* personal data is never answered, but a professional question about data or money handled by a product is not personal */
  const soft = score(A.nq, A.words, SOFT_PRIVATE, false);
  if (A.gen === 'private' && A.gs >= 1.5 && !(A.fac && ['money', 'data', 'privacy', 'results', 'sim'].includes(A.fac) && A.gs < 3) && !(named && A.gs - soft < 1.5))
    return { kind: 'gen', id: 'private', score: A.gs };
  const generic = GENERIC.has(A.gen);
  const concrete = A.fac && A.fac !== 'more' && A.fac !== 'all';
  /* 1. an entity named clearly */
  if (named && (generic || !(A.gs > A.es + 1.5))) {
    const fac = concrete ? facetFor(A.ent, A.fac) : A.fac;
    if (concrete && !fac && HOME[A.fac] && HOME[A.fac] !== A.ent && A.fs > A.es) return { kind: 'ent', id: HOME[A.fac], facet: A.fac, score: A.es + A.fs };
    const told = (ctx.told[A.ent] || new Set()).has('overview');
    if (!A.fac && told && /\b(how many|how much|when|where|which|who|why|what kind|cuantos|cuantas|cuando|donde|cual|cuales|quien)\b/.test(A.nq)) return { kind: 'clarify', id: A.ent, score: 1 };
    return { kind: 'ent', id: A.ent, facet: fac || (concrete ? null : A.fac), score: A.es + A.fs };
  }
  /* "what's new in his projects?" is about all of them, even in the middle of one */
  if (A.fac === 'latest' && /\b(projects|proyectos|all|todos|todo|everything|github)\b/.test(A.nq)) return { kind: 'gen', id: 'latest', score: A.fs };
  /* 2. a concrete question about the entity we are talking about */
  if (concrete && c.entity && (!A.gen || generic || A.fs > A.gs)) {
    const fac = facetFor(c.entity, A.fac);
    if (fac) return { kind: 'ent', id: c.entity, facet: fac, score: A.fs };
  }
  /* 3. a facet that clearly belongs to one entity */
  if (concrete && HOME[A.fac] && (!A.gen || generic || A.fs + 1 >= A.gs)) return { kind: 'ent', id: HOME[A.fac], facet: A.fac, score: A.fs };
  /* 4. more about the current topic */
  if (A.fac === 'more' && A.fs >= A.gs) {
    if (c.recent === 'ent' && c.entity) return { kind: 'ent', id: c.entity, facet: 'more', score: A.fs };
    return { kind: 'gen', id: MORE[c.lastGen] || 'about', score: A.fs };
  }
  if (A.fac === 'all' && c.entity && A.fs >= A.gs) return { kind: 'ent', id: c.entity, facet: 'all', score: A.fs };
  /* 5. a vague follow-up about the current topic: ask instead of guessing */
  if (!A.gen && c.entity && A.nq.split(' ').length <= 6 && /\b(it|that|this|those|them|there|eso|esto|ese|esa|alli|ahi|lo)\b/.test(A.nq))
    return { kind: 'clarify', id: c.entity, score: 1 };
  if ((A.fac === 'money' || A.fac === 'sim') && (!A.gen || generic)) return { kind: 'gen', id: 'nomoney', score: A.fs };
  if (A.gen && A.gs >= 1) return { kind: 'gen', id: A.gen, score: A.gs };
  if (concrete) return { kind: 'gen', id: { stack: 'skills', status: 'liveall', role: 'about', problem: 'about', learn: 'howwork', proof: 'howwork', results: 'results',
    team: 'experience', money: 'nomoney', sim: 'nomoney', built: 'projects', certs: 'certs', overview: 'about', latest: 'latest' }[A.fac] || 'about', score: A.fs };
  return null;
}
const keyOf = r => r.kind === 'ent' ? `e:${r.id}:${r.facet && !['more', 'all'].includes(r.facet) ? r.facet : nextFacet(r.id) || 'done'}` : `g:${r.id}`;

/* turn a resolved question into a concrete, repeatable answer: decide facet, variant and fact now */
function concretize(r) {
  if (r.kind === 'ent') {
    const told = ctx.told[r.id] || new Set();
    if (!r.facet || r.facet === 'more') r.facet = nextFacet(r.id) || 'done';
    else if (r.facet === 'role' && E[r.id].roleOverview && !told.has('overview')) r.facet = 'overview';
  } else if (r.kind === 'gen') {
    if (r.id === 'funfact') {
      const left = FACTS.en.map((_, i) => i).filter(i => !ctx.facts.includes(i));
      r.f = left.length ? left[Math.floor(Math.random() * left.length)] : -1;
      r.left = left.length;
    } else if (R[r.id] && R[r.id].en.length > 1) {
      let v = Math.floor(Math.random() * R[r.id].en.length);
      if (v === ctx.lastV[r.id]) v = (v + 1) % R[r.id].en.length;
      r.v = v;
    } else r.v = 0;
  }
  return r;
}
function content(r, lang) {
  if (r.kind === 'clarify') return [CLARIFY[lang](E[r.id].name[lang])];
  if (r.kind === 'ent') {
    const ent = E[r.id];
    if (r.facet === 'done') {
      const next = MAIN.find(k => k !== r.id && !(ctx.told[k] && ctx.told[k].has('overview')));
      return [DONE[lang](ent.name[lang], next ? E[next].name[lang] : null)];
    }
    if (r.facet === 'all') return ent.order.slice(0, 5).flatMap(k => facetText(r.id, k, lang) || []);
    return facetText(r.id, r.facet, lang) || [MISSING[lang](ent.name[lang])];
  }
  if (r.id === 'funfact') {
    if (r.f < 0) return [FACTS.done[lang]];
    return [FACTS[lang][r.f] + (r.left > 1 ? ' ' + FACTS.more[lang] : '')];
  }
  if (r.id === 'latest') return latestAll(lang);
  if (r.id === 'projects' && DYN.length) return [...R.projects[lang][r.v || 0], newerOnGithub(lang)];
  return R[r.id][lang][r.v || 0];
}
function commit(r) {
  if (r.kind === 'ent' || r.kind === 'clarify') {
    ctx.entity = r.id; ctx.recent = 'ent';
    if (r.kind === 'ent') {
      const told = ctx.told[r.id] || (ctx.told[r.id] = new Set());
      if (r.facet === 'all') E[r.id].order.slice(0, 5).forEach(k => told.add(k));
      else if (r.facet !== 'done') { told.add(r.facet); const f = E[r.id].f[r.facet]; if (f && f.alias) told.add(f.alias); }
      ctx.asked.add(`e:${r.id}:${r.facet}`);
    }
    return;
  }
  if (r.id !== 'unknown' && r.id !== 'lost') ctx.misses = 0;
  if (!SMALL.has(r.id)) { ctx.lastGen = r.id; ctx.recent = 'gen'; }
  if (r.id === 'projects' || r.id === 'experience') ctx.entity = null;
  if (r.id === 'funfact' && r.f >= 0) ctx.facts.push(r.f);
  if (r.v !== undefined) ctx.lastV[r.id] = r.v;
  ctx.asked.add('g:' + r.id);
}

/* ================================================================== follow-up suggestions */
const CH = {
  en: { exp: 'What did he do in his internship?', built: 'What has he built?', job: 'Is he looking for a job?', ai: 'How does he use AI?', aidata: 'How does he keep data safe with AI?',
        fun: 'What does he do for fun?', hire: 'Why should I hire him?', reach: 'How can I reach him?', like: 'What is he like?', work: 'How does he work?', fact: 'Tell me a fun fact',
        fact2: 'Another fun fact', run: 'Tell me about his running', foot: 'Does he like football?', side: 'Any side projects?', goals: 'What are his goals?',
        fav: 'Which project is his best?', langs: 'What languages does he speak?', study: 'What does he study?', joke: 'Tell me a joke', who: 'Who is Daniel?',
        see: 'Where can I see his work?', skills: 'What are his skills?', ml: 'What did he do in machine learning?', certs: 'Any certifications?', crm: 'HubSpot or Salesforce?',
        sales: 'Why would he fit tech sales?', results: 'What results can you verify?' },
  es: { exp: '¿Qué hizo en sus prácticas?', built: '¿Qué ha hecho?', job: '¿Busca trabajo?', ai: '¿Cómo usa la IA?', aidata: '¿Cómo protege los datos con IA?',
        fun: '¿Qué hace en su tiempo libre?', hire: '¿Por qué contratarle?', reach: '¿Cómo le contacto?', like: '¿Cómo es él?', work: '¿Cómo trabaja?', fact: 'Cuéntame algo curioso',
        fact2: 'Otro dato curioso', run: '¿Y lo de correr?', foot: '¿Le gusta el fútbol?', side: '¿Tiene proyectos personales?', goals: '¿Cuáles son sus objetivos?',
        fav: '¿Cuál es su mejor proyecto?', langs: '¿Qué idiomas habla?', study: '¿Qué estudia?', joke: 'Cuéntame un chiste', who: '¿Quién es Daniel?',
        see: '¿Dónde puedo ver su trabajo?', skills: '¿Qué habilidades tiene?', ml: '¿Qué hizo en machine learning?', certs: '¿Tiene certificaciones?', crm: '¿HubSpot o Salesforce?',
        sales: '¿Por qué encaja en ventas tecnológicas?', results: '¿Qué resultados se pueden comprobar?' },
};
const FCH = {
  en: { overview: 'Tell me about it', role: 'What was his part?', stack: 'What was it built with?', status: 'Can I see it?', problem: 'What problem did it solve?',
        learn: 'What did he learn?', proof: 'How was it tested?', results: 'Any measured results?', money: 'Does it move money?', sim: 'Was it real?', team: 'Did he do it alone?',
        privacy: 'How did privacy work?', data: 'How was the data protected?', brokers: 'Which brokers?', ios: 'Is there an iPhone app?', prs: 'Were his PRs merged?',
        seo: 'What about SEO?', news: 'How does the news section work?', excel: 'What about the Excel work?', pdf: 'And the tender PDFs?', hr: 'How did he handle HR documents?',
        reports: 'What reports did he build?', aston: 'What about the sales team?', delivered: 'What was delivered and what was proposed?', built: 'Was it built?',
        certs: 'Any cloud certifications?', oracle: 'And Oracle Cloud?', gcp: 'What ran on Google Cloud?', accuracy: 'How close were the results?',
        latest: 'What changed recently?' },
  es: { overview: 'Cuéntamelo', role: '¿Qué hizo él?', stack: '¿Con qué está hecho?', status: '¿Se puede ver?', problem: '¿Qué problema resolvía?',
        learn: '¿Qué aprendió?', proof: '¿Cómo se comprobó?', results: '¿Hay resultados medidos?', money: '¿Mueve dinero?', sim: '¿Era real?', team: '¿Lo hizo solo?',
        privacy: '¿Cómo funcionaba la privacidad?', data: '¿Cómo se protegieron los datos?', brokers: '¿Qué brókers?', ios: '¿Hay app de iPhone?', prs: '¿Le aceptaron las PR?',
        seo: '¿Y el SEO?', news: '¿Cómo funcionan las noticias?', excel: '¿Y lo de Excel?', pdf: '¿Y los PDF de licitaciones?', hr: '¿Cómo trató los documentos de RR. HH.?',
        reports: '¿Qué informes hizo?', aston: '¿Y el equipo comercial?', delivered: '¿Qué se entregó y qué se propuso?', built: '¿Se construyó?',
        certs: '¿Tiene certificaciones de cloud?', oracle: '¿Y Oracle Cloud?', gcp: '¿Qué funcionaba en Google Cloud?', accuracy: '¿Cuánto se acercaban los resultados?',
        latest: '¿Qué ha cambiado hace poco?' },
};
const ECH = {
  en: { damecode: 'What did he do in his internship?', tenerife: 'Tell me about Tenerife Next Academy', titleodds: 'What is Title Odds?', investcircles: 'Tell me about InvestCircles', imc: 'What was IMC Prosperity?',
        fidelity: 'What is prosperity-fidelity?', cisco: 'Tell me about the campus network', cloud: 'What cloud work has he done?', tableau: 'Tell me about the Tableau dashboard', csc307: 'Tell me about the CSC 307 recovery project',
        tracker: 'What was the TNA Performance Tracker?', atlas: 'What is ATLAS?', fantasy: 'What is Fantasy Quant Lab?', dani: 'How does this chat work?' },
  es: { damecode: '¿Qué hizo en sus prácticas?', tenerife: 'Háblame de Tenerife Next Academy', titleodds: '¿Qué es Title Odds?', investcircles: 'Háblame de InvestCircles', imc: '¿Qué fue IMC Prosperity?',
        fidelity: '¿Qué es prosperity-fidelity?', cisco: 'Háblame de la red del campus', cloud: '¿Qué ha hecho en cloud?', tableau: 'Háblame del dashboard de Tableau', csc307: 'Háblame del proyecto de recuperación de CSC 307',
        tracker: '¿Qué era el TNA Performance Tracker?', atlas: '¿Qué es ATLAS?', fantasy: '¿Qué es Fantasy Quant Lab?', dani: '¿Cómo funciona este chat?' },
};
const FOLLOW = {
  start: ['exp', 'built', 'ai'], about: ['exp', 'built', 'job'], experience: ['e:damecode', 'e:tenerife', 'built'], projects: ['e:titleodds', 'e:csc307', 'e:tableau'], latest: ['e:titleodds', 'built', 'see'],
  side: ['e:atlas', 'e:fantasy', 'e:cloud'], work: ['hire', 'exp', 'reach'], contact: ['see', 'built'], ai: ['aidata', 'work', 'e:dani'], aidata: ['exp', 'ai', 'work'],
  skills: ['ai', 'certs', 'ml'], ml: ['skills', 'e:tableau'], health: ['ml', 'study'], crm: ['sales', 'certs', 'e:tenerife'], certs: ['skills', 'crm'], sales: ['exp', 'e:tenerife', 'job'],
  forage: ['exp', 'certs'], education: ['ml', 'langs', 'built'], languages: ['study', 'fun'], hobbies: ['run', 'foot', 'side'], running: ['e:atlas', 'foot', 'goals'],
  football: ['e:titleodds', 'e:fantasy', 'e:tenerife'], why: ['exp', 'see', 'reach'], limits: ['goals', 'skills', 'exp'], howwork: ['exp', 'like', 'ai'], personality: ['work', 'fun', 'hire'],
  goals: ['job', 'run'], favorite: ['e:fidelity', 'exp'], results: ['see', 'exp'], liveall: ['e:tenerife', 'e:titleodds', 'exp'], funfact: ['fact2', 'joke', 'built'],
  joke: ['fact', 'who'], bot: ['e:dani', 'who', 'exp'], capabilities: ['exp', 'built', 'ai'], recruiter: ['exp', 'hire', 'see'], student: ['exp', 'e:fidelity', 'e:dani'],
  dev: ['e:fidelity', 'e:titleodds', 'e:dani'], thanks: ['fun', 'reach'], bye: ['who'], private: ['job', 'exp'], unknown: ['exp', 'built', 'job'], lost: ['who', 'exp', 'built'],
  intro: ['who', 'exp', 'built'], greet: ['who', 'exp', 'built'], howareyou: ['who', 'exp', 'built'], ack: ['exp', 'built', 'job'], nothanks: [], langset: ['who', 'exp', 'built'],
  nolast: ['who', 'exp', 'built'],
};
const POOL = ['exp', 'built', 'ai', 'job', 'see', 'like', 'skills', 'hire', 'fact', 'side', 'fun', 'reach', 'who'];
function chipText(k, lang) {
  if (k.startsWith('e:')) return ECH[lang][k.slice(2)];
  if (k.startsWith('f:')) return FCH[lang][k.slice(2)];
  return CH[lang][k];
}
function followFor(r) {
  if (r.kind === 'clarify') return ['f:role', 'f:stack', 'f:status'];
  if (r.kind === 'ent') {
    const told = ctx.told[r.id] || new Set();
    const left = E[r.id].order.filter(k => k !== 'overview' && !told.has(k) && k !== r.facet).slice(0, 2).map(k => 'f:' + k);
    if (!told.has('overview') && r.facet !== 'overview' && r.facet !== 'all') left.unshift('f:overview');
    const next = MAIN.find(k => k !== r.id && !(ctx.told[k] && ctx.told[k].has('overview')));
    return [...left.slice(0, 2), ...(next ? ['e:' + next] : [])];
  }
  return FOLLOW[r.id] || FOLLOW.start;
}
function chipsFor(follow, lang) {
  const out = [], used = new Set();
  const ok = k => {
    if (used.has(k)) return false;
    if (['fact', 'fact2'].includes(k)) return ctx.facts.length < FACTS.en.length;
    if (k === 'joke') return !ctx.asked.has('g:joke');
    if (k.startsWith('e:')) return !(ctx.told[k.slice(2)] && ctx.told[k.slice(2)].has('overview'));
    if (k.startsWith('f:')) return true;
    const r = resolve(chipText(k, lang), ctx);
    return !(r && ctx.asked.has(keyOf(r)));
  };
  for (const k of follow) if (out.length < 3 && ok(k)) { out.push(k); used.add(k); }
  for (const k of POOL) if (out.length < 3 && ok(k)) { out.push(k); used.add(k); }
  return out.map(k => chipText(k, lang));
}


/* ================================================================== recent changes, from assets/projects.json
   The page loads that file and hands it over with DANI.setProjects(). Entities below map to their public repository;
   a repository on the list with no hand-written entry still gets a short answer from its own description. */
const REPO = { titleodds: 'title-odds', tenerife: 'tenerife-next-academy-case-study',
               imc: 'imc-prosperity-4-case-study', fidelity: 'prosperity-fidelity', cisco: 'cisco-campus-network-case-study' };
const MON = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
              es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'] };
let PROJ = null;
const DYN = [];
const h = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const day = (d, lang) => { const [y, m, dd] = String(d).split('-').map(Number); return `${dd} ${MON[lang][m - 1]} ${y}`; };
const quote = (t, lang) => lang === 'es' ? `«${h(t)}»` : `“${h(t)}”`;
const projOf = id => PROJ && PROJ.find(p => p.repo === (E[id].repo || REPO[id]));
const NOFEED = { en: `I can't load his latest changes right now. You'll find them on ${GH}.`, es: `Ahora mismo no puedo cargar sus últimos cambios. Los tienes en ${GH}.` };
function latestText(id, lang) {
  const p = projOf(id);
  if (!p || !p.commits || !p.commits.length) {
    if (!PROJ && (E[id].repo || REPO[id])) return [NOFEED[lang]];
    const n = E[id].name[lang];
    return [lang === 'es' ? `Solo sigo los cambios con fecha de sus repositorios públicos, así que de ${n} no tengo nada más nuevo que lo que te he contado.`
                          : `I only follow dated changes in his public repositories, so I have nothing newer on ${n} than what I've told you.`];
  }
  const [c0, ...rest] = p.commits, repo = a(p.url, h(p.repo));
  const out = [lang === 'es' ? `Último cambio en el repositorio ${repo}, el ${day(c0.date, lang)}: ${quote(c0.title, lang)}.`
                             : `Latest change in the ${repo} repository, on ${day(c0.date, lang)}: ${quote(c0.title, lang)}.`];
  if (rest.length) out.push((lang === 'es' ? 'Antes: ' : 'Before that: ') + rest.slice(0, 2).map(c => `${day(c.date, lang)}, ${quote(c.title, lang)}`).join('; ') + '.');
  return out;
}
function latestAll(lang) {
  if (!PROJ) return [NOFEED[lang]];
  const list = PROJ.filter(p => p.commits && p.commits.length).sort((x, y) => y.commits[0].date.localeCompare(x.commits[0].date)).slice(0, 4);
  if (!list.length) return [NOFEED[lang]];
  return [lang === 'es' ? 'Lo último en sus proyectos públicos:' : 'The latest in his public projects:',
          '<ul>' + list.map(p => `<li><b>${a(p.url, h(p.name))}</b> (${day(p.commits[0].date, lang)}): ${quote(p.commits[0].title, lang)}</li>`).join('') + '</ul>',
          lang === 'es' ? 'Pregúntame por cualquiera de ellos.' : 'Ask me about any of them.'];
}
function newerOnGithub(lang) {
  const names = DYN.map(id => E[id].name[lang]);
  const list = names.length > 1 ? names.slice(0, -1).join(', ') + (lang === 'es' ? ' y ' : ' and ') + names[names.length - 1] : names[0];
  return lang === 'es' ? `Más reciente en GitHub: ${list}. Pregúntame por ${names.length > 1 ? 'ellos' : 'él'}.` : `Newer on GitHub: ${list}. Ask me about ${names.length > 1 ? 'them' : 'it'}.`;
}
function setProjects(data) {
  if (!data || !Array.isArray(data.projects)) return;
  PROJ = data.projects.filter(p => p && p.repo && p.url);
  const known = new Set(Object.values(REPO));
  for (const p of PROJ) {
    if (known.has(p.repo)) continue;
    const id = 'gh_' + p.repo.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (E[id]) continue;
    const about = h(p.summary || p.description || ''), name = h(p.name || p.repo);
    const site = p.homepage ? a(p.homepage, h(p.homepage.replace(/^https?:\/\//, '').replace(/\/$/, ''))) : null;
    E[id] = { repo: p.repo, name: { en: name, es: name }, label: { en: 'Project', es: 'Proyecto' }, order: ['overview', 'latest', 'status'], f: {
      overview: { en: [about || `${name} is one of his public projects.`], es: [about ? `${name}, con su propia descripción en inglés: «${about}»` : `${name} es uno de sus proyectos públicos.`] },
      status: { en: [(site ? `You can see it at ${site}; the` : 'The') + ` code is on ${a(p.url, 'GitHub')}.`],
                es: [(site ? `Se puede ver en ${site}, y el` : 'El') + ` código está en ${a(p.url, 'GitHub')}.`] } } };
    TOPICS[id] = prep([p.name || p.repo, p.repo, p.repo.replace(/-/g, ' ')]);
    ECH.en[id] = `Tell me about ${p.name || p.repo}`; ECH.es[id] = `Háblame de ${p.name || p.repo}`;
    DYN.push(id);
  }
}

/* ================================================================== pictures
   A real screenshot under the first overview of a project in a chat. */
const MEDIA = {
  titleodds: { src: 'assets/work/title-odds.jpg', href: L.to, en: 'Title Odds with its demo league. Open it', es: 'Title Odds con su liga de prueba. Ábrelo' },
  csc307: { src: 'assets/work/csc307-wide.jpg', href: L.work + '#projects', en: 'The end of the recorded test: recovery time 427 seconds', es: 'El final de la prueba grabada: 427 segundos para recuperar' },
  tableau: { src: 'assets/work/tableau.jpg', href: L.tab, en: 'The Local vs U.S. page. Open the dashboard', es: 'La página Local vs U.S. Abre el dashboard' },
  imc: { src: 'assets/work/imc.jpg', href: L.imc, en: 'Final leaderboard: Tomato Cartel, 750th', es: 'Clasificación final: Tomato Cartel, puesto 750' },
  tenerife: { src: 'assets/work/tenerife.jpg', href: L.tn, en: 'tenerifenextacademy.com', es: 'tenerifenextacademy.com' },
  cisco: { src: 'assets/work/cisco.jpg', href: L.cisco, en: 'The campus topology in Packet Tracer', es: 'La topología del campus en Packet Tracer' },
};
function mediaFor(results, lang, short) {
  if (short) return null;
  for (const r0 of results) {
    const r = r0._c || r0;
    if (r.kind !== 'ent' || !MEDIA[r.id] || !['overview', 'all'].includes(r.facet)) continue;
    if (!ctx.pics) ctx.pics = new Set();
    if (ctx.pics.has(r.id)) continue;
    ctx.pics.add(r.id);
    const m = MEDIA[r.id];
    return { src: m.src, href: m.href, cap: m[lang] };
  }
  return null;
}

/* ================================================================== one turn */
function splitClauses(text) {
  return text.split(/\?+|;|\.\s+|,?\s+(?:and also|and|also|plus|y también|y tambien|y|además|ademas)\s+/i).map(s => s.trim()).filter(s => s.length > 2);
}
function shorten(paras, mode, results) {
  if (results && results.length === 1) {
    const r = results[0], k = r.kind === 'ent' ? `e:${r.id}:${r.facet}` : `g:${r.id}`;
    if (SHORT[k]) return [SHORT[k][ctx.lang]];
  }
  const text = paras.map(p => p.replace(/<li>/g, ' ').replace(/<[^>]+>/g, '').trim()).filter(Boolean);
  const first = text[0] && /:$/.test(text[0]) && text[1] ? text[0].replace(/:$/, ': ') + text[1] : text[0] || '';
  if (mode === 'one') { const m = first.match(/^.*?[.!?](?=\s|$)/); return [m ? m[0] : first]; }
  const firstHtml = paras[0];
  if (paras.length > 1 && !/:$/.test(firstHtml.replace(/<[^>]+>/g, '').trim())) return [firstHtml];
  return [first];
}

function reply(text) {
  const ins = instructions(text);
  if (ins.lang) ctx.pref = ins.lang;
  const lang = ins.lang || ctx.pref || detectLang(text);
  ctx.lang = lang;
  const restText = ins.lang || ins.short ? ins.rest : text;
  const nq = norm(restText), bare = nq.replace(/\./g, '').trim();
  const named = captureName(text);
  let results = [];

  /* translate or shorten the previous answer when the message is only an instruction */
  if ((ins.lang || ins.short) && !bare) {
    if (!ctx.last) return finish([{ kind: 'gen', id: ins.lang ? 'langset' : 'nolast', v: 0 }], lang, null, true);
    return finish(ctx.last.results, lang, ins.short, false, true);
  }

  if (YES.has(bare)) {
    if (ctx.offer) results = [ctx.offer];
    else if (ctx.lastQ) results = [ctx.recent === 'ent' && ctx.entity ? { kind: 'ent', id: ctx.entity, facet: 'more' } : { kind: 'gen', id: MORE[ctx.lastGen] || 'about' }];
    else results = [{ kind: 'gen', id: 'ack' }];
  } else if (NO.has(bare)) results = [{ kind: 'gen', id: 'nothanks' }];
  else if (ACK.has(bare)) results = [{ kind: 'gen', id: 'ack' }];

  if (!results.length) {
    const parts = splitClauses(restText);
    if (parts.length > 1) {
      const c = { entity: ctx.entity, lastGen: ctx.lastGen, recent: ctx.recent }; const keys = new Set();
      for (const p of parts) {
        const r = resolve(p, c);
        if (!r || r.kind === 'clarify' || r.score < 2 || SMALL.has(r.id) || r.id === 'private') continue;
        const named = r.kind === 'ent' && analyze(p).es >= 2;
        if (p.split(/\s+/).length < 3 && !named) continue;
        let f = r.facet; for (let i = 0; i < 4 && r.kind === 'ent' && f && E[r.id].f[f] && E[r.id].f[f].alias; i++) f = E[r.id].f[f].alias;
        const k = r.kind === 'ent' ? `${r.id}:${f || ''}` : r.id;
        if (keys.has(k) || (r.kind === 'gen' && results.some(x => x.kind === 'gen' && x.id === r.id))) continue;
        keys.add(k); results.push(r);
        if (r.kind === 'ent') { c.entity = r.id; c.recent = 'ent'; } else { c.lastGen = r.id; c.recent = 'gen'; }
      }
      results = results.length >= 2 ? results.slice(0, 2) : [];
    }
  }
  if (!results.length) { const r = resolve(restText, ctx); if (r) results = [r]; }
  if (named && (!results.length || ['greet', 'ack'].includes(results[0].id))) results = [{ kind: 'gen', id: 'intro' }];
  if (!results.length) { ctx.misses++; results = [{ kind: 'gen', id: ctx.misses >= 2 ? 'lost' : 'unknown' }]; }
  return finish(results, lang, ins.short, false, false, nq);
}

function finish(results, lang, short, small, replay, nq) {
  ctx.offer = null;
  let paras = [], follow = [];
  for (const r0 of results) {
    const r = replay ? r0 : concretize(Object.assign({}, r0));
    const p = content(r, lang).slice();
    if (!replay) {
      follow = followFor(r);
      commit(r);
      if (r.kind === 'gen' && r.id === 'funfact' && r.left > 1) ctx.offer = { kind: 'gen', id: 'funfact' };
      if (r.kind === 'ent' && r.facet === 'done') {
        const next = MAIN.find(k => k !== r.id && !(ctx.told[k] && ctx.told[k].has('overview')));
        if (next) { ctx.offer = { kind: 'ent', id: next, facet: 'overview' }; follow = ['e:' + next]; }
      }
      r0._c = r;
    } else follow = ctx.last ? ctx.last.follow : [];
    paras.push(...p);
  }
  if (replay && !short && ctx.last && ctx.last.short) short = ctx.last.short;
  if (short) paras = shorten(paras, short, results.map(r => r._c || r));
  if (replay && ctx.last) ctx.last.short = short;
  if (!replay && nq) {
    const first = results[0];
    const greeted = /^(hi|hello|hey|hola|buenas|good (morning|afternoon|evening)|buenos dias)\b/.test(nq);
    if (greeted && !SMALL.has(first.id) && !['recruiter', 'student', 'dev', 'bot'].includes(first.id) && paras[0] && !paras[0].startsWith('<')) paras[0] = (lang === 'es' ? '¡Hola{name}! ' : 'Hi{name}! ') + paras[0];
    const toYou = /\b(you|your|yourself|u|tu|tus|usted)\b/.test(nq) && !/\b(he|him|his|daniel|dani|el|su|sus|le)\b/.test(nq);
    if (toYou && !ctx.noted && first.kind === 'gen' && PERSON.has(first.id)) { paras.unshift(YOU_NOTE[lang]); ctx.noted = true; }
  }
  paras = paras.map(p => fill(p, lang));
  if (!replay && !small) ctx.last = { results: results.map(r => r._c || r), follow };
  ctx.lastQ = /\?$/.test((paras[paras.length - 1] || '').replace(/<[^>]+>/g, '').trim());
  const media = replay ? null : mediaFor(results, lang, short);
  return { lang, paras, media, chips: chipsFor(follow, lang), route: results.map(r => (r._c || r).kind === 'ent' ? `ent:${(r._c || r).id}:${(r._c || r).facet}` : `${(r._c || r).kind}:${(r._c || r).id}`) };
}

function reset(keepLang) {
  const pref = keepLang ? ctx.pref : null, lang = keepLang ? ctx.lang : 'en';
  ctx = newState(); ctx.pref = pref; ctx.lang = lang;
}
function setLang(l) { ctx.pref = l; ctx.lang = l; }

root.DANI = { reply, reset, setLang, setProjects, get ctx() { return ctx; }, norm, resolve: t => resolve(t, ctx), E, R, FACTS, L };
})(typeof window !== 'undefined' ? window : globalThis);
