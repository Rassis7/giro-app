import type { Meta, StoryObj } from '@storybook/react-native';

import { ErrorState } from '@/shared/design-system';

const meta = {
  title: 'Design System/ErrorState',
  component: ErrorState,
  argTypes: {
    message: {
      control: { type: 'text' },
      description: 'Mensagem principal de erro.',
    },
    description: {
      control: { type: 'text' },
      description: 'Descrição complementar.',
    },
    retryLabel: {
      control: { type: 'text' },
      description: 'Rótulo do botão de retry.',
    },
  },
  args: {
    message: 'Algo deu errado.',
    description: 'Não foi possível carregar os dados.',
    onRetry: () => {},
    retryLabel: 'Tentar novamente',
  },
  parameters: {
    notes: `# ErrorState

Estado de erro com mensagem e ação de retry.

## Uso

    import { ErrorState } from '@/shared/design-system';

    <ErrorState
      message="Falha ao carregar"
      description="Verifique sua conexão."
      onRetry={reload}
      retryLabel="Tentar novamente"
    />

## Slots

- **message**: mensagem principal (default 'Algo deu errado.').
- **description**: complemento opcional.
- **icon**: opcional.
- **onRetry**: exibe botão secundário de retry quando fornecido.
- **children**: conteúdo customizado opcional.

## Uso recomendado

- Falhas de rede ou servidor em telas e listas.`,
  },
} satisfies Meta<typeof ErrorState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithRetry: Story = { args: { description: 'Verifique sua conexão e tente novamente.' } };
export const NoRetry: Story = { args: { onRetry: undefined, description: undefined } };
