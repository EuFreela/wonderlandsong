import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { absoluteUrl } from '../config/site';
import {
  getProjectAlbum,
  getProjectDetailBySlug,
} from '../data/content';

/**
 * Detail page: album technical rider.
 * Route: /projects/:projectSlug/albums/:albumSlug/technical-rider
 * Shows the album cover plus header information (project, title, chapter, year, type, summary).
 */
function TechnicalRiderPage() {
  const { projectSlug = '', albumSlug = '' } = useParams<{
    projectSlug: string;
    albumSlug: string;
  }>();

  const project = getProjectDetailBySlug(projectSlug);
  const album = getProjectAlbum(projectSlug, albumSlug);
  const [holyRustOpen, setHolyRustOpen] = useState(false);

  if (!project || !album) {
    return <Navigate to="/" replace />;
  }

  const projectBase = `/projects/${projectSlug}`;
  const path = `${projectBase}/albums/${album.slug}/technical-rider`;
  const displayTitle = album.chapter
    ? `${album.chapter}: ${album.title}`
    : album.title;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicAlbum',
    name: album.title,
    description: album.summary,
    url: absoluteUrl(path),
    image: absoluteUrl(album.cover),
    datePublished: album.year,
    byArtist: {
      '@type': 'MusicGroup',
      name: project.title,
      url: absoluteUrl(projectBase),
    },
  };

  const chocolateUrl = 'https://www.cuvave.com/product?id=chocolate-plus';

  return (
    <div className="min-w-[320px] bg-[#05030a] text-[#f7f5fa]">
      <Seo
        title={`Ficha Técnica — ${displayTitle} — ${project.title}`}
        description={album.summary}
        path={path}
        image={album.cover}
        jsonLd={jsonLd}
      />

      <header className="sticky top-0 z-50 flex h-[72px] items-center justify-between border-b border-white/10 bg-black px-[4.5vw]">
        <Link
          to="/"
          className="flex flex-col gap-0.5 text-white transition hover:text-white/70"
        >
          <span className="text-base font-extrabold uppercase tracking-[0.16em]">
            Wonderland Song
          </span>
        </Link>
        <Link
          to={`${projectBase}/albums/${album.slug}`}
          className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white/70 transition hover:text-white"
        >
          ← {displayTitle}
        </Link>
      </header>

      <main>
        <section className="px-[5vw] pb-10 pt-12 sm:pt-16">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:gap-14">
            <div className="mx-auto w-full max-w-xs lg:mx-0">
              <img
                src={album.cover}
                alt={`Capa de ${displayTitle}`}
                className="aspect-square w-full object-cover shadow-2xl shadow-black/50"
                decoding="async"
              />
            </div>

            <div className="flex min-w-0 flex-col">
              <p className="mb-3 text-[0.67rem] font-bold uppercase tracking-[0.16em] text-white/45">
                Ficha técnica
              </p>
              {album.chapter ? (
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-white/55">
                  {album.chapter}
                </p>
              ) : null}
              <h1 className="m-0 text-[clamp(1.85rem,4vw,3rem)] font-medium leading-[1.08] tracking-tight text-white">
                {album.title}
              </h1>
              <p className="mb-1 text-[0.67rem] font-bold uppercase tracking-[0.14em] text-white/45">
                {project.title} · {album.type} · {album.year}
              </p>
              <p className="mt-4 max-w-2xl text-justify text-base leading-relaxed text-white/75 hyphens-auto sm:text-lg">
                {album.summary}
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-[5vw] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 text-[0.67rem] font-bold uppercase tracking-[0.16em] text-white/45">
              Configuração dos footswitches
            </p>
            <h2 className="m-0 mb-8 text-[clamp(1.5rem,3vw,2rem)] font-medium leading-tight tracking-tight text-white">
              CaseSuite — Foot Switch
            </h2>

            {/* Controlador MIDI — Chocolate M-Wave */}
            <div className="mb-10">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">
                <div className="flex flex-col items-center gap-4">
                  <a
                    href={chocolateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-full max-w-xs overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/50 transition duration-200 hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <img
                      src="/images/plus.webp"
                      alt="Chocolate M-Wave Plus"
                      className="aspect-square w-full object-contain bg-black transition duration-300 group-hover:scale-[1.02]"
                      decoding="async"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-10 text-center text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/80 opacity-0 transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      Ampliar imagem
                    </span>
                  </a>
                  <a
                    href={chocolateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white/80 transition hover:border-white/50 hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Chocolate M-Wave Plus →
                  </a>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                    <p className="mb-1 text-[0.67rem] font-bold uppercase tracking-[0.14em] text-white/45">
                      Software
                    </p>
                    <p className="text-sm text-white/70 leading-relaxed hyphens-auto">
                      Baixe o software <strong className="text-white">CaseSuite</strong> para configurar o controlador.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interface CaseSuite */}
            <div className="mb-10">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                <p className="mb-1 text-[0.67rem] font-bold uppercase tracking-[0.14em] text-white/45">
                  Interface
                </p>
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40">
                        Parâmetro
                      </th>
                      <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40 text-right">
                        Valor
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/10">
                      <td className="py-3 text-white/70">Channel</td>
                      <td className="py-3 text-white/70 text-right">1</td>
                    </tr>
                    <tr className="border-b border-white/10">
                      <td className="py-3 text-white/70">Data (CC)</td>
                      <td className="py-3 text-white/70 text-right">11</td>
                    </tr>
                    <tr className="border-b border-white/10">
                      <td className="py-3 text-white/70">Loosen Value</td>
                      <td className="py-3 text-white/70 text-right">0</td>
                    </tr>
                    <tr>
                      <td className="py-3 text-white/70">Step On Value</td>
                      <td className="py-3 text-white/70 text-right">127</td>
                    </tr>
                  </tbody>
                </table>
                <p className="mt-4 text-sm text-white/70 leading-relaxed hyphens-auto">
                  <span className="font-bold text-white/90">Pedal de expressão:</span>
                  use para controlar parâmetros contínuos (volume, wah, filtro, etc.) conectado ao controlador Chocolate M-Wave Plus via CaseSuite.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {[
                {
                  id: 'a',
                  label: 'Foot Switch A',
                  cc: 'CC 20',
                },
                {
                  id: 'b',
                  label: 'Foot Switch B',
                  cc: 'CC 21',
                },
                {
                  id: 'c',
                  label: 'Foot Switch C',
                  cc: 'CC 22',
                },
                {
                  id: 'd',
                  label: 'Foot Switch D',
                  cc: 'CC 23',
                },
              ].map((sw) => (
                <div
                  key={sw.id}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <p className="mb-2 text-[0.67rem] font-bold uppercase tracking-[0.14em] text-white/45">
                    {sw.label}
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start text-sm text-white/70">
                    <div className="w-full sm:w-1/3 border-b-0 sm:border-b-0 sm:border-r border-white/10 pr-4 sm:pr-0 sm:pl-0 last:sm:border-r-0 last:pr-0">
                      <span className="block mb-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40">
                        Mode
                      </span>
                      <span className="text-white leading-tight">
                        Single step (switch between two Banks)
                      </span>
                    </div>
                    <div className="w-full sm:w-1/3 border-b-0 sm:border-b-0 sm:border-r border-white/10 pr-4 sm:pr-0 sm:pl-0 last:sm:border-r-0 last:pr-0">
                      <span className="block mb-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40">
                        A Bank
                      </span>
                      <span className="text-white leading-tight">
                        {sw.cc} → 127 <span className="text-white/60">(LIGA)</span>
                      </span>
                    </div>
                    <div className="w-full sm:w-1/3 border-t-0 sm:border-t-0 border-b-0 sm:border-b-0 border-white/10 pl-4 sm:pl-0">
                      <span className="block mb-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40">
                        B Bank
                      </span>
                      <span className="text-white leading-tight">
                        {sw.cc} → 0 <span className="text-white/60">(DESLIGA)</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-[5vw] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 text-[0.67rem] font-bold uppercase tracking-[0.16em] text-white/45">
              Setlist
            </p>
            <h2 className="m-0 mb-8 text-[clamp(1.5rem,3vw,2rem)] font-medium leading-tight tracking-tight text-white">
              LineUp
            </h2>
            <div
              className="rounded-xl border border-white/10 bg-white/[0.03] cursor-pointer transition duration-200 hover:border-white/25"
              onClick={() => setHolyRustOpen((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setHolyRustOpen((prev) => !prev);
                }
              }}
            >
              <div className="flex items-baseline gap-4 px-6 py-4 border-b border-white/10 w-full">
                <span className="w-7 shrink-0 text-right text-[0.7rem] font-bold tabular-nums tracking-wider text-white/30">
                  01
                </span>
                <div className="min-w-0 flex-1">
                  <p className="m-0 text-[0.95rem] font-medium text-white/90">
                    Plastic Grace (Holy Rust)
                  </p>
                </div>
                <span className="shrink-0 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40 transition duration-200">
                  {holyRustOpen ? 'fechar' : 'abrir'}
                </span>
              </div>

              {holyRustOpen && (
                <div className="px-6 pt-6 pb-8">
                  <div className="flex justify-center mb-6">
                    <img
                      src="/images/sound/holy_rust.webp"
                      alt="Holy Rust — Plastic Grace"
                      className="w-full h-auto object-contain"
                      decoding="async"
                    />
                  </div>

                  <div className="space-y-6">
                    {/* OverScream — Overdrive Pro */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[0.67rem] font-bold uppercase tracking-[0.14em] text-white/45">
                            1.
                          </span>
                          <h3 className="text-[clamp(1.15rem,2vw,1.25rem)] font-medium text-white">
                            OverScream — Overdrive Pro
                          </h3>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed">
                          <span className="font-bold text-white/90">Timbre principal.</span>
                          Função: dar ataque e empurrar o Brit 8000.
                        </p>
                        <table className="w-full text-left text-sm border-collapse">
                          <thead>
                            <tr className="border-b border-white/10">
                              <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40">
                                Controle
                              </th>
                              <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40 text-right">
                                Valor
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">Overdrive</td>
                              <td className="py-3 text-white/70 text-right">9 horas</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">Tone</td>
                              <td className="py-3 text-white/70 text-right">11 horas</td>
                            </tr>
                            <tr>
                              <td className="py-3 text-white/70">Level</td>
                              <td className="py-3 text-white/70 text-right">3 horas</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* BigPig — Fuzz */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[0.67rem] font-bold uppercase tracking-[0.14em] text-white/45">
                            2.
                          </span>
                          <h3 className="text-[clamp(1.15rem,2vw,1.25rem)] font-medium text-white">
                            BigPig — Fuzz
                          </h3>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed">
                          <span className="font-bold text-white/90">Timbre alternativo.</span>
                          Criar distorção mais suja e encorpada.
                        </p>
                        <table className="w-full text-left text-sm border-collapse">
                          <thead>
                            <tr className="border-b border-white/10">
                              <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40">
                                Controle
                              </th>
                              <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40 text-right">
                                Valor
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">Volume</td>
                              <td className="py-3 text-white/70 text-right">12 horas</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">Tone</td>
                              <td className="py-3 text-white/70 text-right">10 horas</td>
                            </tr>
                            <tr>
                              <td className="py-3 text-white/70">Sustain</td>
                              <td className="py-3 text-white/70 text-right">9 horas</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Small Phaser */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[0.67rem] font-bold uppercase tracking-[0.14em] text-white/45">
                            3.
                          </span>
                          <h3 className="text-[clamp(1.15rem,2vw,1.25rem)] font-medium text-white">
                            Small Phaser
                          </h3>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed">
                          <span className="font-bold text-white/90">Função:</span>
                          movimento e textura psicodélica.
                        </p>
                        <p className="text-sm text-amber-300/90 leading-relaxed">
                          Deixe o Phaser{' '}
                          <span className="font-bold">desligado</span> nas bases principais.{' '}
                          <span className="font-bold">Ligue</span> na ponte antes do último refrão.
                        </p>
                        <table className="w-full text-left text-sm border-collapse">
                          <thead>
                            <tr className="border-b border-white/10">
                              <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40">
                                Controle
                              </th>
                              <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40 text-right">
                                Valor
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">Rate</td>
                              <td className="py-3 text-white/70 text-right">12 horas</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">Color</td>
                              <td className="py-3 text-white/70 text-right">Posição inicial</td>
                            </tr>
                            <tr>
                              <td className="py-3 text-white/70">Sync</td>
                              <td className="py-3 text-white/70 text-right">Desligado</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Amplificador — Brit 8000 */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-baseline gap-2">
                        <h3 className="text-[clamp(1.15rem,2vw,1.25rem)] font-medium text-white">
                          Amplificador — Brit 8000
                        </h3>
                      </div>
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40">
                              Controle
                            </th>
                            <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40 text-right">
                              Valor
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-white/10">
                            <td className="py-3 text-white/70">Presence</td>
                            <td className="py-3 text-white/70 text-right">5</td>
                          </tr>
                          <tr className="border-b border-white/10">
                            <td className="py-3 text-white/70">Bass</td>
                            <td className="py-3 text-white/70 text-right">6</td>
                          </tr>
                          <tr className="border-b border-white/10">
                            <td className="py-3 text-white/70">Middle</td>
                            <td className="py-3 text-white/70 text-right">8</td>
                          </tr>
                          <tr className="border-b border-white/10">
                            <td className="py-3 text-white/70">Treble</td>
                            <td className="py-3 text-white/70 text-right">5</td>
                          </tr>
                          <tr className="border-b border-white/10">
                            <td className="py-3 text-white/70">Master Volume</td>
                            <td className="py-3 text-white/70 text-right">5</td>
                          </tr>
                          <tr>
                            <td className="py-3 text-white/70">Pre Amp Volume</td>
                            <td className="py-3 text-white/70 text-right">7</td>
                          </tr>
                        </tbody>
                      </table>
                      <p className="mt-4 text-sm text-white/70 leading-relaxed">
                        <span className="font-bold text-white/90">LO Sensitivity:</span>
                        desligado inicialmente.
                      </p>
                    </div>
                  </div>

                  {/* Equalizador — GR-EQ */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                    <div className="flex flex-col gap-4">
                      <h3 className="text-[clamp(1.15rem,2vw,1.25rem)] font-medium text-white">
                        Equalizador — GR-EQ
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm border-collapse">
                          <thead>
                            <tr className="border-b border-white/10">
                              <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40">
                                Frequência
                              </th>
                              <th className="pb-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/40 text-right">
                                Valor
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">31 Hz</td>
                              <td className="py-3 text-white/70 text-right">-7.5 dB</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">62 Hz</td>
                              <td className="py-3 text-white/70 text-right">+3 dB</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">125 Hz</td>
                              <td className="py-3 text-white/70 text-right">+2 dB</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">250 Hz</td>
                              <td className="py-3 text-white/70 text-right">-2 dB</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">500 Hz</td>
                              <td className="py-3 text-white/70 text-right">+1 dB</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">1 kHz</td>
                              <td className="py-3 text-white/70 text-right">+4 dB</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">2 kHz</td>
                              <td className="py-3 text-white/70 text-right">+5 dB</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">4 kHz</td>
                              <td className="py-3 text-white/70 text-right">+3 dB</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">8 kHz</td>
                              <td className="py-3 text-white/70 text-right">0 dB</td>
                            </tr>
                            <tr className="border-b border-white/10">
                              <td className="py-3 text-white/70">16 kHz</td>
                              <td className="py-3 text-white/70 text-right">-3 dB</td>
                            </tr>
                            <tr>
                              <td className="py-3 text-white/70">Gain</td>
                              <td className="py-3 text-white/70 text-right">0 dB</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-[5vw] py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <strong className="uppercase tracking-[0.14em] text-white/80">
            Wonderland Song
          </strong>
        </div>
      </footer>
    </div>
  );
}

export default TechnicalRiderPage;
