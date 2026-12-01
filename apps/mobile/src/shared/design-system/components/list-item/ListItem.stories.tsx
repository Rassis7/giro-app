import type { Meta, StoryObj } from '@storybook/react-native';
import { Text, View } from 'react-native';

import { Avatar, ListItem } from '@/shared/design-system';

const meta = {
  title: 'Design System/ListItem',
  component: ListItem,
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Título (linha principal).',
    },
    subtitle: {
      control: { type: 'text' },
      description: 'Subtítulo (linha secundária).',
    },
    onPress: {
      description: 'Callback disparado ao pressionar.',
    },
  },
  args: {
    title: 'Item da lista',
    subtitle: 'Descrição secundária',
    onPress: () => {},
  },
  parameters: {
    notes: `# ListItem

Linha reutilizável de lista com conteúdo principal e secundário.

## Uso

    import { ListItem } from '@/shared/design-system';

    <ListItem
      title="João Silva"
      subtitle="Administrador"
      leading={<Avatar size="sm" fallback="JS" />}
      trailing={<Text>›</Text>}
      onPress={handler}
    />

## Slots

- **leading**: conteúdo à esquerda (ex.: Avatar, ícone).
- **title**: linha principal (text-base font-medium).
- **subtitle**: linha secundária (text-sm).
- **trailing**: conteúdo à direita (ex.: chevron, badge).

## Acessibilidade

Pressable com accessibilityRole="button". Títulos com numberOfLines=1.`,
  },
} satisfies Meta<typeof ListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithSubtitle: Story = { args: { subtitle: 'Com subtítulo secundário' } };
export const WithLeading: Story = {
  args: { title: 'João Silva', subtitle: 'Administrador', leading: <Avatar size="sm" fallback="JS" /> },
};
export const WithTrailing: Story = {
  args: { title: 'Configurações', trailing: <Text>›</Text> },
};
export const Full: Story = {
  render: (args) => (
    <View style={{ width: 320 }}>
      <ListItem
        {...args}
        title="João Silva"
        subtitle="Administrador"
        leading={<Avatar size="md" fallback="JS" />}
        trailing={<Text>›</Text>}
      />
    </View>
  ),
};
