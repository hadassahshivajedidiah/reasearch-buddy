"use client";

import React, { useState } from "react";

import { useDeepResearchStore } from "@/store/deepResearch";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

// 1. Define your form schema using Zod.
// This schema acts as a contract for your form data.
// It validates that 'input' is a string between 2 and 200 characters.
// 'count' as a number between 1 and 50 (you can adjust).
const formSchema = z.object({
  input: z.string().min(2).max(200),
  count: z.number().min(1).max(20),
});

const exampleTopics = [
  "How AI is transforming healthcare diagnostics",
  "The psychology behind habit formation",
  "Sustainable architecture trends in 2024",
  "Impact of remote work on company culture",
  "Quantum computing applications in cryptography",
];

const UserInput = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { setTopic, setQuestions, setCount } = useDeepResearchStore();

  // 2. Initialize the form hook.
  // We pass the Zod schema to the resolver to handle validation automatically.
  // defaultValues sets the initial state of the form fields.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      input: "",
      count: 5,
    },
  });

  // 3. Define a submit handler.
  // This function will only be called if the form validation passes.
  // 'values' will be fully typed based on your Zod schema.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const response = await fetch("/api/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: values.input, count: values.count }),
      });
      const questions = await response.json();
      console.log("questions created", questions);
      setTopic(values.input);
      setCount(values.count);
      setQuestions(questions);
      form.reset({ input: "", count: 5 });
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      {/* 4. Pass the submit handler to the form.
          form.handleSubmit validates the data before calling your onSubmit function. */}
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-[90vw] flex-col items-center justify-center gap-4 sm:w-[80vw] sm:flex-row xl:w-[50vw]"
      >
        {/* 5. Use FormField to connect a specific input to the form state.
            The 'name' prop must match a key in your Zod schema.
            The 'render' prop gives you access to the 'field' object (onChange, onBlur, value, ref)
            which you spread onto your input component to wire it up. */}
        {/* Topic input */}
        <FormField
          control={form.control}
          name="input"
          render={({ field }) => (
            <FormItem className="w-full flex-1">
              <FormControl>
                <Input
                  placeholder="Enter your research topic"
                  {...field}
                  className="w-full flex-1 rounded-full border-solid border-black/10 bg-white/60 p-4 py-4 shadow-none backdrop-blur-sm placeholder:text-sm sm:py-6"
                  disabled={isLoading}
                />
              </FormControl>
              {/* Displays validation error messages automatically */}
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Count input */}
        <FormField
          control={form.control}
          name="count"
          render={({ field }) => (
            <FormItem className="w-full sm:w-auto">
              <FormControl>
                <Input
                  type="number"
                  min={1}
                  max={50}
                  placeholder="10"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  className="w-full rounded-full border-solid border-black/10 bg-white/60 p-4 py-4 shadow-none backdrop-blur-sm placeholder:text-sm sm:w-24 sm:py-6"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="cursor-pointer rounded-full px-6"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            "Submit"
          )}
        </Button>
      </form>

      {/* Example Topics */}
      <div className="mt-2 flex max-w-4xl flex-col items-center gap-3">
        <div className="flex flex-wrap justify-center gap-2">
          {exampleTopics.map((topic, index) => (
            <button
              key={index}
              type="button"
              onClick={() => form.setValue("input", topic)}
              disabled={isLoading}
              className="text-muted-foreground hover:text-foreground rounded-full border border-black/10 bg-white/40 px-3 py-1.5 text-xs backdrop-blur-sm transition-all hover:border-black/20 hover:bg-white/60 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
    </Form>
  );
};

export default UserInput;
