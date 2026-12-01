import type { Meta, StoryObj } from '@storybook/react-native';
import { Text } from 'react-native';

import { IconButton } from '@/shared/design-system';

const meta = {
  title: 'Design System/IconButton',
  component: IconButton,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'ghost'],
      description: 'Variante visual.',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Tamanho e área de toque.',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Desabilita o botão.',
    },
    onPress: {
      description: 'Callback disparado ao pressionar.',
    },
  },
  args: {
    variant: 'ghost',
    size: 'md',
    disabled: false,
    onPress: () => {},
    children: <Text style={{ fontSize: 20 }}>★</Text>,
  },
  parameters: {
    notes: `# IconButton

Botão de ícone com área de toque adequada.

## Uso

    import { IconButton } from '@/shared/design-system';

    <IconButton variant="ghost" size="md" onPress={handler}>
      <SeuIcone />
    </IconButton>

O Design System é icon-agnóstico: o ícone é passado como children (ReactNode).

## Variantes

- **default**: com fundo.
- **ghost**: sem fundo.

## Tamanhos

- **sm** (h-9 w-9), **md** (h-11 w-11 = 44px), **lg** (h-12 w-12).

## Acessibilidade

- Mantém área de toque mínima de 44px no tamanho md.
- Use accessibilityLabel descrevendo a ação.`,
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { variant: 'default' } };
export const Ghost: Story = {};
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const Disabled: Story = { args: { disabled: true } };
