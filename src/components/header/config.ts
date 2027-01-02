import { Link } from "@/types";

const links: Link[] = [
  {
    title: 'Inicio',
    href: '/',
    thumbnail: '/assets/nav-link-previews/landing-current.png'
  },
  {
    title: 'Sobre mí',
    href: '/#about',
    thumbnail: '/assets/nav-link-previews/landing-current.png'
  },
  {
    title: 'Tech Stack',
    href: '/#skills',
    thumbnail: '/assets/nav-link-previews/skills-current.png'
  },
  {
    title: 'Proyectos',
    href: '/#projects',
    thumbnail: '/assets/nav-link-previews/projects-current.png'
  },
  // {
  //   title: 'Skills',
  //   href: '/skills',
  //   thumbnail: '/assets/nav-link-previews/skills.png'
  // },
  // {
  //   title: 'Testimonials',
  //   href: '/testimonials',
  //   thumbnail: '/assets/nav-link-previews/testimonials.png'
  // },
  {
    title: 'Blog',
    href: '/blogs',
    thumbnail: '/assets/nav-link-previews/blog-current.png',
  },
  {
    title: 'Contacto',
    href: '/#contact',
    thumbnail: '/assets/nav-link-previews/contact-current.png'
  }
];

export { links };
