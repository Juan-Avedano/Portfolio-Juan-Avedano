import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Github, Image as ImageIcon, Layers, Mail, CheckCircle2, X } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolio";

type Project = (typeof PORTFOLIO_DATA.projects)[number];
type Shot = { file: string; caption: string; group: string; device: string };

const demoHref = (title: string) =>
  `mailto:${PORTFOLIO_DATA.profile.email}?subject=${encodeURIComponent(
    `Quiero una demo de ${title}`,
  )}&body=${encodeURIComponent("Hola Juan, me gustaría ver una demo. Mi negocio es: ")}`;

const Placeholder = ({ label, className }: { label: string; className: string }) => (
  <div
    className={`${className} flex flex-col items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800/60 text-slate-400`}
  >
    <ImageIcon className="w-7 h-7" aria-hidden="true" />
    <span className="text-xs font-medium px-2 text-center">{label} (próximamente)</span>
  </div>
);

// Galería: public/projects/<slug>/<archivo>. Si una captura no existe, placeholder prolijo.
const Gallery = ({ slug, title, shots }: { slug: string; title: string; shots: Shot[] }) => {
  const groups = Array.from(new Set(shots.map((s) => s.group)));
  const [group, setGroup] = useState(groups[0]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [zoom, setZoom] = useState<Shot | null>(null);
  const [missing, setMissing] = useState<string[]>([]);

  const isMissing = (f: string) => missing.includes(f);
  const markMissing = (f: string) => setMissing((m) => (m.includes(f) ? m : [...m, f]));

  const list = shots.filter((s) => s.group === group);
  const isMobile = list[0]?.device === "mobile";
  const src = (s: Shot) => `/projects/${slug}/${s.file}`;
  const current = list[Math.min(active, list.length - 1)];

  // Avance automático (solo vista de escritorio, con pausa al pasar el mouse)
  useEffect(() => {
    if (isMobile || paused || zoom || list.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % list.length), 5000);
    return () => clearInterval(id);
  }, [isMobile, paused, zoom, list.length]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [zoom]);

  return (
    <div className="space-y-5">
      {groups.length > 1 && (
        <div role="tablist" className="flex flex-wrap justify-center gap-2">
          {groups.map((g) => (
            <button
              key={g}
              role="tab"
              aria-selected={g === group}
              onClick={() => {
                setGroup(g);
                setActive(0);
              }}
              className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${
                g === group
                  ? "bg-enterprise-blue text-white border-enterprise-blue shadow-lg shadow-blue-500/20"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-enterprise-blue"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      {isMobile ? (
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 py-4">
          {list.map((shot) => (
            <figure key={shot.file} className="w-[42%] sm:w-44 max-w-[11rem] text-center">
              <button
                type="button"
                onClick={() => !isMissing(shot.file) && setZoom(shot)}
                aria-label={`Ampliar: ${shot.caption}`}
                className="block w-full rounded-[1.75rem] border-[6px] border-slate-800 dark:border-slate-600 bg-slate-900 overflow-hidden shadow-xl cursor-zoom-in"
              >
                {isMissing(shot.file) ? (
                  <Placeholder label={shot.caption} className="aspect-[9/19]" />
                ) : (
                  <img
                    src={src(shot)}
                    alt={`${title} — ${shot.caption}`}
                    loading="lazy"
                    onError={() => markMissing(shot.file)}
                    className="w-full aspect-[9/19] object-cover object-top"
                  />
                )}
              </button>
              <figcaption className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="space-y-4"
        >
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl bg-slate-900">
            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-200 dark:bg-slate-800">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
            </div>
            {isMissing(current.file) ? (
              <Placeholder label={current.caption} className="aspect-[19/10]" />
            ) : (
              <button
                type="button"
                onClick={() => setZoom(current)}
                aria-label={`Ampliar: ${current.caption}`}
                className="block w-full cursor-zoom-in"
              >
                <img
                  key={current.file}
                  src={src(current)}
                  alt={`${title} — ${current.caption}`}
                  onError={() => markMissing(current.file)}
                  className="w-full aspect-[19/10] object-cover object-top"
                />
              </button>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {list.map((shot, n) => (
              <button
                key={shot.file}
                type="button"
                onClick={() => setActive(n)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  shot === current
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent"
                    : "border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-enterprise-blue"
                }`}
              >
                {shot.caption}
              </button>
            ))}
          </div>
        </div>
      )}

      {zoom &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setZoom(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setZoom(null)}
              className="absolute top-4 right-4 p-3 rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
            <img
              src={src(zoom)}
              alt={`${title} — ${zoom.caption}`}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>,
          document.body,
        )}
    </div>
  );
};

const Actions = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap gap-3">
    <a
      href={demoHref(project.title)}
      className="inline-flex items-center gap-2 px-5 py-2.5 bg-enterprise-blue text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
    >
      <Mail className="w-4 h-4" aria-hidden="true" /> Pedir demo
    </a>
    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
      >
        <Github className="w-4 h-4" aria-hidden="true" /> Ver en GitHub
      </a>
    )}
  </div>
);

const Stack = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((tech) => (
      <span
        key={tech}
        className="px-3 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700"
      >
        {tech}
      </span>
    ))}
  </div>
);

const Projects = () => {
  const featured = PORTFOLIO_DATA.projects.filter((p) => p.featured);
  const others = PORTFOLIO_DATA.projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-2 tracking-tight">
            Proyectos <span className="text-enterprise-blue">Destacados</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Sistemas en uso real, pensados para resolver problemas concretos de negocio.
          </p>
        </div>
        <div className="h-1 w-24 bg-enterprise-blue hidden md:block mb-2"></div>
      </div>

      <div className="space-y-8">
        {featured.map((project) => (
          <article
            key={project.slug}
            className="group bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 p-6 md:p-8"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-enterprise-blue">
                <Layers className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-bold group-hover:text-enterprise-blue transition-colors">
                    {project.title}
                  </h3>
                  {project.status && (
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                      {project.status}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{project.subtitle}</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <div className="space-y-4">
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.description}
                </p>
                <ul className="space-y-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 shrink-0 text-enterprise-blue"
                        aria-hidden="true"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <Stack items={project.stack} />
                <Actions project={project} />
              </div>
            </div>

            <Gallery slug={project.slug} title={project.title} shots={project.shots} />
          </article>
        ))}
      </div>

      {others.length > 0 && (
        <div className="mt-16">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 border-l-4 border-enterprise-blue pl-4 mb-6">
            Otros proyectos
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {others.map((project) => (
              <article
                key={project.slug}
                className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4"
              >
                <div>
                  <h4 className="text-lg font-bold">{project.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{project.subtitle}</p>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.description}
                </p>
                <Stack items={project.stack} />
                <Actions project={project} />
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
