'use client';

import { useEffect, useRef, useState } from 'react';
import { FiCpu, FiDatabase, FiMonitor, FiServer, FiSmile } from 'react-icons/fi';

const STEPS = [
  { name: 'Screen', Icon: FiMonitor, tool: 'React, Next.js', text: 'Someone picks a photo of a leaf and presses upload. The interface checks the file and shows progress straight away.' },
  { name: 'API', Icon: FiServer, tool: 'Node.js, FastAPI', text: 'The server validates the request, so nothing unexpected reaches the parts behind it.' },
  { name: 'Model', Icon: FiCpu, tool: 'TensorFlow, OpenCV', text: 'The image is resized and cleaned, then the trained network scores what it sees.' },
  { name: 'Data', Icon: FiDatabase, tool: 'MongoDB, MySQL', text: 'The result is stored, so it can be looked up again later.' },
  { name: 'Answer', Icon: FiSmile, tool: 'Back on screen', text: 'The person reads a plain result, not a raw probability.' },
];

/** An illustration of one request travelling through a full stack app. */
export default function RequestJourney() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setStep(s => (s + 1) % STEPS.length), 2600);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div ref={root} className="journey panel">
      <ol className="journey-track" style={{ '--progress': step / (STEPS.length - 1) } as React.CSSProperties}>
        {STEPS.map(({ name, Icon }, i) => (
          <li key={name}>
            <button type="button" aria-current={i === step} data-passed={i <= step} onClick={() => { setStep(i); setPlaying(false); }}>
              <Icon size={22} /><span>{name}</span>
            </button>
          </li>
        ))}
      </ol>
      <div key={step} className="journey-detail" aria-live={playing ? 'off' : 'polite'}>
        <p className="kicker text-accent">{String(step + 1).padStart(2, '0')} · {STEPS[step].tool}</p>
        <p className="mt-2 text-lg md:text-xl">{STEPS[step].text}</p>
      </div>
      <button type="button" className="text-xs text-muted underline" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
    </div>
  );
}
