/**
 * @file src/islands/CodeCopyIsland.tsx
 * @description Code-copy Island; adds accessible copy controls to rendered Markdown code blocks.
 */
import { useEffect } from 'preact/hooks';

interface Props {
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
}

export default function CodeCopyIsland({ copyLabel, copiedLabel, failedLabel }: Props) {
  useEffect(() => {
    const article = document.querySelector<HTMLElement>('[data-post-content]');
    if (!article) return;

    const cleanups: Array<() => void> = [];
    const codeBlocks = article.querySelectorAll<HTMLPreElement>('pre');

    for (const pre of codeBlocks) {
      const code = pre.querySelector('code');
      if (!code || pre.querySelector('[data-code-copy]')) continue;

      const button = document.createElement('button');
      button.className = 'post-code-copy';
      button.type = 'button';
      button.setAttribute('aria-label', copyLabel);
      button.title = copyLabel;
      button.dataset.codeCopy = '';

      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor');
      icon.setAttribute('stroke-width', '1.7');
      icon.setAttribute('stroke-linecap', 'round');
      icon.setAttribute('stroke-linejoin', 'round');
      icon.setAttribute('aria-hidden', 'true');

      const backSheet = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      backSheet.setAttribute('x', '8');
      backSheet.setAttribute('y', '8');
      backSheet.setAttribute('width', '12');
      backSheet.setAttribute('height', '12');
      backSheet.setAttribute('rx', '1.5');
      const frontSheet = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      frontSheet.setAttribute('d', 'M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8');
      icon.append(backSheet, frontSheet);
      button.append(icon);

      let resetTimeout: number | undefined;
      const handleCopy = async () => {
        if (resetTimeout !== undefined) window.clearTimeout(resetTimeout);

        try {
          if (!navigator.clipboard) throw new Error('Clipboard access is unavailable.');
          await navigator.clipboard.writeText(code.textContent ?? '');
          button.dataset.state = 'copied';
          button.setAttribute('aria-label', copiedLabel);
          button.title = copiedLabel;
          resetTimeout = window.setTimeout(resetButton, 1800);
        } catch (error) {
          console.error('Unable to copy the code block.', error);
          button.dataset.state = 'error';
          button.setAttribute('aria-label', failedLabel);
          button.title = failedLabel;
          resetTimeout = window.setTimeout(resetButton, 3000);
        }
      };
      const resetButton = () => {
        delete button.dataset.state;
        button.setAttribute('aria-label', copyLabel);
        button.title = copyLabel;
      };

      button.addEventListener('click', handleCopy);
      pre.append(button);
      cleanups.push(() => {
        if (resetTimeout !== undefined) window.clearTimeout(resetTimeout);
        button.removeEventListener('click', handleCopy);
        button.remove();
      });
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [copyLabel, copiedLabel, failedLabel]);

  return null;
}
