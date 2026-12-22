import * as z from "zod";

export const CalculatorValidation = z.object({
  password: z.string().min(8, { message: "At least 8 characters requiered" }),
  DepósitoInicial: z.number(),
  TasaDeInterésAnual: z.number(),
  AñosAInvertir: z.number(),
  FrecuenciaAnualDeInterés: z.any(),
  AportacionesAdicionales: z.number(),
});

export const ContactFormSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(50, "El nombre no puede superar los 50 caracteres."),
  correo: z
    .string()
    .trim()
    .min(1, "Ingresa tu correo electrónico.")
    .email("Ingresa un correo electrónico válido.")
    .max(50, "El correo no puede superar los 50 caracteres."),
  descripcion: z
    .string()
    .trim()
    .max(200, "La descripción no puede superar los 200 caracteres."),
});
