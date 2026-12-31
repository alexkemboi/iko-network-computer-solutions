import React from "react";

/*
 * Photo header for catalogue cards: an edge-to-edge image with a soft shade,
 * a glass badge and tag on top, and the card's icon tile overlapping the edge.
 * Use inside an `.ix-card.ix-card--photo`.
 */
const CardPhoto = ({ src, icon: Icon, badge, badgeIcon: BadgeIcon, tag }) => (
  <>
    <div className="ix-photo">
      <img src={src} alt="" loading="lazy" decoding="async" width="800" height="500" />
      <span className="ix-photo__shade" aria-hidden="true"></span>
      {badge && (
        <span className="ix-photo__badge">
          {BadgeIcon && <BadgeIcon aria-hidden="true" />}
          {badge}
        </span>
      )}
      {tag && <span className="ix-photo__tag">{tag}</span>}
    </div>
    {Icon && (
      <span className="ix-photo__icon" aria-hidden="true">
        <Icon />
      </span>
    )}
  </>
);

export default CardPhoto;
