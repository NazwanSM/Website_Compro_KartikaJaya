"use client";

import { motion, useInView } from "framer-motion";
import { Inter } from "next/font/google";
import { useLayoutEffect, useRef } from "react";
import {
  commissionerConnectors,
  organizationRoles,
  organogramConnectors,
  organogramSize,
  type OrganogramConnector,
} from "@/data/organization";
import styles from "./OrganizationalStructure.module.css";

const inter = Inter({ subsets: ["latin"], preload: false, adjustFontFallback: false });

function traceConnector(
  context: CanvasRenderingContext2D,
  { points, radius = 0 }: OrganogramConnector,
) {
  context.moveTo(...points[0]);
  for (let index = 1; index < points.length - 1; index++) {
    context.arcTo(...points[index], ...points[index + 1], radius);
  }
  context.lineTo(...points[points.length - 1]);
}

function drawConnectors(canvas: HTMLCanvasElement, scale: number) {
  const resolution = scale * window.devicePixelRatio;
  canvas.width = Math.round(organogramSize.width * resolution);
  canvas.height = Math.round(organogramSize.height * resolution);

  const context = canvas.getContext("2d");
  if (!context) return;

  context.scale(canvas.width / organogramSize.width, canvas.height / organogramSize.height);
  context.strokeStyle = "#f9f9f9";
  context.lineWidth = 1;

  // Stroke the solid lines together so shared junctions keep the same weight.
  context.beginPath();
  for (const connector of organogramConnectors) {
    traceConnector(context, connector);
  }
  context.stroke();

  for (const connector of commissionerConnectors) {
    context.setLineDash(connector.dash);
    context.lineDashOffset = connector.dashOffset;
    context.beginPath();
    traceConnector(context, connector);
    context.stroke();
  }
}

export function OrganizationalStructure() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const connectorsRef = useRef<HTMLCanvasElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const connectors = connectorsRef.current;
    if (!frame || !connectors) return;

    const scaleChart = (width: number) => {
      const scale = width / organogramSize.width;
      frame.style.setProperty("--chart-scale", String(scale));
      if (width > 0) drawConnectors(connectors, scale);
    };

    scaleChart(frame.clientWidth);
    const observer = new ResizeObserver(([entry]) => scaleChart(entry.contentRect.width));
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="struktur-organisasi"
      aria-labelledby="struktur-organisasi-title"
      ref={sectionRef}
      className="w-full bg-base-white py-20 sm:py-32 dark:bg-card"
    >
      <div className="container mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2
            id="struktur-organisasi-title"
            className="text-xl font-semibold uppercase tracking-wider sm:text-4xl"
          >
            Struktur Organisasi
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Kerangka kerja yang solid untuk memastikan setiap proyek berjalan dengan efisien dan terkoordinasi.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 flex justify-center sm:mt-12"
        >
          <div className="relative w-full max-w-5xl overflow-hidden rounded-xl bg-slate-900 p-4 shadow-lg sm:p-6">
            <div
              ref={frameRef}
              className={styles.frame}
              style={{ aspectRatio: `${organogramSize.width} / ${organogramSize.height}` }}
            >
              <canvas ref={connectorsRef} className={styles.connectors} aria-hidden="true" />
              <div className={`${styles.chart} ${inter.className}`} style={organogramSize}>
                <ul role="list" aria-label="Bagan struktur organisasi">
                  {organizationRoles.map((role) => (
                    <li
                      key={role.id}
                      data-role={role.id}
                      className={role.tall ? `${styles.card} ${styles.tall}` : styles.card}
                      style={{ left: role.x, top: role.y }}
                    >
                      <p
                        className={`${styles.label} ${styles.title}`}
                        style={{
                          top: role.titleBaseline ?? (role.tall ? 39.68 : 28.9),
                          left: role.titleOffset,
                          fontSize: role.titleSize,
                        }}
                      >
                        {role.title}
                      </p>
                      <span
                        className={styles.divider}
                        style={{ top: role.dividerY ?? (role.tall ? 60.59 : 40) }}
                        aria-hidden="true"
                      />
                      <p
                        className={`${styles.label} ${styles.name}`}
                        style={{
                          top: role.nameBaseline ?? (role.tall ? 99.26 : 68.9),
                          left: role.nameOffset,
                        }}
                      >
                        {role.name}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
