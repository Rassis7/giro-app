import type { Meta, StoryObj } from '@storybook/react-native';

import { LoadingState } from '@/shared/design-system';

const meta = {
  title: 'Design System/LoadingState',
  component: LoadingState,
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Texto opcional exibido abaixo do indicador.',
    },
  },
  args: {
    label: 'Carregando...',
  },
  parameters: {
    notes: `# LoadingState

Estado padrão de carregamento para diferentes módulos.

## Uso

    import { LoadingState } from '@/shared/design-system';

    <LoadingState label="Carregando dados..." />

## Comportamento

- ActivityIndicator grande na cor primária.
- label opcional (text-sm).

## Uso recomendado

- Telas, listas e seções enquanto aguardam dados do servidor.`,
  },
} satisfies Meta<typeof LoadingState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoLabel: Story = { args: { label: undefined } };
