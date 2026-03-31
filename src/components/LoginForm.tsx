import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface LoginFormProps {
  onLogin: (username: string, password: string) => Promise<void>;
}

interface FormValues {
  username: string;
  password: string;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    setServerError('');
    setLoading(true);
    try {
      await onLogin(data.username, data.password);
    } catch (err: unknown) {
      const msg = err && typeof err === 'object' && 'error' in err
        ? (err as { error: string }).error
        : '登入失敗，請稍後再試';
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="login-username">使用者名稱</Label>
        <Input
          id="login-username"
          placeholder="輸入使用者名稱"
          {...register('username', { required: '請輸入使用者名稱' })}
        />
        {errors.username && (
          <p className="text-sm text-red-500">{errors.username.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label htmlFor="login-password">密碼</Label>
        <Input
          id="login-password"
          type="password"
          placeholder="輸入密碼"
          {...register('password', { required: '請輸入密碼' })}
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      {serverError && (
        <p className="text-sm text-red-500 text-center">{serverError}</p>
      )}

      <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white" disabled={loading}>
        {loading ? '登入中...' : '登入'}
      </Button>
    </form>
  );
}
