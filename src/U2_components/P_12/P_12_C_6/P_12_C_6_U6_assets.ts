const p12Images = import.meta.glob('../../../static/images/P_12/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

const r = (name: string): string =>
  (p12Images[`../../../static/images/P_12/${name}`] as string) ||
  `/static/images/P_12/${name}`;

export const defaultSystemAvatars = [
  { id: 'default-1', src: r('P_12_E_8 (1).png'), type: 'system' },
  { id: 'default-2', src: r('P_12_E_8 (2).png'), type: 'system' },
  { id: 'default-3', src: r('P_12_E_8 (3).png'), type: 'system' },
  { id: 'default-4', src: r('P_12_E_8 (4).png'), type: 'system' },
  { id: 'default-5', src: r('P_12_E_8 (5).png'), type: 'system' },
];
