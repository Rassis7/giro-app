# Exemplo Few-Shot — Formulário (Web → Mobile)

Padrão de conversão de um formulário Web (React + RHF + Zod) para a plataforma mobile.
Consulte também `apps/mobile/src/modules/auth` (referência real).

## Web (origem)

```tsx
// web/src/features/auth/LoginForm.tsx
export function LoginForm() {
  const { register, handleSubmit, formState } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(values),
    });
    if (!res.ok) throw new Error('Falha ao autenticar');
    navigate('/dashboard');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>
        E-mail
        <input type="email" {...register('email')} />
      </label>
      <label>
        Senha
        <input type="password" {...register('password')} />
      </label>
      <button type="submit">Entrar</button>
    </form>
  );
}
```

## Mobile (destino)

**Não** converter sintaticamente (`<form>` não existe). Extrair intenção: e-mail,
senha, submissão que autentica. Peça login no módulo `auth`, submissão via
RHF + Zod, acesso HTTP via `@/shared/api`, navegação via Expo Router.

### `src/modules/auth/schemas/loginSchema.ts`

```ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(1, 'Senha obrigatória'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
```

### `src/modules/auth/services/AuthService.ts`

```ts
import { apiClient } from '@/shared/api';
import type { LoginCredentials } from '../types/auth';

export const AuthService = {
  login(credentials: LoginCredentials, signal?: AbortSignal) {
    return apiClient.post('/auth/login', credentials, { signal });
  },
};
```

### `src/modules/auth/hooks/useLogin.ts`

```ts
import { useMutation } from '@tanstack/react-query';
import { useSession } from '@/shared/state';
import { AuthService } from '../services/AuthService';

export function useLogin() {
  const { signIn } = useSession();
  return useMutation({
    mutationFn: (credentials) => AuthService.login(credentials),
    onSuccess: (tokens) => void signIn(tokens),
  });
}
```

### `src/modules/auth/hooks/useLoginForm.ts`

```ts
import { useZodForm } from '@/shared/hooks';
import { loginSchema } from '../schemas/loginSchema';
import { useLogin } from './useLogin';

export function useLoginForm() {
  const { mutateAsync: login, isPending } = useLogin();
  const form = useZodForm(loginSchema, {
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await login(values);
    } catch (err) {
      form.setError('root.server', {
        message: err instanceof Error ? err.message : 'Falha ao autenticar',
      });
    }
  });

  return { form, onSubmit, isLoading: isPending };
}
```

### `src/modules/auth/screens/LoginScreen/LoginScreen.tsx`

```tsx
import { Text } from '@/shared/design-system';
import { ControlledTextField, Form } from '@/shared/components/form';
import { Button } from '@/shared/design-system';
import { useLoginForm } from '../../hooks/useLoginForm';

export function LoginScreen() {
  const { form, onSubmit, isLoading } = useLoginForm();
  const serverError = form.formState.errors.root?.server?.message;

  return (
    <Form form={form} className="mt-6">
      <Text variant="heading3">Login</Text>
      <ControlledTextField name="email" label="E-mail" keyboardType="email-address"
        autoCapitalize="none" autoComplete="email" placeholder="Digite seu e-mail" />
      <ControlledTextField name="password" label="Senha" placeholder="Digite sua senha"
        secureTextEntry autoComplete="password" />
      {serverError ? (
        <Text variant="caption" className="text-red-600">{serverError}</Text>
      ) : null}
      <Button onPress={onSubmit} loading={isLoading} disabled={isLoading}>
        {isLoading ? 'Entrando...' : 'Entrar'}
      </Button>
    </Form>
  );
}
```

### `src/modules/auth/screens/LoginScreen/index.ts`

```ts
export { LoginScreen } from './LoginScreen';
```

A Screen é **fina**: nenhuma regra de negócio, nenhum `fetch`. O formulário de
referência é montado em rota fina em `src/app/(auth)/login.tsx`.
