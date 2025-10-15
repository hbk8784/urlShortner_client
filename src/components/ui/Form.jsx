import React, { createContext, useContext, useId } from "react";
import { Controller, FormProvider, useFormContext } from "react-hook-form";
import { Label } from "./Label";
import { Slot } from "./Slot";
import { cn } from "../../utils/cn"; // your className utility

// ============ FORM PROVIDER ============
export const Form = FormProvider;

// ============ CONTEXTS ============
const FormFieldContext = createContext({});
const FormItemContext = createContext({});

// ============ FORM FIELD ============
export function FormField({ name, ...props }) {
  return (
    <FormFieldContext.Provider value={{ name }}>
      <Controller name={name} {...props} />
    </FormFieldContext.Provider>
  );
}

export function useFormField() {
  const fieldContext = useContext(FormFieldContext);
  const itemContext = useContext(FormItemContext);
  const { getFieldState } = useFormContext();

  if (!fieldContext.name) {
    throw new Error("useFormField must be used within a <FormField>");
  }

  const fieldState = getFieldState(fieldContext.name);

  return {
    name: fieldContext.name,
    id: itemContext.id,
    error: fieldState.error,
    formItemId: `${itemContext.id}-item`,
    formDescriptionId: `${itemContext.id}-description`,
    formMessageId: `${itemContext.id}-message`,
  };
}

// ============ FORM ITEM ============
export function FormItem({ className, ...props }) {
  const id = useId();
  return (
    <FormItemContext.Provider value={{ id }}>
      <div
        data-slot="form-item"
        className={cn("grid gap-2", className)}
        {...props}
      />
    </FormItemContext.Provider>
  );
}

// ============ LABEL ============
export function FormLabel({ className, ...props }) {
  const { error, formItemId } = useFormField();
  return (
    <Label
      htmlFor={formItemId}
      data-slot="form-label"
      data-error={!!error}
      className={cn(error ? "text-red-500" : "", " " + className)}
      {...props}
    />
  );
}

// ============ CONTROL ============
export function FormControl(props, ref) {
  const { error, formItemId, formDescriptionId, formMessageId } =
    useFormField();

  return (
    <Slot
      id={formItemId}
      data-slot="form-control"
      aria-describedby={
        error ? `${formDescriptionId} ${formMessageId}` : `${formDescriptionId}`
      }
      aria-invalid={!!error}
      ref={ref}
      {...props}
    />
  );
}

// ============ DESCRIPTION ============
export function FormDescription({ className, ...props }) {
  const { formDescriptionId } = useFormField();
  return (
    <p
      id={formDescriptionId}
      data-slot="form-description"
      className={cn("text-sm text-gray-500", className)}
      {...props}
    />
  );
}

// ============ ERROR MESSAGE ============
export function FormMessage({ className, children, ...props }) {
  const { error, formMessageId } = useFormField();
  const message = error ? error.message : children;

  if (!message) return null;

  return (
    <p
      id={formMessageId}
      data-slot="form-message"
      className={cn("text-sm text-red-600", className)}
      {...props}
    >
      {message}
    </p>
  );
}
