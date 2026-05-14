"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import DashboardButton from "../components/DashboardButton";
import { useAuthStore } from "@/store/auth-store";

const sidebarGradient = "bg-gradient-to-b from-blue-600 to-blue-700";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="flex overflow-hidden min-h-screen bg-gray-50">
      {/* Contenedor del sidebar en forma de L */}
      <div className="w-72 flex flex-col">
        {/* Header del sidebar (parte superior de la L) */}
        <header className="bg-gradient-to-t hidden from-blue-600 to-blue-800 h-[150px] w-full absolute overflow- text-white shadow-xl md:flex pl-[50px] pt-2">
          <div className="flex flex-col items-center">
            <div className="relative">
              <Image
                src="/logogas.png"
                alt="CertiFlame"
                width={150}
                height={150}
                className="object-contain"
                priority
              />
            </div>
            <h1 className="flex font-extrabold text-2xl tracking-wide">
              <span className="text-white">Certi</span>
              <span className="text-orange-400">Flame</span>
            </h1>
          </div>
        </header>

        {/* Navegación del sidebar (parte vertical de la L) */}
        <aside className={`${sidebarGradient} w-[270px] text-center z-0 mt-[150px] flex-1 pt-14 pb-8 px-4 shadow-lg flex flex-col`}>
          <h3 className="font-bold text-2xl mb-8">Gestión</h3>
          <nav className="flex flex-col gap-3">
            <DashboardButton
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              }
              name="Usuarios"
              path="users"
            />

            <DashboardButton
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              }
              name="Actas"
              path="actas"
            />
          </nav>

          <div className="mt-auto space-y-3">
            {user && (
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-sm text-white font-medium truncate">{user.name}</p>
                <p className="text-xs text-blue-200 capitalize">{user.role}</p>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="w-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium py-2 px-4 rounded-xl transition"
            >
              Cerrar Sesión
            </button>
          </div>
        </aside>
      </div>

      {/* Contenido principal */}
      <main className="flex-1 mt-[150px] p-8 h-[60vh] overflow-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 min-h-[70vh]">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
