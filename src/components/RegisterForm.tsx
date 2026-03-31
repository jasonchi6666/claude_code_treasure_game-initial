import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface RegisterFormProps {
  onRegister: (username: string, password: string) => Promise<void>;
}

interface FormValues {
  username: string;
  password: string;
  confirmPassword: string;
}

export function RegisterForm({ onRegister }: RegisterFormProps) {
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>();

  const password = watch('password');

  const onSubmit = async (data: FormValues) => {
    setServerError('');
    setLoading(true);
    try {
      await onRegister(data.username, data.password);
    } catch (err: unknown) {
      const msg = err && typeof err === 'object' && 'error' in err
        ? (err as { error: string }).error
        : '註冊失敗，請稍後再試';
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="reg-username">使用者名稱</Label>
        <Input
          id="reg-username"
          placeholder="2-20 個字元"
          {...register('username', {
            required: '請輸入使用者名稱',
            minLength: { value: 2, message: '至少 2 個字元' },
            maxLength: { value: 20, message: '最多 20 個字元' },
          })}
        />
        {errors.username && (
          <p className="text-sm text-red-500">{errors.username.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label htmlFor="reg-password">密碼</Label>
        <Input
          id="reg-password"
          type="password"
          placeholder="至少 4 個字元"
          {...register('password', {
            required: '請輸入密碼',
            minLength: { value: 4, message: '至少 4 個字元' },
          })}
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label htmlFor="reg-confirm">確認密碼</Label>
        <Input
          id="reg-confirm"
          type="password"
          placeholder="再次輸入密碼"
          {...register('confirmPassword', {
            required: '請確認密碼',
            validate: (v) => v === password || '兩次密碼不一致',
          })}
        />
        {errors.confirmPassword && (
          <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
        )}
      </div>

      {serverError && (
        <p className="text-sm text-red-500 text-center">{serverError}</p>
      )}

      <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white" disabled={loading}>
        {loading ? '註冊中...' : '註冊'}
      </Button>
    </form>
  );
}
