/**
 * Retirement calculator logic
 * 은퇴 계산 - 블랙박스, 결과만 보여준다
 */

export interface RetirementInput {
  currentAge: number;          // 현재 나이
  retirementAge: number;       // 은퇴 목표 나이
  currentSavings: number;      // 현재 자산 (만원)
  monthlyContribution: number; // 월 저축 (만원)
  monthlyExpenses: number;     // 은퇴 후 월 생활비 (만원)
}

export interface RetirementResult {
  // 핵심 결과
  canRetire: boolean;                    // 은퇴 가능 여부
  yearsUntilRetirement: number;          // 은퇴까지 남은 년수

  // 자산
  projectedSavings: number;              // 은퇴 시점 예상 자산 (만원)
  requiredSavings: number;               // 필요 자산 (만원) - 4% 룰 기준

  // 갭 분석
  gap: number;                           // 부족한 금액 (만원, 음수면 여유)
  gapPercentage: number;                 // 목표 대비 달성률 (%)

  // 현실
  actualRetirementAge: number;           // 실제 은퇴 가능 나이
  yearsOfMoney: number;                  // 돈이 버티는 년수

  // 제안 (목표 달성 못할 때)
  suggestions: {
    delayYears: number;                  // 몇 년 미뤄야 하는지
    requiredMonthly: number;             // 목표 나이에 은퇴하려면 필요한 월 저축액
    additionalMonthly: number;           // 현재 대비 추가로 필요한 월 저축액
  } | null;
}

// 가정값 (고정)
export const ANNUAL_RETURN = 0.06; // 6%
export const SAFE_WITHDRAWAL_RATE = 0.04; // 4% 룰

/**
 * 은퇴 계산
 */
export function calculateRetirement(input: RetirementInput): RetirementResult {
  const {
    currentAge,
    retirementAge,
    currentSavings,
    monthlyContribution,
    monthlyExpenses,
  } = input;

  const yearsUntilRetirement = retirementAge - currentAge;
  const monthsUntilRetirement = yearsUntilRetirement * 12;
  const monthlyReturn = ANNUAL_RETURN / 12;

  // 은퇴 시점 예상 자산 (복리 + 월 적립)
  let projectedSavings: number;

  if (yearsUntilRetirement <= 0) {
    projectedSavings = currentSavings;
  } else if (monthlyReturn === 0) {
    projectedSavings = currentSavings + (monthlyContribution * monthsUntilRetirement);
  } else {
    const compoundedSavings = currentSavings * Math.pow(1 + monthlyReturn, monthsUntilRetirement);
    const compoundedContributions = monthlyContribution *
      ((Math.pow(1 + monthlyReturn, monthsUntilRetirement) - 1) / monthlyReturn);
    projectedSavings = compoundedSavings + compoundedContributions;
  }

  // 4% 룰 기준 필요 자산
  const annualExpenses = monthlyExpenses * 12;
  const requiredSavings = annualExpenses / SAFE_WITHDRAWAL_RATE;

  // 갭 분석
  const gap = requiredSavings - projectedSavings;
  const gapPercentage = (projectedSavings / requiredSavings) * 100;

  // 실제 은퇴 가능 나이 계산
  const actualRetirementAge = calculateActualRetirementAge(
    currentAge,
    currentSavings,
    monthlyContribution,
    requiredSavings
  );

  // 돈이 버티는 년수 (은퇴 후)
  const yearsOfMoney = projectedSavings / annualExpenses;

  // 제안 계산 (목표 달성 못할 때만)
  let suggestions: RetirementResult['suggestions'] = null;
  if (gap > 0 && yearsUntilRetirement > 0) {
    const delayYears = actualRetirementAge - retirementAge;
    const requiredMonthly = calculateRequiredMonthlyContribution(
      currentSavings,
      requiredSavings,
      monthsUntilRetirement,
      monthlyReturn
    );
    suggestions = {
      delayYears,
      requiredMonthly: Math.round(requiredMonthly),
      additionalMonthly: Math.round(requiredMonthly - monthlyContribution),
    };
  }

  return {
    canRetire: gap <= 0,
    yearsUntilRetirement,
    projectedSavings: Math.round(projectedSavings),
    requiredSavings: Math.round(requiredSavings),
    gap: Math.round(gap),
    gapPercentage: Math.round(gapPercentage),
    actualRetirementAge,
    yearsOfMoney: Math.round(yearsOfMoney * 10) / 10,
    suggestions,
  };
}

/**
 * 실제 은퇴 가능 나이 계산
 */
function calculateActualRetirementAge(
  currentAge: number,
  currentSavings: number,
  monthlyContribution: number,
  targetAmount: number
): number {
  const monthlyReturn = ANNUAL_RETURN / 12;
  let savings = currentSavings;
  let months = 0;
  const maxMonths = 12 * 100; // 최대 100년

  while (savings < targetAmount && months < maxMonths) {
    savings = savings * (1 + monthlyReturn) + monthlyContribution;
    months++;
  }

  const yearsNeeded = months / 12;
  return Math.ceil(currentAge + yearsNeeded);
}

/**
 * 목표 달성에 필요한 월 저축액 계산
 * FV = PV(1+r)^n + PMT * (((1+r)^n - 1) / r)
 * PMT = (FV - PV(1+r)^n) * r / ((1+r)^n - 1)
 */
function calculateRequiredMonthlyContribution(
  currentSavings: number,
  targetAmount: number,
  months: number,
  monthlyReturn: number
): number {
  if (months <= 0) return 0;
  if (monthlyReturn === 0) {
    return (targetAmount - currentSavings) / months;
  }

  const growthFactor = Math.pow(1 + monthlyReturn, months);
  const compoundedSavings = currentSavings * growthFactor;
  const remainingNeeded = targetAmount - compoundedSavings;

  if (remainingNeeded <= 0) return 0;

  const requiredMonthly = remainingNeeded * monthlyReturn / (growthFactor - 1);
  return Math.max(0, requiredMonthly);
}

/**
 * 숫자 포맷팅 (만원 -> 억/만원)
 */
export function formatMoney(amount: number): string {
  if (amount >= 10000) {
    const uk = Math.floor(amount / 10000);
    const man = amount % 10000;
    if (man === 0) {
      return `${uk}억`;
    }
    return `${uk}억 ${man.toLocaleString()}만`;
  }
  return `${amount.toLocaleString()}만원`;
}
