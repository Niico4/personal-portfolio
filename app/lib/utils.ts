import { createCn } from 'cn/engine';

import tables from './cn-tables';

export const cn = createCn(tables);

export const mergeStateClassName = <State>(
  base: string,
  className?: string | ((state: State) => string | undefined),
) => {
  return typeof className === 'function'
    ? (state: State) => cn(base, className(state))
    : cn(base, className);
};
