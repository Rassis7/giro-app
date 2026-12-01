import type { Meta, StoryObj } from '@storybook/react-native';

import { Text } from '@/shared/design-system';

const meta = {
  title: 'Design System/Text',
  component: Text,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['heading1', 'heading2', 'heading3', 'heading4', 'body', 'bodyMedium', 'label', 'caption'],
      description: 'Escala tipográfica do design system.',
    },
    weight: {
      control: { type: 'select' },
      options: ['normal', 'medium', 'semibold', 'bold'],
      description: 'Peso tipográfico. Sobrescreve o peso padrão da variante.',
    },
    children: {
      control: { type: 'text' },
      description: 'Conteúdo textual.',
    },
  },
  args: {
    variant: 'body',
    children: 'Texto de exemplo',
  },
  parameters: {
    notes: `# Text

Componente base de texto com escala tipográfica semântica.

## Uso

    import { Text } from '@/shared/design-system';

    <Text variant="body">Conteúdo</Text>
    <Text variant="heading2" weight="bold">Título</Text>

## Variantes

- **heading1..heading4**: títulos (do maior ao menor).
- **body**: corpo de texto padrão.
- **bodyMedium**: corpo com peso médio.
- **label**: rótulo (text-sm font-medium).
- **caption**: legenda (text-xs).

## Pesos

normal, medium, semibold, bold. O peso declarado tem precedência sobre o peso da variante.

## Acessibilidade

Renderiza React Native Text nativamente; herdando comportamento de leitura de tela.

## Tokens relacionados

tokens.typography.variants e tokens.typography.weights.`,
  },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Heading1: Story = { args: { variant: 'heading1', children: 'Título de nível 1' } };
export const Heading2: Story = { args: { variant: 'heading2', children: 'Título de nível 2' } };
export const Heading3: Story = { args: { variant: 'heading3', children: 'Título de nível 3' } };
export const Heading4: Story = { args: { variant: 'heading4', children: 'Título de nível 4' } };
export const Body: Story = { args: { variant: 'body', children: 'Corpo de texto padrão.' } };
export const BodyMedium: Story = { args: { variant: 'bodyMedium', children: 'Corpo com peso médio.' } };
export const Label: Story = { args: { variant: 'label', children: 'Rótulo de campo' } };
export const Caption: Story = { args: { variant: 'caption', children: 'Legenda de apoio' } };
export const WeightSemibold: Story = {
  args: { variant: 'body', weight: 'semibold', children: 'Corpo em semibold' },
};
