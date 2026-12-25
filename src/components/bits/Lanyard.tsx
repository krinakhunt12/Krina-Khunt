'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { useAnimationLoop } from '../useAnimationLoop';

const REST = 120; // strap length in px

/** An ID badge on a strap: drag it and let go, and it swings like a pendulum. */
export default function Lanyard() {
  const box = useRef<HTMLDivElement>(null);
  const arm = useRef<HTMLDivElement>(null);
  const strap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  // Starts off to one side so it swings in on load.
  const state = useRef({ angle: 0.45, spin: 0, length: REST, stretch: 0, held: false, grabX: 0, grabY: 0 });
  const [flipped, setFlipped] = useState(false);

  useAnimationLoop(box, (dt, still) => {
    const s = state.current;
    if (still && !s.held) { s.angle = 0; s.spin = 0; s.length = REST; }
    else if (!s.held) {
      s.spin += (-14 * Math.sin(s.angle) - 1.3 * s.spin) * dt;
      s.angle += s.spin * dt;
      s.stretch += (-160 * (s.length - REST) - 12 * s.stretch) * dt;
      s.length += s.stretch * dt;
    }
    arm.current!.style.transform = `rotate(${s.angle}rad)`;
    strap.current!.style.height = `${s.length}px`;
    card.current!.style.transform = `rotateY(${Math.max(-35, Math.min(35, s.spin * 18))}deg)`;
  });

  const pull = (e: React.PointerEvent) => {
    const s = state.current;
    const rect = box.current!.getBoundingClientRect();
    const x = e.clientX - s.grabX - (rect.left + rect.width / 2);
    const y = Math.max(20, e.clientY - s.grabY - rect.top);
    const angle = Math.max(-1, Math.min(1, -Math.atan2(x, y)));
    s.spin = (angle - s.angle) * 20;
    s.angle = angle;
    s.length = Math.max(60, Math.min(200, Math.hypot(x, y)));
  };

  return (
    <div ref={box} className="lanyard">
      <div ref={arm} className="lanyard-arm">
        <div ref={strap} className="lanyard-strap" style={{ height: REST }} />
        <span className="lanyard-clip" />
        <div className="lanyard-hold"
          onPointerDown={e => {
            const s = state.current;
            const rect = box.current!.getBoundingClientRect();
            s.held = true;
            // Remember where on the badge it was picked up, so it doesn't jump.
            s.grabX = e.clientX - (rect.left + rect.width / 2 - Math.sin(s.angle) * s.length);
            s.grabY = e.clientY - (rect.top + Math.cos(s.angle) * s.length);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={e => { if (state.current.held) pull(e); }}
          onPointerUp={() => { state.current.held = false; }}
          onPointerCancel={() => { state.current.held = false; }}>
          <div ref={card}>
            <div className="badge" data-flipped={flipped}>
              <div className="badge-face" aria-hidden={flipped}>
                <span className="relative block h-60 overflow-hidden rounded-xl bg-white">
                  <Image src="/girl.png" alt="Illustrated portrait of Krina Khunt" fill preload sizes="240px" draggable={false} className="object-cover object-top" />
                </span>
                <p className="mt-3 font-display text-xl font-bold">Krina Khunt</p>
                <p className="text-sm text-muted">Full stack developer</p>
                <p className="mt-2 flex items-center gap-2 text-xs text-muted"><i className="h-2 w-2 rounded-full" style={{ background: 'var(--intelligence)' }} />Ahmedabad, India</p>
              </div>
              <div className="badge-face badge-back" aria-hidden={!flipped}>
                <p className="font-display text-2xl font-bold">Works with</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {['React and Next.js', 'Node.js and Express', 'Python and FastAPI', 'MongoDB and MySQL', 'TensorFlow and OpenCV'].map(item => (
                    <li key={item} className="border-b border-line pb-2">{item}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted">At Codesmiths since 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="lanyard-flip" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
        Drag the badge, or flip it
      </button>
    </div>
  );
}
