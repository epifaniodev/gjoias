import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

export function WhatsAppContact() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className="whatsapp-contact" aria-label="WhatsApp da GJoias">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.47 0 .13 5.34.13 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.66a11.92 11.92 0 0 0 5.73 1.46h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.44-8.41Zm-8.48 18.3a9.88 9.88 0 0 1-5.04-1.38l-.36-.22-3.74.98 1-3.65-.24-.37a9.88 9.88 0 0 1-1.52-5.23c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 0 1 7 2.9 9.85 9.85 0 0 1 2.9 7c0 5.46-4.44 9.9-9.91 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.11.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
            />
          </svg>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-black/75" />
        <Dialog.Content className="whatsapp-notice">
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-lg font-bold">WhatsApp da GJoias</Dialog.Title>
            <Dialog.Close aria-label="Fechar aviso">
              <X size={20} />
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-4 text-sm text-muted-foreground">
            O contato por WhatsApp estará disponível em breve.
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
