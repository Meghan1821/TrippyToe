/** Travel styles, in the order the pickers show them */
export const TIERS = [
  { key: 'budget',   label: 'Eco' },
  { key: 'midRange', label: 'Mid' },
  { key: 'luxury',   label: 'Luxe' },
];

export const tierLabel = (key) => TIERS.find(t => t.key === key)?.label ?? 'Mid';
