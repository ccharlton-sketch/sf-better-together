"use client";
import { useRef, useState, useEffect, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "none";
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Use a longer delay to let hash scroll and smooth scroll finish
    const timeout = setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        setVisible(true);
        return;
      }

      setVisible(false);

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0, rootMargin: "200px" }
      );
      observer.observe(el);
      cleanupRef.current = () => observer.disconnect();
    }, 200);

    const cleanupRef = { current: () => {} };
    return () => {
      clearTimeout(timeout);
      cleanupRef.current();
    };
  }, []);

  const translateY = direction === "up" ? 16 : 0;

  const style: React.CSSProperties = visible
    ? {
        opacity: 1,
        transform: "translateY(0px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}s`,
      }
    : {
        opacity: 0,
        transform: `translateY(${translateY}px)`,
      };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
