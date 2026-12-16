import { Link } from "@tanstack/react-router";
import { ShoppingCart, Minus, Plus, Trash2, Lock, Heart, ChevronLeft } from "lucide-react";
import { formatPrice, cartTotal, cartItemCount } from "@/lib/cart";
import { PageShell } from "./page-shell";
import { useStore } from "./store-context";
export function CartPage() {
  const store = useStore();
  return (
    <PageShell>
      <div className="page-heading">
        <ShoppingCart size={40} />
        <div>
          <h1>Meu Carrinho</h1>
          <p>{cartItemCount(store.cart)} itens no carrinho</p>
        </div>
      </div>
      {store.cart.length ? (
        <div className="cart-page-layout">
          <section>
            <div className="cart-page-lines">
              {store.cart.map((line) => (
                <article key={line.product.id} className="cart-page-line">
                  <Link to="/produto/$id" params={{ id: line.product.id }}>
                    <img src={line.product.image} alt={line.product.alt} width={120} height={140} />
                  </Link>
                  <div>
                    <h2>{line.product.name}</h2>
                    <p>{line.product.detail}</p>
                    <strong>{formatPrice(line.product.price)}</strong>
                  </div>
                  <div className="quantity-control">
                    <button
                      aria-label={`Diminuir ${line.product.name}`}
                      onClick={() => store.changeQuantity(line.product.id, line.quantity - 1)}
                    >
                      <Minus size={16} />
                    </button>
                    <span>{line.quantity}</span>
                    <button
                      aria-label={`Aumentar ${line.product.name}`}
                      onClick={() => store.changeQuantity(line.product.id, line.quantity + 1)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    aria-label={`Remover ${line.product.name}`}
                    onClick={() => store.changeQuantity(line.product.id, 0)}
                  >
                    <Trash2 size={18} />
                  </button>
                </article>
              ))}
            </div>
            <div className="cart-bottom-links">
              <Link to="/catalogo">
                <ChevronLeft size={18} />
                Continuar comprando
              </Link>
              <button
                onClick={() =>
                  store.cart.forEach((line) => {
                    if (!store.favorites.includes(line.product.id))
                      store.toggleFavorite(line.product.id);
                  })
                }
              >
                <Heart size={18} />
                Salvar itens como favoritos
              </button>
            </div>
          </section>
          <aside className="order-summary">
            <h2>Resumo do Pedido</h2>
            <p>
              <span>Subtotal ({cartItemCount(store.cart)} itens)</span>
              <span>{formatPrice(cartTotal(store.cart))}</span>
            </p>
            <p>
              <span>Frete</span>
              <span className="text-gold-dark">A calcular</span>
            </p>
            <div className="summary-total">
              <strong>Total</strong>
              <strong>{formatPrice(cartTotal(store.cart))}</strong>
            </div>
            <Link to="/checkout" className="replica-gold-button">
              <Lock size={18} />
              Finalizar Compra
            </Link>
            <p className="summary-note">Demonstração — nenhum pagamento será cobrado.</p>
          </aside>
        </div>
      ) : (
        <div className="replica-empty">
          <ShoppingCart size={52} />
          <h2>Seu carrinho está vazio</h2>
          <Link to="/catalogo" className="replica-gold-button">
            Explorar produtos
          </Link>
        </div>
      )}
    </PageShell>
  );
}
