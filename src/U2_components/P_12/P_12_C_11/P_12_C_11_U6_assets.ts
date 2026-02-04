// Path for the placeholder image when a purchasable avatar has no data.
const p12Images = import.meta.glob('../../../static/images/P_12/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

const r = (name: string): string =>
  (p12Images[`../../../static/images/P_12/${name}`] as string) ||
  `/static/images/P_12/${name}`;

export const purchaseAvatarPlaceholder = r('P_12_E_8 (1).png');
