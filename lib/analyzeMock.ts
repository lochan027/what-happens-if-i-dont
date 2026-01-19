// Mock fallback data for demo purposes

import { AnalysisResult } from './types';

export const getMockAnalysis = (situation: string): AnalysisResult => {
  // Extract keywords to provide semi-realistic mock responses
  const lowerSituation = situation.toLowerCase();
  
  // Hospital bill scenario
  if (lowerSituation.includes('hospital') || lowerSituation.includes('medical')) {
    return {
      situation_summary: "You have an unpaid hospital bill that requires attention.",
      timeline: [
        {
          timeframe: "0-30 days",
          likely_outcomes: "Multiple billing notices sent via mail. First automated reminder calls may begin.",
          possible_outcomes: "Account flagged for follow-up by hospital billing department."
        },
        {
          timeframe: "30-90 days",
          likely_outcomes: "Late fees added (typically 1-2% monthly). Account marked delinquent. More frequent collection calls.",
          possible_outcomes: "Hospital may offer payment plan options. Account preparation for external collections."
        },
        {
          timeframe: "90-180 days",
          likely_outcomes: "Debt sold to collection agency. Credit score impact begins (typically 50-100 point drop).",
          possible_outcomes: "Legal action possible in some jurisdictions. Wage garnishment proceedings may begin."
        },
        {
          timeframe: "180+ days",
          likely_outcomes: "Persistent collection activity. Negative credit reporting for up to 7 years. Difficulty obtaining credit.",
          possible_outcomes: "Lawsuit filed. Court judgment. Potential wage garnishment or bank levy."
        }
      ],
      point_of_no_return: [
        "When debt is sold to collections (typically 90-120 days) - original hospital no longer controls the account",
        "When lawsuit is filed and judgment obtained - legal enforcement options expand significantly"
      ],
      cost_of_inaction: {
        financial: "Late fees: 1-2% monthly compound. Collection fees: 25-40% of original balance. Court costs: $500-$2,000. Legal fees if sued: $1,000-$5,000+",
        non_financial: "Credit score drop: 50-100+ points. Negative mark on credit report for 7 years. Difficulty getting loans, credit cards, or apartment rentals. Potential wage garnishment affecting take-home pay."
      },
      cheapest_exit_path: [
        "Call the hospital billing department TODAY - request itemized bill and financial assistance application",
        "Apply for charity care or payment plan (many hospitals offer 0% interest plans for qualifying patients)",
        "If already in collections, negotiate a settlement for 40-60% of balance before court action"
      ],
      severity: "High",
      why_this_escalates: "Healthcare providers are required by law to attempt collection, and most hospitals have automated systems that escalate unpaid accounts to collections agencies within 90-180 days. Once in collections, the debt grows with fees and your credit score drops, making future financial transactions more expensive."
    };
  }
  
  // Tax filing scenario
  if (lowerSituation.includes('tax') || lowerSituation.includes('irs')) {
    return {
      situation_summary: "You have unfiled tax returns that the IRS expects to receive.",
      timeline: [
        {
          timeframe: "After filing deadline (April 15)",
          likely_outcomes: "Failure-to-file penalty begins: 5% of unpaid tax per month (up to 25%). Interest accrues daily at federal short-term rate + 3%.",
          possible_outcomes: "If refund due, no penalty but you lose access to refund after 3 years."
        },
        {
          timeframe: "6-12 months",
          likely_outcomes: "Multiple IRS notices sent (CP59, CP501). Penalties and interest compound. Total penalty can reach 47.5% (22.5% failure-to-file + 25% failure-to-pay).",
          possible_outcomes: "IRS may file substitute return on your behalf (usually unfavorable, missing deductions/credits)."
        },
        {
          timeframe: "12-24 months",
          likely_outcomes: "Final Notice of Intent to Levy (CP504). IRS can legally seize assets: bank accounts, wages, retirement accounts, property.",
          possible_outcomes: "Tax lien filed (public record affecting credit and property ownership)."
        },
        {
          timeframe: "24+ months",
          likely_outcomes: "Active asset seizure/levy. Passport denial or revocation for debts over $55,000. Criminal investigation possible for willful evasion.",
          possible_outcomes: "Wage garnishment without court order. Bank account freeze and seizure."
        }
      ],
      point_of_no_return: [
        "Once IRS files substitute return (12-18 months) - you lose control of deductions and must contest their calculation",
        "When tax lien is filed - becomes public record affecting all credit and business transactions",
        "When levy/seizure action begins - immediate loss of assets without further warning"
      ],
      cost_of_inaction: {
        financial: "Failure-to-file: 5%/month (max 25%). Failure-to-pay: 0.5%/month (max 25%). Interest: ~8% annually compounded daily. Total can reach 47.5% + years of interest. For $10K owed, could become $15K+ within 2 years.",
        non_financial: "Tax lien appears on credit report (though recent rules changed this). Loss of passport for debts $55K+. Wage garnishment can take 70% of paycheck. Asset seizure. Criminal charges possible for willful evasion (rare but consequences severe)."
      },
      cheapest_exit_path: [
        "File immediately even if you can't pay - stops failure-to-file penalty (5% vs 0.5% monthly)",
        "Request installment agreement online (IRS Direct Pay) - as low as $25/month for amounts under $50K",
        "Consider Offer in Compromise if genuinely unable to pay - settle for less than full amount"
      ],
      severity: "Critical",
      why_this_escalates: "The IRS has extraordinary collection powers granted by federal law - they can seize assets without court orders. Penalties and interest compound automatically in their system, and enforcement escalates on fixed schedules. Unlike other debts, tax debt rarely goes away and has no statute of limitations in many cases."
    };
  }
  
  // Car service scenario
  if (lowerSituation.includes('car') || lowerSituation.includes('service') || lowerSituation.includes('maintenance')) {
    return {
      situation_summary: "You have been skipping regular vehicle maintenance and service.",
      timeline: [
        {
          timeframe: "0-3 months overdue",
          likely_outcomes: "Engine oil degrades, losing lubricating properties. Increased engine wear. Reduced fuel efficiency (5-10%).",
          possible_outcomes: "Minor engine performance issues. Dashboard warning lights may appear."
        },
        {
          timeframe: "3-6 months overdue",
          likely_outcomes: "Significant engine wear. Dirty oil can cause sludge buildup. Brake pads wearing dangerously thin. Tire tread below safe levels.",
          possible_outcomes: "Engine overheating. Brake failure risk. Failed inspection (where required). Check engine light persistent."
        },
        {
          timeframe: "6-12 months overdue",
          likely_outcomes: "Major component failure likely: engine, transmission, brakes. Repair costs escalate 3-10x. Vehicle unsafe to operate.",
          possible_outcomes: "Complete engine seizure. Transmission failure. Brake system failure. Roadside breakdown. Accident risk."
        },
        {
          timeframe: "12+ months overdue",
          likely_outcomes: "Catastrophic failure. Vehicle may be totaled. Cost to repair exceeds vehicle value.",
          possible_outcomes: "Engine replacement needed: $4,000-$8,000. Transmission rebuild: $3,000-$5,000. Vehicle unusable."
        }
      ],
      point_of_no_return: [
        "When engine sludge buildup causes internal damage (typically 6-9 months of missed oil changes) - cannot be flushed, requires teardown or replacement",
        "When transmission starts slipping due to worn clutches - damage is permanent, requires rebuild or replacement",
        "When brake pads wear to metal-on-metal contact - damages rotors, calipers, increases stopping distance dangerously"
      ],
      cost_of_inaction: {
        financial: "Regular maintenance: $100-$300. Delayed major service: $1,000-$3,000. Engine replacement: $4,000-$8,000. Transmission: $3,000-$5,000. Accident repairs: $5,000-$30,000+. Total vehicle loss if not maintained.",
        non_financial: "Safety risk: brake failure, tire blowout, steering problems. Being stranded: towing costs, missed work, appointments. Accident liability. Failed inspection (can't legally drive). Insurance complications if accident due to negligence. Environmental harm from inefficient, leaking vehicle."
      },
      cheapest_exit_path: [
        "Get basic inspection TODAY - most shops offer free inspections ($0) to identify critical safety issues",
        "Prioritize safety items: brakes, tires, lights - defer cosmetic/comfort items",
        "Ask for essential services only: oil change ($30-$70), brake inspection (free-$50), tire rotation ($20-$50) - total under $150"
      ],
      severity: "Medium",
      why_this_escalates: "Vehicles are mechanical systems where each component depends on others. Skipping maintenance creates cascading failures: old oil doesn't lubricate, causing heat and friction, warping gaskets, leading to leaks, reducing coolant, causing overheating, warping heads, requiring engine rebuild. A $50 oil change becomes a $5,000 engine replacement."
    };
  }
  
  // Generic fallback
  return {
    situation_summary: "You have an outstanding responsibility that requires attention.",
    timeline: [
      {
        timeframe: "0-30 days",
        likely_outcomes: "Initial reminder notices. Grace period may still be active. Minimal consequences if addressed promptly.",
        possible_outcomes: "Account flagged for follow-up. Automatic reminder systems activated."
      },
      {
        timeframe: "30-90 days",
        likely_outcomes: "Late fees or penalties begin accruing. More frequent contact attempts. Account marked as delinquent.",
        possible_outcomes: "Service disruption warnings. Escalation to supervisory review."
      },
      {
        timeframe: "90-180 days",
        likely_outcomes: "Significant penalties accumulated. Potential service suspension. Collection activity intensifies.",
        possible_outcomes: "Third-party collection agency involvement. Credit reporting impact. Legal action preparation."
      },
      {
        timeframe: "180+ days",
        likely_outcomes: "Severe consequences. Legal action possible. Long-term negative impacts on credit or records.",
        possible_outcomes: "Court judgments. Asset liens. Professional consequences depending on nature of obligation."
      }
    ],
    point_of_no_return: [
      "When account is transferred to external collections - original organization loses control",
      "When legal judgment is obtained - enforcement options expand significantly"
    ],
    cost_of_inaction: {
      financial: "Late fees compound monthly (typically 1-5%). Collection fees add 25-40%. Legal costs $500-$5,000. Total cost can double or triple original amount.",
      non_financial: "Credit score impact. Difficulty obtaining future services. Stress and time dealing with collections. Potential legal judgments appearing in public records."
    },
    cheapest_exit_path: [
      "Contact the organization immediately - many offer hardship programs or payment plans",
      "Document all communications and agreements in writing",
      "If already with collections, negotiate settlement before legal action (typically 40-70% of balance)"
    ],
    severity: "Medium",
    why_this_escalates: "Most organizations have automated systems that escalate unpaid obligations on fixed schedules. What starts as a simple missed payment triggers late fees, then collection transfers, then legal actions - each step adding costs and reducing your negotiating power."
  };
};
