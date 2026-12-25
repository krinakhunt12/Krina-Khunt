'use client';

import Image from 'next/image';
import { useSyncExternalStore } from 'react';
import RippleDistortion from './RippleDistortion';

let supported: boolean | undefined;
const hasWebGL = () => (supported ??= Boolean(document.createElement('canvas').getContext('webgl')));
const subscribe = () => () => {};

/** The portrait ripples under the pointer. The plain image stays underneath for search engines and older devices. */
export default function RipplePortrait() {
  const ripple = useSyncExternalStore(subscribe, hasWebGL, () => false);

  return (
    <div className="relative aspect-[2/3] h-full max-w-full overflow-hidden">
      <Image src="/girl.png" alt="Illustrated portrait of Krina Khunt" fill preload sizes="(max-width: 768px) 90vw, 400px" className="object-cover" />
      {ripple && (
        <div className="ripple-layer" aria-hidden="true">
          <RippleDistortion src="/_next/image?url=%2Fgirl.png&w=828&q=90" brushSize={150} strength={0.08} swirl={1} rings={4} spread={5} fade={3} spacing={15}
            dispersion={0} glint={0} tintAmount={0} grayscale={false} trigger="both" clickStrength={1.5} quality="low" />
        </div>
      )}
    </div>
  );
}
