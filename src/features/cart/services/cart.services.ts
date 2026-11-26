import { apiRequest } from '../../../lib/api/client';
import { API_ENDPOINTS } from '../../../lib/api/endpoints';

export interface CartRecord {
  id: number | string;
  user_id: number | string | null;
  guest_session_token: string | null;
  cart_type: 'standard' | 'express_checkout';
  status: 'active' | 'converted' | 'abandoned' | 'merged';
  expires_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CartItemRecord {
  id: number | string;
  cart_id: number | string;
  store_id: number | string;
  source_type: 'direct_inventory' | 'rfq_quote_item';
  inventory_id: number | string | null;
  quote_item_id: number | string | null;
  vehicle_config_id: number | string | null;
  selected_fitment_criteria_json: Record<string, unknown> | null;
  quantity: number;
  added_unit_price_yer: number;
  is_selected: boolean;
  is_saved_for_later: boolean;
  created_at: string;
  updated_at: string;
}

export interface AddCartItemInput {
  store_id: number | string;
  source_type?: 'direct_inventory' | 'rfq_quote_item';
  inventory_id?: number | string | null;
  quote_item_id?: number | string | null;
  vehicle_config_id?: number | string | null;
  selected_fitment_criteria_json?: Record<string, unknown> | null;
  quantity: number;
  added_unit_price_yer: number;
}

export interface CartServiceResponse {
  cart: CartRecord;
  item: CartItemRecord;
  guest_session_token: string | null;
}

export function getOrCreateGuestCartToken(): string {
  if (typeof window === 'undefined') return '';
  const KEY = 'ghyar_guest_cart_token';
  let token = localStorage.getItem(KEY);
  if (!token) {
    token = `gst_${crypto.randomUUID().replace(/-/g, '')}`;
    localStorage.setItem(KEY, token);
  }
  return token;
}

export const CartService = {
  async AddCartItem(
    userId: number | string | null,
    cartType: 'standard' | 'express_checkout' = 'standard',
    cartItemInput: AddCartItemInput
  ): Promise<CartServiceResponse> {
    const now = new Date().toISOString();
    const guestToken = userId ? null : getOrCreateGuestCartToken();
    const sourceType = cartItemInput.source_type ?? 'direct_inventory';

    // 1. البحث عن سلة نشطة موجودة مسبقاً في /carts
    const searchQuery = userId
      ? `user_id=${encodeURIComponent(String(userId))}&cart_type=${cartType}&status=active`
      : `guest_session_token=${encodeURIComponent(String(guestToken))}&cart_type=${cartType}&status=active`;

    const existingCarts = await apiRequest<CartRecord[]>(
      `${API_ENDPOINTS.carts}?${searchQuery}`,
      { method: 'GET' }
    );

    let activeCart: CartRecord;

    if (Array.isArray(existingCarts) && existingCarts.length > 0) {
      activeCart = existingCarts[0];
    } else {
      // إنشاء سلة جديدة في جدول /carts فقط عند عدم وجود سلة نشطة
      activeCart = await apiRequest<CartRecord>(API_ENDPOINTS.carts, {
        method: 'POST',
        body: JSON.stringify({
          user_id: userId,
          guest_session_token: guestToken,
          cart_type: cartType,
          status: 'active',
          expires_at: userId
            ? null
            : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          created_at: now,
          updated_at: now,
        }),
      });
    }

    // 2. فحص هل القطعة لنفس السيارة موجودة مسبقاً في /cart_items
    const currentItems = await apiRequest<CartItemRecord[]>(
      `${API_ENDPOINTS.cartItems}?cart_id=${encodeURIComponent(String(activeCart.id))}&is_saved_for_later=false`,
      { method: 'GET' }
    );

    const inventoryId =
      sourceType === 'direct_inventory'
        ? (cartItemInput.inventory_id ?? null)
        : null;
    const quoteItemId =
      sourceType === 'rfq_quote_item'
        ? (cartItemInput.quote_item_id ?? null)
        : null;
    const vehicleConfigId = cartItemInput.vehicle_config_id ?? null;

    const existingItem = (Array.isArray(currentItems) ? currentItems : []).find(
      (item) =>
        String(item.store_id) === String(cartItemInput.store_id) &&
        item.source_type === sourceType &&
        String(item.inventory_id ?? '') === String(inventoryId ?? '') &&
        String(item.quote_item_id ?? '') === String(quoteItemId ?? '') &&
        String(item.vehicle_config_id ?? '') === String(vehicleConfigId ?? '')
    );

    let savedItem: CartItemRecord;

    if (existingItem) {
      // تحديث الكمية والسعر عبر PATCH في /cart_items/:id
      savedItem = await apiRequest<CartItemRecord>(
        `${API_ENDPOINTS.cartItems}/${existingItem.id}`,
        {
          method: 'PATCH',
          body: JSON.stringify({
            quantity:
              Number(existingItem.quantity) +
              Number(cartItemInput.quantity || 1),
            added_unit_price_yer: cartItemInput.added_unit_price_yer,
            is_selected: true,
            updated_at: now,
          }),
        }
      );
    } else {
      // إضافة سجل جديد عبر POST في /cart_items
      savedItem = await apiRequest<CartItemRecord>(API_ENDPOINTS.cartItems, {
        method: 'POST',
        body: JSON.stringify({
          cart_id: activeCart.id,
          store_id: cartItemInput.store_id,
          source_type: sourceType,
          inventory_id: inventoryId,
          quote_item_id: quoteItemId,
          vehicle_config_id: vehicleConfigId,
          selected_fitment_criteria_json:
            cartItemInput.selected_fitment_criteria_json ?? null,
          quantity: Number(cartItemInput.quantity || 1),
          added_unit_price_yer: cartItemInput.added_unit_price_yer,
          is_selected: true,
          is_saved_for_later: false,
          created_at: now,
          updated_at: now,
        }),
      });
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('ghyar-cart-updated'));
    }

    return {
      cart: activeCart,
      item: savedItem,
      guest_session_token: guestToken,
    };
  },
};