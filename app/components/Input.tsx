'use client'

import React from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

export type InputType = 'text' | 'email' | 'password' | 'select' | 'radio' | 'checkbox' | 'textarea'

export interface InputConfig {
  name: string
  label: string
  type: InputType
  icon?: string
  placeholder?: string
  options?: { value: string; label: string }[]
  optionsRadio?: { value: string; label: string }[]
  checkboxLabel?: string
}

interface InputProps {
  config: InputConfig
  value?: string
  onChange?: (value: string) => void
  register?: UseFormRegisterReturn
  error?: string
  disabled?: boolean
}

const Input: React.FC<InputProps> = ({ config, value, onChange, register, error, disabled = false }) => {
  const { name, label, type, icon, placeholder, options, optionsRadio, checkboxLabel } = config

  const baseInputClasses =
    'w-full pr-4 py-3 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed'

  const sharedInputClasses = `${baseInputClasses} ${error? "border-red-500" : ""} ${icon ? 'pl-10' : 'pl-4'}`

  const inputProps = register
    ? { ...register }
    : {
        value,
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
          onChange?.(e.target.value),
      }

  const iconElement = icon ? (
    <span className={`${icon} absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl`} />
  ) : null

  const renderInput = () => {
    switch (type) {
      case 'select':
        return (
          <div className="relative">
            {iconElement}
            <select
              name={name}
              disabled={disabled}
              className={`${sharedInputClasses} text-gray-800 appearance-none bg-white`}
              {...inputProps}
            >
              <option value="">Seleccionar...</option>
              {options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="icon-[line-md--chevron-down] absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-lg" />
          </div>
        )

      case 'radio':
        return (
          <div className="flex gap-4">
            {optionsRadio?.map((opt) => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={name}
                  value={opt.value}
                  defaultChecked={value === opt.value}
                  disabled={disabled}
                  className="w-4 h-4"
                  {...inputProps}
                />
                <span className="text-gray-700">{opt.label}</span>
              </label>
            ))}
          </div>
        )

      case 'password':
        return (
          <div className="relative">
            {iconElement}
            <input
              type="password"
              name={name}
              disabled={disabled}
              className={sharedInputClasses}
              placeholder={placeholder || '••••••••'}
              {...inputProps}
            />
          </div>
        )

      case 'email':
        return (
          <div className="relative">
            {iconElement}
            <input
              type="email"
              name={name}
              disabled={disabled}
              className={sharedInputClasses}
              placeholder={placeholder || 'correo@ejemplo.com'}
              {...inputProps}
            />
          </div>
        )

      case 'checkbox':
        return (
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name={name}
              disabled={disabled}
              className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              {...inputProps}
            />
            <span className="text-gray-700">{checkboxLabel || label}</span>
          </label>
        )

      case 'textarea':
        return (
          <div className="relative">
            {iconElement}
            <textarea
              name={name}
              disabled={disabled}
              className={`${sharedInputClasses} min-h-25 resize-y`}
              placeholder={placeholder}
              rows={4}
              {...inputProps}
            />
          </div>
        )

      case 'text':
      default:
        return (
          <div className="relative">
            {iconElement}
            <input
              type="text"
              name={name}
              disabled={disabled}
              className={sharedInputClasses}
              placeholder={placeholder}
              {...inputProps}
            />
          </div>
        )
    }
  }

  if (type === 'radio' || type === 'checkbox') {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
        {renderInput()}
        {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
      </div>
    )
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      {renderInput()}
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
    </div>
  )
}

export default Input
