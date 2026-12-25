import BalloonCharm from './BalloonCharm';

/**
 * SiteCornerBalloons
 * Renders ONE lush bunch of glossy metallic blue/silver balloons permanently
 * fixed to each of the four corners of the entire website (no drifting/floating,
 * NOT repeated inside each section). Pointer-events are disabled so links,
 * buttons, navbar, and the music player stay 100% clickable.
 */
export default function SiteCornerBalloons() {
  return (
    <div className="site-corner-balloons" aria-hidden="true">
      {/* Top-Left Corner Bunch */}
      <div className="site-balloon-corner is-tl">
        <BalloonCharm variant="bouquet" size={126} rotation={12} animation="none" />
        <BalloonCharm
          variant="heart"
          tone="ice"
          size={62}
          rotation={24}
          animation="none"
          className="site-balloon-accent"
        />
      </div>

      {/* Top-Right Corner Bunch */}
      <div className="site-balloon-corner is-tr">
        <BalloonCharm variant="bouquet" size={126} rotation={-12} animation="none" />
        <BalloonCharm
          variant="single"
          tone="silver"
          size={58}
          rotation={-22}
          animation="none"
          className="site-balloon-accent"
        />
      </div>

      {/* Bottom-Left Corner Bunch */}
      <div className="site-balloon-corner is-bl">
        <BalloonCharm variant="bouquet" size={132} rotation={8} animation="none" />
        <BalloonCharm
          variant="duo"
          tone="pearl"
          size={78}
          rotation={16}
          animation="none"
          className="site-balloon-accent"
        />
      </div>

      {/* Bottom-Right Corner Bunch */}
      <div className="site-balloon-corner is-br">
        <BalloonCharm variant="bouquet" size={132} rotation={-8} animation="none" />
        <BalloonCharm
          variant="heart"
          tone="silver"
          size={64}
          rotation={-18}
          animation="none"
          className="site-balloon-accent"
        />
      </div>
    </div>
  );
}

