import QuestionAnswers from "@/components/reasearch/QuestionAnswers";
import UserInput from "@/components/reasearch/UserInput";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-start gap-8 py-16">
      <div className="flex flex-col items-center gap-4">
        <h1 className="font-dancing-script from-primary to-primary/80 bg-linear-to-r bg-clip-text text-5xl font-bold text-transparent italic sm:text-8xl">
          Deep Research
        </h1>
        <p className="max-w-[90vw] text-center text-gray-600 sm:max-w-[50vw]">
          Enter a topic and answer a few questions to generate a comprehensive
          research report.
        </p>
      </div>

      <UserInput />
      <QuestionAnswers />
    </main>
  );
}
