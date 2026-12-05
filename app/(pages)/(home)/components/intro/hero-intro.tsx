const HERO_INTRO_SCRIPT = `(() => {
  const STORAGE_KEY = 'portfolio:home-intro';
  const CLEANUP_TIMEOUT = 2000;

  const marker = document.currentScript?.parentElement;
  const hero = marker?.parentElement;

  const isDebug =
    new URLSearchParams(location.search).get('intro') === 'debug';

  const report = (reason) => {
    if (isDebug) {
      document.documentElement.dataset.introDebug = reason;
    }
  };

  report('Script executed');

  if (!marker || !hero) return report('Missing marker or hero');
  if (document.readyState !== 'loading') return report('Late execution');
  if (hero.querySelector('header')) return report('Header already rendered');

  let stop;

  try {
    const navigation = performance.getEntriesByType('navigation')[0];
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

    const isPreview =
      ${process.env.NODE_ENV === 'development'} &&
      new URLSearchParams(location.search).get('intro') === 'preview';

    const isEligibleNavigation =
      navigation &&
      (
        navigation.type === 'navigate' ||
        (isPreview && navigation.type === 'reload')
      ) &&
      new URL(navigation.name).pathname === '/' &&
      location.pathname === '/';

    if (!isEligibleNavigation) {
      return report('Navigation: ' + (navigation?.type ?? 'missing'));
    }

    if (location.hash) return report('Hash');
    if (document.hidden) return report('Document hidden');
    if (scrollY !== 0) return report('Scroll: ' + scrollY);
    if (reducedMotion.matches) return report('Reduced motion');

    if (!isPreview && navigator.userActivation?.hasBeenActive) {
      return report('User activation');
    }

    if (!isPreview && sessionStorage.getItem(STORAGE_KEY)) {
      return report('Already played');
    }

    const controller = new AbortController();

    const options = {
      capture: true,
      passive: true,
      signal: controller.signal,
    };

    let timeout;
    const startedAt = performance.now();

    stop = (event) => {
      marker.removeAttribute('data-drawing');
      clearTimeout(timeout);
      controller.abort();

      report(
        (event?.type ?? 'Cleanup') +
        ' after ' +
        Math.round(performance.now() - startedAt) +
        'ms'
      );
    };

    const interruptionEvents = [
      'focusin',
      'pointerdown',
      'keydown',
      'scroll',
      'pagehide',
    ];

    for (const event of interruptionEvents) {
      window.addEventListener(event, stop, options);
    }

    document.addEventListener('visibilitychange', stop, options);
    reducedMotion.addEventListener('change', stop, options);

    timeout = setTimeout(stop, CLEANUP_TIMEOUT);

    if (!isPreview) sessionStorage.setItem(STORAGE_KEY, '1');

    marker.setAttribute('data-drawing', '');
    report('Intro started');
  } catch (error) {
    stop?.();
    report('Error: ' + error.message);
  }
})();`;

export function HeroIntro() {
  return (
    <div
      hidden
      data-hero-intro=""
      suppressHydrationWarning
      // biome-ignore lint/security/noDangerouslySetInnerHtml: Static bootstrap with no user-controlled input.
      dangerouslySetInnerHTML={{
        __html: `<script>${HERO_INTRO_SCRIPT}</script>`,
      }}
    />
  );
}
