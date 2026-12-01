import { ScrollView } from 'react-native';

import { Button, Text } from '@/shared/design-system';
import { ControlledTextField, Form } from '@/shared/components/form';

import { useLoginForm } from '../../hooks/useLoginForm';

export function LoginScreen() {
  const { form, onSubmit, isLoading } = useLoginForm();
  const serverError = form.formState.errors.root?.server?.message;

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerClassName="flex-1 justify-center px-6"
      keyboardShouldPersistTaps="handled"
    >
      <Text variant="heading3" className="text-center">
        Login
      </Text>
      <Text variant="body" className="mt-2 text-center text-gray-500">
        Formulário de referência: RHF + Zod + Design System
      </Text>

      <Form form={form} className="mt-6">
        <ControlledTextField
          name="email"
          label="E-mail"
          placeholder="Digite seu e-mail"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
        />

        <ControlledTextField
          name="password"
          label="Senha"
          placeholder="Digite sua senha"
          secureTextEntry
          autoComplete="password"
        />

        {serverError ? (
          <Text variant="caption" className="text-red-600">
            {serverError}
          </Text>
        ) : null}

        <Button onPress={onSubmit} loading={isLoading} disabled={isLoading}>
          {isLoading ? 'Entrando...' : 'Entrar'}
        </Button>
      </Form>
    </ScrollView>
  );
}
