// "as const": TypeScript remembers the exact values, not just string[].
export const SIZES = ["Small", "Medium", "Large"] as const;
export const ORDER_STATUSES = ["Payment", "Preparing", "On the way", "Delivered"] as const;
export const SOCIAL_ICONS = ["facebook", "twitter", "instagram", "linkedin", "pinterest"] as const;
export const MAX_QUANTITY = 50;

export const formatPrice = (value: number) => `$${Number(value).toFixed(2)}`;
