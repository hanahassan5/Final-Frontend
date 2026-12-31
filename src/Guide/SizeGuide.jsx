// furniture measurements
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../Settings';
import PageHeading from '../components/PageHeading';

export default function SizeGuide() {
  const { t } = useSettings();
  const [space, setSpace] = useState('');
  const [width, setWidth] = useState('');
  const remaining = Number(space) - Number(width);

  return (
    <>
      <PageHeading title={t('Size guide')} />
      <section className="section container shop-guide">
        <h2>{t('Will it fit along your wall?')}</h2>
        <p>{t('Measure the clear width between obstacles, then enter the widest part of the furniture. Use centimetres for both.')}</p>
        <div className="fit-fields">
          <label>{t('Available width (cm)')}
            <input type="number" min="0" step="any" value={space} onChange={(event) => setSpace(event.target.value)} />
          </label>
          <label>{t('Furniture width (cm)')}
            <input type="number" min="0" step="any" value={width} onChange={(event) => setWidth(event.target.value)} />
          </label>
        </div>
        <output aria-live="polite">
          {space > 0 && width > 0 && (
            remaining === 0 ? t('Exact fit with no clearance.') :
              <>{t(remaining > 0 ? 'Space left' : 'Extra width needed')} · {Number(Math.abs(remaining).toFixed(2))} {t('cm')}</>
          )}
        </output>
        <h4>{t('Before ordering')}</h4>
        <p>{t('Mark the footprint on the floor with tape. Leave space for drawers and doors to open.')}</p>
        <p>{t('Measure the narrowest doorway, stair turn and lift. Ask us for packed dimensions before delivery.')}</p>
        <Link className="store-btn" to="/contact">{t('Ask about dimensions')}</Link>
      </section>
    </>
  );
}
