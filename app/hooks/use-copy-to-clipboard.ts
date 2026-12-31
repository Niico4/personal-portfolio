import { useEffect, useRef, useState } from 'react';

type CopyFeedback = {
  status: 'copied' | 'error';
};

const FEEDBACK_DURATION = 1800;

export const useCopyToClipboard = () => {
  const [feedback, setFeedback] = useState<CopyFeedback | null>(null);
  const isCopying = useRef(false);

  useEffect(() => {
    if (feedback?.status !== 'copied') return;

    const timeout = window.setTimeout(() => {
      setFeedback(null);
    }, FEEDBACK_DURATION);

    return () => window.clearTimeout(timeout);
  }, [feedback]);

  const copy = async (value: string) => {
    if (isCopying.current) return;

    isCopying.current = true;

    try {
      await navigator.clipboard.writeText(value);
      setFeedback({ status: 'copied' });
    } catch {
      setFeedback({ status: 'error' });
    } finally {
      isCopying.current = false;
    }
  };

  return {
    copy,
    isCopied: feedback?.status === 'copied',
    hasError: feedback?.status === 'error',
  };
};
