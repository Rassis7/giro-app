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
