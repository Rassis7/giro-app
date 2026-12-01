import type { Meta, StoryObj } from '@storybook/react-native';

import { Badge } from '@/shared/design-system';

const meta = {
  title: 'Design System/Badge',
  component: Badge,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'secondary', 'destructive', 'outline', 'success', 'warning', 'info'],
      description: 'Variante semântica do badge.',
    },
    children: {
      control: { type: 'text' },
      description: 'Conteúdo do badge.',
    },
  },
  args: {
    variant: 'default',
    children: 'Badge',
  },
  parameters: {
    notes: `# Badge

Rótulo compacto para estados, categorias ou contagens.

## Uso

    import { Badge } from '@/shared/design-system';

    <Badge variant="success">Ativo</Badge>

## Variantes

- **default**: neutro (fundo azul claro).
- **secondary**: neutro (fundo cinza).
- **destructive**: erro/perigo.
- **outline**: contorno sem preenchimento.
- **success**, **warning**, **info**: estados semânticos.

## Acessibilidade

Conteúdo curto e legível; usa Text nativo para leitura de tela.

## Tokens relacionados

colors.semantic (success, warning, info, destructive).`,
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Secondary: Story = { args: { variant: 'secondary', children: 'Secundário' } };
export const Destructive: Story = { args: { variant: 'destructive', children: 'Erro' } };
export const Outline: Story = { args: { variant: 'outline', children: 'Contorno' } };
export const Success: Story = { args: { variant: 'success', children: 'Sucesso' } };
export const Warning: Story = { args: { variant: 'warning', children: 'Atenção' } };
export const Info: Story = { args: { variant: 'info', children: 'Info' } };
