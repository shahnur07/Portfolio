import React from 'react';
import { ArrowRight, ChevronDown, Mail, Sparkles } from 'lucide-react';
import myImage from '../assets/myimage.JPG';

const TECH_STACK = [
  // Frontend
  { name: 'React', dot: 'bg-cyan-400' },
  { name: 'JavaScript', dot: 'bg-cyan-400' },
  { name: 'TypeScript', dot: 'bg-cyan-400' },
  { name: 'Tailwind CSS', dot: 'bg-cyan-400' },
  // Backend & Databases
  { name: 'Node.js', dot: 'bg-emerald-400' },
  { name: 'Express.js', dot: 'bg-emerald-400' },
  { name: 'REST APIs', dot: 'bg-emerald-400' },
  { name: 'MongoDB', dot: 'bg-emerald-400' },
  { name: 'PostgreSQL', dot: 'bg-emerald-400' },
  // Systems & Tooling
  { name: 'Shell / Bash', dot: 'bg-indigo-400' },
  { name: 'Linux', dot: 'bg-indigo-400' },
  { name: 'Git & GitHub', dot: 'bg-indigo-400' },
  { name: 'Docker', dot: 'bg-indigo-400' },
];

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/shahnur07',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shahnur-islam-143b2b344',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    name: 'Codeforces',
    href: 'https://codeforces.com/profile/shahnurislam07',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="2" y="10" width="4.5" height="10" rx="1.2" />
        <rect x="9.75" y="4" width="4.5" height="16" rx="1.2" />
        <rect x="17.5" y="13" width="4.5" height="7" rx="1.2" />
      </svg>
    ),
  },
];

export function Hero() {
  const scrollToSection = (e, id, keyword) => {
    e.preventDefault();

    let target = document.getElementById(id);

    if (!target && keyword) {
      target = document.querySelector(`[id*="${keyword}" i]`);
    }

    if (!target && keyword) {
      const sections = Array.from(document.querySelectorAll('section'));
      target = sections.find((sec) => {
        const heading = sec.querySelector('h1, h2, h3');
        return heading?.textContent?.toLowerCase().includes(keyword.toLowerCase());
      });
    }

    if (!target) return;

    const header = document.querySelector('.site-header, header, nav');
    const offset = header ? header.offsetHeight + 16 : 92;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);

    window.scrollTo({ top, behavior: 'smooth' });
    if (target.id) {
      window.history.replaceState(null, '', `#${target.id}`);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden px-6 py-24 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-12">
        {/* Left: Text Content */}
        <div className="order-2 space-y-6 text-center lg:order-1 lg:col-span-7 lg:text-left">
          {/* Live Availability Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for projects &amp; opportunities
          </div>

          {/* Headline + Role */}
          <div className="space-y-3">
            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Shahnur
              </span>
            </h1>
            <p className="text-lg font-medium text-zinc-200 sm:text-xl">
              Full-Stack Web Developer
            </p>
          </div>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:mx-0">
            I design and build fast, responsive web applications, scalable
            backend APIs, and automated workflows with clean interfaces and
            thoughtful user experiences.
          </p>

          {/* Skills & Tech Stack */}
          <div className="space-y-2.5">
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Skills &amp; Tech Stack
            </p>
            <ul
              aria-label="Skills and technologies"
              className="flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            >
              {TECH_STACK.map(({ name, dot }) => (
                <li
                  key={name}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-sm transition hover:border-indigo-400/35 hover:bg-white/[0.07] hover:text-white"
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2 lg:justify-start">
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects', 'project')}
              className="btn-primary group"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact', 'contact')}
              className="btn-secondary"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-3 pt-1 lg:justify-start">
            <span className="text-xs uppercase tracking-wider text-zinc-500">Find me on</span>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Studio Portrait Frame */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
          <div className="group relative w-64 sm:w-72 lg:w-80">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[2.25rem] bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-55"
            />

            <div className="relative rounded-[2rem] bg-gradient-to-b from-white/25 via-white/10 to-transparent p-[1.5px] shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(2rem-1.5px)] bg-zinc-900">
                <img
                  src={myImage}
                  alt="Portrait of Shahnur"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent" />

                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/15 bg-zinc-950/75 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-xs font-semibold text-white">Shahnur</p>
                    <p className="text-[11px] text-zinc-400">Building modern web apps</p>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl">
                    
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#projects"
        onClick={(e) => scrollToSection(e, 'projects', 'project')}
        aria-label="Scroll to projects"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-1.5 text-xs text-zinc-500 transition hover:text-zinc-300 lg:inline-flex"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}

export default Hero;