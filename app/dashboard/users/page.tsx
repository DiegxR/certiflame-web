"use client";

import { Icon } from "@iconify-icon/react";
import Input from "@/app/components/Input";
import { userFormFields } from "@/app/utils/forms/Users";
import { useCreateUsers } from "@/app/hooks/CreateUsers";

interface User {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: string;
  status?: "active" | "inactive";
}


const Users = () => {
    const { admins, isLoading, isSaving, isModalOpen, handleAddNew, handleFormChange, handleSave, handleEdit, setIsModalOpen, formData, editingUserId } = useCreateUsers();

  return (
    <div className="p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Administradores</h1>
          <p className="text-gray-500 text-sm mt-1">
            Lista de administradores creados por el superadmin.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddNew}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <span className="icon-[line-md--account-add] text-xl" />
          <span>Crear usuario</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full min-w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Administrador</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Email</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Rol</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Estado</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr key="loading">
                <td colSpan={4} className="p-6 text-center text-gray-500">
                  Cargando administradores...
                </td>
              </tr>
            ) : admins.length === 0 ? (
              <tr key="no-admins">
                <td colSpan={4} className="p-6 text-center text-gray-500">
                  No se encontraron administradores.
                </td>
              </tr>
            ) : (
              admins.map((user) => {
                const userId = user._id || user.id;
                return (
                  <tr key={userId} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-blue-600 font-semibold">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-gray-800">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`flex items-center gap-2 text-sm ${user.status === "inactive" ? "text-red-600" : "text-green-600"}`}>
                        <span className={`w-2 h-2 rounded-full ${user.status === "inactive" ? "bg-red-500" : "bg-green-500"}`} />
                        {user.status === "inactive" ? "Inactivo" : "Activo"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleEdit(user)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all flex items-center justify-center"
                        title="Editar usuario"
                      >
                        <span className="icon-[line-md--edit] text-xl" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4 transition-all">
          <div className={`bg-white rounded-2xl shadow-2xl w-full max-w-lg border-t-4 ${editingUserId ? 'border-blue-500' : 'border-emerald-500'}`}>
            {editingUserId ? (
              /* MODO EDICIÓN */
              <>
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-50 text-blue-600">
                      <span className="icon-[line-md--edit] text-2xl" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">Editar usuario</h2>
                      <p className="text-gray-500 text-sm">Modificando perfil de {formData.name}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all flex items-center justify-center"
                  >
                    <span className="icon-[line-md--close] text-xl" />
                  </button>
                </div>

                <div className="p-6 grid gap-4">
                  {userFormFields.map((field) => {
                    const fieldConfig = { ...field };
                    if (field.name === "password") {
                      fieldConfig.placeholder = "Dejar en blanco para mantener actual";
                      fieldConfig.label = "Nueva Contraseña (opcional)";
                    }
                    return (
                      <Input
                        key={field.name}
                        config={fieldConfig}
                        value={formData[field.name]}
                        onChange={(value) => handleFormChange(field.name, value)}
                      />
                    );
                  })}
                </div>

                <div className="flex flex-col gap-3 p-6 border-t border-gray-100 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="w-full sm:w-auto flex-1 px-4 py-3 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={isSaving}
                    className="w-full sm:w-auto flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-100 transition-all disabled:opacity-60 disabled:shadow-none"
                  >
                    <div className="flex items-center justify-center gap-2">
                      {isSaving && <span className="icon-[line-md--loading-loop] text-xl" />}
                      <span>{isSaving ? "Guardando..." : "Guardar cambios"}</span>
                    </div>
                  </button>
                </div>
              </>
            ) : (
              /* MODO CREACIÓN */
              <>
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-emerald-50 text-emerald-600">
                      <span className="icon-[line-md--account-add] text-2xl" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">Nuevo usuario</h2>
                      <p className="text-gray-500 text-sm">Registra un nuevo miembro en la plataforma.</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all flex items-center justify-center"
                  >
                    <span className="icon-[line-md--close] text-xl" />
                  </button>
                </div>

                <div className="p-6 grid gap-4">
                  {userFormFields.map((field) => (
                    <Input
                      key={field.name}
                      config={field}
                      value={formData[field.name]}
                      onChange={(value) => handleFormChange(field.name, value)}
                    />
                  ))}
                </div>

                <div className="flex flex-col gap-3 p-6 border-t border-gray-100 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="w-full sm:w-auto flex-1 px-4 py-3 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={isSaving}
                    className="w-full sm:w-auto flex-1 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-100 transition-all disabled:opacity-60 disabled:shadow-none"
                  >
                    <div className="flex items-center justify-center gap-2">
                      {isSaving && <span className="icon-[line-md--loading-loop] text-xl" />}
                      <span>{isSaving ? "Creando..." : "Crear usuario"}</span>
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
