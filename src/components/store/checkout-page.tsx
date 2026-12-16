import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { UserRound, MapPin, Truck, CreditCard, Lock } from "lucide-react";
import { cartTotal, formatPrice } from "@/lib/cart";
import { useStore } from "./store-context";
import { PageShell } from "./page-shell";
export function CheckoutPage() {
  const store = useStore();
  const [confirmed, setConfirmed] = useState(false);
  return (
    <PageShell>
      <div className="checkout-steps">
        <span className="active">
          1<br />
          Identificação
        </span>
        <span>
          2<br />
          Pagamento
        </span>
        <span>
          3<br />
          Confirmação
        </span>
      </div>
      <p className="demo-notice">
        Finalização demonstrativa: não envia pedidos nem realiza cobranças. Use dados fictícios.
      </p>
      {confirmed ? (
        <div className="replica-empty">
          <h1>Demonstração concluída</h1>
          <p>Nenhum pedido foi enviado e nenhum pagamento foi cobrado.</p>
          <Link to="/catalogo" className="replica-gold-button">
            Voltar ao catálogo
          </Link>
        </div>
      ) : store.cart.length ? (
        <form
          className="checkout-layout"
          onSubmit={(e) => {
            e.preventDefault();
            setConfirmed(true);
          }}
        >
          <div>
            <details className="checkout-section" open>
              <summary>
                <UserRound size={22} />
                Dados do cliente
              </summary>
              <p>Informe seus dados para finalizar a compra</p>
              <div className="checkout-fields">
                {["Nome completo", "Telefone / WhatsApp", "E-mail"].map((label) => (
                  <label key={label}>
                    {label}
                    <input
                      required
                      type={label === "E-mail" ? "email" : "text"}
                      placeholder={label}
                    />
                  </label>
                ))}
              </div>
            </details>
            <details className="checkout-section" open>
              <summary>
                <MapPin size={22} />
                Endereço de entrega
              </summary>
              <p>Para onde devemos enviar o seu pedido</p>
              <div className="checkout-fields">
                {["CEP", "Rua", "Número", "Complemento", "Bairro", "Cidade", "Estado"].map(
                  (label) => (
                    <label key={label}>
                      {label}
                      <input required={label !== "Complemento"} placeholder={label} />
                    </label>
                  ),
                )}
              </div>
            </details>
            <details className="checkout-section" open>
              <summary>
                <Truck size={22} />
                Método de entrega
              </summary>
              <label className="payment-option">
                <input type="radio" name="shipping" defaultChecked />
                Entrega demonstrativa — frete a calcular
              </label>
            </details>
            <details className="checkout-section" open>
              <summary>
                <CreditCard size={22} />
                Forma de pagamento
              </summary>
              {["Pix", "Cartão de crédito", "Boleto bancário"].map((method, index) => (
                <label key={method} className="payment-option">
                  <input type="radio" name="payment" defaultChecked={index === 0} />
                  {method}
                </label>
              ))}
            </details>
          </div>
          <aside className="order-summary">
            <h2>Resumo do pedido ({store.cart.length} itens)</h2>
            {store.cart.map((line) => (
              <div key={line.product.id} className="checkout-item">
                <img src={line.product.image} alt="" width={72} height={80} />
                <div>
                  <strong>{line.product.name}</strong>
                  <p>Qtd: {line.quantity}</p>
                </div>
                <strong>{formatPrice(line.product.price * line.quantity)}</strong>
              </div>
            ))}
            <p>
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal(store.cart))}</span>
            </p>
            <p>
              <span>Frete</span>
              <span>A calcular</span>
            </p>
            <div className="summary-total">
              <strong>Total</strong>
              <strong>{formatPrice(cartTotal(store.cart))}</strong>
            </div>
            <button className="replica-dark-button" type="submit">
              <Lock size={18} />
              Finalizar pedido demonstrativo
            </button>
            <p className="summary-note">Nenhuma cobrança será realizada.</p>
          </aside>
        </form>
      ) : (
        <div className="replica-empty">
          <h1>Seu carrinho está vazio</h1>
          <Link to="/catalogo">Explorar produtos</Link>
        </div>
      )}
    </PageShell>
  );
}
