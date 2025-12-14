import { NextResponse } from "next/server";

import { openai } from "@ai-sdk/openai";
// import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { generateObject } from "ai";
import { z } from "zod";

// const openrouter = createOpenRouter({
//   apiKey: process.env.OPENROUTER_API_KEY || "",
// });

const clarifyResearchGoals = async (topic: string, count: number) => {
  const prompt = `
You are an expert research strategist helping to define a comprehensive research plan. Your task is to generate ${count} highly strategic clarifying questions for the following research topic:

<topic>${topic}</topic>

## Your Goal
Generate questions that will help transform a vague research topic into a focused, actionable research plan. Each question should uncover critical information that will shape the research direction.

## Question Categories to Cover (distribute questions across these):

### 1. Scope & Focus
- What specific aspects, subtopics, or angles of this topic are most relevant?
- Are there particular time periods, regions, or demographics to focus on?
- What should be explicitly included or excluded from the research?

### 2. Depth & Complexity
- What level of technical depth is appropriate (beginner, intermediate, expert)?
- Should this cover foundational concepts or assume prior knowledge?
- How comprehensive vs. focused should the research be?

### 3. Perspective & Lens
- From whose perspective should this be analyzed (academic, industry, consumer, policy)?
- Are there specific schools of thought, methodologies, or frameworks to prioritize?
- Should controversial or emerging viewpoints be included?

### 4. Output & Format
- What is the intended use of this research (decision-making, learning, publication)?
- What format would be most useful (summary, detailed analysis, comparison)?
- Are there specific deliverables or sections expected?

### 5. Constraints & Preferences
- Are there any sources to prioritize or avoid (academic papers, news, specific authors)?
- How recent should the information be (latest only vs. historical context)?
- Are there budget, time, or access limitations to consider?

### 6. Success Criteria
- What would make this research "complete" or "successful"?
- What specific questions must be answered by the end?
- What decisions or actions will this research inform?

## Guidelines for Your Questions:
- Make each question specific and actionable, not generic
- Avoid yes/no questions; encourage detailed responses
- Order questions from most fundamental to more specific
- Ensure questions don't overlap significantly
- Frame questions in a conversational, user-friendly tone
- Each question should reveal something that would meaningfully change the research approach

Generate exactly ${count} questions as a JSON array of strings.
`;

  try {
    const { object } = await generateObject({
      //   model: openrouter("meta-llama/llama-3.3-70b-instruct:free"),
      model: openai("gpt-4o-mini"),
      prompt,
      schema: z.object({
        questions: z.array(z.string()),
      }),
    });

    return object.questions;
  } catch (error) {
    console.log("Error while generating questions: ", error);
  }
};

export async function POST(req: Request) {
  const { topic, count } = await req.json();
  console.log("Topic: ", topic, "Count: ", count);

  try {
    const questions = await clarifyResearchGoals(topic, count);
    console.log("Questions: ", questions);

    return NextResponse.json(questions);
  } catch (error) {
    console.error("Error while generating questions: ", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate questions",
      },
      { status: 500 }
    );
  }
}
