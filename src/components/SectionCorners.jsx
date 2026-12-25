import CuteCharm from './CuteCharm';
import BalloonCharm from './BalloonCharm';

function renderCornerItem(item, indexKey) {
  if (!item) return null;

  if (item.type === 'balloon') {
    return (
      <BalloonCharm
        key={indexKey}
        variant={item.variant || 'bouquet'}
        tone={item.tone || 'ice'}
        size={item.size || 78}
        rotation={item.rotation ?? 0}
        animation={item.animation || 'float'}
        duration={item.duration || 6.4}
        delay={item.delay || 0}
      />
    );
  }

  return (
    <CuteCharm
      key={indexKey}
      name={item.name || 'penguin-heart'}
      size={item.size || 76}
      rotation={item.rotation ?? 0}
      animation={item.animation || 'bob'}
      duration={item.duration || 6.0}
      delay={item.delay || 0}
      flip={Boolean(item.flip)}
    />
  );
}

/**
 * SectionCorners
 * Places cute penguin, kitten, and glossy birthday balloon stickers gracefully
 * along all four outer corners of a section without overlapping its content.
 */
export default function SectionCorners({
  topLeft,
  topRight,
  bottomLeft,
  bottomRight,
  className = '',
  showOnMobile = false,
}) {
  const mobileClass = showOnMobile ? 'is-mobile-visible' : '';

  const renderSlot = (spec, posClass) => {
    if (!spec) return null;
    const items = Array.isArray(spec) ? spec : [spec];
    return (
      <div className={`section-corner-slot ${posClass} ${mobileClass}`}>
        {items.map((item, idx) => renderCornerItem(item, `${posClass}-${idx}`))}
      </div>
    );
  };

  return (
    <div className={`section-corners ${className}`} aria-hidden="false">
      {renderSlot(topLeft, 'corner-tl')}
      {renderSlot(topRight, 'corner-tr')}
      {renderSlot(bottomLeft, 'corner-bl')}
      {renderSlot(bottomRight, 'corner-br')}
    </div>
  );
}

