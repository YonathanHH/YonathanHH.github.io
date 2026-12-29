import { useRef, useState } from 'react';
import { ArrowUpRight, Box, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { waveThesis } from '../data/projects';

export default function WaveThesis({ article = false }: { article?: boolean }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function launch() {
    modal.current?.showModal();
    setOpen(true);
  }

  return (
    <section
      aria-label="WaveThesis aquifer explorer"
      className={article ? 'mt-9' : 'section-tight mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'}
    >
      <div className={article ? 'space-y-6' : 'grid items-center gap-7 lg:grid-cols-2 lg:gap-14'}>
        <button type="button" aria-haspopup="dialog" aria-label="Launch WaveThesis preview"
          onClick={launch} className="r-frame block w-full cursor-pointer overflow-hidden shadow-lift">
          <img src={waveThesis.image} width={849} height={551} loading={article ? 'eager' : 'lazy'}
            alt="A central injection well above a two-wave aquifer in the 3D viewer"
            className="block w-full transition-transform duration-500 hover:scale-[1.02] motion-reduce:transition-none" />
        </button>
        <div>
          {!article && <>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-ink">Featured research · MSc thesis</p>
            <h2 className="mt-3 font-display text-5xl font-semibold leading-none tracking-tight sm:text-6xl">WaveThesis</h2>
            <p className="mt-4 max-w-[54ch] leading-relaxed text-ink">
              How does the shape of a lava flow affect the pressure needed to inject water underground?
              For my thesis at Reykjavík University, I modeled six aquifers inspired by the basalt outcrops of Iceland’s Reykjanes Peninsula.
            </p>
          </>}
          <p className="mt-3 max-w-[54ch] leading-relaxed text-ink">
            Press Play to watch an illustrative pressure map evolve. Tap the surface to inspect a point or compare the six well curves traced from my thesis.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button type="button" onClick={launch} aria-haspopup="dialog" className="btn btn-primary cursor-pointer px-5 py-3">
              <Box size={18} aria-hidden="true" /> Explore in 3D
            </button>
            {article
              ? <a href={waveThesis.website + '/thesis.pdf'} target="_blank" rel="noreferrer" className="link">Thesis PDF</a>
              : <Link className="link" to="/articles/art-003">Read the study</Link>}
            <a href={waveThesis.github} className="link" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
      <dialog ref={modal} aria-label="WaveThesis interactive 3D explorer" onClose={() => setOpen(false)}
        className="m-auto h-[94dvh] max-h-none w-[96vw] max-w-7xl overflow-hidden rounded-xl bg-forest text-parchment backdrop:bg-black/70">
        <div className="flex h-12 items-center justify-end gap-5 px-3 text-sm">
          <a className="inline-flex items-center gap-2" href={waveThesis.website} target="_blank" rel="noreferrer">
            Open in new tab <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button type="button" onClick={() => modal.current?.close()} aria-label="Close explorer" className="cursor-pointer p-2"><X size={20} /></button>
        </div>
        {open && <iframe title="WaveThesis 3D aquifer model and pressure charts" src={waveThesis.website}
          className="block h-[calc(100%-3rem)] w-full border-0" />}
      </dialog>
    </section>
  );
}
