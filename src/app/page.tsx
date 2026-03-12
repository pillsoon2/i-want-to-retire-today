"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RetirementForm, { FormData } from "@/components/RetirementForm";
import RetirementResultView from "@/components/RetirementResult";
import { calculateRetirement, RetirementResult, ANNUAL_RETURN, SAFE_WITHDRAWAL_RATE } from "@/lib/calculator";
import { Region, getTexts } from "@/lib/region";

type Step = "form" | "result";

const FAQ = [
  {
    q: "How accurate is this calculator?",
    a: "It gives a simplified estimate based on consistent returns and savings. Real returns vary year to year, and factors like taxes or unexpected expenses can change the outcome significantly.",
  },
  {
    q: "What is FIRE?",
    a: "FIRE stands for Financial Independence, Retire Early. The goal is to save and invest aggressively so you can live off investment returns instead of a salary — often well before traditional retirement age.",
  },
  {
    q: "What if I have a pension or Social Security?",
    a: "This calculator doesn't include those. If you expect income from a pension or Social Security, reduce your monthly expenses input by that amount for a rough approximation.",
  },
  {
    q: "Can I change the assumed return rate?",
    a: "Yes. After you run the calculation, click the return percentage in the results view to adjust it and see how different scenarios play out.",
  },
];

export default function Home() {
  const [step, setStep] = useState<Step>("form");
  const [result, setResult] = useState<RetirementResult | null>(null);
  const [targetAge, setTargetAge] = useState<number>(0);
  const [lastFormData, setLastFormData] = useState<FormData | undefined>(undefined);
  const [annualReturn, setAnnualReturn] = useState(ANNUAL_RETURN);
  const [withdrawalRate, setWithdrawalRate] = useState(SAFE_WITHDRAWAL_RATE);
  const region: Region = "us";

  const recalculate = (data: FormData, returnRate: number, withdrawal: number) => {
    return calculateRetirement({
      currentAge: data.currentAge,
      retirementAge: data.retirementAge,
      currentSavings: data.currentSavings,
      monthlyContribution: data.monthlyContribution,
      monthlyExpenses: data.monthlyExpenses,
      annualReturn: returnRate,
      withdrawalRate: withdrawal,
    });
  };

  const handleSubmit = (data: FormData) => {
    const calculatedResult = recalculate(data, annualReturn, withdrawalRate);
    setLastFormData(data);
    setTargetAge(data.retirementAge);
    setResult(calculatedResult);
    setStep("result");
  };

  const handleAssumptionsChange = (newReturn: number, newWithdrawal: number) => {
    setAnnualReturn(newReturn);
    setWithdrawalRate(newWithdrawal);
    if (lastFormData) {
      setResult(recalculate(lastFormData, newReturn, newWithdrawal));
    }
  };

  const handleReset = () => {
    setResult(null);
    setStep("form");
  };

  const texts = getTexts(region);

  return (
    <main className="flex min-h-screen flex-col items-center p-8">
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
              className="text-center mb-12 mt-16"
            >
              <h1 className="text-2xl font-bold mb-2 text-white">{texts.title}</h1>
              <p className="text-gray-400">{texts.subtitle}</p>
            </motion.div>

            <RetirementForm region={region} onSubmit={handleSubmit} initialValues={lastFormData} />

            {/* SEO Content */}
            <div className="w-full max-w-md mx-auto mt-24 mb-16 space-y-12 text-left">
              <section>
                <h2 className="text-white font-semibold mb-3">What this calculator does</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  This calculator estimates when you may reach financial independence based on your current age,
                  invested assets, monthly investments, and expected retirement spending. It uses a compound
                  growth model and the 4% rule to set a retirement savings target.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold mb-3">Who this is for</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  This tool is best for people pursuing FIRE (Financial Independence, Retire Early), Coast
                  FIRE, or anyone exploring early retirement. It works well as a quick check to see whether
                  your current savings rate puts you on track — or how far off you might be.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold mb-3">How the math works</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Your projected savings at retirement are calculated using compound interest on your current
                  assets plus monthly contributions. Your retirement target is set by dividing your annual
                  expenses by the withdrawal rate (default: 4%). If your projected savings meet or exceed the
                  target at your goal age, you&apos;re on track.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold mb-3">Assumptions and limitations</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  This calculator assumes a constant annual return and does not account for taxes, Social
                  Security, healthcare costs, inflation adjustments, or sequence-of-returns risk. Use it as a
                  directional estimate, not a financial plan.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold mb-3">What is the 4% rule?</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  The 4% rule is a guideline from the Trinity Study suggesting that retirees can withdraw 4%
                  of their portfolio annually with a high probability of the money lasting 30 years. To retire
                  on $5,000 per month, you&apos;d need $1.5M saved ($60K/year ÷ 4%). Adjust the withdrawal
                  rate in the results view if you want a more or less conservative target.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold mb-5">Frequently asked questions</h2>
                <div className="space-y-6">
                  {FAQ.map(({ q, a }) => (
                    <div key={q}>
                      <p className="text-white text-sm font-medium mb-1">{q}</p>
                      <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        )}

        {step === "result" && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full min-h-screen flex items-center justify-center"
          >
            <RetirementResultView
              result={result}
              targetAge={targetAge}
              region={region}
              annualReturn={annualReturn}
              withdrawalRate={withdrawalRate}
              onReset={handleReset}
              onAssumptionsChange={handleAssumptionsChange}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
