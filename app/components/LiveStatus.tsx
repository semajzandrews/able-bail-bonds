"use client";

import { useEffect, useState } from "react";

/** Reads the visitor's moment in Orange's own timezone and confirms availability.
 *  Mounted-gated so the server render and first client render agree. */
export default function LiveStatus() {
  const [time, setTime] = useState<string | null>(null);
  const [line, setLine] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const t = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "America/New_York",
      }).format(now);
      const h =
        Number(
          new Intl.DateTimeFormat("en-US", {
            hour: "numeric",
            hour12: false,
            timeZone: "America/New_York",
          }).format(now)
        ) % 24;
      setTime(t);
      if (h < 5) setLine("It is late, and someone is awake. You can call right now.");
      else if (h < 12) setLine("We are up and ready to help.");
      else if (h < 17) setLine("We are here and ready to help.");
      else setLine("The line is open, and someone is ready to help.");
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  if (!time)
    return (
      <p className="live" suppressHydrationWarning>
        &nbsp;
      </p>
    );

  return (
    <p className="live" suppressHydrationWarning>
      <span className="live-dot" aria-hidden="true" />
      It is {time} in Orange. {line}
    </p>
  );
}
