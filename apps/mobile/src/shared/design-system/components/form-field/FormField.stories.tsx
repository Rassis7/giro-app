import type { Meta, StoryObj } from '@storybook/react-native';

import { FormField, Input } from '@/shared/design-system';

const meta = {
  title: 'Design System/FormField',
  component: FormField,
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Rótulo do campo.',
    },
    description: {
      control: { type: 'text' },
      description: 'Descrição auxiliar exibida abaixo do campo.',
    },
    error: {
      control: { type: 'text' },
      description: 'Mensagem de erro (substitui a descrição).',
    },
  },
  args: {
    label: 'E-mail',
    description: 'Digite seu e-mail corporativo.',
    children: <Input placeholder="Digite seu e-mail" />,
  },
  parameters: {
    notes: `# FormField

Agrupa label, campo e mensagens de erro/descrição.

## Uso

    import { FormField, Input } from '@/shared/design-system';

    <FormField label="E-mail" error={formErrors.email}>
      <Input placeholder="Digite seu e-mail" />
    </FormField>

## Comportamento

- Se error for fornecido, exibe mensagem em vermelho (caption).
- Senão, se description for fornecido, exibe a descrição (caption).

## Integração com React Hook Form

Envolva o Input controlado por Controller dentro do FormField para manter label e erro co-localizados.

## Acessibilidade

Label associado visualmente ao campo; use junto a inputs acessíveis.`,
  },
} satisfies Meta<typeof FormField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { error: 'E-mail inválido' } };
export const WithDescription: Story = {
  args: { description: 'Usaremos apenas para comunicação oficial.' },
};
export const NoLabel: Story = {
  args: { label: undefined, description: 'Campo sem rótulo visível' },
};
