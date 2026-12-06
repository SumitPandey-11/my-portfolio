import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface SkillTooltipProps {
  id: string;
  text: string;
  anchorRect: DOMRect | null;
  getAnchorRect: () => DOMRect | null;
}

interface TooltipCoords {
  top: number;
  left: number;
  width: number;
  arrowLeft: number;
  placement: "top" | "bottom";
}

function calculateCoords(rect: DOMRect): TooltipCoords {
  const viewportWidth = window.innerWidth;
  const padding = 12;
  const tooltipWidth = Math.min(290, viewportWidth - padding * 2);
  const cardCenterX = rect.left + rect.width / 2;

  const minLeft = padding;
  const maxLeft = viewportWidth - padding - tooltipWidth;
  const clampedLeft = Math.min(
    Math.max(cardCenterX - tooltipWidth / 2, minLeft),
    maxLeft
  );

  const arrowLeft = Math.min(
    Math.max(cardCenterX - clampedLeft, 16),
    tooltipWidth - 16
  );

  const placement: "top" | "bottom" = rect.top < 170 ? "bottom" : "top";
  const top = placement === "top" ? rect.top - 10 : rect.bottom + 10;

  return {
    top,
    left: clampedLeft,
    width: tooltipWidth,
    arrowLeft,
    placement,
  };
}

export default function SkillTooltip({
  id,
  text,
  anchorRect,
  getAnchorRect,
}: SkillTooltipProps) {
  const [resizedCoords, setResizedCoords] = useState<TooltipCoords | null>(
    null
  );

  useEffect(() => {
    const handleResize = () => {
      const nextRect = getAnchorRect();
      if (nextRect) {
        setResizedCoords(calculateCoords(nextRect));
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [getAnchorRect]);

  if (!anchorRect || typeof document === "undefined") {
    return null;
  }

  const coords = resizedCoords ?? calculateCoords(anchorRect);

  return createPortal(
    <div
      id={id}
      role="tooltip"
      className={`skill-tooltip skill-tooltip--${coords.placement}`}
      style={{
        top: `${coords.top}px`,
        left: `${coords.left}px`,
        width: `${coords.width}px`,
      }}
    >
      <p className="skill-tooltip__text">{text}</p>
      <span
        className="skill-tooltip__arrow"
        style={{ left: `${coords.arrowLeft}px` }}
        aria-hidden="true"
      />
    </div>,
    document.body
  );
}
