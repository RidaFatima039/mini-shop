import { useEffect, useMemo, useState } from "react";
import { createOrder, fetchProducts } from "./api";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setMessage("Could not fetch products."))
      .finally(() => setLoading(false));
  }, []);

  const cartItems = useMemo(() => {
    return products
      .filter((p) => (cart[p.id] || 0) > 0)
      .map((p) => ({
        ...p,
        quantity: cart[p.id],
        lineTotal: Number(p.price) * cart[p.id]
      }));
  }, [products, cart]);

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2),
    [cartItems]
  );
  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  function updateQty(productId, value) {
    setCart((prev) => ({ ...prev, [productId]: Math.max(0, value) }));
  }

  function addToCart(productId) {
    setCart((prev) => ({ ...prev, [productId]: (prev[productId] || 0) + 1 }));
  }

  async function handleCheckout(e) {
    e.preventDefault();
    const items = cartItems.map((item) => ({
      product_id: Number(item.id),
      quantity: item.quantity
    }));

    if (!items.length) {
      setMessage("Add at least one item.");
      return;
    }

    try {
      const order = await createOrder({
        customer_name: name,
        customer_email: email,
        items
      });
      setMessage(`Order #${order.id} placed successfully.`);
      setCart({});
      setName("");
      setEmail("");
    } catch {
      setMessage("Checkout failed.");
    }
  }

  return (
    <main className="container">
      <header className="topbar">
        <div>
          <h1>Mini Shop</h1>
          <p>Trending gadgets and accessories</p>
        </div>
        <div className="cart-badge">Cart: {totalItems} item(s)</div>
      </header>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="layout">
          <section className="grid">
            {products.map((p) => (
              <article className="card" key={p.id}>
                <img src={p.image_url} alt={p.name} />
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <strong>${p.price}</strong>
                <div className="qty">
                  <button onClick={() => updateQty(p.id, (cart[p.id] || 0) - 1)}>-</button>
                  <span>{cart[p.id] || 0}</span>
                  <button onClick={() => updateQty(p.id, (cart[p.id] || 0) + 1)}>+</button>
                </div>
                <button className="add-btn" onClick={() => addToCart(p.id)}>
                  Add to Cart
                </button>
              </article>
            ))}
          </section>

          <aside className="checkout">
            <h2>Your Cart</h2>
            {!cartItems.length ? (
              <p>No items yet. Add products to start checkout.</p>
            ) : (
              <div className="cart-list">
                {cartItems.map((item) => (
                  <div className="cart-row" key={item.id}>
                    <div>
                      <h4>{item.name}</h4>
                      <p>
                        {item.quantity} x ${item.price}
                      </p>
                    </div>
                    <strong>${item.lineTotal.toFixed(2)}</strong>
                  </div>
                ))}
              </div>
            )}

            <p className="total">Total: ${total}</p>
            <form onSubmit={handleCheckout}>
              <input
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                placeholder="Your Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Place Order</button>
            </form>
            {message && <p className="message">{message}</p>}
          </aside>
        </div>
      )}
    </main>
  );
}

export default App;
