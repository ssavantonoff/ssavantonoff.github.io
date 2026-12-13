import { useId, useRef, useState } from 'react';
import type { ImageAsset } from '../types/portfolio.ts';

type Props = {
  heading: string;
  images: readonly ImageAsset[];
  note?: string | undefined;
  presentation?: boolean;
};

export function MediaViewer({ heading, images, note, presentation = false }: Props) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [fullscreenMessage, setFullscreenMessage] = useState('');
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [zoom, setZoom] = useState(false);
  const current = images[index];

  function open(imageIndex: number) {
    setZoom(false);
    setIndex(imageIndex);
    setFullscreenMessage('');
    dialog.current?.showModal();
  }

  function move(delta: number) {
    if (!images[index + delta]) return;
    setZoom(false);
    setIndex((previous) => Math.min(images.length - 1, Math.max(0, previous + delta)));
  }

  async function toggleFullscreen() {
    const element = surface.current;
    if (!element) return;

    try {
      if (document.fullscreenElement === element) {
        await document.exitFullscreen();
      } else {
        await element.requestFullscreen();
      }
      setFullscreenMessage('');
    } catch {
      setFullscreenMessage('Полноэкранный режим браузера недоступен. Просмотр доступен в окне.');
    }
  }

  async function close() {
    const modal = dialog.current;
    if (!modal?.open || modal.classList.contains('closing')) return;
    try {
      if (surface.current && document.fullscreenElement === surface.current) {
        await document.exitFullscreen();
      }
    } finally {
      // Keep focus inside the modal until the exit transition finishes.
      modal.classList.add('closing');
      const transitions = modal.getAnimations?.() ?? [];
      await Promise.allSettled(transitions.map((animation) => animation.finished));
      modal.close();
      modal.classList.remove('closing');
    }
  }

  if (!current) return null;

  return (
    <section className="gallery">
      <h2>{heading}</h2>
      {note && <p>{note}</p>}
      {presentation && (
        <button type="button" onClick={() => open(0)}>
          Смотреть презентацию · {images.length} слайдов
        </button>
      )}
      <ul className="media-grid">
        {images.map((image, imageIndex) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => open(imageIndex)}
              aria-label={`Увеличить изображение «${image.alt}»`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
            </button>
            <span>{image.alt}</span>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="media-dialog"
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          void close();
        }}
        onKeyDown={(event) => {
          if (
            zoom &&
            event.target instanceof HTMLElement &&
            event.target.classList.contains('slide')
          )
            return;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
      >
        <div ref={surface} className="media-surface">
          <h3 className="visually-hidden" id={titleId}>
            {heading}
          </h3>
          <div className="media-controls">
            <button type="button" onClick={() => void close()}>
              Закрыть
            </button>
            <button type="button" onClick={() => move(-1)} disabled={index === 0}>
              Назад
            </button>
            <button type="button" onClick={() => move(1)} disabled={index === images.length - 1}>
              Далее
            </button>
            <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
              {zoom ? 'Уместить' : 'Увеличить'}
            </button>
            <button type="button" onClick={() => void toggleFullscreen()}>
              На весь экран ⛶
            </button>
          </div>
          <figure>
            <div
              key={index}
              className={zoom ? 'slide zoom' : 'slide'}
              role={zoom ? 'region' : undefined}
              aria-label={zoom ? 'Увеличенное изображение, прокрутка стрелками' : undefined}
              tabIndex={zoom ? 0 : undefined}
              onTouchStart={(e) => {
                const t = e.touches[0];
                touch.current =
                  t && e.touches.length === 1 && !zoom ? { x: t.clientX, y: t.clientY } : null;
              }}
              onTouchEnd={(e) => {
                const t = e.changedTouches[0];
                const start = touch.current;
                touch.current = null;
                if (!t || !start) return;
                const dx = t.clientX - start.x;
                if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(t.clientY - start.y) * 1.5)
                  move(dx < 0 ? 1 : -1);
              }}
            >
              <img src={current.src} alt={current.alt} loading="lazy" />
            </div>
            <figcaption aria-live="polite">
              {index + 1} / {images.length} · {current.alt}
            </figcaption>
          </figure>
          {fullscreenMessage && <p role="status">{fullscreenMessage}</p>}
        </div>
      </dialog>
    </section>
  );
}
