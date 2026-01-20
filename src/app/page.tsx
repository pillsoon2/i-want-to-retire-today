"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RetirementForm, { FormData } from "@/components/RetirementForm";
import RetirementResultView from "@/components/RetirementResult";
import { calculateRetirement, RetirementResult } from "@/lib/calculator";
import { Region, getTexts } from "@/lib/region";

type Step = "form" | "result";

export default function Home() {
  const [step, setStep] = useState<Step>("form");
  const [result, setResult] = useState<RetirementResult | null>(null);
  const [targetAge, setTargetAge] = useState<number>(0);
  const [lastFormData, setLastFormData] = useState<FormData | undefined>(undefined);
  const region: Region = "us";

  const handleSubmit = (data: FormData) => {
    const calculatedResult = calculateRetirement({
      currentAge: data.currentAge,
      retirementAge: data.retirementAge,
      currentSavings: data.currentSavings,
      monthlyContribution: data.monthlyContribution,
      monthlyExpenses: data.monthlyExpenses,
    });

    setLastFormData(data);
    setTargetAge(data.retirementAge);
    setResult(calculatedResult);
    setStep("result");
  };

  const handleReset = () => {
    setResult(null);
    setStep("form");
  };

  const texts = getTexts(region);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <AnimatePresence mode="wait">
        {step === "form" && (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-2xl font-bold mb-2 text-white">{texts.title}</h1>
              <p className="text-gray-400">{texts.subtitle}</p>
            </motion.div>

            <RetirementForm region={region} onSubmit={handleSubmit} initialValues={lastFormData} />
          </motion.div>
        )}

        {step === "result" && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <RetirementResultView
              result={result}
              targetAge={targetAge}
              region={region}
              onReset={handleReset}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
