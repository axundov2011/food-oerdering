export const SIZES = ["Small", "Medium", "Large"];
export const ORDER_STATUSES = ["Payment", "Preparing", "On the way", "Delivered"];
export const SOCIAL_ICONS = ["facebook", "twitter", "instagram", "linkedin", "pinterest"];
export const MAX_QUANTITY = 50;

export const formatPrice = (value) => `$${Number(value).toFixed(2)}`;
