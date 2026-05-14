'use client';

import React, { useState } from 'react';
import { Icon } from '@iconify-icon/react';
import Input, { InputConfig } from '@/app/components/Input';

interface Acta {
  id: number;
  numero: string;
  fecha: string;
  inspector: string;
  cliente: string;
  estado: 'borrador' | 'pendiente' | 'aprobada' | 'rechazada';
  observaciones: string;
  requiereVisita: boolean;
}

const initialActas: Acta[] = [
  {
    id: 1,
    numero: 'ACT-2026-001',
    fecha: '2026-04-15',
    inspector: 'Juan Pérez',
    cliente: 'Gas Natural Fenosa',
    estado: 'aprobada',
    observaciones: 'Inspección completada exitosamente',
    requiereVisita: false,
  },
  {
    id: 2,
    numero: 'ACT-2026-002',
    fecha: '2026-04-16',
    inspector: 'María García',
    cliente: 'Repsol',
    estado: 'pendiente',
    observaciones: 'Pendiente de revisión',
    requiereVisita: true,
  },
  {
    id: 3,
    numero: 'ACT-2026-003',
    fecha: '2026-04-17',
    inspector: 'Carlos López',
    cliente: 'Cepsa',
    estado: 'borrador',
    observaciones: '',
    requiereVisita: true,
  },
];

// Configuración de campos para el formulario de actas
const actaFormFields: InputConfig[] = [
  {
    name: 'numero',
    label: 'Número de Acta',
    type: 'text',
    icon: 'ph:file-text-bold',
    placeholder: 'ACT-2026-XXX',
  },
  {
    name: 'fecha',
    label: 'Fecha',
    type: 'text',
    icon: 'ph:calendar-bold',
    placeholder: 'YYYY-MM-DD',
  },
  {
    name: 'inspector',
    label: 'Inspector',
    type: 'select',
    icon: 'ph:user-badge-bold',
    options: [
      { value: 'Juan Pérez', label: 'Juan Pérez' },
      { value: 'María García', label: 'María García' },
      { value: 'Carlos López', label: 'Carlos López' },
    ],
  },
  {
    name: 'cliente',
    label: 'Cliente',
    type: 'text',
    icon: 'ph:buildings-bold',
    placeholder: 'Nombre del cliente',
  },
  {
    name: 'estado',
    label: 'Estado',
    type: 'select',
    icon: 'ph:flag-bold',
    options: [
      { value: 'borrador', label: 'Borrador' },
      { value: 'pendiente', label: 'Pendiente' },
      { value: 'aprobada', label: 'Aprobada' },
      { value: 'rechazada', label: 'Rechazada' },
    ],
  },
  {
    name: 'observaciones',
    label: 'Observaciones',
    type: 'textarea',
    icon: 'ph:note-bold',
    placeholder: 'Escribe las observaciones...',
  },
  {
    name: 'requiereVisita',
    label: 'Requiere Visita',
    type: 'checkbox',
    checkboxLabel: 'El acta requiere visita técnica',
  },
];

const getEstadoLabel = (estado: Acta['estado']) => {
  const labels: Record<Acta['estado'], string> = {
    borrador: 'Borrador',
    pendiente: 'Pendiente',
    aprobada: 'Aprobada',
    rechazada: 'Rechazada',
  };
  return labels[estado];
};

const Actas = () => {
  const [actas, setActas] = useState<Acta[]>(initialActas);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingActa, setEditingActa] = useState<Acta | null>(null);
  const [nextId, setNextId] = useState(100);
  const [formData, setFormData] = useState<Record<string, string>>({
    numero: '',
    fecha: '',
    inspector: '',
    cliente: '',
    estado: 'borrador',
    observaciones: '',
    requiereVisita: 'false',
  });

  const handleEdit = (acta: Acta) => {
    setEditingActa(acta);
    setFormData({
      numero: acta.numero,
      fecha: acta.fecha,
      inspector: acta.inspector,
      cliente: acta.cliente,
      estado: acta.estado,
      observaciones: acta.observaciones,
      requiereVisita: acta.requiereVisita ? 'true' : 'false',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    setActas(actas.filter((a) => a.id !== id));
  };

  const handleSave = () => {
    if (editingActa) {
      setActas(
        actas.map((a) =>
          a.id === editingActa.id
            ? {
                ...editingActa,
                ...formData,
                requiereVisita: formData.requiereVisita === 'true',
              }
            : a,
        ),
      );
    } else {
      const newActa: Acta = {
        id: nextId,
        numero: formData.numero,
        fecha: formData.fecha,
        inspector: formData.inspector,
        cliente: formData.cliente,
        estado: formData.estado as Acta['estado'],
        observaciones: formData.observaciones,
        requiereVisita: formData.requiereVisita === 'true',
      };
      setActas([...actas, newActa]);
      setNextId(nextId + 1);
    }
    handleClose();
  };

  const handleAddNew = () => {
    setEditingActa(null);
    setFormData({
      numero: '',
      fecha: new Date().toISOString().split('T')[0],
      inspector: '',
      cliente: '',
      estado: 'borrador',
      observaciones: '',
      requiereVisita: 'false',
    });
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setEditingActa(null);
    setFormData({
      numero: '',
      fecha: '',
      inspector: '',
      cliente: '',
      estado: 'borrador',
      observaciones: '',
      requiereVisita: 'false',
    });
    setIsModalOpen(false);
  };

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestión de Actas</h1>
          <p className="text-gray-500 text-sm mt-1">
            Administra las actas de inspección
          </p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Icon icon="ph:plus-bold" className="text-lg" />
          <span>Nueva Acta</span>
        </button>
      </div>

      {/* Tabla de actas */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">NÚMERO</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">FECHA</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">INSPECTOR</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">CLIENTE</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">ESTADO</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">VISITA</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">ACCIONES</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {actas.map((acta) => (
              <tr key={acta.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className="font-medium text-gray-800">{acta.numero}</span>
                </td>
                <td className="px-6 py-4 text-gray-600">{acta.fecha}</td>
                <td className="px-6 py-4 text-gray-600">{acta.inspector}</td>
                <td className="px-6 py-4 text-gray-600">{acta.cliente}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      acta.estado === 'aprobada' ? 'bg-green-100 text-green-700' :
                      acta.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-700' :
                      acta.estado === 'rechazada' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {getEstadoLabel(acta.estado)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {acta.requiereVisita ? (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                      <Icon icon="ph:map-pin-bold" className="inline mr-1" />
                      Sí
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      No
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleEdit(acta)}
                      className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Editar"
                    >
                      <Icon icon="ph:pencil-simple-bold" className="text-lg" />
                    </button>
                    <button
                      onClick={() => handleDelete(acta.id)}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Eliminar"
                    >
                      <Icon icon="ph:trash-bold" className="text-lg" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">
                {editingActa ? 'Editar Acta' : 'Nueva Acta'}
              </h2>
              <button
                onClick={handleClose}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Icon icon="ph:x-bold" className="text-xl" />
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {actaFormFields.map((field) => (
                  <Input
                    key={field.name}
                    config={field}
                    value={formData[field.name]}
                    onChange={(value) => handleFormChange(field.name, value)}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-gray-200">
              <button
                onClick={handleClose}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {editingActa ? 'Guardar Cambios' : 'Crear Acta'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Actas;
