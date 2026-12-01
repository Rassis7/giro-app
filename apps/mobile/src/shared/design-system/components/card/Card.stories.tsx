import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Text,
} from '@/shared/design-system';

const meta = {
  title: 'Design System/Card',
  component: Card,
  parameters: {
    notes: `# Card

Superfície composta para agrupar conteúdo relacionado.

## Uso

    import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/shared/design-system';

    <Card>
      <CardHeader>
        <CardTitle>Título</CardTitle>
        <CardDescription>Descrição</CardDescription>
      </CardHeader>
      <CardContent>Conteúdo</CardContent>
      <CardFooter>Ações</CardFooter>
    </Card>

## Partes

- **Card**: contêiner (borda, cantos arredondados, overflow hidden).
- **CardHeader**: cabeçalho (p-4, gap).
- **CardTitle**: título (text-lg semibold).
- **CardDescription**: descrição (text-sm).
- **CardContent**: corpo (p-4, padding-top 0).
- **CardFooter**: rodapé (flex-row, alinhado).

## Composição

Todos os sub-componentes são opcionais; use apenas os necessários. Sem acoplamento a domínio (ADR-0009).`,
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

const container = { width: 320 } as const;

export const Default: Story = {
  render: () => (
    <View style={container}>
      <Card>
        <CardHeader>
          <CardTitle>Título do card</CardTitle>
          <CardDescription>Descrição de apoio para o conteúdo do card.</CardDescription>
        </CardHeader>
        <CardContent>
          <Text variant="body">Conteúdo principal do card.</Text>
        </CardContent>
        <CardFooter>
          <Button size="sm">Ação</Button>
        </CardFooter>
      </Card>
    </View>
  ),
};

export const Simple: Story = {
  render: () => (
    <View style={container}>
      <Card>
        <CardContent>
          <Text variant="bodyMedium">Card simples, apenas com conteúdo.</Text>
        </CardContent>
      </Card>
    </View>
  ),
};

export const WithFooter: Story = {
  render: () => (
    <View style={container}>
      <Card>
        <CardHeader>
          <CardTitle>Confirmação</CardTitle>
        </CardHeader>
        <CardContent>
          <Text variant="body">Deseja prosseguir com esta ação?</Text>
        </CardContent>
        <CardFooter>
          <Button variant="ghost" size="sm">
            Cancelar
          </Button>
          <Button size="sm">Confirmar</Button>
        </CardFooter>
      </Card>
    </View>
  ),
};
