import type { Meta, StoryObj } from '@storybook/react-native';

import { Button } from '@/shared/design-system';

const meta = {
  title: 'Design System/Button',
  component: Button,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'ghost', 'destructive'],
      description: 'Variante visual e semântica do botão.',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Tamanho do botão.',
    },
    loading: {
      control: { type: 'boolean' },
      description: 'Exibe indicador de carregamento e desabilita o botão.',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Desabilita o botão.',
    },
    children: {
      control: { type: 'text' },
      description: 'Rótulo do botão.',
    },
    onPress: {
      description: 'Callback disparado ao pressionar.',
    },
  },
  args: {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    children: 'Button',
    onPress: () => {},
  },
  parameters: {
    notes: `# Button

Botão acionável com variantes semânticas, tamanhos e estados.

## Uso

    import { Button } from '@/shared/design-system';

    <Button variant="primary" size="md" onPress={handler}>
      Entrar
    </Button>

## Variantes

- **primary**: ação principal (fundo azul).
- **secondary**: ação secundária (fundo cinza).
- **ghost**: ação discreta (sem fundo).
- **destructive**: ação destrutiva (fundo vermelho).

## Tamanhos

- **sm** (h-9), **md** (h-11), **lg** (h-12).
- Tamanhos de ícone também disponíveis: iconSm, icon, iconLg.

## Estados

- **loading**: exibe ActivityIndicator e desabilita.
- **disabled**: reduz opacidade e desabilita.

## Acessibilidade

- Pressable com accessibilityRole="button".
- Área de toque de 44px nos tamanhos md/lg.

## Tokens relacionados

colors.primary, colors.secondary, colors.semantic.destructive.`,
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary', children: 'Secundário' } };
export const Ghost: Story = { args: { variant: 'ghost', children: 'Fantasma' } };
export const Destructive: Story = { args: { variant: 'destructive', children: 'Excluir' } };
export const Small: Story = { args: { size: 'sm', children: 'Pequeno' } };
export const Large: Story = { args: { size: 'lg', children: 'Grande' } };
export const Loading: Story = { args: { loading: true, children: 'Carregando...' } };
export const Disabled: Story = { args: { disabled: true, children: 'Desabilitado' } };
