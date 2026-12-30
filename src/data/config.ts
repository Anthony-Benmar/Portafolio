const config = {
  title: "Portafolio personal | Full Stack Developer",
  description: {
    long: "Naresh Khatri, Full Stack Developer. Sus proyectos incluyen StoreKit, unottr, Coding Ducks, Gumbalup, PeakPosts y Kanbi.",
    short:
      "Descubre el portafolio de Naresh, Full Stack Developer que crea experiencias web interactivas y proyectos innovadores.",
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
  email: "anthonybenmar_2708@gmail.com",
  site: "https://nareshkhatri.dev",

  // for github stars button
  githubUsername: "naresh-khatri",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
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
