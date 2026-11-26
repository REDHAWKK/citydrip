import { ArrowUpRight, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { formatPrice } from './catalogue.js'
import DripButton from './DripButton.jsx'

function CartDrawer({ cart, cartCount, cartTotal, open, onClose, onUpdateQuantity, onWhatsappOrder, onEmptyBag }) {
  return (
    <div
      className={`drawer-backdrop${open ? ' is-open' : ''}`}
      onClick={onClose}
      inert={!open}
      aria-hidden={!open}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-heading">
          <div>
            <p className="eyebrow">Your selection</p>
            <h2>
              Your bag <span>({cartCount})</span>
            </h2>
          </div>
          <button
            className="icon-button"
            aria-label="Close bag"
            onClick={onClose}
          >
            <X />
          </button>
        </div>
        {cart.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={40} />
            <p>
              Your bag is waiting for
              <br />
              something with energy.
            </p>
            <a href="/shop" onClick={onClose}>
              Browse pieces
              <ArrowUpRight size={16} />
            </a>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div
                  className="cart-item"
                  key={`${item.id}-${item.selectedSize || 'one-size'}`}
                >
                  <div className={`mini-art ${item.tone}`}>
                    <img
                      className="mini-product-image"
                      src={item.image}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="cart-item-copy">
                    <h3>{item.name}</h3>
                    <p>{item.selectedSize || 'One size'}</p>
                    <p>{formatPrice(item.price)}</p>
                    <div className="quantity">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, item.selectedSize, -1)
                        }
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, item.selectedSize, 1)
                        }
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-total">
              <span>Total</span>
              <strong>{formatPrice(cartTotal)}</strong>
            </div>
            <DripButton className="drip-button-checkout" onClick={onWhatsappOrder}>
              Continue on WhatsApp
            </DripButton>
            <a className="continue-shopping" href="/shop" onClick={onClose}>
              Continue shopping
              <ArrowUpRight size={16} />
            </a>
            <button className="empty-bag-button" onClick={onEmptyBag}>
              Empty bag
            </button>
            <p className="cart-note">
              You’ll confirm size, delivery and payment with our team.
            </p>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
