import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-native';

import { Button, Sheet, Text } from '@/shared/design-system';

function SheetExample({ title }: { title?: string }) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>Abrir sheet</Button>
      <Sheet visible={visible} onClose={() => setVisible(false)} title={title}>
        <Text variant="body">
          Conteúdo do sheet. Arraste para baixo para fechar.
        </Text>
      </Sheet>
    </>
  );
}

const meta = {
  title: 'Design System/Sheet',
  component: Sheet,
  args: {
    visible: false,
    onClose: () => {},
    children: null,
  },
  parameters: {
    notes: `# Sheet

Painel deslizante ancorado na parte inferior.

## Uso

    import { Sheet } from '@/shared/design-system';

    <Sheet visible={visible} onClose={close} title="Título">
      Conteúdo
    </Sheet>

## Comportamento

- **gestures**: arrastar para baixo fecha (pan > 160px ou velocidade > 800).
- **safe area**: respeita o inset inferior.
- **fechamento**: toque no backdrop ou gesto de arrastar.
- **enablePanDownToClose**: controla o gesto (default true).

## Acessibilidade

- Área de toque no backdrop fecha o painel.
- Use para ações secundárias ou conteúdo complementar.`,
  },
} satisfies Meta<typeof Sheet>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <SheetExample />,
};

export const WithTitle: Story = {
  render: () => <SheetExample title="Título do sheet" />,
};
