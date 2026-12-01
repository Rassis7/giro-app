# Exemplo Few-Shot — Múltiplas Screens no mesmo módulo

Demonstração de um módulo com várias telas relacionadas, seguindo ADR-0009:
componentes exclusivos por tela, componentes compartilhados do módulo, rotas finas.

## Módulo `auth` (login, recuperação e redefinição de senha)

```text
src/modules/auth/
  screens/
    LoginScreen/
      index.ts
      LoginScreen.tsx
      components/
        LoginHeader.tsx
    ForgotPasswordScreen/
      index.ts
      ForgotPasswordScreen.tsx
      components/
    ResetPasswordScreen/
      index.ts
      ResetPasswordScreen.tsx
      components/
  components/
    AuthHeader.tsx        # usado por várias telas do módulo
    AuthFooter.tsx
  hooks/
    useLogin.ts
    useLoginForm.ts
    useForgotPassword.ts
    useResetPassword.ts
  services/
    AuthService.ts
  schemas/
    loginSchema.ts
    forgotPasswordSchema.ts
    resetPasswordSchema.ts
  types/
    auth.ts
```

## Rotas finas em `src/app/(auth)/`

### `src/app/(auth)/login.tsx`

```tsx
import { LoginScreen } from '@/modules/auth/screens/LoginScreen';

export default function LoginRoute() {
  return <LoginScreen />;
}
```

### `src/app/(auth)/forgot-password.tsx`

```tsx
import { ForgotPasswordScreen } from '@/modules/auth/screens/ForgotPasswordScreen';

export default function ForgotPasswordRoute() {
  return <ForgotPasswordScreen />;
}
```

### `src/app/(auth)/reset-password.tsx`

```tsx
import { ResetPasswordScreen } from '@/modules/auth/screens/ResetPasswordScreen';

export default function ResetPasswordRoute() {
  return <ResetPasswordScreen />;
}
```

## Compartilhamento (não para `shared`)

`AuthHeader`/`AuthFooter` usados por várias telas do **mesmo módulo** ficam em
`modules/auth/components/` — **nunca** em `shared` (reutilização dentro do domínio,
não transversal entre módulos).

## Nome do arquivo de tela

Exemplo válido (arquivo único com Screen):

```text
modules/auth/screens/LoginScreen/
  index.ts       # export { LoginScreen } from './LoginScreen';
  LoginScreen.tsx
```

As screens exportam `export function <Nome>Screen()` (named export) e o `index.ts`
reexporta. Rotas finas apenas montam a Screen. `(auth)` redireciona `/` se já
autenticado (protegido no layout do grupo, não na Screen).
