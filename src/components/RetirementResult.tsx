"use client";

import { motion } from "framer-motion";
import { RetirementResult, ANNUAL_RETURN, SAFE_WITHDRAWAL_RATE } from "@/lib/calculator";
import { Region, formatMoney, getTexts } from "@/lib/region";

interface Props {
  result: RetirementResult;
  targetAge: number;
  region: Region;
  onReset: () => void;
}

export default function RetirementResultView({ result, targetAge, region, onReset }: Props) {
  const { canRetire, actualRetirementAge, gapPercentage, yearsOfMoney, projectedSavings, suggestions } = result;
  const texts = getTexts(region);
  const t = texts.messages;

  const barPercentage = Math.min(gapPercentage, 100);

  const getMessage = () => {
    if (canRetire) {
      return {
        headline: region === "kr" ? "일을 그만둬도 돼요" : "You could stop working",
        color: "text-green-600",
        bgColor: "bg-green-950/50",
        barColor: "bg-green-500",
      };
    }

    const delay = actualRetirementAge - targetAge;

    if (delay <= 5) {
      return {
        headline: region === "kr" ? "거의 다 왔어요" : "You're close",
        color: "text-yellow-500",
        bgColor: "bg-yellow-950/50",
        barColor: "bg-yellow-500",
      };
    }

    if (delay <= 15) {
      return {
        headline: region === "kr" ? "시간이 더 필요해요" : "You'll need more time",
        color: "text-orange-500",
        bgColor: "bg-orange-950/50",
        barColor: "bg-orange-500",
      };
    }

    return {
      headline: region === "kr" ? "이 경로로는 어려워요" : "This path won't get you there",
      color: "text-red-500",
      bgColor: "bg-red-950/50",
      barColor: "bg-red-500",
    };
  };

  const message = getMessage();

  return (
    <div className="w-full max-w-md mx-auto text-center">
      {/* 핵심 결과 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`${message.bgColor} rounded-3xl p-12 mb-8`}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className={`text-4xl font-bold ${message.color} mb-6`}
        >
          {message.headline}
        </motion.h1>

        {/* 시간 감각 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-gray-300"
        >
          {canRetire ? (
            <p>
              {region === "kr"
                ? <>{targetAge}세에 목표 달성</>
                : <>You reach your goal at {targetAge}</>
              }
            </p>
          ) : (
            <p>
              {region === "kr"
                ? <>이 속도로 가면, <span className="text-white font-semibold">{actualRetirementAge}세</span>에 목표 달성 <span className="text-gray-500">(목표: {targetAge}세)</span></>
                : <>At this pace, age <span className="text-white font-semibold">{actualRetirementAge}</span> <span className="text-gray-500">(Target: {targetAge})</span></>
              }
            </p>
          )}
        </motion.div>
      </motion.div>

      {/* 달성률 그래프 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="mb-8"
      >
        <div className="flex justify-between items-center mb-3">
          <span className="text-gray-400 text-sm">{texts.achievementRate}</span>
          <span className={`text-2xl font-bold ${message.color}`}>
            {gapPercentage}%
          </span>
        </div>
        <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${barPercentage}%` }}
            transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
            className={`h-full ${message.barColor} rounded-full`}
          />
        </div>
        {gapPercentage >= 100 && (
          <p className="text-xs text-gray-500 mt-2 text-right">
            {region === "kr" ? "목표 달성!" : "Goal reached!"}
          </p>
        )}
      </motion.div>

      {/* What if 섹션 - 목표 달성 못했을 때만 */}
      {!canRetire && suggestions && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mb-8 p-5 bg-gray-900 rounded-2xl"
        >
          <p className="text-gray-500 text-xs mb-2">What if</p>
          <p className="text-white">
            {region === "kr"
              ? <><span className="text-green-500 font-semibold">+{formatMoney(suggestions.additionalMonthly, region)}</span>/월 → <span className="text-yellow-500 font-semibold">{suggestions.delayYears}년</span> 빨리 은퇴</>
              : <><span className="text-green-500 font-semibold">+{formatMoney(suggestions.additionalMonthly, region)}</span>/mo → retire <span className="text-yellow-500 font-semibold">{suggestions.delayYears} years</span> earlier</>
            }
          </p>
        </motion.div>
      )}

      {/* 자산 비교 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="mb-6 p-5 bg-gray-900 rounded-2xl"
      >
        <div className="flex justify-between items-center mb-4">
          <div className="text-left">
            <p className="text-gray-500 text-xs mb-1">{region === "kr" ? "예상" : "You'll have"}</p>
            <p className="text-xl font-semibold text-white">{formatMoney(projectedSavings, region)}</p>
          </div>
          <div className="text-gray-600 text-2xl">/</div>
          <div className="text-right">
            <p className="text-gray-500 text-xs mb-1">{region === "kr" ? "필요" : "Need"}</p>
            <p className="text-xl font-semibold text-white">{formatMoney(result.requiredSavings, region)}</p>
          </div>
        </div>
        {/* 미니 프로그레스 */}
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden mb-3">
          <div
            className={`h-full ${canRetire ? "bg-green-500" : "bg-orange-500"} rounded-full`}
            style={{ width: `${Math.min(gapPercentage, 100)}%` }}
          />
        </div>
        {/* 필요 금액 비교 설명 */}
        <p className="text-gray-500 text-xs">
          {region === "kr"
            ? `= 월 ${formatMoney(Math.round(result.requiredSavings * SAFE_WITHDRAWAL_RATE / 12), region)} × ${Math.round(1 / SAFE_WITHDRAWAL_RATE)}년`
            : `= ${formatMoney(Math.round(result.requiredSavings * SAFE_WITHDRAWAL_RATE / 12), region)}/mo for ${Math.round(1 / SAFE_WITHDRAWAL_RATE)} years`
          }
        </p>
      </motion.div>

      {/* 보조 정보 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
        className="mb-12"
      >
        <div className="flex justify-between items-center py-3 border-b border-gray-700">
          <span className="text-gray-400">{texts.yearsOfMoney}</span>
          <span className="text-xl font-semibold text-white">
            {yearsOfMoney}{texts.yearsUnit}
          </span>
        </div>
      </motion.div>

      {/* 하단 질문 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="mb-6"
      >
        <p className="text-gray-400 text-sm mb-4">
          {region === "kr" ? "무엇부터 바꾸시겠어요?" : "What would you change first?"}
        </p>
        <button
          onClick={onReset}
          className="text-white underline underline-offset-4 hover:text-gray-300 transition-colors"
        >
          {region === "kr" ? "다시 계산하기" : "Try different numbers"}
        </button>
      </motion.div>

      {/* 가정값 표시 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="text-xs text-gray-600"
      >
        {region === "kr"
          ? `연 ${ANNUAL_RETURN * 100}% 수익률 · ${SAFE_WITHDRAWAL_RATE * 100}% 인출률 가정`
          : `Assumed ${ANNUAL_RETURN * 100}% annual return · ${SAFE_WITHDRAWAL_RATE * 100}% withdrawal rate`
        }
      </motion.div>
    </div>
  );
}
