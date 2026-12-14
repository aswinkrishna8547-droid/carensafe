"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  Headphones,
  Heart,
  Leaf,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "lucide-react";
import type { StoreProduct } from "@/db/products";

type StorefrontProps = {
  products: StoreProduct[];
  databaseStatus: string;
};

type CartLine = { product: StoreProduct; quantity: number };

const benefits = [
  { icon: Truck, title: "Free Shipping", detail: "Above ₹390" },
  { icon: ShieldCheck, title: "Trusted Quality", detail: "100% Safe & Reliable" },
  { icon: Leaf, title: "Pure Cotton", detail: "Gentle on Skin" },
  { icon: Headphones, title: "Dedicated Support", detail: "We're Here to Help" },
];

function formatPrice(pricePaise: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(pricePaise / 100);
}

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand-mark${light ? " brand-mark-light" : ""}`} href="#home" aria-label="CareNSafe home">
      <Image className="brand-logo" src="/carensafe-logo.png" alt="" width={555} height={436} />
    </a>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <Image
        className="hero-banner-image"
        src="/carensafe-hero.png"
        alt=""
        fill
        priority
        sizes="(max-width: 650px) 100vw, 1120px"
      />
    </div>
  );
}

function ProductPack({ variant, count }: { variant: string; count: string }) {
  return (
    <div className={`product-pack pack-${variant}`} aria-label={`${count} pad pack illustration`}>
      <div className="pack-topline"><span>CareNSafe</span><span>100% cotton</span></div>
      <div className="pack-center">
        <span className="pack-kicker">COMBO PACK</span>
        <strong>{count} PADS</strong>
        <span>PREMIUM COTTON</span>
      </div>
      <div className="pack-flower">✿</div>
      <div className="pack-bottom">SOFT • SAFE • COMFORTABLE</div>
    </div>
  );
}

export function Storefront({ products, databaseStatus }: StorefrontProps) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotalPaise = cart.reduce(
    (total, item) => total + item.product.pricePaise * item.quantity,
    0,
  );

  useEffect(() => {
    if (!cartOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCartOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [cartOpen]);

  function addToCart(product: StoreProduct, openCart = false) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.product.slug === product.slug);
      if (existing) {
        return currentCart.map((item) =>
          item.product.slug === product.slug
            ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
            : item,
        );
      }
      return [...currentCart, { product, quantity: 1 }];
    });
    setStatusMessage(`${product.name} added to your bag.`);
    if (openCart) setCartOpen(true);
  }

  function changeQuantity(productSlug: string, change: number) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.product.slug === productSlug
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0 && item.quantity <= 10),
    );
  }

  return (
    <main id="home" className="storefront">
      <header className="site-header">
        <div className="header-main">
          <BrandMark />
          <nav className="main-nav" aria-label="Main navigation">
            <a className="nav-active" href="#home">Home</a>
            <a href="#products">Products <span className="nav-caret">⌄</span></a>
            <a href="#about">About</a>
            <a href="#why-care">Why CareNSafe?</a>
            <a href="#reviews">FAQs</a>
            <a href="#footer">Contact</a>
          </nav>
          <div className="header-actions">
            <a href="#products" aria-label="Search products"><Search /></a>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag, ${cartCount} items`}
              className="bag-link"
            >
              <ShoppingBag /><span>{cartCount}</span>
            </button>
          </div>
        </div>
        <div className="shipping-strip">
          <span><Truck size={15} /> Free shipping above ₹390</span>
          <i />
          <span><ShieldCheck size={15} /> Trusted by millions</span>
        </div>
      </header>

      <div className="store-content">
        <section className="hero-section" id="about">
          <div className="hero-copy">
            <span className="eyebrow"><Heart size={13} fill="currentColor" /> CareNSafe Essentials</span>
            <h1>Designed for Comfort.<br />Crafted with <em>Pure Cotton.</em></h1>
            <p>Shop reliable wellness and everyday comfort products with fast shipping and trusted quality.</p>
            <a className="primary-button" href="#products">Explore Products <ArrowRight size={16} /></a>
            <div className="hero-pagination" aria-label="Slide 1 of 4"><b /><span /><span /><span /></div>
          </div>
          <HeroArtwork />
        </section>

        <section className="benefit-row" id="why-care" aria-label="Shopping benefits">
          {benefits.map(({ icon: Icon, title, detail }) => (
            <div className="benefit" key={title}>
              <span className="benefit-icon"><Icon size={22} strokeWidth={2.5} /></span>
              <span><strong>{title}</strong><small>{detail}</small></span>
            </div>
          ))}
        </section>

        <section className="product-section" id="products">
          <div className="section-intro">
            <span className="eyebrow eyebrow-purple"><Heart size={12} fill="currentColor" /> Value Pack</span>
            <h2>Value Pack -<br />Free Shipping</h2>
            <p>Top picks our customers love.</p>
            <a className="primary-button button-small" href="#combos">Shop Value Packs <ArrowRight size={14} /></a>
            <div className="section-cotton" aria-hidden="true">✿</div>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.slug}>
                <span className={`product-tag tag-${product.variant}`}>{product.tag}</span>
                <div className="product-image">
                  <ProductPack variant={product.variant} count={product.count} />
                </div>
                <span className="product-name">{product.name} | {product.detail}</span>
                <p className="product-description">{product.description}</p>
                <div className="product-buy-row">
                  <strong>{formatPrice(product.pricePaise)} <small>INR</small></strong>
                  <button
                    type="button"
                    className="cart-button"
                    aria-label={`Add ${product.name} to cart`}
                    onClick={() => addToCart(product)}
                  ><ShoppingBag size={15} /></button>
                  <button type="button" className="buy-button" onClick={() => addToCart(product, true)}>
                    <ShoppingBag size={14} /> Add to Bag
                  </button>
                </div>
              </article>
            ))}
            {products.length === 0 && (
              <p className="empty-products">No active products are available yet. Seed the catalog to get started.</p>
            )}
          </div>
        </section>

        <section className="combo-section" id="combos">
          <div className="combo-copy">
            <span className="eyebrow eyebrow-purple">Made for every month</span>
            <h2>Combo Packs</h2>
            <p>More Savings. More Comfort.</p>
            <a className="primary-button button-small" href="#products">View All Combos <ArrowRight size={14} /></a>
          </div>
          <div className="combo-showcase">
            {products.slice(0, 2).map((product) => (
              <div className="combo-card" key={product.slug}>
                <span className="combo-caption">{product.detail.split("|").at(-1)?.trim()}</span>
                <ProductPack variant={product.variant} count={product.count} />
              </div>
            ))}
            <div className="combo-leaf">✿</div>
          </div>
        </section>

        <section className="review-section" id="reviews">
          <div className="review-stars" aria-label="5 out of 5 stars">
            <Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" />
          </div>
          <div className="review-copy">
            <span className="eyebrow eyebrow-purple">Loved by our community</span>
            <h2>What Our Customers Say</h2>
            <blockquote>“Super soft and highly absorbent. Delivery was on time. Highly recommended!”</blockquote>
            <p className="review-author">— Priya S. <span>★★★★★</span></p>
          </div>
          <div className="review-controls" aria-label="Customer review carousel">
            <button type="button" aria-label="Previous review" disabled><ChevronRight className="chevron-back" size={16} /></button>
            <button type="button" aria-label="Next review" disabled><ChevronRight size={16} /></button>
          </div>
          <div className="review-avatar" aria-hidden="true">PS</div>
        </section>
      </div>

      <footer className="site-footer" id="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandMark light />
            <p>Stay Fresh. Stay Confident.</p>
          </div>
          <div className="footer-links">
            <strong>Quick Links</strong>
            <a href="#home">Home</a><a href="#products">Products</a><a href="#about">About</a><a href="#reviews">FAQs</a><a href="#footer">Contact</a>
          </div>
          <div className="footer-contact">
            <strong>Need Help?</strong>
            <a href="tel:+919876543210">☎ &nbsp;+91 98765 43210</a>
            <a href="mailto:support@carensafe.com">✉ &nbsp;support@carensafe.com</a>
          </div>
          <div className="newsletter">
            <strong>Subscribe to our Newsletter</strong>
            <p>Newsletter sign-up is coming soon.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 CareNSafe. All rights reserved.</span>
          <span className="database-status" aria-live="polite">
            <span className={databaseStatus === "Database connected" ? "status-dot status-online" : "status-dot"} />
            {databaseStatus}
          </span>
          <div><a href="#footer">Privacy Policy</a><i /> <a href="#footer">Terms &amp; Conditions</a></div>
        </div>
      </footer>

      <p className="store-status-message" role="status" aria-live="polite">{statusMessage}</p>

      {cartOpen && (
        <div
          className="drawer-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCartOpen(false);
          }}
        >
          <section className="store-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-heading">
            <div className="drawer-heading">
              <div>
                <span className="eyebrow eyebrow-purple">CareNSafe</span>
                <h2 id="cart-heading">Your bag</h2>
              </div>
              <button type="button" className="drawer-close" aria-label="Close cart" onClick={() => setCartOpen(false)}><X /></button>
            </div>

            <div className="cart-content">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingBag size={34} />
                  <p>Your bag is empty.</p>
                  <button type="button" className="primary-button button-small" onClick={() => setCartOpen(false)}>Continue shopping</button>
                </div>
              ) : (
                <>
                  <div className="cart-lines">
                    {cart.map(({ product, quantity }) => (
                      <article className="cart-line" key={product.slug}>
                        <div className="cart-line-art"><ProductPack variant={product.variant} count={product.count} /></div>
                        <div className="cart-line-copy">
                          <strong>{product.name}</strong>
                          <span>{product.detail}</span>
                          <b>{formatPrice(product.pricePaise * quantity)}</b>
                          <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                            <button type="button" aria-label="Decrease quantity" onClick={() => changeQuantity(product.slug, -1)}>−</button>
                            <span>{quantity}</span>
                            <button type="button" aria-label="Increase quantity" disabled={quantity >= 10} onClick={() => changeQuantity(product.slug, 1)}>+</button>
                          </div>
                        </div>
                        <button type="button" className="remove-line" aria-label={`Remove ${product.name}`} onClick={() => changeQuantity(product.slug, -quantity)}><X size={15} /></button>
                      </article>
                    ))}
                  </div>
                  <div className="drawer-total"><span>Subtotal</span><strong>{formatPrice(subtotalPaise)}</strong></div>
                  <p className="cart-note">Your bag is for browsing only. Checkout is currently unavailable.</p>
                </>
              )}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
