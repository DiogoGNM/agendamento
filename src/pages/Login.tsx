import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    // For simplicity, we'll log in as an admin if the email contains 'admin'
    // Otherwise, we'll log in as a customer.
    const role = email.includes('admin') ? 'admin' : 'customer';
    login(email, role);
    navigate(role === 'admin' ? '/admin' : '/');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light p-4 dark:bg-background-dark">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-secondary">
            <span className="material-symbols-outlined !text-5xl">directions_car</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-text-light dark:text-text-dark">
            Bem-vindo de volta!
          </h1>
          <p className="mt-2 text-center text-text-placeholder-light dark:text-text-placeholder-dark">
            Acesse sua conta para continuar.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex w-full flex-col">
            <label
              className="mb-2 text-sm font-medium text-text-light dark:text-text-dark"
              htmlFor="email"
            >
              Email
            </label>
            <Input
              id="email"
              placeholder="seuemail@exemplo.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="email-input"
            />
          </div>
          <div className="flex w-full flex-col">
            <div className="mb-2 flex items-center justify-between">
              <label
                className="text-sm font-medium text-text-light dark:text-text-dark"
                htmlFor="password"
              >
                Senha
              </label>
              <a className="text-sm font-medium text-secondary hover:underline" href="#">
                Esqueceu sua senha?
              </a>
            </div>
            <div className="relative flex w-full items-stretch">
              <Input
                id="password"
                placeholder="Digite sua senha"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-text-placeholder-light dark:text-text-placeholder-dark"
                type="button"
              >
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
          </div>
          <Button onClick={handleLogin}>Entrar</Button>
        </div>
        <div className="my-6 flex items-center gap-4">
          <hr className="w-full border-t border-border-light dark:border-border-dark" />
          <span className="text-sm text-text-placeholder-light dark:text-text-placeholder-dark">
            ou
          </span>
          <hr className="w-full border-t border-border-light dark:border-border-dark" />
        </div>
        <div className="flex flex-col gap-4">
          <Button variant="ghost">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {/* Google SVG Path */}
            </svg>
            <span>Continuar com Google</span>
          </Button>
        </div>
        <div className="mt-8 text-center">
          <p className="text-sm text-text-placeholder-light dark:text-text-placeholder-dark">
            Ainda não tem uma conta?{' '}
            <a className="font-bold text-secondary hover:underline" href="#">
              Registre-se
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
