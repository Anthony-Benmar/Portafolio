"use client";

import React from "react";
import { cn } from "@/lib/utils";
import SmoothScroll from "@/components/smooth-scroll";
import AnimatedBackground from "@/components/animated-background";
import SectionWrapper from "@/components/ui/section-wrapper";
import { config } from "@/data/config";
import { ArrowRight, Target, Lightbulb, Code2, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BlurIn, BoxReveal } from "@/components/reveal-animations";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";

export default function AboutPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main className={cn("bg-slate-100 dark:bg-transparent canvas-overlay-mode")}>
        {/* Hero Section */}
        <SectionWrapper id="about-hero" className={cn("relative w-full min-h-screen flex items-center")}>
          <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <BlurIn delay={0.2}>
                <p className="text-sm md:text-base font-medium text-slate-500 dark:text-zinc-400 mb-4">
                  Conoce más sobre
                </p>
              </BlurIn>

              <BlurIn delay={0.4}>
                <h1
                  className={cn(
                    "text-5xl md:text-6xl lg:text-7xl font-bold mb-6",
                    "text-transparent bg-clip-text bg-gradient-to-r",
                    "from-slate-800 to-slate-600 dark:from-zinc-100 dark:to-zinc-400"
                  )}
                >
                  Sobre mí
                </h1>
              </BlurIn>

              <BlurIn delay={0.6}>
                <p className="text-lg md:text-xl text-slate-700 dark:text-zinc-300 leading-relaxed mb-8 max-w-2xl">
                  Soy un Full Stack Developer apasionado por crear experiencias web interactivas y soluciones digitales innovadoras. Con experiencia en tecnologías modernas, busco transformar ideas en productos de calidad.
                </p>
              </BlurIn>

              <BoxReveal delay={0.8} width="100%">
                <div className="flex flex-wrap gap-3 mb-8">
                  <Link href={config.social.linkedin} target="_blank">
                    <Button className="flex items-center gap-2">
                      <SiLinkedin size={20} />
                      LinkedIn
                    </Button>
                  </Link>
                  <Link href={config.social.github} target="_blank">
                    <Button variant="outline" className="flex items-center gap-2">
                      <SiGithub size={20} />
                      GitHub
                    </Button>
                  </Link>
                  <Link href={config.social.twitter} target="_blank">
                    <Button variant="outline" className="flex items-center gap-2">
                      <SiX size={20} />
                      Twitter
                    </Button>
                  </Link>
                </div>
              </BoxReveal>
            </div>
          </div>
        </SectionWrapper>

        {/* Who Am I Section */}
        <SectionWrapper className="relative w-full py-20 md:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
            <BlurIn delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-800 dark:text-zinc-100">
                ¿Quién soy?
              </h2>
            </BlurIn>

            <BlurIn delay={0.4}>
              <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed mb-6 max-w-3xl">
                Soy {config.author}, un desarrollador full stack con pasión por la programación y el diseño web. Me especializo en crear aplicaciones web modernas, escalables y visualmente atractivas utilizando tecnologías como React, Next.js y TypeScript.
              </p>
            </BlurIn>

            <BlurIn delay={0.6}>
              <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed mb-6 max-w-3xl">
                Mi enfoque se centra en combinar diseño creativo con código limpio y eficiente. Disfruto trabajando en proyectos desafiantes que me permitan aprender nuevas tecnologías y mejorar mis habilidades constantemente.
              </p>
            </BlurIn>
          </div>
        </SectionWrapper>

        {/* Values Section */}
        <SectionWrapper className="relative w-full py-20 md:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
            <BlurIn delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-slate-800 dark:text-zinc-100">
                Mis valores
              </h2>
            </BlurIn>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Value 1 */}
              <BoxReveal delay={0.3} width="100%">
                <div className="p-6 rounded-lg bg-white/50 dark:bg-white/5 backdrop-blur border border-slate-200 dark:border-zinc-700 hover:border-slate-300 dark:hover:border-zinc-600 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                      <Code2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-zinc-100">
                      Código de Calidad
                    </h3>
                  </div>
                  <p className="text-slate-600 dark:text-zinc-400">
                    Escribo código limpio, mantenible y bien documentado. La calidad y la legibilidad son fundamentales en cada proyecto.
                  </p>
                </div>
              </BoxReveal>

              {/* Value 2 */}
              <BoxReveal delay={0.5} width="100%">
                <div className="p-6 rounded-lg bg-white/50 dark:bg-white/5 backdrop-blur border border-slate-200 dark:border-zinc-700 hover:border-slate-300 dark:hover:border-zinc-600 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                      <Lightbulb className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-zinc-100">
                      Innovación
                    </h3>
                  </div>
                  <p className="text-slate-600 dark:text-zinc-400">
                    Siempre busco nuevas formas de resolver problemas y explorar tecnologías emergentes que mejoren la experiencia del usuario.
                  </p>
                </div>
              </BoxReveal>

              {/* Value 3 */}
              <BoxReveal delay={0.7} width="100%">
                <div className="p-6 rounded-lg bg-white/50 dark:bg-white/5 backdrop-blur border border-slate-200 dark:border-zinc-700 hover:border-slate-300 dark:hover:border-zinc-600 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                      <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-zinc-100">
                      Enfoque en Resultados
                    </h3>
                  </div>
                  <p className="text-slate-600 dark:text-zinc-400">
                    Me enfoco en entregar soluciones que cumplan y superen las expectativas, con atención a los detalles y la experiencia del usuario.
                  </p>
                </div>
              </BoxReveal>

              {/* Value 4 */}
              <BoxReveal delay={0.9} width="100%">
                <div className="p-6 rounded-lg bg-white/50 dark:bg-white/5 backdrop-blur border border-slate-200 dark:border-zinc-700 hover:border-slate-300 dark:hover:border-zinc-600 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                      <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-zinc-100">
                      Aprendizaje Continuo
                    </h3>
                  </div>
                  <p className="text-slate-600 dark:text-zinc-400">
                    La tecnología evoluciona constantemente. Me comprometo a mantenerme actualizado con las últimas tendencias y mejores prácticas.
                  </p>
                </div>
              </BoxReveal>
            </div>
          </div>
        </SectionWrapper>

        {/* Journey Section */}
        <SectionWrapper className="relative w-full py-20 md:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
            <BlurIn delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-800 dark:text-zinc-100">
                Mi Camino
              </h2>
            </BlurIn>

            <BlurIn delay={0.4}>
              <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-3xl">
                Mi carrera en desarrollo web comenzó con la curiosidad sobre cómo funcionaban las cosas en internet. A través de aprendizaje autodidacta y proyectos personales, he desarrollado sólidas habilidades en:
              </p>
            </BlurIn>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Frontend",
                  items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
                },
                {
                  title: "Backend",
                  items: ["Node.js", "Express", "APIs REST", "Bases de Datos", "Autenticación"],
                },
                {
                  title: "Herramientas",
                  items: ["Git & GitHub", "Vercel", "Docker", "VS Code", "Figma"],
                },
              ].map((category, idx) => (
                <BoxReveal key={idx} delay={0.5 + idx * 0.2} width="100%">
                  <div className="p-6 rounded-lg bg-white/50 dark:bg-white/5 backdrop-blur border border-slate-200 dark:border-zinc-700">
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-zinc-100 mb-4">
                      {category.title}
                    </h3>
                    <ul className="space-y-2">
                      {category.items.map((item, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="flex items-center gap-2 text-slate-600 dark:text-zinc-400"
                        >
                          <ArrowRight className="w-4 h-4 text-blue-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </BoxReveal>
              ))}
            </div>
          </div>
        </SectionWrapper>

        {/* CTA Section */}
        <SectionWrapper className="relative w-full py-20 md:py-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 text-center">
            <BlurIn delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-800 dark:text-zinc-100">
                Trabajemos juntos
              </h2>
            </BlurIn>

            <BlurIn delay={0.4}>
              <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-2xl mx-auto">
                Si tienes un proyecto en mente o quieres conocer más sobre mi trabajo, me encantaría escucharte. Contáctame a través de cualquiera de mis canales.
              </p>
            </BlurIn>

            <BoxReveal delay={0.6} width="100%">
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/#contact">
                  <Button className="flex items-center gap-2">
                    Contáctame
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline">
                    Ver Portafolio
                  </Button>
                </Link>
              </div>
            </BoxReveal>
          </div>
        </SectionWrapper>
      </main>
    </SmoothScroll>
  );
}
