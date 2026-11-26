import React from "react";

function getStatus(occupied, capacity) {
  const ratio = capacity > 0 ? occupied / capacity : 1;
  if (ratio >= 1) return { label: "Full", tone: "full", ratio: 1 };
  if (ratio >= 0.85) return { label: "Filling up", tone: "warning", ratio };
  return { label: "Spots open", tone: "open", ratio };
}

export default function BeaconIndicator({ occupied, capacity, size = "md" }) {
  const { label, tone, ratio } = getStatus(occupied, capacity);
  const spotsLeft = Math.max(capacity - occupied, 0);

  return (
    <div className={`beacon beacon--${size}`}>
      <span className={`beacon__orb beacon__orb--${tone}`} aria-hidden="true" />
      <div className="beacon__info">
        <div className="beacon__label">
          {label}
          {tone !== "full" && (
            <span className="beacon__spots"> · {spotsLeft} left</span>
          )}
        </div>
        <div className="beacon__meter">
          <div
            className={`beacon__meter-fill beacon__meter-fill--${tone}`}
            style={{ width: `${Math.min(ratio * 100, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
