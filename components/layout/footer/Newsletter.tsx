"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import ToastResponse from "@/components/global/ToastResponse";
import ErrorHandler from "@/utils/errorHandler";
import { footerResources } from "@/types/resources";

const defaultValues = {
  Email: "",
};

type Props = {
  locale: string;
  resources: footerResources;
};

export default function NewsLetter({ locale, resources }: Props) {
  const formSchema = z.object({
    Email: z
      .string()
      .min(1, `${resources["Email"]} ${resources["isRequired"]}`)
      .email(resources["invalidEmail"]),
  });

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const toast = (await import("sonner")).toast;
    try {
      const response = await fetch(
        `/api/${locale}/subscribe?email=${values.Email}`,
        {
          method: "POST",
        }
      );
      const data = await response.json();
      if (data && !data?.success)
        throw new ErrorHandler(data?.title, data?.message);

      form.reset();

      toast.success(
        <ToastResponse message={resources["subscribedSuccessfully"]} />
      );
    } catch (error: any) {
      toast.error(
        <ToastResponse message={resources["emailAlreadySubscribed"]} error />
      );
    }
  };

  return (
    <div className="relative h-12">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="w-full flex h-full group"
        >
          <FormField
            control={form.control}
            name="Email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder={`${resources["enterYour"]} ${resources["Email"]}`}
                    type="email"
                    className="rounded-s-full border-white bg-transparent text-white pe-7 ps-3 placeholder:text-sm placeholder:text-gray-500 h-full rounded-e-none transition-all ease-in-out duration-500"
                    {...field}
                  />
                </FormControl>

                <FormMessage className="text-white text-sm !mt-1" />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            variant="third"
            className="h-full bg-white text-primary rounded-e-full group-hover:rounded-e-full px-4 text-xs"
          >
            <span>{resources["Subscribe"]}</span>
          </Button>
        </form>
      </Form>
    </div>
  );
}
