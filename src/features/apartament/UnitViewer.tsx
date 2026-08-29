import React from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Unit } from '../../types/apartment.types';
import ImageFrame from './ImageFrame';

export type ViewMode = '3d' | 'floor' | 'floorplan';

// Shared with UnitDetailPage, which hides the spec column in 'floorplan' mode.
export const readViewMode = (raw: string | null): ViewMode =>
  raw === 'floor' || raw === 'floorplan' ? raw : '3d';

interface Props {
  unit: Unit;
}

// 3D ↔ layout ↔ floor-plan sheet. Active mode mirrors to ?view=… so reload and
// deeplinks preserve it. Every layer is rendered and cross-faded (calm opacity,
// and CSS disables the transition under prefers-reduced-motion).
const UnitViewer: React.FC<Props> = ({ unit }) => {
  const [params, setParams] = useSearchParams();
  const view = readViewMode(params.get('view'));

  const setView = (mode: ViewMode) => {
    setParams(
      (prev) => {
        const p = new URLSearchParams(prev);
        p.set('view', mode);
        return p;
      },
      { replace: true },
    );
  };

  const tabs: Array<[ViewMode, string]> = [
    ['3d', '3D'],
    ['floor', 'ბინის განლაგება'],
    ['floorplan', 'სართულის გეგმა'],
  ];

  return (
    <div className="unit-viewer">
      <div className="unit-viewer__toggle" role="group" aria-label="Apartment view mode">
        {tabs.map(([mode, label]) => (
          <button
            key={mode}
            type="button"
            className="unit-viewer__tab"
            aria-pressed={view === mode}
            onClick={() => setView(mode)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="unit-viewer__stage">
        <div className="unit-viewer__layer" data-active={view === '3d'} aria-hidden={view !== '3d'}>
          <ImageFrame src={unit.assets.render3d?.src} alt={`${unit.code} 3D view`} placeholderLabel="3D view" isolate />
        </div>
        <div className="unit-viewer__layer" data-active={view === 'floor'} aria-hidden={view !== 'floor'}>
          {/* Layout plans are transparent PNGs — .img-frame--plan just drops the
              frame background and contains the drawing. */}
          <ImageFrame
            src={unit.assets.plan2d?.src}
            alt={`${unit.code} — ბინის განლაგება`}
            placeholderLabel="ბინის განლაგება"
            className="img-frame--plan"
          />
        </div>
        <div
          className="unit-viewer__layer"
          data-active={view === 'floorplan'}
          aria-hidden={view !== 'floorplan'}
        >
          <ImageFrame
            src={unit.assets.floorPlan?.src}
            alt={unit.assets.floorPlan?.alt ?? `${unit.code} — სართულის გეგმა`}
            placeholderLabel="სართულის გეგმა"
            className="img-frame--plan img-frame--sheet"
          />
        </div>
      </div>
    </div>
  );
};

export default UnitViewer;
