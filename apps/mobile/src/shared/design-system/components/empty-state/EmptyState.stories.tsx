import type { Meta, StoryObj } from '@storybook/react-native';

import { Button, EmptyState } from '@/shared/design-system';

const meta = {
  title: 'Design System/EmptyState',
  component: EmptyState,
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Título do estado vazio.',
    },
    description: {
      control: { type: 'text' },
      description: 'Descrição complementar.',
    },
  },
  args: {
    title: 'Nada por aqui',
    description: 'Nenhum item encontrado.',
  },
  parameters: {
    notes: `# EmptyState

Estado vazio para listas e telas sem conteúdo.

## Uso

    import { EmptyState } from '@/shared/design-system';

    <EmptyState
      title="Sem resultados"
      description="Tente ajustar seus filtros."
      action={<Button size="sm">Recarregar</Button>}
    />

## Slots

- **title**: obrigatório.
- **description**: opcional (text-sm).
- **icon**: opcional (ReactNode).
- **action**: opcional (ex.: botão de ação).`,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const DescriptionOnly: Story = { args: { description: undefined } };
export const WithAction: Story = {
  args: {
    title: 'Sem resultados',
    description: 'Tente ajustar seus filtros.',
    action: <Button size="sm">Recarregar</Button>,
  },
};
