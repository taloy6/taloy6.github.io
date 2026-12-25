/**
 * @file src/islands/PostTocIsland.tsx
 * @description 文章目录交互 Island；负责阅读进度、章节高亮、拖动和滑动抽屉。
 */
import { useEffect, useRef } from 'preact/hooks';

type Heading = {
  depth: number;
  slug: string;
  text: string;
};

type Props = {
  headings: Heading[];
  label: string;
};

export default function PostTocIsland({ headings, label }: Props) {
  const mobileTocRef = useRef<HTMLDetailsElement>(null);
  const mobileTriggerRef = useRef<HTMLElement>(null);
  const progressRingRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const layout = document.querySelector<HTMLElement>('[data-post-layout]');
    const article = layout?.querySelector<HTMLElement>('[data-post-content]');
    const progressOutputs = Array.from(
      layout?.querySelectorAll<HTMLOutputElement>('[data-reading-progress]') ?? [],
    );
    const tocLinks = Array.from(
      layout?.querySelectorAll<HTMLAnchorElement>('[data-post-toc-link]') ?? [],
    );
    const articleHeadings = Array.from(
      article?.querySelectorAll<HTMLElement>('h2[id], h3[id]') ?? [],
    );
    const mobileToc = mobileTocRef.current;
    const mobileTrigger = mobileTriggerRef.current;
    const progressRing = progressRingRef.current;

    let scheduledFrame = 0;

    if (article && progressOutputs.length > 0 && articleHeadings.length > 0) {
      const updateReadingState = () => {
        scheduledFrame = 0;
        const articleTop = article.getBoundingClientRect().top + window.scrollY;
        const articleBottom = articleTop + article.offsetHeight;
        const scrollDistance = article.offsetHeight - window.innerHeight;
        const progress =
          scrollDistance > 0
            ? ((window.scrollY - articleTop) / scrollDistance) * 100
            : window.scrollY + window.innerHeight >= articleBottom
              ? 100
              : 0;
        const boundedProgress = Math.min(100, Math.max(0, progress));
        const progressText = `${boundedProgress.toFixed(1)}%`;

        progressOutputs.forEach((output) => {
          output.value = progressText;
        });
        progressRing?.setAttribute('stroke-dashoffset', `${100 - boundedProgress}`);

        const activeLine = Math.max(120, Math.min(240, window.innerHeight * 0.3));
        let activeHeading = articleHeadings[0];

        for (const heading of articleHeadings) {
          if (heading.getBoundingClientRect().top > activeLine) break;
          activeHeading = heading;
        }

        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
          activeHeading = articleHeadings[articleHeadings.length - 1];
        }

        tocLinks.forEach((link) => {
          const isCurrent = link.hash.slice(1) === activeHeading.id;
          link.classList.toggle('is-current', isCurrent);
          if (isCurrent) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      };

      const scheduleReadingStateUpdate = () => {
        if (scheduledFrame === 0) {
          scheduledFrame = window.requestAnimationFrame(updateReadingState);
        }
      };

      window.addEventListener('scroll', scheduleReadingStateUpdate, { passive: true });
      window.addEventListener('resize', scheduleReadingStateUpdate);
      window.addEventListener('hashchange', scheduleReadingStateUpdate);
      updateReadingState();
    }

    if (!mobileToc || !mobileTrigger) return;

    const closeMobileToc = () => {
      if (!mobileToc.open) return;
      mobileToc.open = false;
      mobileTrigger.focus({ preventScroll: true });
    };
    const mobileLayout = window.matchMedia('(max-width: 1199px)');
    let handleDrag: {
      pointerId: number;
      startY: number;
      startTop: number;
      moved: boolean;
    } | null = null;
    let suppressNextHandleClick = false;

    const moveHandleTo = (centerY: number) => {
      const handleHeight = mobileTrigger.getBoundingClientRect().height;
      const minimum = handleHeight / 2 + 8;
      const maximum = window.innerHeight - handleHeight / 2 - 8;
      const clampedCenter = Math.max(minimum, Math.min(maximum, centerY));
      mobileTrigger.style.setProperty('--toc-handle-y', `${clampedCenter}px`);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!mobileLayout.matches || mobileToc.open || !event.isPrimary || event.button !== 0) return;
      const rect = mobileTrigger.getBoundingClientRect();
      handleDrag = {
        pointerId: event.pointerId,
        startY: event.clientY,
        startTop: rect.top + rect.height / 2,
        moved: false,
      };
      mobileTrigger.setPointerCapture(event.pointerId);
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (!handleDrag || event.pointerId !== handleDrag.pointerId) return;
      const deltaY = event.clientY - handleDrag.startY;
      if (!handleDrag.moved && Math.abs(deltaY) < 4) return;
      handleDrag.moved = true;
      event.preventDefault();
      mobileTrigger.classList.add('is-dragging');
      moveHandleTo(handleDrag.startTop + deltaY);
    };
    const finishHandleDrag = (event: PointerEvent) => {
      if (!handleDrag || event.pointerId !== handleDrag.pointerId) return;
      if (handleDrag.moved) {
        suppressNextHandleClick = true;
        window.setTimeout(() => {
          suppressNextHandleClick = false;
        }, 0);
      }
      handleDrag = null;
      mobileTrigger.classList.remove('is-dragging');
    };
    const handleTriggerClick = (event: MouseEvent) => {
      if (!suppressNextHandleClick) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressNextHandleClick = false;
    };
    const handleTriggerKeydown = (event: KeyboardEvent) => {
      if (!mobileLayout.matches || mobileToc.open) return;
      const rect = mobileTrigger.getBoundingClientRect();
      const storedCenter = Number.parseFloat(mobileTrigger.style.getPropertyValue('--toc-handle-y'));
      const currentCenter = Number.isFinite(storedCenter)
        ? storedCenter
        : rect.top + rect.height / 2;
      let nextCenter: number | null = null;
      if (event.key === 'ArrowUp') nextCenter = currentCenter - 24;
      if (event.key === 'ArrowDown') nextCenter = currentCenter + 24;
      if (event.key === 'Home') nextCenter = 0;
      if (event.key === 'End') nextCenter = window.innerHeight;
      if (nextCenter === null) return;
      event.preventDefault();
      moveHandleTo(nextCenter);
    };
    const handleDocumentKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobileToc();
    };
    const handleTocClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('[data-post-toc-link]')) {
        closeMobileToc();
      }
    };
    const closeButton = mobileToc.querySelector('[data-close-mobile-toc]');
    let touchStart: { x: number; y: number } | null = null;
    const handleTouchStart = (event: TouchEvent) => {
      if (!mobileLayout.matches || event.touches.length !== 1) {
        touchStart = null;
        return;
      }
      const touch = event.touches.item(0);
      touchStart = touch ? { x: touch.clientX, y: touch.clientY } : null;
    };
    const handleTouchEnd = (event: TouchEvent) => {
      const touch = event.changedTouches.item(0);
      if (!mobileLayout.matches || !touchStart || !touch) return;
      const deltaX = touch.clientX - touchStart.x;
      const deltaY = touch.clientY - touchStart.y;
      const startX = touchStart.x;
      touchStart = null;
      if (Math.abs(deltaX) < 56 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
      if (!mobileToc.open && startX <= 48 && deltaX > 0) mobileToc.open = true;
      else if (mobileToc.open && deltaX < 0) closeMobileToc();
    };
    const handleMobileLayoutChange = (event: MediaQueryListEvent) => {
      if (!event.matches) mobileToc.open = false;
    };
    const handleResize = () => {
      if (!mobileLayout.matches || mobileToc.open) return;
      const storedTop = Number.parseFloat(mobileTrigger.style.getPropertyValue('--toc-handle-y'));
      if (Number.isFinite(storedTop)) moveHandleTo(storedTop);
    };

    mobileTrigger.addEventListener('pointerdown', handlePointerDown);
    mobileTrigger.addEventListener('pointermove', handlePointerMove);
    mobileTrigger.addEventListener('pointerup', finishHandleDrag);
    mobileTrigger.addEventListener('pointercancel', finishHandleDrag);
    mobileTrigger.addEventListener('click', handleTriggerClick, true);
    mobileTrigger.addEventListener('keydown', handleTriggerKeydown);
    closeButton?.addEventListener('click', closeMobileToc);
    mobileToc.addEventListener('click', handleTocClick);
    document.addEventListener('keydown', handleDocumentKeydown);
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    mobileLayout.addEventListener('change', handleMobileLayoutChange);
    window.addEventListener('resize', handleResize);

    return () => {
      mobileTrigger.removeEventListener('pointerdown', handlePointerDown);
      mobileTrigger.removeEventListener('pointermove', handlePointerMove);
      mobileTrigger.removeEventListener('pointerup', finishHandleDrag);
      mobileTrigger.removeEventListener('pointercancel', finishHandleDrag);
      mobileTrigger.removeEventListener('click', handleTriggerClick, true);
      mobileTrigger.removeEventListener('keydown', handleTriggerKeydown);
      closeButton?.removeEventListener('click', closeMobileToc);
      mobileToc.removeEventListener('click', handleTocClick);
      document.removeEventListener('keydown', handleDocumentKeydown);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
      mobileLayout.removeEventListener('change', handleMobileLayoutChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const tocItems = (className = '') => (
    <ol class={`post-toc ${className}`}>
      {headings.map((heading, index) => (
        <li class={`post-toc-item${heading.depth === 3 ? ' post-toc-item--nested' : ''}`}>
          <a
            class={`post-toc-link${index === 0 ? ' is-current' : ''}`}
            href={`#${heading.slug}`}
            aria-current={index === 0 ? 'location' : undefined}
            data-post-toc-link
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <aside class="post-toc-sidebar">
        <nav class="post-toc-nav" aria-label="Article contents">
          <div class="post-toc-header">
            <p class="post-toc-label">{label}</p>
            <output class="post-reading-progress" data-reading-progress aria-label="Reading progress">
              0.0%
            </output>
          </div>
          {tocItems()}
        </nav>
      </aside>

      <details class="post-toc-mobile" data-mobile-toc ref={mobileTocRef}>
        <summary
          class="post-toc-mobile-trigger"
          aria-label="Toggle article contents"
          aria-keyshortcuts="ArrowUp ArrowDown Home End"
          ref={mobileTriggerRef}
        >
          <span class="post-toc-mobile-indicator">
            <svg class="post-toc-mobile-ring" viewBox="0 0 44 44" aria-hidden="true">
              <circle class="post-toc-mobile-ring-track" cx="22" cy="22" r="19" pathLength="100" />
              <circle
                ref={progressRingRef}
                class="post-toc-mobile-ring-progress"
                cx="22"
                cy="22"
                r="19"
                pathLength="100"
                stroke-dasharray="100"
                stroke-dashoffset="100"
                data-reading-progress-ring
              />
            </svg>
            <svg class="post-toc-mobile-open-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
            <svg class="post-toc-mobile-close-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
            <output class="post-toc-mobile-progress" data-reading-progress aria-label="Reading progress">
              0.0%
            </output>
          </span>
        </summary>
        <button
          class="post-toc-mobile-backdrop"
          type="button"
          aria-label="Close article contents"
          data-close-mobile-toc
        />
        <nav class="post-toc-mobile-panel" aria-label="Article contents">
          <div class="post-toc-header">
            <p class="post-toc-label">{label}</p>
            <output class="post-reading-progress" data-reading-progress aria-label="Reading progress">
              0.0%
            </output>
          </div>
          {tocItems()}
        </nav>
      </details>
    </>
  );
}
