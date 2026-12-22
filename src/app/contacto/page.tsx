"use client";

import { flow_Circular } from "@/lib/fonts";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ContactFormSchema } from "@/lib/validations";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, type KeyboardEvent } from "react";
import useWeb3Forms from "@web3forms/react";

const Contact = () => {
  const form = useForm<z.infer<typeof ContactFormSchema>>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      nombre: "",
      correo: "",
      descripcion: "",
    },
  });

  const [status, setStatus] = useState<{
    kind: "success" | "error";
    message: string;
  } | null>(null);

  const { submit: sendMessage } = useWeb3Forms({
    access_key: process.env.NEXT_PUBLIC_KEY || "",
    settings: {
      from_name: "Interes-plus",
      subject: "New Contact Message from your Website",
    },
    onSuccess: () => {
      setStatus({
        kind: "success",
        message: "¡Gracias! Tu mensaje se envió correctamente.",
      });
      form.reset();
    },
    onError: () => {
      setStatus({
        kind: "error",
        message:
          "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.",
      });
    },
  });

  const handleSubmit = async (values: z.infer<typeof ContactFormSchema>) => {
    setStatus(null);

    try {
      await sendMessage(values);
    } catch {
      setStatus({
        kind: "error",
        message:
          "No pudimos conectar con el servicio. Revisa tu conexión e inténtalo de nuevo.",
      });
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  const handleDescriptionKeyDown = (
    event: KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if (event.key !== "Enter" || event.shiftKey || isSubmitting) return;

    event.preventDefault();

    if (event.nativeEvent.isComposing || event.keyCode === 229) return;

    event.currentTarget.form?.requestSubmit();
  };

  return (
    <section className="flex min-h-dvh items-center justify-center gap-8 px-8 pb-12 pt-24 md:gap-12 lg:gap-16 lg:pb-16">
      <div className="flex w-full max-w-[600px] flex-col">
        <h1 id="contact-heading" className="text-4xl font-bold xl:text-5xl">
          Message Us
        </h1>
        <div className={`${flow_Circular.className} pl-1 text-[#ec600a]`}>
          .....................
        </div>

        <Form {...form}>
          <form
            aria-labelledby="contact-heading"
            noValidate
            onSubmit={form.handleSubmit(handleSubmit)}
            className="mt-2 space-y-8 pr-2 lg:pr-8"
          >
            <FormField
              control={form.control}
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre</FormLabel>
                  <FormControl>
                    <Input
                      className="min-h-11 text-base md:min-h-0 md:text-sm"
                      placeholder="John joe"
                      autoComplete="name"
                      enterKeyHint="send"
                      required
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="correo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo</FormLabel>
                  <FormControl>
                    <Input
                      className="min-h-11 text-base md:min-h-0 md:text-sm"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      placeholder="Johndoe@gmail.com"
                      enterKeyHint="send"
                      required
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="descripcion"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between gap-2">
                    <FormLabel>¿Tienes algo que decirnos?</FormLabel>
                    <span className="text-xs text-muted-foreground">
                      {`${field.value.length}/200`}
                    </span>
                  </div>
                  <FormControl>
                    <Textarea
                      className="text-base md:text-sm"
                      placeholder="Great Job!"
                      maxLength={200}
                      enterKeyHint="send"
                      {...field}
                      onKeyDown={handleDescriptionKeyDown}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col gap-3">
              <Button
                className="h-auto min-h-11 min-w-44 self-start rounded-lg bg-[#ec600a] px-7 py-3 text-base font-bold text-white hover:bg-[#d95808]"
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Enviar mensaje"}
              </Button>

              <p
                role="status"
                aria-live="polite"
                className={cn(
                  "rounded-md border px-4 py-3 text-sm font-medium",
                  status?.kind === "error" &&
                    "border-red-200 bg-red-50 text-red-700",
                  status?.kind === "success" &&
                    "border-green-200 bg-green-50 text-green-700",
                  !status && "sr-only",
                )}
              >
                {status?.message}
              </p>
            </div>
          </form>
        </Form>
      </div>

      <div className="hidden items-center justify-center md:flex">
        <Image
          width="400"
          height="400"
          className="h-auto w-[400px]"
          src={"/icon/undraw_profile_details_re_ch9r.svg"}
          alt="Profile Details Ilustration"
        />
      </div>
    </section>
  );
};

export default Contact;
