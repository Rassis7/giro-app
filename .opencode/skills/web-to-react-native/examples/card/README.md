# Exemplo Few-Shot — Card (Web → Mobile)

Converter um card Web para o `Card` composto do Design System.
Consulte também `apps/mobile/src/shared/design-system/components/card`.

## Web (origem)

```tsx
// web/src/features/home/ProductCard.tsx
<div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
  <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
  <p className="text-sm text-gray-500">{product.category}</p>
  <div className="mt-2 text-base font-medium text-gray-900">
    {formatPrice(product.price)}
  </div>
  <button className="mt-3 text-blue-600" onClick={() => onAdd(product)}>
    Adicionar
  </button>
</div>
```

## Mobile (destino)

Preservar a intenção (título, descrição, preço, ação). Usar `CardHeader/CardTitle/
CardDescription/CardContent/CardFooter` e `Button` do Design System. `formatPrice`
fica no módulo (utils), não na Screen.

### `src/modules/home/components/ProductCard.tsx`

```tsx
import { Button } from '@/shared/design-system';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/design-system';
import { formatPrice } from '../../utils/formatPrice';
import type { Product } from '../../types/product';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
        <CardDescription>{product.category}</CardDescription>
      </CardHeader>
      <CardContent>
        <CardTitle>{formatPrice(product.price)}</CardTitle>
      </CardContent>
      <CardFooter>
        <Button variant="primary" size="sm" onPress={() => onAdd(product)}>
          Adicionar
        </Button>
      </CardFooter>
    </Card>
  );
}
```

## Observações

- **Não** usar `div`/`h3`/`p`/`button` — substituídos por primitives/Design System.
- Componente usado por várias telas do módulo `home` → fica em `modules/home/components/`.
- Se usado só por uma tela, mover para `screens/<NomeScreen>/components/`.
- Preço formatado em `utils` do módulo (lógica simples, não regra de negócio pesada).
