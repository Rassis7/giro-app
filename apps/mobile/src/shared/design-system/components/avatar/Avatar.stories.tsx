import type { Meta, StoryObj } from '@storybook/react-native';

import { Avatar } from '@/shared/design-system';

const meta = {
  title: 'Design System/Avatar',
  component: Avatar,
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Tamanho do avatar.',
    },
    src: {
      control: { type: 'text' },
      description: 'URL da imagem. Se ausente ou com erro de carregamento, exibe o fallback.',
    },
    fallback: {
      control: { type: 'text' },
      description: 'Texto exibido quando não há imagem disponível (ex.: iniciais).',
    },
  },
  args: {
    size: 'md',
    fallback: 'RA',
  },
  parameters: {
    notes: `# Avatar

Representação visual de usuário com suporte a imagem e fallback.

## Uso

    import { Avatar } from '@/shared/design-system';

    <Avatar src={url} fallback="RA" size="md" />

## Comportamento

- Se src for fornecido e carregar, exibe a imagem (contentFit="cover").
- Se src falhar (onError) ou estiver ausente, exibe o fallback.

## Tamanhos

- **sm** (h-8 w-8), **md** (h-10 w-10), **lg** (h-12 w-12), **xl** (h-16 w-16).

## Acessibilidade

Fallback em texto legível; imagem deve ter alt descritivo no contexto de uso.`,
  },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Image: Story = {
  args: { src: 'https://i.pravatar.cc/150?img=12', fallback: 'RA' },
};
export const Fallback: Story = { args: { fallback: 'RA' } };
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const ExtraLarge: Story = { args: { size: 'xl' } };
