import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { FaCss3Alt, FaHtml5 } from "react-icons/fa";
import { SiThreedotjs } from "react-icons/si";
import { usePortfolioLanguage } from "@/contexts/portfolio-language";
const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visitar sitio web
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const PROJECT_SKILLS = {
  html: {
    title: "HTML5",
    bg: "black",
    fg: "white",
    icon: <FaHtml5 role="img" aria-label="HTML5" />,
  },
  css: {
    title: "CSS3",
    bg: "black",
    fg: "white",
    icon: <FaCss3Alt role="img" aria-label="CSS3" />,
  },
  framer: {
    title: "Framer",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Framer</span>,
  },
  lenis: {
    title: "Lenis",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Lenis</span>,
  },
  next: brand("Next.js", "nextdotjs-mono.svg"),
  chakra: brand("Chakra UI", "chakra-ui-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  prisma: brand("Prisma", "prisma-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  reactQuery: brand("React Query", "react-query-mono.svg"),
  shadcn: brand("shadcn/ui", "shadcn-ui-mono.svg"),
  // Not in the thesvg registry — keep the existing custom logo.
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  // Not in the thesvg registry — keep the text mark.
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: brand("Firebase", "firebase-mono.svg"),
  sockerio: brand("Socket.io", "socketdotio-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  three: {
    title: "Three.js",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs role="img" aria-label="Three.js" />,
  },
  ts: brand("TypeScript", "typescript-mono.svg"),
  vue: brand("Vue.js", "vuedotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  sanity: brand("Sanity", "sanity-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  trpc: brand("tRPC", "trpc-mono.svg"),
  drizzle: brand("Drizzle ORM", "drizzle-mono.svg"),
  hono: brand("Hono", "hono-mono.svg"),
  redis: brand("Redis / BullMQ", "redis-mono.svg"),
  cloudflare: brand("Cloudflare", "cloudflare-mono.svg"),
  // React Native reuses the React mark.
  reactNative: brand("React Native", "react-mono.svg"),
  betterAuth: brand("Better Auth", "better-auth-mono.svg"),
  // Not in the thesvg registry — keep the text marks.
  zustand: {
    title: "Zustand",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Zu</span>,
  },
  partykit: {
    title: "PartyKit",
    bg: "black",
    fg: "white",
    icon: <span className="text-base">🎈</span>,
  },
  hocuspocus: {
    title: "Hocuspocus",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Hp</span>,
  },
  // React Flow ships under the xyflow brand.
  reactFlow: brand("React Flow", "xyflow-mono.svg"),
  codemirror: brand("CodeMirror", "codemirror-mono.svg"),
  // "Satori / sharp" — uses the sharp mark.
  satori: brand("Satori / sharp", "sharp-mono.svg"),
  turborepo: brand("Turborepo", "turborepo-mono.svg"),
  // Vercel AI SDK uses the Vercel mark.
  aiSDK: brand("Vercel AI SDK", "vercel-mono.svg"),
  anthropic: brand("Anthropic Claude", "anthropic-mono.svg"),
  mistral: brand("Mistral AI", "mistral-ai-mono.svg"),
  electron: brand("Electron", "electron-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  astro: brand("Astro", "astro-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  ffmpeg: brand("FFmpeg", "ffmpeg-mono.svg"),
  ollama: brand("Ollama", "ollama-mono.svg"),
  // Not in the thesvg registry — keep the text mark.
  nextIntl: {
    title: "next-intl",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">i18n</span>,
  },
  // Not in the thesvg registry — keep the text marks.
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Expo</span>,
  },
  mcp: {
    title: "MCP",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">MCP</span>,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  englishSrc?: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const OvertakeSlides = () => {
  const { language } = usePortfolioLanguage();
  const suffix = language === "en" ? "-en" : "";
  return <SlideShow images={[
    `${BASE_PATH}/overtake/portada${suffix}.png`,
    `${BASE_PATH}/overtake/servicios${suffix}.png`,
  ]} />;
};

const UnottrSlides = () => {
  const { language } = usePortfolioLanguage();
  return <SlideShow images={[
    `${BASE_PATH}/unottr/portada-${language}.png`,
    `${BASE_PATH}/unottr/funcionamiento-${language}.png`,
  ]} />;
};

const PetCareSlides = () => {
  const { language } = usePortfolioLanguage();
  return <SlideShow images={[
    `${BASE_PATH}/petcare/portada-${language}.png`,
    `${BASE_PATH}/petcare/servicios-${language}.png`,
    `${BASE_PATH}/petcare/planes-${language}.png`,
  ]} />;
};

const WolverineSlides = () => {
  const { language } = usePortfolioLanguage();
  return <SlideShow images={[
    `${BASE_PATH}/wolverine/portada-${language}.png`,
    `${BASE_PATH}/wolverine/marcas-${language}.png`,
    `${BASE_PATH}/wolverine/responsabilidad-${language}.png`,
  ]} />;
};

const BrightPathSlides = () => {
  const { language } = usePortfolioLanguage();
  return <SlideShow images={[
    `${BASE_PATH}/brightpath/portada-${language}.png`,
    `${BASE_PATH}/brightpath/programas-${language}.png`,
    `${BASE_PATH}/brightpath/mentores-${language}.png`,
    `${BASE_PATH}/brightpath/contacto-${language}.png`,
  ]} />;
};

const FitCoachSlides = () => {
  const { language } = usePortfolioLanguage();
  return <SlideShow images={[
    `${BASE_PATH}/fitcoach/portada-${language}.jpg`,
    `${BASE_PATH}/fitcoach/clases-${language}.jpg`,
    `${BASE_PATH}/fitcoach/planes-${language}.jpg`,
    `${BASE_PATH}/fitcoach/blog-${language}.jpg`,
  ]} />;
};

const projects: Project[] = [
  {
    id: "overtake",
    category: "Sitio web de marketing",
    title: "Overtake",
    src: "/assets/projects-screenshots/overtake/pagina-completa.png",
    englishSrc: "/assets/projects-screenshots/overtake/pagina-completa-en.png",
    screenshots: ["pagina-completa.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.framer,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.motion,
      ],
      backend: [],
    },
    live: "https://anthony-benmar.github.io/Overtake/",
    github: "https://github.com/Anthony-Benmar/Overtake",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Una experiencia web para presentar un estudio de marketing orientado a resultados.
          </TypographyP>
          <TypographyP className="font-mono ">
            Overtake reúne estrategia, publicidad pagada, creatividad y
            analítica en una página de presentación visual. Su contenido guía
            al visitante desde la propuesta de valor hasta los servicios,
            casos de éxito y opciones de contacto.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Servicios y propuesta de valor</TypographyH3>
          <p className="font-mono mb-2">
            La portada organiza la oferta en cuatro disciplinas: estrategia,
            medios pagados, creatividad y analítica. También presenta un
            proceso de trabajo, comparaciones y métricas de ejemplo relacionadas
            con rendimiento publicitario y adquisición de clientes.
          </p>
          <OvertakeSlides />

          <TypographyH3 className="my-4 mt-8">Casos de estudio y proceso</TypographyH3>
          <p className="font-mono mb-2">
            La sección de trabajos seleccionados presenta ejemplos de marcas de
            cuidado personal, café por suscripción y decoración. Cada tarjeta
            resume el contexto, el enfoque de marketing y una métrica, con un
            enlace a su caso de estudio. Las cifras forman parte del contenido
            de la página y no se presentan aquí como resultados propios.
          </p>
          <p className="font-mono mb-2">
            La propuesta también explica cómo una auditoría del embudo,
            la creatividad y la medición puede orientar las decisiones de una
            campaña. Una comparación visual ayuda a entender el enfoque del
            estudio frente a un modelo de agencia más tradicional.
          </p>

          <TypographyH3 className="my-4 mt-8">Contenido y experiencia visual</TypographyH3>
          <p className="font-mono mb-2">
            Las secciones de proyectos destacados, testimonios y artículos
            complementan la presentación. La interfaz combina imágenes,
            tipografía destacada, transiciones y enlaces hacia casos de estudio
            y contacto. El diseño original está atribuido a Webestica y Framer.
          </p>

          <TypographyH3 className="my-4 mt-8">Idioma y apariencia</TypographyH3>
          <p className="font-mono mb-2">
            La página incorpora traducciones al español y un selector de
            apariencia clara u oscura. Ambas preferencias se guardan en el
            navegador; el cambio al modo claro incluye una confirmación visual.
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologías y publicación</TypographyH3>
          <p className="font-mono mb-2">
            El repositorio contiene HTML, CSS y JavaScript y se publica con
            GitHub Pages. La página también carga recursos de Framer, incluidos
            módulos de React y Motion. No se identifica un backend propio en
            el repositorio publicado.
          </p>
        </div>
      );
    },
  },
  {
    id: "unottr",
    category: "Sitio web de producto",
    title: "unottr",
    src: "/assets/projects-screenshots/unottr/pagina-completa-es.png",
    englishSrc: "/assets/projects-screenshots/unottr/pagina-completa-Unottr.png",
    screenshots: ["pagina-completa-es.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.lenis,
      ],
      backend: [],
    },
    live: "https://anthony-benmar.github.io/Unottr/",
    github: "https://github.com/Anthony-Benmar/Unottr",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Una presentación interactiva para una aplicación de transcripción privada de reuniones.
          </TypographyP>
          <TypographyP className="font-mono ">
            El sitio de unottr explica cómo el producto transforma grabaciones
            en transcripciones consultables, con identificación de hablantes y
            búsqueda de momentos concretos. Presenta la aplicación y sus
            opciones de privacidad mediante una experiencia visual e interactiva.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Presentación del producto</TypographyH3>
          <p className="font-mono mb-2">
            Una portada con capas de paisajes y efectos de desplazamiento da paso
            a una demostración visual de la biblioteca de reuniones. La sección
            interactiva muestra cinco pasos: grabaciones, hablantes, búsqueda,
            respuestas con referencias y conexiones de inteligencia artificial.
          </p>
          <UnottrSlides />

          <TypographyH3 className="my-4 mt-8">Recorrido por la aplicación</TypographyH3>
          <p className="font-mono mb-2">
            La presentación utiliza vistas de ejemplo para mostrar cómo se
            organiza una reunión y cómo se puede localizar una palabra o
            consultar un momento concreto de la grabación. También introduce
            pantallas de preguntas y resúmenes para explicar el producto de
            forma visual.
          </p>
          <p className="font-mono mb-2">
            Los botones y secciones de la página conducen a información sobre
            funciones y descarga. La experiencia presentada es una muestra del
            producto: la transcripción y la búsqueda descritas corresponden a
            la aplicación, no a un servicio ejecutado por esta página.
          </p>

          <TypographyH3 className="my-4 mt-8">Privacidad y contenido</TypographyH3>
          <p className="font-mono mb-2">
            El contenido distingue la información que permanece en el equipo
            de la que puede enviarse a un proveedor de IA si el usuario lo
            conecta. El sitio también incluye páginas de funciones, comparación,
            precios, blog, preguntas frecuentes y descarga para distintas plataformas.
          </p>

          <TypographyH3 className="my-4 mt-8">Idioma y navegación</TypographyH3>
          <p className="font-mono mb-2">
            El selector permite cambiar entre inglés y español y guardar la
            preferencia en el navegador. La navegación carga el contenido desde
            archivos JSON locales, y las animaciones consideran la preferencia
            de movimiento reducido del usuario.
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologías y publicación</TypographyH3>
          <p className="font-mono mb-2">
            El sitio publicado usa HTML, CSS compilado con utilidades de Tailwind,
            JavaScript y Lenis para el desplazamiento suave. Está alojado en
            GitHub Pages; no se identifica un backend propio en este repositorio.
            Estas tecnologías describen la página web, no necesariamente la
            aplicación de escritorio que presenta. El producto original está
            atribuido a Naresh Khatri.
          </p>
        </div>
      );
    },
  },
  {
    id: "petcare",
    category: "Sitio web de clínica veterinaria",
    title: "PetCare",
    src: "/assets/projects-screenshots/petcare/pagina-completa-es.png",
    englishSrc: "/assets/projects-screenshots/petcare/pagina-completa-en.png",
    screenshots: ["pagina-completa-es.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.motion,
      ],
      backend: [],
    },
    live: "https://anthony-benmar.github.io/PetCare/",
    github: "https://github.com/Anthony-Benmar/PetCare",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Una experiencia digital para presentar los servicios de una clínica veterinaria.
          </TypographyP>
          <TypographyP className="font-mono ">
            PetCare reúne información sobre atención para mascotas, servicios y
            planes de bienestar en una interfaz visual. La portada combina
            vídeo, fotografías y animaciones para guiar al visitante desde la
            presentación de la clínica hasta sus opciones de contacto.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Servicios y atención</TypographyH3>
          <p className="font-mono mb-2">
            El sitio presenta los animales atendidos y ofrece información sobre
            exámenes de bienestar, vacunación y cuidado dental, entre otros
            servicios. Incluye páginas individuales, una tabla de precios,
            testimonios y respuestas a preguntas frecuentes.
          </p>
          <PetCareSlides />

          <TypographyH3 className="my-4 mt-8">Información para cada visita</TypographyH3>
          <p className="font-mono mb-2">
            La portada explica el recorrido de una primera visita y reúne
            información práctica sobre horarios, ubicación y contacto.
            La tabla de servicios muestra ejemplos de duración, precio y
            atención incluida para facilitar la comparación.
          </p>
          <p className="font-mono mb-2">
            Las tarjetas de animales incluyen perros, gatos, conejos, aves,
            reptiles y mascotas pequeñas. Las páginas de servicios amplían la
            información para quienes desean conocer mejor cada tipo de cuidado.
          </p>

          <TypographyH3 className="my-4 mt-8">Planes y contenido</TypographyH3>
          <p className="font-mono mb-2">
            La sección de planes compara opciones para cachorros, adultos y
            mascotas mayores, con precios mensuales o anuales. También hay
            páginas dedicadas a la clínica, artículos del blog y contacto.
            El formulario de reserva es una demostración y no envía solicitudes.
          </p>

          <TypographyH3 className="my-4 mt-8">Idioma y experiencia visual</TypographyH3>
          <p className="font-mono mb-2">
            La navegación ofrece español e inglés, además de temas claro y
            oscuro; las preferencias se conservan en el navegador. El contenido
            combina tarjetas, transiciones y secciones animadas. El diseño
            original está atribuido a Webestica y Framer.
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologías y publicación</TypographyH3>
          <p className="font-mono mb-2">
            La página utiliza HTML, CSS, JavaScript y Motion para animaciones,
            con alternativas en CSS cuando la biblioteca no está disponible.
            Se publica mediante GitHub Pages; no se identifica un backend propio
            en el repositorio publicado.
          </p>
        </div>
      );
    },
  },
  {
    id: "wolverine",
    category: "Sitio web corporativo",
    title: "Wolverine Worldwide",
    src: "/assets/projects-screenshots/wolverine/pagina-completa-es.png",
    englishSrc: "/assets/projects-screenshots/wolverine/pagina-completa-en.png",
    screenshots: ["pagina-completa-es.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.gsap,
        PROJECT_SKILLS.lenis,
      ],
      backend: [],
    },
    live: "https://anthony-benmar.github.io/WOLVERINEWORLDWIDE/",
    github: "https://github.com/Anthony-Benmar/WOLVERINEWORLDWIDE",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center font-bold">
            Una experiencia corporativa visual para explorar marcas, personas y propósito.
          </TypographyP>
          <TypographyP className="font-mono ">
            Recreación del portal corporativo de <strong>Wolverine Worldwide</strong>,
            diseñada para mostrar cómo estructurar la identidad de un conglomerado
            global (11 marcas y más de 140 años de historia) mediante vídeo,
            fotografía y animaciones fluidas. Funciona como referencia de
            desarrollo frontend para empresas o grupos corporativos con múltiples
            líneas de negocio.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Identidad y experiencia visual</TypographyH3>
          <p className="font-mono mb-2">
            La portada combina un vídeo de fondo, acceso al reporte anual y una
            composición dinámica de imágenes que acompañan el mensaje principal.
            El recorrido se apoya en métricas clave (<strong>1883</strong>,{" "}
            <strong>11 marcas</strong>, <strong>170 países</strong>) y llamadas
            a la acción claras.
          </p>
          <ul className="font-mono list-disc pl-6 mb-4 space-y-2">
            <li>
              <strong>Narrativa visual:</strong> Vídeo en portada, mosaicos
              fotográficos y transiciones suaves entre secciones.
            </li>
            <li>
              <strong>Jerarquía editorial:</strong> Tipografía de alto impacto
              para escanear cifras, hitos y noticias en segundos.
            </li>
            <li>
              <strong>Consistencia visual:</strong> Interfaz unificada que se
              adapta por completo al modo claro y oscuro.
            </li>
          </ul>
          <WolverineSlides />

          <TypographyH3 className="my-4 mt-8">Marcas y contenido corporativo</TypographyH3>
          <p className="font-mono mb-2">
            Organizado en <strong>5 secciones completas</strong> (<em>Inicio,
            Nosotros, Marcas, Carreras y Responsabilidad</em>). Incluye una línea
            de tiempo histórica (1883–2025), un carrusel de noticias, reportes
            de sostenibilidad y un catálogo dedicado a sus 11 marcas —entre ellas{" "}
            <em>Merrell, Saucony, Wolverine, CAT Footwear y Chaco</em>— con
            enlaces externos.
          </p>

          <TypographyH3 className="my-4 mt-8">Navegación y accesibilidad</TypographyH3>
          <p className="font-mono mb-2">
            Cuenta con mega-menú visual en escritorio, menú lateral en móvil y
            navegación fluida entre secciones. Integra cambio de idioma{" "}
            (<strong>ES/EN</strong>), alternancia de tema{" "}
            (<strong>claro/oscuro</strong>), modal de cookies, enlace{" "}
            <em>Skip to content</em> y soporte para movimiento reducido{" "}
            (<code>prefers-reduced-motion</code>).
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologías y publicación</TypographyH3>
          <p className="font-mono mb-2">
            Construido con <strong>HTML, CSS y JavaScript</strong>, utilizando{" "}
            <strong>GSAP</strong> para animaciones y <strong>Lenis</strong> para
            desplazamiento suave (<em>smooth scroll</em>). Desplegado de forma
            estática en <strong>GitHub Pages</strong> sin backend propio.
          </p>
          <p className="font-mono mt-6 italic">
            Nota: Las marcas, imágenes y contenido pertenecen a Wolverine
            Worldwide y sus firmas; este sitio es una recreación con fines de
            portafolio.
          </p>
        </div>
      );
    },
  },
  {
    id: "patriciafaure",
    category: "Portafolio de fotografía editorial",
    title: "Patricia Faure",
    src: "/assets/projects-screenshots/patriciafaure/vista-completa.jpg",
    screenshots: ["vista-completa.jpg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.gsap,
        PROJECT_SKILLS.lenis,
      ],
      backend: [],
    },
    live: "https://anthony-benmar.github.io/PatriciaFaure/",
    github: "https://github.com/Anthony-Benmar/PatriciaFaure",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center font-bold">
            Una experiencia editorial para explorar fotografía, historias y creatividad.
          </TypographyP>
          <TypographyP className="font-mono ">
            Recreación visual inspirada en el universo de la fotógrafa{" "}
            <strong>Patricia Faure</strong>. La página presenta sus colecciones
            mediante composiciones fotográficas, tipografía expresiva y una
            navegación diseñada como un recorrido editorial.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Identidad y experiencia visual</TypographyH3>
          <p className="font-mono mb-2">
            La portada combina fotografía a gran escala con una paleta de rojo,
            amarillo, blanco y negro. Los titulares de gran formato, las
            marquesinas y los elementos superpuestos dan continuidad visual al
            recorrido y destacan el carácter editorial del proyecto.
          </p>
          <SlideShow images={[
            `${BASE_PATH}/patriciafaure/portada.png`,
            `${BASE_PATH}/patriciafaure/colecciones.png`,
            `${BASE_PATH}/patriciafaure/backstage.png`,
            `${BASE_PATH}/patriciafaure/gifts.png`,
          ]} />

          <TypographyH3 className="my-4 mt-8">Colecciones y contenido editorial</TypographyH3>
          <p className="font-mono mb-2">
            El sitio reúne nueve colecciones fotográficas, una sección{" "}
            <em>Backstage</em>, el libro <em>Free Women</em>, un manifiesto
            visual y una presentación de la autora. También incorpora un
            catálogo visual de regalos con imágenes, precios y etiquetas de
            disponibilidad.
          </p>
          <TypographyH3 className="my-4 mt-8">Interactividad y navegación</TypographyH3>
          <p className="font-mono mb-2">
            Las transiciones al desplazarse, los efectos al pasar el cursor y
            la navegación por secciones acompañan la exploración. Incluye menú
            móvil y soporte para la preferencia de movimiento reducido. El
            panel de carrito es visual; no se identificó un proceso de compra
            ni pagos en el proyecto publicado.
          </p>
          <TypographyH3 className="my-4 mt-8">Tecnologías y publicación</TypographyH3>
          <p className="font-mono mb-2">
            Construido con <strong>HTML, CSS y JavaScript</strong>, emplea{" "}
            <strong>GSAP y ScrollTrigger</strong> para las animaciones y{" "}
            <strong>Lenis</strong> para el desplazamiento suave. Se publica
            de forma estática en <strong>GitHub Pages</strong> y no se identificó
            un backend propio en el repositorio.
          </p>
          <p className="font-mono mt-6 italic">
            Nota: Las fotografías y el diseño original pertenecen a sus
            respectivos autores; esta página es una recreación con fines de
            portafolio.
          </p>
        </div>
      );
    },
  },
  {
    id: "brightpath",
    category: "Sitio web educativo",
    title: "BrightPath",
    src: "/assets/projects-screenshots/brightpath/pagina-completa-es.jpg",
    englishSrc: "/assets/projects-screenshots/brightpath/pagina-completa-en.jpg",
    screenshots: ["pagina-completa-es.jpg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
      ],
      backend: [],
    },
    live: "https://anthony-benmar.github.io/BrightPath/",
    github: "https://github.com/Anthony-Benmar/BrightPath",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center font-bold">
            Una experiencia educativa centrada en cada estudiante.
          </TypographyP>
          <TypographyP className="font-mono ">
            BrightPath presenta una propuesta de tutorías personalizadas a
            través de un sitio educativo de cinco páginas. Combina una identidad
            visual cercana con información sobre programas, mentores, planes y
            modalidades de aprendizaje presencial y en línea.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Identidad y experiencia visual</TypographyH3>
          <p className="font-mono mb-2">
            La portada utiliza fotografías, tarjetas de colores, tipografía
            destacada y llamadas a la acción para guiar el recorrido. Las
            secciones presentan el proceso de aprendizaje, niveles de estudio,
            testimonios, planes y preguntas frecuentes en una interfaz
            adaptable a distintos tamaños de pantalla.
          </p>
          <BrightPathSlides />

          <TypographyH3 className="my-4 mt-8">Programas y mentores</TypographyH3>
          <p className="font-mono mb-2">
            La página de programas organiza las áreas de matemáticas, ciencias,
            inglés y programación, mientras que la sección de mentores presenta
            perfiles por especialidad. El contenido explica las opciones
            individuales y grupales, los niveles de aprendizaje y tres planes
            con sus características y precios.
          </p>

          <TypographyH3 className="my-4 mt-8">Navegación e interactividad</TypographyH3>
          <p className="font-mono mb-2">
            Incluye navegación móvil, selector de idioma español/inglés, temas
            claro y oscuro, animaciones de aparición y un carrusel de reseñas.
            Las preferencias se guardan en el navegador y las animaciones
            respetan la configuración de movimiento reducido.
          </p>

          <TypographyH3 className="my-4 mt-8">Contacto y funcionamiento</TypographyH3>
          <p className="font-mono mb-2">
            El formulario de contacto valida los campos y muestra una respuesta
            local de demostración; no envía ni almacena solicitudes. El
            formulario de suscripción también es una demostración y no registra
            suscriptores. Las cifras, planes y testimonios se presentan como
            contenido del sitio, no como funcionalidades de gestión.
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologías y publicación</TypographyH3>
          <p className="font-mono mb-2">
            Desarrollado con <strong>HTML5, CSS3 y JavaScript</strong>, con
            traducciones y comportamiento interactivo implementados en el
            navegador. El sitio está publicado en <strong>GitHub Pages</strong> y
            no se identificó un backend propio en el repositorio.
          </p>
        </div>
      );
    },
  },
  {
    id: "pizzaamici",
    category: "Sitio web gastronómico",
    title: "Pizza Amici",
    src: "/assets/projects-screenshots/pizzaamici/pagina-completa.jpg",
    screenshots: ["pagina-completa.jpg"],
    live: "https://anthony-benmar.github.io/page-pizza/",
    github: "https://github.com/Anthony-Benmar/page-pizza",
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.gsap,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center font-bold">
            Una experiencia gastronómica para llevar el sabor italiano a cada evento.
          </TypographyP>
          <TypographyP className="font-mono ">
            Recreación visual de <strong>Pizza Amici</strong>, una página
            promocional de food trucks de pizza y pasta para eventos. La portada
            combina fotografías, ilustraciones y secciones editoriales para
            presentar la marca y su propuesta de catering.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Identidad y experiencia visual</TypographyH3>
          <p className="font-mono mb-2">
            El diseño emplea tonos azules, fotografías de eventos, imágenes de
            platos y composiciones inspiradas en tickets y recortes. La portada
            introduce el servicio y conduce a una selección visual de vehículos,
            reseñas y propuestas gastronómicas.
          </p>
          <SlideShow images={[
            `${BASE_PATH}/pizzaamici/portada.png`,
            `${BASE_PATH}/pizzaamici/historia.png`,
            `${BASE_PATH}/pizzaamici/foodtrucks.png`,
            `${BASE_PATH}/pizzaamici/menu.png`,
          ]} />

          <TypographyH3 className="my-4 mt-8">Food trucks y contenido</TypographyH3>
          <p className="font-mono mb-2">
            La página presenta seis food trucks con fotografías, dimensiones y
            capacidades indicadas en sus tarjetas. También incluye la historia
            de la marca, el proceso de servicio en eventos, opiniones de
            clientes y apartados dedicados a pizza y pasta.
          </p>

          <TypographyH3 className="my-4 mt-8">Navegación y alcance</TypographyH3>
          <p className="font-mono mb-2">
            La portada incluye navegación adaptable, accesos a secciones y
            componentes visuales interactivos. Las seis páginas secundarias
            enlazadas son espacios reservados; no constituyen todavía páginas de
            contenido completo ni un sistema de reservas.
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologías y publicación</TypographyH3>
          <p className="font-mono mb-2">
            El proyecto utiliza <strong>HTML, CSS y JavaScript</strong>, con
            recursos y scripts externos de Webflow y bibliotecas como{" "}
            <strong>GSAP, ScrollTrigger y Swiper</strong>. Está publicado en{" "}
            <strong>GitHub Pages</strong> como sitio estático, sin backend propio
            identificado en el repositorio.
          </p>
          <p className="font-mono mt-6 italic">
            Nota: La marca, fotografías y diseño original pertenecen a sus
            respectivos autores; esta página es una recreación con fines de
            portafolio.
          </p>
        </div>
      );
    },
  },
  {
    id: "cds",
    category: "Portafolio interactivo",
    title: "Arc — CDs",
    src: "/assets/projects-screenshots/cds/vistas.jpg",
    screenshots: ["carrusel.png", "detalle.png", "perfil.png", "noticias.png"],
    live: "https://anthony-benmar.github.io/CDs/",
    github: "https://github.com/Anthony-Benmar/CDs",
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.three,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center font-bold">
            Una experiencia de portafolio que combina diseño digital y nostalgia VHS.
          </TypographyP>
          <TypographyP className="font-mono">
            Recreación visual inspirada en <strong>Arc</strong>, presentada como
            una pantalla de televisión retro. El proyecto transforma la
            exploración de trabajos en un recorrido interactivo con cintas,
            efectos CRT y una estética editorial oscura.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Identidad y experiencia visual</TypographyH3>
          <p className="font-mono mb-2">
            La interfaz reúne líneas de exploración, grano, reflejos de cristal
            y transiciones que evocan un televisor. Las portadas se presentan
            como cintas VHS en perspectiva, acompañadas por tipografía expresiva,
            un contador de visita y un reloj con horario de Sudáfrica.
          </p>
          <SlideShow images={[
            `${BASE_PATH}/cds/carrusel.png`,
            `${BASE_PATH}/cds/detalle.png`,
            `${BASE_PATH}/cds/perfil.png`,
            `${BASE_PATH}/cds/noticias.png`,
          ]} />

          <TypographyH3 className="my-4 mt-8">Carrusel y proyectos</TypographyH3>
          <p className="font-mono mb-2">
            El carrusel presenta siete trabajos con portada, año, disciplina y
            descripción. Se puede explorar arrastrando, usando la rueda del
            ratón o las flechas del teclado. Al seleccionar una cinta se abre
            un detalle con imagen y enlace externo al caso correspondiente.
          </p>

          <TypographyH3 className="my-4 mt-8">Perfil y News Watch</TypographyH3>
          <p className="font-mono mb-2">
            La sección Profile muestra una presentación editorial de servicios,
            colaboraciones e historial. News Watch combina titulares en
            movimiento con una composición orbital interactiva. La navegación
            entre pantallas incorpora una transición inspirada en el cambio de
            canal de un televisor.
          </p>

          <TypographyH3 className="my-4 mt-8">Interactividad y accesibilidad</TypographyH3>
          <p className="font-mono mb-2">
            Incluye modo blanco y negro, controles de teclado, cierre del detalle
            con Escape y soporte para movimiento reducido. La preferencia de
            color se guarda en el navegador; la cinta seleccionada y el tiempo
            de visita se conservan durante la sesión. La vista previa de la
            tarjeta reúne varias pantallas: el sitio original se navega
            horizontalmente y por secciones, no como una página vertical.
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologías y publicación</TypographyH3>
          <p className="font-mono mb-2">
            Construido con <strong>HTML, CSS y JavaScript</strong>. Utiliza
            transformaciones CSS 3D para las cintas, canvas para las líneas de
            pantalla y <strong>Three.js</strong> para la visualización de News
            Watch, con una alternativa visual en CSS. Publicado en{" "}
            <strong>GitHub Pages</strong> como sitio estático, sin backend propio
            identificado en el repositorio.
          </p>
          <p className="font-mono mt-6 italic">
            Nota: La identidad, los trabajos, las imágenes y los textos
            presentados pertenecen a sus respectivos autores. Esta página es
            una recreación con fines de portafolio.
          </p>
        </div>
      );
    },
  },
  {
    id: "fitcoach",
    category: "Sitio web de entrenamiento",
    title: "FitCoach — Impulso",
    src: "/assets/projects-screenshots/fitcoach/pagina-completa-es.jpg",
    englishSrc: "/assets/projects-screenshots/fitcoach/pagina-completa-en.jpg",
    screenshots: ["pagina-completa-es.jpg"],
    live: "https://anthony-benmar.github.io/FitCoach/",
    github: "https://github.com/Anthony-Benmar/FitCoach",
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.lenis,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center font-bold">
            Una experiencia de bienestar para avanzar a tu propio ritmo.
          </TypographyP>
          <TypographyP className="font-mono">
            <strong>Impulso</strong> es una demostración de sitio web para
            entrenamiento personal. Presenta servicios, planes y contenido
            educativo mediante una interfaz visual centrada en el movimiento,
            el acompañamiento y los hábitos sostenibles.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Identidad y experiencia visual</TypographyH3>
          <p className="font-mono mb-2">
            La portada combina fotografía de entrenamiento, tonos verde oscuro
            y acentos lima con titulares destacados y llamadas a la acción.
            Tarjetas, imágenes y bloques editoriales organizan el recorrido
            desde la propuesta inicial hasta los planes, la galería y las
            preguntas frecuentes. El diseño se adapta a distintas pantallas y
            ofrece temas claro y oscuro.
          </p>
          <FitCoachSlides />

          <TypographyH3 className="my-4 mt-8">Servicios y planes</TypographyH3>
          <p className="font-mono mb-2">
            El catálogo reúne cuatro propuestas: entrenamiento personal,
            orientación nutricional, entrenamiento online y en grupo. Cada
            servicio tiene una página de detalle. La sección de planes
            presenta una consulta inicial, acompañamiento personal y una
            alternativa online como ejemplos informativos.
          </p>

          <TypographyH3 className="my-4 mt-8">Contenido y navegación</TypographyH3>
          <p className="font-mono mb-2">
            Además de Inicio, Sobre mí, Clases, Planes y Contacto, incluye un
            blog con tres artículos sobre rutinas, fuerza y descanso. Una
            galería horizontal permite explorar imágenes mediante arrastre o
            flechas, y los desplegables de preguntas frecuentes amplían la
            información. Las imágenes de transformación son ilustrativas y el
            espacio de testimonios está pendiente de contenido autorizado.
          </p>

          <TypographyH3 className="my-4 mt-8">Idiomas y accesibilidad</TypographyH3>
          <p className="font-mono mb-2">
            El sitio incorpora versiones en español e inglés, menú adaptable,
            enlace para saltar al contenido y preferencias de idioma y tema
            guardadas en el navegador. También respeta la configuración de
            movimiento reducido y utiliza navegación por teclado en sus
            controles.
          </p>

          <TypographyH3 className="my-4 mt-8">Alcance de la demostración</TypographyH3>
          <p className="font-mono mb-2">
            Los servicios y planes son ejemplos; la página de contacto aún no
            dispone de un formulario conectado ni de datos reales configurados.
            El espacio de privacidad es provisional y el perfil está preparado
            para añadir la experiencia y certificaciones de un profesional.
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologías y publicación</TypographyH3>
          <p className="font-mono mb-2">
            Desarrollado con <strong>HTML, CSS y JavaScript</strong>, con
            navegación por rutas hash y <strong>Lenis</strong> para el
            desplazamiento suave. Publicado como sitio estático en{" "}
            <strong>GitHub Pages</strong>, sin backend propio identificado en
            el repositorio.
          </p>
        </div>
      );
    },
  },
];
export default projects;
