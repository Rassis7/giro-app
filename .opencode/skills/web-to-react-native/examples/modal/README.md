# Exemplo Few-Shot — Modal (Web → Mobile)

Converter um modal baseado em diálogo Web para o `Modal` do Design System.

## Web (origem)

```tsx
// web/src/features/confirm/ConfirmDialog.tsx
export function ConfirmDialog({ open, onClose, onConfirm, title }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-2xl bg-white p-4">
        <h3 className="mb-4 text-lg font-semibold">{title}</h3>
        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancelar</button>
          <button onClick={onConfirm}>Confirmar</button>
        </div>
      </div>
    </div>
  );
}
```

## Mobile (destino)

O `Modal` do Design System (`@/shared/design-system`) encapsula o `Modal` do RN
com backdrop, fechamento (`onClose`) e keyboard handling.

### `src/modules/confirm/screens/ConfirmDialog/components/ConfirmDialog.tsx`

```tsx
import { Button, Modal } from '@/shared/design-system';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function ConfirmDialog({ visible, title, onClose, onConfirm }: ConfirmDialogProps) {
  return (
    <Modal visible={visible} onClose={onClose} title={title}>
      <Button variant="secondary" onPress={onClose}>
        Cancelar
      </Button>
      <Button variant="primary" onPress={onConfirm}>
        Confirmar
      </Button>
    </Modal>
  );
}
```

## Notas

- `fixed inset-0 bg-black/50` → substituído pelo backdrop interno do `Modal` (não recriar).
- Controle de abertura via estado local na tela/hook (ex.: `useState`).
- Safe area e teclado já tratados pelo `Modal`.
- Se o handling de `onConfirm` envolver lógica, delegar ao hook da Screen, não à Screen diretamente.
