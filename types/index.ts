// Data as the browser receives it: after toJSON() or an API answer.
// JSON has no ObjectId or Date, so ids and dates are strings here.

type Saved = {
  _id: string;
  createdAt: string;
  updatedAt: string;
};

export type Category = Saved & {
  title: string;
};

export type ExtraOption = {
  _id: string;
  text: string;
  price: number;
};

export type Product = Saved & {
  title: string;
  desc: string;
  // [small, medium, large]
  prices: number[];
  // Title of the category, not its id
  category: string;
  img: string;
  extraOptions: ExtraOption[];
};

export type OrderItem = {
  _id: string;
  product: string;
  title: string;
  // Name of the size ("Small"), copied when the order was made
  size: string;
  // Names of the extras
  extras: string[];
  price: number;
  quantity: number;
};

export type Order = Saved & {
  user: string;
  customer: string;
  phoneNumber: string;
  address: string;
  items: OrderItem[];
  total: number;
  method: string;
  // Index in ORDER_STATUSES (util/constants.ts)
  status: number;
};

// The password is never sent to the browser.
export type User = Saved & {
  fullName: string;
  email: string;
  // Missing until the user fills in the profile
  phoneNumber?: string;
  address?: string;
  job?: string;
  bio?: string;
  // Only for users who signed in with GitHub or Google
  provider?: string;
  providerAccountId?: string;
};

export type Reservation = Saved & {
  fullName: string;
  phoneNumber: string;
  email: string;
  persons: number;
  // Restaurant time as entered: "2026-12-31T19:30"
  date: string;
};

// No _id: the site also shows default values that are not in the database.
export type FooterData = {
  location: string;
  email: string;
  phoneNumber: string;
  desc: string;
  day: string;
  time: string;
  socialMedia: { icon: string; link: string }[];
};

// One line of the cart (Redux and localStorage), never saved in the database.
export type CartItem = {
  // product + size + extras, see redux/cartSlice
  key: string;
  productId: string;
  title: string;
  img: string;
  category: string;
  // Index in SIZES: 0, 1 or 2
  size: number;
  extras: ExtraOption[];
  price: number;
  quantity: number;
};
