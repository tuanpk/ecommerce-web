/** ref: ontology/16-commerce-domain.yaml — CartItem */
export interface CartItem {
  /** ID dòng hàng trong giỏ */
  id: string;
  /** ID sản phẩm/variant */
  productId: string;
  name: string;
  imageUrl: string;
  /** Đơn giá — integer minor units (VND) */
  unitPriceVnd: number;
  quantity: number;
}

export interface CartPageProps {
  items: CartItem[];
  /** Cập nhật số lượng — trả về Promise để hỗ trợ optimistic/pending state */
  onUpdateQuantity?: (itemId: string, quantity: number) => void | Promise<void>;
  /** Xóa dòng hàng khỏi giỏ */
  onRemoveItem?: (itemId: string) => void | Promise<void>;
}
