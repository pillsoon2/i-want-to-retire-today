export type Region = "kr" | "us";

export interface RegionConfig {
  code: Region;
  name: string;
  currency: string;
  unit: string;
  unitLabel: string;
  placeholder: {
    currentAge: string;
    retirementAge: string;
    currentSavings: string;
    monthlyContribution: string;
    monthlyExpenses: string;
  };
  labels: {
    currentAge: string;
    retirementAge: string;
    currentSavings: string;
    monthlyContribution: string;
    monthlyExpenses: string;
  };
}

export const regions: Record<Region, RegionConfig> = {
  kr: {
    code: "kr",
    name: "한국",
    currency: "KRW",
    unit: "만원",
    unitLabel: "만원",
    placeholder: {
      currentAge: "35",
      retirementAge: "55",
      currentSavings: "10000",
      monthlyContribution: "200",
      monthlyExpenses: "300",
    },
    labels: {
      currentAge: "현재 나이",
      retirementAge: "목표 은퇴 나이",
      currentSavings: "투자 중인 금융자산",
      monthlyContribution: "월 투자금",
      monthlyExpenses: "은퇴 후 월 생활비",
    },
  },
  us: {
    code: "us",
    name: "United States",
    currency: "USD",
    unit: "$",
    unitLabel: "",
    placeholder: {
      currentAge: "35",
      retirementAge: "55",
      currentSavings: "500000",
      monthlyContribution: "2000",
      monthlyExpenses: "4000",
    },
    labels: {
      currentAge: "Current Age",
      retirementAge: "Target Retirement Age",
      currentSavings: "Invested Assets",
      monthlyContribution: "Monthly Investment",
      monthlyExpenses: "Monthly Expenses (Retired)",
    },
  },
};

export function formatMoney(amount: number, region: Region): string {
  if (region === "kr") {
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

  // US format
  if (amount >= 1000000) {
    const millions = amount / 1000000;
    return `$${millions.toFixed(1)}M`;
  }
  if (amount >= 1000) {
    const thousands = amount / 1000;
    return `$${thousands.toFixed(0)}K`;
  }
  return `$${amount.toLocaleString()}`;
}

export function getTexts(region: Region) {
  if (region === "kr") {
    return {
      title: "I Want To Retire Today",
      subtitle: "숫자 5개. 솔직한 답 1개.",
      submit: "결과 보기",
      reset: "다시 계산하기",
      projectedSavings: "예상 자산",
      achievementRate: "달성률",
      yearsOfMoney: "지속 기간",
      yearsUnit: "년",
      ageUnit: "세",
      messages: {
        canRetire: "가능합니다",
        almostThere: "거의 다 왔습니다",
        notYet: "아직입니다",
        farAway: "멀었습니다",
        moreYears: "년만 더",
        until: "세까지",
        impossible: "현재 계획으로는 어렵습니다",
        retirement: "은퇴",
      },
    };
  }

  return {
    title: "I Want To Retire Today",
    subtitle: "Five numbers. One honest answer.",
    submit: "See Result",
    reset: "Try Again",
    projectedSavings: "Projected Savings",
    achievementRate: "Achievement",
    yearsOfMoney: "How long it lasts",
    yearsUnit: " years",
    ageUnit: "",
    messages: {
      canRetire: "You can retire",
      almostThere: "Almost there",
      notYet: "Not yet",
      farAway: "Far away",
      moreYears: " more years",
      until: " years old",
      impossible: "Not possible with current plan",
      retirement: "retirement",
    },
  };
}
