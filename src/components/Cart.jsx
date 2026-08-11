import React, { useState } from 'react';

const escapePdfText = (text) =>
  String(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');

const createReceiptPdf = (receiptData) => {
  const itemLines = receiptData.items
    .map((item) => {
      const priceValue = Number(String(item.price).replace(/[$,]/g, '')) || 0;
      const lineTotal = priceValue * item.quantity;
      return `• ${item.title} x${item.quantity}    $${lineTotal.toFixed(2)}`;
    })
    .join('\n');

  const headerLines = [
    'CHIC LIGHTING',
    'BANK PAYMENT RECEIPT',
    '',
    `Receipt No: ${receiptData.orderId}`,
    `Date: ${receiptData.date}`,
    `Beneficiary: ${receiptData.customerName}`,
    `Email: ${receiptData.email}`,
  ];

  const summaryLines = [
    '',
    'Transaction Summary',
    '-------------------',
    itemLines || 'No items',
    '',
    `Subtotal: $${receiptData.subtotal.toFixed(2)}`,
    `Handling Fee: $${receiptData.shipping.toFixed(2)}`,
    `Total Charged: $${receiptData.total.toFixed(2)}`,
    '',
    'Payment Method: VISA •••• 4242',
    'Status: Approved',
    'Thank you for banking with Chic Lighting.',
  ];

  const lines = [...headerLines, ...summaryLines];

  const textCommands = lines
    .map((line, index) => {
      const escapedLine = escapePdfText(line);
      const y = 760 - index * 14;
      return `BT /F1 11 Tf 50 ${y} Td (${escapedLine}) Tj ET`;
    })
    .join('\n');

  const contentStream = `${textCommands}`;
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [];

  objects.forEach((objectContent, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${objectContent}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  offsets.forEach((offset) => {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  });

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
};

function Cart({ cartItems = [], onUpdateCartItem, onRemoveFromCart, onClearCart, onClose }) {
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const subtotal = cartItems.reduce((sum, item) => {
    const priceValue = Number(String(item.price).replace(/[$,]/g, '')) || 0;
    return sum + priceValue * item.quantity;
  }, 0);

  const shipping = subtotal > 0 ? 45 : 0;
  const total = subtotal + shipping;
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === 'cardNumber') {
      const digits = value.replace(/\D/g, '').slice(0, 16);
      const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
      setFormData((prev) => ({ ...prev, cardNumber: formatted }));
      return;
    }

    if (name === 'cvv') {
      const digits = value.replace(/\D/g, '').slice(0, 4);
      setFormData((prev) => ({ ...prev, cvv: digits }));
      return;
    }

    if (name === 'expiry') {
      const digits = value.replace(/\D/g, '').slice(0, 4);
      let formatted = digits;

      if (digits.length > 2) {
        formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
      } else if (digits.length > 0) {
        formatted = digits;
      }

      setFormData((prev) => ({ ...prev, expiry: formatted }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    setIsProcessing(true);

    window.setTimeout(() => {
      const orderId = `CHIC-${Date.now().toString().slice(-6)}`;
      const nextReceipt = {
        orderId,
        date: new Date().toLocaleDateString(),
        customerName: formData.name,
        email: formData.email,
        items: cartItems,
        subtotal,
        shipping,
        total,
      };

      setReceipt(nextReceipt);
      setCheckoutStep('success');
      setIsProcessing(false);
      onClearCart();
    }, 1400);
  };

  const handleDownloadReceipt = () => {
    if (!receipt) return;

    const pdfBlob = createReceiptPdf(receipt);
    const url = window.URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `receipt-${receipt.orderId}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };

  const openCheckout = () => {
    if (cartItems.length === 0) return;
    setCheckoutStep('checkout');
  };

  const handleRemoveItem = (id) => {
    onRemoveFromCart(id);

    if (cartItems.length === 1) {
      onClose();
    }
  };

  const resetFlow = () => {
    setCheckoutStep('cart');
    setFormData({
      name: '',
      email: '',
      address: '',
      cardNumber: '',
      expiry: '',
      cvv: '',
    });
    setReceipt(null);
    setIsProcessing(false);
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-box" onClick={(event) => event.stopPropagation()}>
        <div className="cart-header">
          <div>
            <h3>{checkoutStep === 'checkout' ? 'Secure Checkout' : checkoutStep === 'success' ? 'Payment Complete' : 'Your Cart'}</h3>
            <p>
              {checkoutStep === 'checkout'
                ? 'Simulated payment — no real charges will be made.'
                : checkoutStep === 'success'
                  ? 'Your order is confirmed.'
                  : totalItems > 0
                    ? `${totalItems} item${totalItems > 1 ? 's' : ''}`
                    : 'No items yet'}
            </p>
          </div>
          <button className="cart-close" onClick={onClose} type="button">
            ×
          </button>
        </div>

        {checkoutStep === 'checkout' ? (
          <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
            <label>
              Full name
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Ava Thompson" required />
            </label>

            <label>
              Email
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="ava@email.com" required />
            </label>

            <label>
              Delivery address
              <textarea name="address" value={formData.address} onChange={handleChange} placeholder="5 Oluyole Street, Jericho, Ibadan, Oyo State, Nigeria" required />
            </label>

            <label>
              Card number
              <input
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                placeholder="4242 4242 4242 4242"
                inputMode="numeric"
                maxLength="19"
                required
              />
            </label>

            <div className="checkout-inline-fields">
              <label>
                Expiry
                <input
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleChange}
                  placeholder="08/25"
                  inputMode="numeric"
                  maxLength="5"
                  required
                />
              </label>
              <label>
                CVV
                <input
                  type="password"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  placeholder="123"
                  inputMode="numeric"
                  maxLength="3"
                  required
                />
              </label>
            </div>

            <div className="checkout-summary">
              <span>Subtotal</span>
              <strong>${subtotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong>
            </div>
            <div className="checkout-summary">
              <span>Shipping</span>
              <strong>${shipping.toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong>
            </div>
            <div className="checkout-summary total-row">
              <span>Total</span>
              <strong>${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong>
            </div>

            <div className="cart-actions">
              <button className="cart-clear" type="button" onClick={() => setCheckoutStep('cart')}>
                Back
              </button>
              <button className="cart-checkout" type="submit" disabled={isProcessing}>
                {isProcessing ? 'Processing...' : 'Pay now'}
              </button>
            </div>
          </form>
        ) : checkoutStep === 'success' ? (
          <div className="checkout-success">
            <div className="success-badge">✓</div>
            <h4>Payment successful</h4>
            <p>Your order has been placed and a receipt is ready to download.</p>

            <div className="receipt-card">
              <p><strong>Order ID:</strong> {receipt?.orderId}</p>
              <p><strong>Customer:</strong> {receipt?.customerName}</p>
              <p><strong>Total:</strong> ${receipt?.total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
            </div>

            <div className="cart-actions">
              <button className="cart-clear" type="button" onClick={resetFlow}>
                Back to cart
              </button>
              <button className="cart-checkout" type="button" onClick={handleDownloadReceipt}>
                Download PDF receipt
              </button>
            </div>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <span>Add a few statement pieces to get started.</span>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => {
                const priceValue = Number(String(item.price).replace(/[$,]/g, '')) || 0;
                const lineTotal = priceValue * item.quantity;

                return (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.title} />

                    <div className="item-details">
                      <div className="item-top">
                        <h4>{item.title}</h4>
                        <button className="remove-btn" onClick={() => handleRemoveItem(item.id)} type="button">
                          Remove
                        </button>
                      </div>

                      <p>{item.material}</p>

                      <div className="item-actions">
                        <div className="quantity-controls">
                          <button onClick={() => onUpdateCartItem(item.id, -1)} type="button">
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => onUpdateCartItem(item.id, 1)} type="button">
                            +
                          </button>
                        </div>

                        <strong>${lineTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cart-footer">
              <div className="cart-summary">
                <span>Subtotal</span>
                <strong>${subtotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong>
              </div>
              <div className="cart-summary">
                <span>Shipping</span>
                <strong>${shipping.toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong>
              </div>
              <div className="cart-summary total-row">
                <span>Total</span>
                <strong>${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong>
              </div>

              <div className="cart-actions">
                <button className="cart-clear" onClick={onClearCart} type="button">
                  Clear Cart
                </button>
                <button className="cart-checkout" type="button" onClick={openCheckout}>
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
