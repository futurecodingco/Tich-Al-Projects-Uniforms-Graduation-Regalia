export type CategoryId =
  | 'all'
  | 'summer'
  | 'winter'
  | 'preschool'
  | 'graduation'
  | 'school'
  | 'ecd'
  | 'corporate'
  | 'workwear'
  | 'church';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  styleTag: string;
  price: number;
  bulkPrice: number;
  bulkMinQty: number;
  tag?: string;
  shortDesc: string;
  description: string;
  fabric: string;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  customizable: boolean;
  featuredOrder: number;
}

export interface CartItem {
  cartItemId: string;
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
  embroideryNote?: string;
}

export type DeliveryMethod =
  | 'courier'
  | 'paxi_standard'
  | 'paxi_express'
  | 'collection'
  | 'sadc_export';
export type PaymentMethod = 'eft' | 'collection_pay' | 'proforma_invoice';

export interface CheckoutFormData {
  fullName: string;
  institutionName: string;
  phone: string;
  email: string;
  deliveryMethod: DeliveryMethod;
  exportCountry?: 'Zimbabwe' | 'Namibia' | 'Botswana';
  paxiStoreName?: string;
  paxiPointCode?: string;
  address: string;
  suburb: string;
  city: string;
  province: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
  notes: string;
}

export interface ConfirmedOrder {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  customer: CheckoutFormData;
}

export type PageRoute =
  | { page: 'home' }
  | { page: 'shop'; category: CategoryId; style?: string }
  | { page: 'product'; productId: string }
  | { page: 'bulk' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'orders' }
  | { page: 'checkout' }
  | { page: 'magazine' };
