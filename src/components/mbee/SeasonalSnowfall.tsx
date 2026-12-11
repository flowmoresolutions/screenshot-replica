import { useEffect, useState } from "react";
import { isSnowfallSeason, snowfallEndsAt, snowfallStartsAt } from "@/lib/seasonal-snow";

export function SeasonalSnowfall() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;

    const update = () => {
      if (timer !== undefined) clearTimeout(timer);
      const now = Date.now();
      setActive(isSnowfallSeason(now) && !motion.matches);
      // Recheck the date even on pages left open overnight; no redeployment needed.
      const boundary = now < snowfallStartsAt ? snowfallStartsAt : snowfallEndsAt;
      if (now < boundary) timer = setTimeout(update, Math.min(boundary - now, 86_400_000));
    };

    update();
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      if (timer !== undefined) clearTimeout(timer);
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  if (!active) return null;
  return (
    <div className="seasonal-snowfall" aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => (
        <span className="seasonal-snowflake" key={index}>❄</span>
      ))}
    </div>
  );
}