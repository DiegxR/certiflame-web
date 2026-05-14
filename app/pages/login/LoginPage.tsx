"use client";
import Input from '@/app/components/Input';
import { useToast } from '@/app/components/ToastProvider';
import { useAuthStore } from '@/store/auth-store';
import { loginServerAction } from './actions';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form';

type LoginFormValues = {
  email: string;
  password: string;
};

const LoginPage = () => {
  const router = useRouter();
  const { login, isAuthenticated, isLoading, initialize } = useAuthStore();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    mode: "onTouched",
  });

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) return null;

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    try {
      const result = await loginServerAction(data.email.trim(), data.password);
      login(result.token, result.user);
      router.push('/dashboard');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'No se pudo iniciar sesión. Intenta nuevamente.';
      showToast({
        type: 'error',
        title: 'Error de inicio de sesión',
        message,
      });
    }
  };

  return (
   <div className="w-screen h-screen bg-gradient-to-br from-blue-800 via-blue-600 to-blue-400 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md">
        <div className="bg-white flex flex-col rounded-3xl shadow-2xl p-8 pt-0! sm:p-10 backdrop-blur-xl">
          <div className="flex justify-center items-center">
            <div className="relative flex flex-col-reverse items-center mb-10 w-[200px] h-[200px]">
              <Image
                src="/logogas.png"
                alt="CertiFlame"
                fill
                className="object-contain "
                priority
              />
              <h1 className="flex font-extrabold text-3xl">
                <span className="text-[#1f47c1] ">Certi</span>
                <span className="text-[#f97316]">Flame</span>
              </h1>
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Bienvenido</h1>
            <p className="text-gray-500 text-sm font-medium">Inicia sesión para continuar</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              config={{
                name: "email",
                label: "Correo",
                type: "text",
                icon: "icon-[bx--user]",
                placeholder: "Usuario",
              }}
              register={register("email", {
                required: "El usuario es obligatorio",
              })}
              error={errors.email?.message?.toString()}
            />

            <Input
              config={{
                name: "password",
                label: "Contraseña",
                type: "password",
                icon: "icon-[material-symbols--password]",
                placeholder: "Contraseña",
              }}
              register={register("password", {
                required: "La contraseña es obligatoria",
                minLength: {
                  value: 6,
                  message: "La contraseña debe tener al menos 6 caracteres",
                },
              })}
              error={errors.password?.message?.toString()}
            />

            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm font-medium text-blue-600 hover:text-blue-700 transition"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 text-white font-semibold py-3 rounded-2xl transition shadow-lg hover:shadow-xl"
            >
              {isSubmitting ? "Ingresando..." : "Iniciar Sesión"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage