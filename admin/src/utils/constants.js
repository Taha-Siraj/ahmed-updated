export const ROLES = {
  ADMIN: 'admin',
  WAREHOUSE: 'warehouse',
  CUSTOMER: 'customer',
}

export const BOX_STATUSES = {
  ARRIVED: 'arrived',
  MEASURED: 'measured',
  COST_ADDED: 'cost-added',
  COMPLETED: 'completed',
}

export const ORDER_STATUSES = {
  PENDING: 'pending',
  QUOTED: 'quoted',
  APPROVED: 'approved',
  REJECTED: 'rejected',
}

export const REQUEST_STATUSES = {
  PENDING: 'pending',
  COMPLETED: 'completed',
}

export const REQUEST_TYPES = {
  PICTURE: 'picture',
  COUNT: 'count',
}

export const TRANSACTION_TYPES = {
  DEPOSIT: 'deposit',
  WITHDRAWAL: 'withdrawal',
  SERVICE_CHARGE: 'service_charge',
  ORDER_PAYMENT: 'order_payment',
  REFUND: 'refund',
}

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  PAGE_SIZES: [10, 20, 50, 100],
}

export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
}

export const STATUS_COLORS = {
  [BOX_STATUSES.ARRIVED]: 'info',
  [BOX_STATUSES.MEASURED]: 'warning',
  [BOX_STATUSES.COST_ADDED]: 'primary',
  [BOX_STATUSES.COMPLETED]: 'success',
  [ORDER_STATUSES.PENDING]: 'warning',
  [ORDER_STATUSES.QUOTED]: 'info',
  [ORDER_STATUSES.APPROVED]: 'success',
  [ORDER_STATUSES.REJECTED]: 'error',
  [REQUEST_STATUSES.PENDING]: 'warning',
  [REQUEST_STATUSES.COMPLETED]: 'success',
}

