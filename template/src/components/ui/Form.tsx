'use client';

import { ReactNode, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// Form components
export function Form({ children, className, ...props }: { children: ReactNode } & HTMLAttributes<HTMLFormElement>) {
  return (
    <form className={cn('space-y-6', className)} {...props}>
      {children}
    </form>
  );
}

export function FormField({ children, className, ...props }: { children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('space-y-2', className)} {...props}>
      {children}
    </div>
  );
}

export function FormLabel({ 
  children, 
  required = false, 
  className, 
  ...props 
}: { 
  children: ReactNode; 
  required?: boolean; 
} & HTMLAttributes<HTMLLabelElement>) {
  return (
    <label className={cn('block text-sm font-medium text-gray-700', className)} {...props}>
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
}

export function FormDescription({ 
  children, 
  className, 
  ...props 
}: { 
  children: ReactNode; 
} & HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-gray-500', className)} {...props}>
      {children}
    </p>
  );
}

export function FormError({ 
  children, 
  className, 
  ...props 
}: { 
  children: ReactNode; 
} & HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-red-600', className)} {...props}>
      {children}
    </p>
  );
}

export function FormGroup({ 
  children, 
  className, 
  ...props 
}: { 
  children: ReactNode; 
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-2 gap-4', className)} {...props}>
      {children}
    </div>
  );
}

// Form input wrapper with error state
interface FormInputProps {
  children: ReactNode;
  error?: string;
  className?: string;
}

export function FormInput({ children, error, className }: FormInputProps) {
  return (
    <div className={cn('relative', className)}>
      {children}
      {error && (
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </div>
  );
}

// Form actions (buttons)
export function FormActions({ 
  children, 
  className, 
  ...props 
}: { 
  children: ReactNode; 
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex justify-end space-x-3', className)} {...props}>
      {children}
    </div>
  );
}

// Form section with title
interface FormSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function FormSection({ title, description, children, className }: FormSectionProps) {
  return (
    <div className={cn('space-y-4', className)}>
      <div>
        <h3 className="text-lg font-medium text-gray-900">{title}</h3>
        {description && (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        )}
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
}

// Form field with validation
interface FormFieldWithValidationProps {
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function FormFieldWithValidation({
  label,
  description,
  error,
  required = false,
  children,
  className,
}: FormFieldWithValidationProps) {
  return (
    <FormField className={className}>
      <FormLabel required={required}>{label}</FormLabel>
      {description && <FormDescription>{description}</FormDescription>}
      <FormInput error={error}>
        {children}
      </FormInput>
      {error && <FormError>{error}</FormError>}
    </FormField>
  );
}

// Form validation hook
import { useState, useCallback } from 'react';

export function useFormValidation<T extends Record<string, any>>(
  initialValues: T,
  validationRules: Partial<Record<keyof T, (value: any) => string | undefined>>
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const setValue = useCallback((field: keyof T, value: any) => {
    setValues(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  }, [errors]);

  const setFieldTouched = useCallback((field: keyof T) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  const validateField = useCallback((field: keyof T) => {
    const rule = validationRules[field];
    if (!rule) return;

    const error = rule(values[field]);
    setErrors(prev => ({ ...prev, [field]: error }));
    return error;
  }, [values, validationRules]);

  const validateForm = useCallback(() => {
    const newErrors: Partial<Record<keyof T, string>> = {};
    let isValid = true;

    Object.keys(validationRules).forEach((field) => {
      const rule = validationRules[field as keyof T];
      if (rule) {
        const error = rule(values[field as keyof T]);
        if (error) {
          newErrors[field as keyof T] = error;
          isValid = false;
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [values, validationRules]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const getFieldProps = useCallback((field: keyof T) => ({
    value: values[field],
    onChange: (value: any) => setValue(field, value),
    onBlur: () => {
      setFieldTouched(field);
      validateField(field);
    },
    error: touched[field] ? errors[field] : undefined,
  }), [values, setValue, setFieldTouched, validateField, touched, errors]);

  return {
    values,
    errors,
    touched,
    setValue,
    setFieldTouched,
    validateField,
    validateForm,
    reset,
    getFieldProps,
    isValid: Object.keys(errors).length === 0,
  };
}
