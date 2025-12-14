export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  CART: "/cart",
  CHECKOUT: "/checkout",
  MENU_DETAIL: "/menu/:id",
  ORDER_CONFIRMATION: "/order-confirmation",
  MENU_MANAGEMENT: "/menu-management",
  ORDER_MANAGEMENT: "/order-management",
};

export const API_BASE_URL = "https://localhost:7297";

export const ROLES = {
  ADMIN: "Admin",
  CUSTOMER: "Customer",
};

export const CATEGORY = ["Appetizer", "Entrée", "Dessert"];

export const SPECIAL_TAG = [
  " ",
  "Best Seller",
  "Top Rated",
  "Chef's Special",
  "New",
];

export const STORAGE_KEYS = {
  TOKEN: "token-restaurant",
  USER: "user-restaurant",
};

export const ORDER_STATUS = {
  CONFIRMED: "Confirmed",
  READY: "Ready",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export const ORDER_STATUS_OPTIONS = [
  {
    value: ORDER_STATUS.CONFIRMED,
    label: ORDER_STATUS.CONFIRMED,
    color: "info",
  },
  {
    value: ORDER_STATUS.READY,
    label: ORDER_STATUS.READY,
    color: "warning",
  },
  {
    value: ORDER_STATUS.COMPLETED,
    label: ORDER_STATUS.COMPLETED,
    color: "success",
  },
  {
    value: ORDER_STATUS.CANCELLED,
    label: ORDER_STATUS.CANCELLED,
    color: "danger",
  },
];
