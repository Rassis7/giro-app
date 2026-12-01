# Exemplo Few-Shot — Chat (Web → Mobile)

Converter um chat Web. **Casos especiais:** lista virtualizada (`DataList`) +
tratamento de teclado específico (não usar `KeyboardScreen` com offset fixo — ADR-0010).

## Web (origem)

```tsx
// web/src/features/chat/ChatView.tsx
export function ChatView() {
  const messages = useMessages(); // streaming
  const [draft, setDraft] = useState('');
  const send = () => { postMessage(draft); setDraft(''); };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {messages.map((m) => <MessageBubble key={m.id} message={m} />)}
      </div>
      <div className="border-t p-2 flex">
        <input value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button onClick={send}>Enviar</button>
      </div>
    </div>
  );
}
```

## Mobile (destino)

- **Lista:** `DataList` (virtualizada) com `keyExtractor` por id e mensagens memoizadas.
- **Keyboard:** chats são caso especial — use `Keyboard` events + `keyboardVerticalOffset` ou estratégia própria do container, **não** `KeyboardScreen` com offset fixo.
- **Input persistente:** fica fora da lista, ancorado no rodapé.
- Mensagens via hook de chat do módulo (TanStack Query / streaming), serviço via `@/shared/api`. Nunca `fetch` na Screen.

### `src/modules/chat/screens/ChatScreen/ChatScreen.tsx`

```tsx
import { useCallback } from 'react';
import type { ListRenderItem } from '@shopify/flash-list';
import { Button } from '@/shared/design-system';
import { Input } from '@/shared/design-system';
import { DataList } from '@/shared/components/list';
import { MessageBubble } from '../../components/MessageBubble';
import { useChat } from '../../hooks/useChat';
import { useChatDraft } from '../../hooks/useChatDraft';

export function ChatScreen() {
  const { messages } = useChat();
  const { draft, onChangeText, send } = useChatDraft();

  const keyExtractor = useCallback((m: Message) => m.id, []);
  const renderItem: ListRenderItem<Message> = useCallback(
    ({ item }) => <MessageBubble message={item} />,
    [],
  );

  return (
    <>
      <DataList
        data={messages}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerClassName="py-2"
      />
      <Input
        value={draft}
        onChangeText={onChangeText}
        placeholder="Mensagem"
        onSubmitEditing={send}
        returnKeyType="send"
      />
      <Button onPress={send} disabled={!draft}>Enviar</Button>
    </>
  );
}
```

> `useChat`/`useChatDraft` vivem em `modules/chat/hooks/`. `MessageBubble` é
> componente exclusivo da tela (`screens/ChatScreen/components/`) ou do módulo, se
> reutilizado. Tela é fina: sem regra de negócio, sem API direta.
