const config = {
  title: "Portafolio personal | Full Stack Developer",
  description: {
    long: "Portafolio de Anthony Benmar, Full Stack Developer. Explora sus proyectos y experiencias de desarrollo web.",
    short:
      "Descubre el portafolio de Anthony Benmar, Full Stack Developer y creador de experiencias web interactivas.",
  },
  keywords: [
    "Anthony",
    "portafolio",
    "full stack developer",
    "tecnólogo creativo",
    "desarrollo web",
    "animaciones 3D",
    "sitios web interactivos",
    "StoreKit",
    "unottr",
    "Coding Ducks",
    "Gumbalup",
    "PeakPosts",
    "Kanbi",
    "diseño web",
    "GSAP",
    "React",
    "Next.js",
    "Framer Motion",
  ],
  author: "Anthony Benmar",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Full Stack Developer",
  email: "anthonybenmar_2708@outlook.com",
  site: "https://anthony-benmar.vercel.app",

  // for github stars button
  githubUsername: "naresh-khatri",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-anthony.png";
  },
  portfoliosHere: "https://portfolios.here/naresh-khatri",
  social: {
    twitter: "https://x.com/AnthonyBenmar",
    linkedin: "https://www.linkedin.com/in/anthony-benmar-inquiltupa-morales/",
    instagram: "https://www.instagram.com/anthonyb0822?knvt=cGcwM3pmYXE4ZHM5",
    facebook: "https://www.facebook.com/anthony.benmar.inquiltupa.morales?locale=es_LA",
    github: "https://github.com/Anthony-Benmar",
  },
};
export { config };
