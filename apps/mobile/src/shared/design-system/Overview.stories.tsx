import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { Text } from '@/shared/design-system';

const meta = {
  title: 'Design System/Overview',
  parameters: {
    notes: `# Design System Mobile

Documentação interativa dos componentes-base da plataforma mobile.

## O que é

O Design System vive em **src/shared/design-system** e segue a direção de dependência **modules -> shared** (ADR-0009). Nenhum componente depende de módulos de domínio.

## Como usar

    import { Button, Text } from '@/shared/design-system';

Os consumidores usam apenas a API semântica (variant / size), sem conhecer a implementação interna em NativeWind.

## Componentes

- Text, Button, Badge, Avatar, IconButton
- Input, FormField
- Card, ListItem
- Modal, Sheet
- EmptyState, LoadingState, ErrorState

## Convenções

- Named exports apenas (CSF dos stories usa export default como exceção).
- Um componente por arquivo; reexport via index.ts.
- Variantes via tailwind-variants; estilos com classes literais (Tailwind v4).`,
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Intro: Story = {
  render: () => (
    <View style={{ gap: 12, padding: 8 }}>
      <Text variant="heading2">Design System Mobile</Text>
      <Text variant="body">
        Explore os componentes no menu lateral. Cada story documenta variantes, tamanhos e estados.
      </Text>
      <Text variant="label">
        Use o painel Controls para alternar props e o painel Notes para a documentação em markdown.
      </Text>
    </View>
  ),
};
