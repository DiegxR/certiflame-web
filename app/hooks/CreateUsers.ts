import { useState, useEffect } from "react";
import { fetchJson, getApiErrorMessage } from "../lib/api";
import { User } from "@/store/auth-store";
import { useToast } from "../components/ToastProvider";

export function useCreateUsers() {
    const { showToast } = useToast();
    const [admins, setAdmins] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUserId, setEditingUserId] = useState<string | null>(null);

    const [formData, setFormData] = useState<Record<string, string>>({
        id: "",
        name: "",
        email: "",
        role: "admin",
        password: "",
        status: "active",
    });

    const loadAdmins = async () => {
        setIsLoading(true);
        try {
            const data = await fetchJson<User[]>("/api/users", {
                method: "GET",
                credentials: "include",
            });
            setAdmins(data.filter((user) => user.role === "admin"));
        } catch (error) {
            showToast({
                type: "error",
                title: "Error al cargar administradores",
                message: getApiErrorMessage(error),
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadAdmins();
    }, []);

    const handleSave = async () => {
        // Validaciones condicionales
        const isEditing = !!editingUserId;
        const { name, email, role, password } = formData;

        if (!name.trim()) {
            showToast({ type: "error", title: "Campo requerido", message: "El nombre es obligatorio." });
            return;
        }

        if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast({ type: "error", title: "Email inválido", message: "Ingresa un correo electrónico válido." });
            return;
        }

        if (!role) {
            showToast({ type: "error", title: "Campo requerido", message: "Selecciona un rol para el usuario." });
            return;
        }

        // La contraseña solo es obligatoria en creación
        if (!isEditing && (!password || password.length < 6)) {
            showToast({ 
                type: "error", 
                title: "Contraseña inválida", 
                message: "La contraseña debe tener al menos 6 caracteres." 
            });
            return;
        }

        // En edición, si se ingresa contraseña, debe ser válida
        if (isEditing && password && password.length < 6) {
            showToast({ 
                type: "error", 
                title: "Contraseña corta", 
                message: "Si deseas cambiar la contraseña, debe tener al menos 6 caracteres." 
            });
            return;
        }

        setIsSaving(true);

        try {
            const payload: Record<string, unknown> = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                role: formData.role,
                status: formData.status,
            };

            if (formData.password) {
                payload.password = formData.password;
            }

            if (formData.role === "admin" && !editingUserId) {
                payload.limits = {
                    inspectors: 10,
                    supervisors: 5,
                };
            }

            const url = editingUserId ? `/api/users/${formData.id}` : "/api/users";
            const method = editingUserId ? "PUT" : "POST";

            const result = await fetchJson<User>(url, {
                method,
                credentials: "include",
                body: JSON.stringify(payload),
            });

            if (editingUserId) {
                setAdmins((prev) =>
                    prev.map((user) => {
                        const userId = user._id || user.id;
                        return userId === editingUserId ? result : user;
                    })
                );
            } else if (result.role === "admin") {
                setAdmins((prev) => [result, ...prev]);
            }

            showToast({
                type: "success",
                title: editingUserId ? "Usuario actualizado" : "Usuario creado",
                message: `Usuario ${result.name} ${editingUserId ? "actualizado" : "creado"} correctamente con rol ${result.role}.`,
            });
            setIsModalOpen(false);
            setEditingUserId(null);
            setFormData({
                id: "",
                name: "",
                email: "",
                role: "admin",
                password: "",
                status: "active",
            });
        } catch (error) {
            showToast({
                type: "error",
                title: editingUserId ? "Error al actualizar usuario" : "Error al crear usuario",
                message: getApiErrorMessage(error),
            });
        } finally {
            setIsSaving(false);
        }
    };

    const handleAddNew = () => {
        setEditingUserId(null);
        setFormData({
            id: "",
            name: "",
            email: "",
            role: "admin",
            password: "",
            status: "active",
        });
        setIsModalOpen(true);
    };

    const handleEdit = (user: User) => {
        const userId = user._id || user.id || "";
        setEditingUserId(userId);
        setFormData({
            id: userId,
            name: user.name,
            email: user.email,
            role: user.role,
            password: "",
            status: user.status || "active",
        });
        setIsModalOpen(true);
    };

    const handleFormChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };
    return {
        admins,
        isLoading,
        isSaving,
        isModalOpen,
        handleAddNew,
        handleFormChange,
        handleSave,
        handleEdit,
        setIsModalOpen,
        formData,
        editingUserId
    };
}
