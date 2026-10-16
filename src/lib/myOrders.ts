const ORDERS_KEY = 'kfc_my_orders';
const PHONE_KEY = 'kfc_my_phone';

export const getMyOrderNumbers = (): string[] => {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
};

export const rememberMyOrder = (orderNumber: string, phone?: string) => {
  try {
    const list = getMyOrderNumbers().filter((n) => n !== orderNumber);
    list.unshift(orderNumber);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(list.slice(0, 50)));
    if (phone) localStorage.setItem(PHONE_KEY, phone);
  } catch {
    /* ignore storage errors */
  }
};

export const getMyPhone = (): string | null => {
  try {
    return localStorage.getItem(PHONE_KEY);
  } catch {
    return null;
  }
};
