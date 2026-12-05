const HERO_INTRO_SCRIPT = `(() => {
  const STORAGE_KEY = 'portfolio:home-intro';
  const CLEANUP_TIMEOUT = 2000;

  const marker = document.currentScript?.parentElement;
  const hero = marker?.parentElement;

  if (
    !marker ||
    !hero ||
    document.readyState !== 'loading' ||
    hero.querySelector('header')
  ) return;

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

    if (!isEligibleNavigation) return;

    const shouldSkip =
      location.hash ||
      document.hidden ||
      scrollY !== 0 ||
      reducedMotion.matches ||
      (
        !isPreview &&
        (
          navigator.userActivation?.hasBeenActive ||
          performance.getEntriesByName(
            'first-contentful-paint',
            'paint'
          ).length > 0
        )
      );

    if (shouldSkip) return;

    if (!isPreview && sessionStorage.getItem(STORAGE_KEY)) return;

    const controller = new AbortController();

    const options = {
      capture: true,
      passive: true,
      signal: controller.signal,
    };

    let timeout;

    stop = () => {
      marker.removeAttribute('data-drawing');
      clearTimeout(timeout);
      controller.abort();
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
  } catch {
    // Fail open: preserve the server-rendered interface.
    stop?.();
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
