import { useState, FormEvent } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { Product } from '../data/layuniData';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const FREE_DELIVERY_THRESHOLD = 15.0;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceBHD * item.quantity,
    0
  );
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : 1.5;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      return;
    }
    const orderNum = `LAY-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmedId(orderNum);
    onClearCart();
    setCheckoutMode(false);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
  };

  const handleClose = () => {
    setOrderConfirmedId(null);
    setCheckoutMode(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Top Bar */}
        <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
          <h2 className="text-[15px] font-semibold tracking-[0.14em] uppercase text-[#1A1A1A]">
            Your Bag
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Order Confirmation State */}
        {orderConfirmedId ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
            <CheckCircle2 className="w-12 h-12 text-[#1A1A1A] mb-4" aria-hidden="true" />
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#666563]">
              Order Confirmed
            </p>
            <h3 className="mt-2 text-[22px] font-semibold text-[#1A1A1A]">
              Thank you for choosing Layuni
            </h3>
            <p className="mt-3 text-[14px] text-[#52514F] max-w-xs">
              Order <span className="font-semibold text-[#1A1A1A] tabular-nums">{orderConfirmedId}</span> is confirmed and preparing for Bahrain delivery.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-8 px-7 py-3 rounded-full bg-[#1A1A1A] text-white text-[12px] font-semibold tracking-[0.14em] uppercase cursor-pointer hover:bg-black/85"
            >
              Continue Browsing
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
            <p className="font-editorial-italic text-[24px] text-[#1A1A1A]">
              Your bag is empty
            </p>
            <p className="mt-2 text-[14px] text-[#666563] max-w-xs">
              Explore our Bahrain-crafted lip care essentials and signature keepsake gifts.
            </p>
            <a
              href="#collection"
              onClick={handleClose}
              className="mt-6 px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-black/85 transition-colors"
            >
              Shop Our Collection
            </a>
          </div>
        ) : (
          <>
            {/* Free Shipping Progress */}
            <div className="px-6 py-3.5 bg-[#FAF9F6] border-b border-black/8">
              <p className="text-[12px] text-[#42413F]">
                {remainingForFree === 0 ? (
                  <span className="font-medium text-[#1A1A1A]">
                    Complimentary Bahrain delivery unlocked.
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <span className="font-semibold tabular-nums text-[#1A1A1A]">
                      BHD {remainingForFree.toFixed(3)}
                    </span>{' '}
                    for complimentary Bahrain delivery.
                  </span>
                )}
              </p>
              <div className="mt-2 h-1 w-full bg-black/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1A1A1A] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Body: Cart Items OR Delivery Verification Form */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkoutMode ? (
                <form id="layuni-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-black/8">
                    <h3 className="text-[14px] font-semibold text-[#1A1A1A]">
                      Delivery Details (Cash on Delivery / Card)
                    </h3>
                    <button
                      type="button"
                      onClick={() => setCheckoutMode(false)}
                      className="text-[12px] underline text-[#666563] hover:text-[#1A1A1A] cursor-pointer"
                    >
                      Edit Bag
                    </button>
                  </div>

                  <div>
                    <label htmlFor="checkout-name" className="block text-[12px] font-medium text-[#42413F] mb-1">
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Amira Al Khalifa"
                      className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="checkout-phone" className="block text-[12px] font-medium text-[#42413F] mb-1">
                      Mobile Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+973 3XXX XXXX"
                      className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="checkout-address" className="block text-[12px] font-medium text-[#42413F] mb-1">
                      Delivery Address (Block, Road, Building)
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={3}
                      required
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Riffa / Manama / Saar, Kingdom of Bahrain"
                      className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </form>
              ) : (
                <ul className="divide-y divide-black/8">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="py-4 flex gap-4">
                      <div className="w-20 h-20 rounded-xl bg-[#F3F1ED] overflow-hidden shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[14px] font-semibold text-[#1A1A1A] truncate">
                            {product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#666563] hover:text-[#1A1A1A] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[12px] text-[#666563] mt-0.5">
                          {product.category}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-black/12 rounded-full">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="w-7 h-7 flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-[12px] font-semibold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="w-7 h-7 flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-[13px] font-semibold tabular-nums text-[#1A1A1A]">
                            BHD {(product.priceBHD * quantity).toFixed(3)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            <div className="px-6 py-5 border-t border-black/10 bg-[#FAF9F6] space-y-3">
              <div className="flex items-center justify-between text-[13px] text-[#52514F]">
                <span>Subtotal</span>
                <span className="tabular-nums">BHD {subtotal.toFixed(3)}</span>
              </div>
              <div className="flex items-center justify-between text-[13px] text-[#52514F]">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'Complimentary' : `BHD ${deliveryFee.toFixed(3)}`}
                </span>
              </div>
              <div className="flex items-center justify-between text-[15px] font-semibold text-[#1A1A1A] pt-2 border-t border-black/8">
                <span>Total</span>
                <span className="tabular-nums">BHD {total.toFixed(3)}</span>
              </div>

              {checkoutMode ? (
                <button
                  type="submit"
                  form="layuni-checkout-form"
                  className="w-full mt-2 bg-[#1A1A1A] text-white rounded-full py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-black/85 transition-colors cursor-pointer"
                >
                  Confirm Order · BHD {total.toFixed(3)}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCheckoutMode(true)}
                  className="w-full mt-2 bg-[#1A1A1A] text-white rounded-full py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-black/85 transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
