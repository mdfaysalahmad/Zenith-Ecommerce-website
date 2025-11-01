
import React, { useState, useContext } from 'react';
import { CartContext } from '../App';
import { submitOrder } from '../services/api';
import { useToast } from '../hooks/useToast';

type CheckoutProps = {
  navigateTo: (page: string) => void;
};

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, id, ...props }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium mb-1">{label}</label>
    <input id={id} {...props} className="w-full px-3 py-2 rounded-md bg-secondary border border-primary focus:outline-none focus:ring-2 focus:ring-accent" />
  </div>
);

export const Checkout: React.FC<CheckoutProps> = ({ navigateTo }) => {
  const cartContext = useContext(CartContext);
  const { addToast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = cartContext?.cartTotal ?? 0;
  const tax = subtotal * 0.08;
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cartContext || cartContext.cart.length === 0) return;

    setIsProcessing(true);
    try {
      await submitOrder({
        items: cartContext.cart,
        status: 'Pending',
        total,
      });
      addToast({ title: 'Order Placed!', description: 'Your order has been successfully submitted.', type: 'success' });
      cartContext.clearCart();
      setOrderComplete(true);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      addToast({ title: 'Order Failed', description: errorMessage, type: 'error' });
    } finally {
      setIsProcessing(false);
    }
  };

  if (orderComplete) {
    return (
        <div className="container mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-16 w-16 text-green-500 mx-auto mb-4"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <h1 className="text-3xl font-bold">Thank you for your order!</h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">A confirmation email has been sent. You can view your order history in your profile.</p>
            <button onClick={() => navigateTo('products')} className="mt-8 bg-accent text-accent-foreground font-semibold py-3 px-8 rounded-md hover:bg-accent/90">
                Continue Shopping
            </button>
        </div>
    );
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-center mb-12">Checkout</h1>
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div className="bg-secondary p-8 rounded-lg order-last lg:order-first">
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
          <div className="space-y-4">
            {cartContext?.cart.map(item => (
              <div key={item.product.id} className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-16 h-16 rounded-md object-cover"/>
                    <div>
                        <p className="font-semibold">{item.product.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                    </div>
                </div>
                <p className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-primary pt-6 space-y-2">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Taxes</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="flex justify-between text-lg font-bold mt-4 border-t border-primary pt-4"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
        {/* Checkout Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
            <div>
                <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="First Name" id="firstName" type="text" required />
                    <Input label="Last Name" id="lastName" type="text" required />
                    <Input label="Address" id="address" type="text" className="sm:col-span-2" required/>
                    <Input label="City" id="city" type="text" required/>
                    <Input label="State" id="state" type="text" required/>
                    <Input label="Zip Code" id="zip" type="text" required/>
                </div>
            </div>
             <div>
                <h2 className="text-xl font-semibold mb-4">Payment Details (Test Mode)</h2>
                <div className="space-y-4">
                    <Input label="Card Number" id="cardNumber" type="text" placeholder="4242 4242 4242 4242" required/>
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Expiration (MM/YY)" id="expiry" type="text" placeholder="MM/YY" required/>
                        <Input label="CVC" id="cvc" type="text" placeholder="123" required/>
                    </div>
                </div>
            </div>
            <button type="submit" disabled={isProcessing || (cartContext?.cart.length ?? 0) === 0} className="w-full bg-accent text-accent-foreground font-semibold py-3 px-8 rounded-md hover:bg-accent/90 disabled:bg-gray-400 disabled:cursor-not-allowed">
                {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
            </button>
        </form>
      </div>
    </div>
  );
};
