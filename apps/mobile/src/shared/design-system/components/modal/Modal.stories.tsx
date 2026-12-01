import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-native';

import { Button, Modal, Text } from '@/shared/design-system';

function ModalExample({ title }: { title?: string }) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>Abrir modal</Button>
      <Modal visible={visible} onClose={() => setVisible(false)} title={title}>
        <Text variant="body">
          Conteúdo do modal. Toque fora para fechar.
        </Text>
        <Button className="mt-4" onPress={() => setVisible(false)}>
          Fechar
        </Button>
      </Modal>
    </>
  );
}

const meta = {
  title: 'Design System/Modal',
  component: Modal,
  args: {
    visible: false,
    onClose: () => {},
    children: null,
  },
  parameters: {
    notes: `# Modal

Sobreposição centralizada com backdrop e fechamento por toque.

## Uso

    import { Modal } from '@/shared/design-system';

    <Modal visible={visible} onClose={close} title="Título">
      Conteúdo
    </Modal>

## Comportamento

- **backdrop**: toque fora fecha o modal (onClose).
- **onRequestClose**: botão de voltar do Android também fecha.
- **title**: cabeçalho opcional (text-lg semibold).
- **KeyboardAvoidingView**: ajusta o teclado no iOS.

## Acessibilidade

- Use para conteúdo de foco; garanta botão de fechamento.
- Considere safe area e teclado (já tratados).`,
  },
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ModalExample />,
};

export const WithTitle: Story = {
  render: () => <ModalExample title="Título do modal" />,
};
