import type { InputConfig } from "@/app/components/Input";

export const userFormFields: InputConfig[] = [
  {
    name: "name",
    label: "Nombre",
    type: "text",
    icon: "icon-[line-md--account]",
    placeholder: "Nombre completo",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    icon: "icon-[line-md--email]",
    placeholder: "correo@ejemplo.com",
  },
  {
    name: "role",
    label: "Rol",
    type: "select",
    icon: "icon-[line-md--shield-loop]",
    options: [
      { value: "admin", label: "Admin" },
      { value: "inspector", label: "Inspector" },
      { value: "supervisor", label: "Supervisor" },
    ],
  },
  {
    name: "password",
    label: "Contraseña",
    type: "password",
    icon: "icon-[line-md--lock]",
    placeholder: "••••••••",
  },
  {
    name: "status",
    label: "Estado",
    type: "radio",
    icon: "icon-[line-md--switch-off-to-on-transition]",
    optionsRadio: [
      { value: "active", label: "Activo" },
      { value: "inactive", label: "Inactivo" },
    ],
  },
];
