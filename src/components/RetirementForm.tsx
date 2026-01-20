"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Region, regions, getTexts } from "@/lib/region";

export interface FormData {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyContribution: number;
  monthlyExpenses: number;
}

interface RetirementFormProps {
  region: Region;
  onSubmit: (data: FormData) => void;
  initialValues?: FormData;
}

export default function RetirementForm({ region, onSubmit, initialValues }: RetirementFormProps) {
  const config = regions[region];
  const texts = getTexts(region);

  const ageUnit = region === "kr" ? "세" : "";

  const fields = [
    { key: "currentAge", label: config.labels.currentAge, unit: ageUnit, isAge: true },
    { key: "retirementAge", label: config.labels.retirementAge, unit: ageUnit, isAge: true },
    { key: "currentSavings", label: config.labels.currentSavings, unit: config.unitLabel, isAge: false },
    { key: "monthlyContribution", label: config.labels.monthlyContribution, unit: config.unitLabel, isAge: false },
    { key: "monthlyExpenses", label: config.labels.monthlyExpenses, unit: config.unitLabel, isAge: false },
  ] as const;

  const [values, setValues] = useState<Record<string, string>>(() => ({
    currentAge: initialValues?.currentAge?.toString() ?? "",
    retirementAge: initialValues?.retirementAge?.toString() ?? "",
    currentSavings: initialValues?.currentSavings?.toString() ?? "",
    monthlyContribution: initialValues?.monthlyContribution?.toString() ?? "",
    monthlyExpenses: initialValues?.monthlyExpenses?.toString() ?? "",
  }));

  const handleChange = (key: string, value: string) => {
    const numericValue = value.replace(/[^0-9]/g, "");
    setValues((prev) => ({ ...prev, [key]: numericValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data: FormData = {
      currentAge: parseInt(values.currentAge) || 0,
      retirementAge: parseInt(values.retirementAge) || 0,
      currentSavings: parseInt(values.currentSavings) || 0,
      monthlyContribution: parseInt(values.monthlyContribution) || 0,
      monthlyExpenses: parseInt(values.monthlyExpenses) || 0,
    };

    onSubmit(data);
  };

  const isValid = Object.values(values).every((v) => v !== "" && parseInt(v) > 0);

  const hasValue = (key: string) => values[key] !== "";

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="space-y-6">
        {fields.map((field, index) => (
          <motion.div
            key={field.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <label className="block text-sm text-gray-400 mb-2">
              {field.label}
            </label>
            <div className="relative">
              {/* $ prefix for US money fields */}
              {region === "us" && !field.isAge && (
                <span className={`absolute left-0 bottom-3 text-xl transition-colors duration-200 ${
                  hasValue(field.key) ? "text-white" : "text-gray-600"
                }`}>
                  $
                </span>
              )}
              <input
                type="text"
                inputMode="numeric"
                value={values[field.key]}
                onChange={(e) => handleChange(field.key, e.target.value)}
                className={`w-full bg-transparent border-b-2 border-gray-700
                         focus:border-white focus:outline-none pb-2
                         transition-all duration-200
                         text-2xl text-white
                         ${region === "us" && !field.isAge ? "pl-5 pr-4" : "pr-12"}`}
              />
              {field.unit && (
                <span className={`absolute right-0 bottom-3 text-base transition-colors duration-200 ${
                  hasValue(field.key) ? "text-gray-300" : "text-gray-600"
                }`}>
                  {field.unit}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        type="submit"
        disabled={!isValid}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full mt-12 py-4 text-lg font-medium
                 bg-white text-black rounded-full
                 disabled:bg-gray-800 disabled:text-gray-500
                 hover:bg-gray-200 transition-colors duration-200"
      >
        {texts.submit}
      </motion.button>
    </form>
  );
}
