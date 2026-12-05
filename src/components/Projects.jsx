import React from 'react';
import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';

const GITHUB_PROFILE_URL = 'https://github.com/shahnur07';

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function Projects({ projects = [] }) {
  const safeProjects = Array.isArray(projects) ? projects : [];

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
              <FolderGit2 className="h-3.5 w-3.5" />
              Selected Work
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              A collection of web applications, APIs, and tools I&apos;ve designed and built.
            </p>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur-sm transition hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
            All Repositories
            <ArrowUpRight className="h-4 w-4 text-zinc-400" />
          </a>
        </div>

        {/* Projects Grid */}
        {safeProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {safeProjects.map((project, index) => {
              const title = project.title || project.name || `Project ${index + 1}`;
              const description = project.description || project.summary || '';
              const tags =
                project.tags ||
                project.tech ||
                project.technologies ||
                project.stack ||
                [];
              const githubUrl =
                project.github ||
                project.githubUrl ||
                project.repoUrl ||
                project.codeUrl ||
                project.repo;
              const liveUrl =
                project.live ||
                project.liveUrl ||
                project.demoUrl ||
                project.demo ||
                project.url;
              const image = project.image || project.thumbnail || project.cover;
              const badge =
                project.category || (project.featured ? 'Featured' : null);

              return (
                <article
                  key={project.id ?? `${title}-${index}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/60 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-indigo-400/35 hover:shadow-[0_20px_50px_-20px_rgba(99,102,241,0.35)]"
                >
                  {/* Optional Preview Image */}
                  {image ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-zinc-900">
                      <img
                        src={image}
                        alt={`${title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
                      {badge && (
                        <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-zinc-950/75 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300 backdrop-blur-md">
                          {badge}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between border-b border-white/5 px-6 pt-6 pb-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                        <FolderGit2 className="h-5 w-5" />
                      </span>
                      {badge && (
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                          {badge}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-white transition group-hover:text-indigo-300">
                      {title}
                    </h3>

                    {description && (
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
                        {description}
                      </p>
                    )}

                    {/* Tech Stack Badges */}
                    {Array.isArray(tags) && tags.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Links Footer */}
                    <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                      {githubUrl && githubUrl !== '#' ? (
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition hover:text-white"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          Source Code
                        </a>
                      ) : (
                        <a
                          href={GITHUB_PROFILE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}

                      {liveUrl && liveUrl !== '#' && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-3 py-1.5 text-xs font-medium text-indigo-200 transition hover:border-indigo-400/60 hover:bg-indigo-500/25 hover:text-white"
                        >
                          Live Demo
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center backdrop-blur-sm">
            <p className="text-sm text-zinc-400">
              Projects are on the way. In the meantime, check out my latest work on GitHub.
            </p>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-4 py-2 text-sm font-medium text-indigo-200 transition hover:bg-indigo-500/25 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              Visit github.com/shahnur07
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;