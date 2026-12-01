import type { Meta, StoryObj } from '@storybook/react-native';

import { Input } from '@/shared/design-system';

const meta = {
  title: 'Design System/Input',
  component: Input,
  argTypes: {
    error: {
      control: { type: 'boolean' },
      description: 'Estado de erro (borda vermelha).',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Desabilita a edição.',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Texto de placeholder.',
    },
    value: {
      control: { type: 'text' },
      description: 'Valor do campo (controlado).',
    },
  },
  args: {
    error: false,
    disabled: false,
    placeholder: 'Digite algo...',
  },
  parameters: {
    notes: `# Input

Campo de texto com estados de erro, disabled e foco.

## Uso

    import { Input } from '@/shared/design-system';

    <Input placeholder="E-mail" error={hasError} />

## Estados

- **error**: borda vermelha (com foco mantido em vermelho).
- **disabled**: não editável, com opacidade reduzida.
- **focus**: borda azul no foco.

## Integração

Preferir usar dentro de **FormField**, que fornece label, descrição e mensagem de erro. Compatível com React Hook Form via Controller.

## Acessibilidade

placeholderTextColor com contraste adequado. Associe um label via FormField.`,
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithValue: Story = { args: { value: 'conteúdo digitado' } };
export const Error: Story = { args: { error: true, placeholder: 'Campo com erro' } };
export const Disabled: Story = { args: { disabled: true, value: 'Desabilitado' } };
