import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

interface AuthPageProps {
  onLogin: (username: string, password: string) => Promise<void>;
  onRegister: (username: string, password: string) => Promise<void>;
  onGuest: () => void;
}

export function AuthPage({ onLogin, onRegister, onGuest }: AuthPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl mb-8 text-amber-900">🏴‍☠️ Treasure Hunt Game 🏴‍☠️</h1>

      <Card className="w-full max-w-md border-2 border-amber-400 shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-amber-900">登入 / 註冊</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login">
            <TabsList className="w-full mb-6">
              <TabsTrigger value="login" className="flex-1">登入</TabsTrigger>
              <TabsTrigger value="register" className="flex-1">註冊</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <LoginForm onLogin={onLogin} />
            </TabsContent>

            <TabsContent value="register">
              <RegisterForm onRegister={onRegister} />
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center">
            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-amber-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-amber-600">或</span>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full border-amber-400 text-amber-700 hover:bg-amber-50"
              onClick={onGuest}
            >
              以訪客身份繼續（不儲存分數）
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
