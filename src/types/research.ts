import { z } from "zod";

export const QuestionSchema = z.object({
  question: z.string().min(5),
  type: z
    .enum(["short-answer", "mcq", "true-false"])
    .optional()
    .describe("Type of question"),
  difficulty: z
    .enum(["easy", "medium", "hard"])
    .optional()
    .describe("Relative difficulty"),
});

export type Question = z.infer<typeof QuestionSchema>;

export const SearchQuerySchema = z.object({
  query: z.string().min(5, "Query is too short"),
  reason: z
    .string()
    .optional()
    .describe("Why this query helps answer the research topic"),
});

export type SearchQuery = z.infer<typeof SearchQuerySchema>;
