"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

type Photo = {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
};

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function dateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function RecordSheet({
  photos,
  initialDate,
}: {
  photos: Photo[];
  initialDate: string;
}) {
  const today = new Date(initialDate);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const todayKey = dateKey(today.getFullYear(), today.getMonth(), today.getDate());
  const inauguration = month === 2 ? 18 : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected !== null && !dialog.open) dialog.showModal();
    if (selected === null && dialog.open) dialog.close();
  }, [selected]);

  function move(direction: number) {
    setView(new Date(year, month + direction, 1));
  }

  const current = selected !== null ? photos[selected] : null;

  return (
    <div className="record__layout">
      <div className="calendar">
        <div className="calendar__head">
          <div>
            <p className="calendar__tag">Calendar of proceedings</p>
            <h3 aria-live="polite">
              {monthNames[month]} {year}
            </h3>
          </div>
          <div className="calendar__nav">
            <button type="button" aria-label="Previous month" onClick={() => move(-1)}>
              <ArrowLeft aria-hidden="true" size={17} />
            </button>
            <button
              type="button"
              className="calendar__today"
              onClick={() => setView(new Date(today.getFullYear(), today.getMonth(), 1))}
            >
              Today
            </button>
            <button type="button" aria-label="Next month" onClick={() => move(1)}>
              <ArrowRight aria-hidden="true" size={17} />
            </button>
          </div>
        </div>

        <div className="calendar__grid" role="grid" aria-label={`${monthNames[month]} ${year}`}>
          {dayNames.map((day) => (
            <div className="calendar__dayname" key={day} role="columnheader">
              {day.slice(0, 1)}
              <span>{day.slice(1)}</span>
            </div>
          ))}
          {cells.map((day, index) => {
            if (day === null) {
              return <div className="calendar__blank" key={`blank-${index}`} aria-hidden="true" />;
            }
            const key = dateKey(year, month, day);
            const isToday = key === todayKey;
            const isInauguration = day === inauguration;
            return (
              <div
                className={`calendar__day${isToday ? " is-today" : ""}${
                  isInauguration ? " is-marked" : ""
                }`}
                key={key}
                role="gridcell"
                aria-label={`${day} ${monthNames[month]} ${year}${
                  isToday ? ", today" : ""
                }${isInauguration ? ", IEDC inauguration anniversary" : ""}`}
              >
                <span>{day}</span>
                {isInauguration ? <i aria-hidden="true" title="IEDC inaugurated in 2011" /> : null}
              </div>
            );
          })}
        </div>

        <div className="calendar__foot">
          {inauguration ? (
            <p>
              <span className="calendar__dot" aria-hidden="true" />
              18 March — IEDC@SAINTGITS was inaugurated in 2011.
            </p>
          ) : (
            <p>No active events are published for this month. The team posts calls on Instagram.</p>
          )}
          <a
            href="https://www.instagram.com/iedc.saintgits/"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Follow @iedc.saintgits
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      </div>

      <div className="contact-sheet">
        <div className="contact-sheet__head">
          <p className="calendar__tag">Contact sheet / 06 frames</p>
          <p>Photographs from the IEDC room and campus.</p>
        </div>
        <div className="contact-sheet__grid">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className={`frame frame--${index + 1}`}
              onClick={() => setSelected(index)}
              aria-label={`View photograph: ${photo.caption}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 30vw"
                className="object-cover"
              />
              <span className="frame__caption">
                <span>{String(index + 1).padStart(2, "0")}</span>
                {photo.caption}
              </span>
            </button>
          ))}
        </div>
        <a href="/gallery" className="contact-sheet__link">
          Enter the full gallery
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setSelected(null);
        }}
      >
        {current ? (
          <div className="lightbox__inner">
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close photograph"
              onClick={() => setSelected(null)}
            >
              <X aria-hidden="true" size={22} />
            </button>
            <div className="lightbox__image">
              <Image
                src={current.src}
                alt={current.alt}
                loading="lazy"
                width={current.width}
                height={current.height}
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="lightbox__caption">
              <span>{String((selected ?? 0) + 1).padStart(2, "0")}</span>
              {current.caption}
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
