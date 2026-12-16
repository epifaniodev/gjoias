import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { cartTotal, formatPrice, setCartQuantity, type CartLine } from "@/lib/cart";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lines: CartLine[];
  onLinesChange: (lines: CartLine[]) => void;
}

export function CartDrawer({ open, onOpenChange, lines, onLinesChange }: CartDrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-black/75 backdrop-blur-xs data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-background shadow-2xl outline-hidden data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right">
          <div className="flex items-start justify-between border-b border-border px-6 py-5">
            <div>
              <Dialog.Title className="font-display text-3xl font-bold tracking-tight text-foreground uppercase">
                Sua sacola
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                Revise os presentes que você escolheu.
              </Dialog.Description>
            </div>
            <Dialog.Close
              className="grid size-10 place-items-center rounded-full bg-secondary text-foreground transition-colors outline-hidden hover:bg-accent focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Fechar sacola"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <div className="grid size-20 place-items-center rounded-full bg-secondary text-gold-dark">
                <ShoppingBag className="size-9" strokeWidth={1.4} aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-lg font-extrabold">Sua sacola está vazia</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Explore a seleção de Natal e adicione o presente perfeito.
              </p>
              <Dialog.Close className="mt-6 rounded-md bg-gold px-6 py-3 text-sm font-extrabold text-brand-black transition-colors outline-hidden hover:bg-gold-dark hover:text-cream focus-visible:ring-2 focus-visible:ring-gold-dark">
                Explorar produtos
              </Dialog.Close>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <ul className="space-y-5">
                  {lines.map((line) => (
                    <li key={line.product.id} className="flex gap-4 border-b border-border pb-5">
                      <img
                        src={line.product.image}
                        alt=""
                        width={line.product.width}
                        height={line.product.height}
                        className="h-24 w-20 shrink-0 rounded-md bg-secondary object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start gap-2">
                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-extrabold text-foreground">
                              {line.product.name}
                            </h3>
                            <p className="mt-1 text-sm font-bold text-gold-dark">
                              {formatPrice(line.product.price * line.quantity)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onLinesChange(setCartQuantity(lines, line.product.id, 0))
                            }
                            className="rounded-md p-1.5 text-muted-foreground transition-colors outline-hidden hover:bg-secondary hover:text-christmas focus-visible:ring-2 focus-visible:ring-gold"
                            aria-label={`Remover ${line.product.name} da sacola`}
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="mt-3 flex w-fit items-center rounded-md border border-border">
                          <button
                            type="button"
                            onClick={() =>
                              onLinesChange(
                                setCartQuantity(lines, line.product.id, line.quantity - 1),
                              )
                            }
                            className="grid size-8 place-items-center rounded-l-md outline-hidden hover:bg-secondary focus-visible:ring-2 focus-visible:ring-gold"
                            aria-label={`Diminuir quantidade de ${line.product.name}`}
                          >
                            <Minus className="size-3.5" aria-hidden="true" />
                          </button>
                          <span
                            className="w-9 text-center text-sm font-bold"
                            aria-label={`Quantidade: ${line.quantity}`}
                          >
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onLinesChange(
                                setCartQuantity(lines, line.product.id, line.quantity + 1),
                              )
                            }
                            className="grid size-8 place-items-center rounded-r-md outline-hidden hover:bg-secondary focus-visible:ring-2 focus-visible:ring-gold"
                            aria-label={`Aumentar quantidade de ${line.product.name}`}
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-border bg-cream px-6 py-5">
                <div className="flex items-end justify-between">
                  <span className="text-sm font-semibold text-muted-foreground">Total</span>
                  <span className="text-2xl font-extrabold tracking-tight text-foreground">
                    {formatPrice(cartTotal(lines))}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Catálogo de demonstração. Os valores são fictícios e nenhuma cobrança será
                  realizada.
                </p>
                <Dialog.Close className="mt-5 flex w-full items-center justify-center rounded-md bg-brand-black px-6 py-3.5 text-sm font-extrabold text-cream transition-colors outline-hidden hover:bg-brand-surface focus-visible:ring-2 focus-visible:ring-gold">
                  Continuar comprando
                </Dialog.Close>
                <Link
                  to="/carrinho"
                  onClick={() => onOpenChange(false)}
                  className="replica-gold-button mt-3"
                >
                  Ver meu carrinho
                </Link>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
