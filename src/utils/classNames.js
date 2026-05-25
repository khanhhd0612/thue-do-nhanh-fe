export function classNames(...classes) {
  return classes
    .flatMap((value) => {
      if (!value) return [];
      if (Array.isArray(value)) return value;
      if (typeof value === 'object') {
        return Object.entries(value)
          .filter(([, active]) => Boolean(active))
          .map(([name]) => name);
      }
      return [value];
    })
    .filter(Boolean)
    .join(' ');
}
