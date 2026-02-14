
export interface LifecycleStatus {
  state: 'pending' | 'completed' | 'failed' | 'warning' | 'in-progress';
  timestamp?: string;
  details?: string;
  user?: string;
}

export interface Trade {
  id: string;
  productType: 'IRS' | 'CDS' | 'FX Option' | 'Equity Swap';
  direction: 'Buy' | 'Sell';
  notional: number;
  currency: string;
  counterparty: string;
  tradeDate: string;
  valueDate: string;
  trader: string;
  status: 'Live' | 'Pending' | 'Rejected' | 'Settled' | 'Cancelled';
  
  // Lifecycle Stages
  frontOffice: {
    capture: LifecycleStatus;
    booking: LifecycleStatus;
    confirmation: LifecycleStatus;
  };
  middleOffice: {
    validation: LifecycleStatus;
    riskCheck: LifecycleStatus;
    enrichment: LifecycleStatus;
  };
  backOffice: {
    matching: LifecycleStatus;
    settlement: LifecycleStatus;
    reconciliation: LifecycleStatus;
  };
  
  exceptions: {
    id: string;
    type: 'break' | 'warning' | 'error';
    message: string;
    stage: 'FO' | 'MO' | 'BO';
  }[];
}

export const mockTrades: Trade[] = [
  {
    id: "TRD-2024-8849",
    productType: "IRS",
    direction: "Buy",
    notional: 15000000,
    currency: "USD",
    counterparty: "JPM_LDN",
    tradeDate: "2024-02-14T09:30:00Z",
    valueDate: "2024-02-16",
    trader: "M. Ross",
    status: "Live",
    frontOffice: {
      capture: { state: "completed", timestamp: "09:30:05", user: "AutoBooking" },
      booking: { state: "completed", timestamp: "09:30:12" },
      confirmation: { state: "completed", timestamp: "09:31:00" },
    },
    middleOffice: {
      validation: { state: "completed", timestamp: "09:31:05" },
      riskCheck: { state: "warning", details: "Soft limit breach", timestamp: "09:31:10" },
      enrichment: { state: "completed", timestamp: "09:31:15" },
    },
    backOffice: {
      matching: { state: "in-progress", details: "Waiting for CP" },
      settlement: { state: "pending" },
      reconciliation: { state: "pending" },
    },
    exceptions: [
      { id: "EX-101", type: "warning", message: "Risk Soft Limit Breach", stage: "MO" }
    ]
  },
  {
    id: "TRD-2024-8850",
    productType: "FX Option",
    direction: "Sell",
    notional: 5000000,
    currency: "EUR",
    counterparty: "DB_FRA",
    tradeDate: "2024-02-14T10:15:00Z",
    valueDate: "2024-02-16",
    trader: "S. Lee",
    status: "Pending",
    frontOffice: {
      capture: { state: "completed", timestamp: "10:15:00" },
      booking: { state: "completed", timestamp: "10:15:02" },
      confirmation: { state: "in-progress" },
    },
    middleOffice: {
      validation: { state: "pending" },
      riskCheck: { state: "pending" },
      enrichment: { state: "pending" },
    },
    backOffice: {
      matching: { state: "pending" },
      settlement: { state: "pending" },
      reconciliation: { state: "pending" },
    },
    exceptions: []
  },
  {
    id: "TRD-2024-8842",
    productType: "CDS",
    direction: "Buy",
    notional: 25000000,
    currency: "USD",
    counterparty: "GS_NY",
    tradeDate: "2024-02-14T08:45:00Z",
    valueDate: "2024-02-15",
    trader: "A. Patel",
    status: "Rejected",
    frontOffice: {
      capture: { state: "completed", timestamp: "08:45:00" },
      booking: { state: "failed", details: "Credit Limit Exceeded", timestamp: "08:45:05" },
      confirmation: { state: "pending" },
    },
    middleOffice: {
      validation: { state: "pending" },
      riskCheck: { state: "failed", details: "Hard limit breach" },
      enrichment: { state: "pending" },
    },
    backOffice: {
      matching: { state: "pending" },
      settlement: { state: "pending" },
      reconciliation: { state: "pending" },
    },
    exceptions: [
      { id: "EX-099", type: "error", message: "Hard Credit Limit Breach", stage: "MO" },
      { id: "EX-100", type: "error", message: "Booking Failure", stage: "FO" }
    ]
  },
  {
    id: "TRD-2024-8835",
    productType: "Equity Swap",
    direction: "Sell",
    notional: 1200000,
    currency: "GBP",
    counterparty: "BARC_LDN",
    tradeDate: "2024-02-13T14:20:00Z",
    valueDate: "2024-02-15",
    trader: "J. Smith",
    status: "Settled",
    frontOffice: {
      capture: { state: "completed" },
      booking: { state: "completed" },
      confirmation: { state: "completed" },
    },
    middleOffice: {
      validation: { state: "completed" },
      riskCheck: { state: "completed" },
      enrichment: { state: "completed" },
    },
    backOffice: {
      matching: { state: "completed" },
      settlement: { state: "completed" },
      reconciliation: { state: "completed" },
    },
    exceptions: []
  },
  {
    id: "TRD-2024-8861",
    productType: "IRS",
    direction: "Sell",
    notional: 45000000,
    currency: "USD",
    counterparty: "CITI_NY",
    tradeDate: "2024-02-14T11:05:00Z",
    valueDate: "2024-02-16",
    trader: "M. Ross",
    status: "Live",
    frontOffice: {
      capture: { state: "completed" },
      booking: { state: "completed" },
      confirmation: { state: "completed" },
    },
    middleOffice: {
      validation: { state: "completed" },
      riskCheck: { state: "completed" },
      enrichment: { state: "completed" },
    },
    backOffice: {
      matching: { state: "failed", details: "Unmatched economics" },
      settlement: { state: "pending" },
      reconciliation: { state: "pending" },
    },
    exceptions: [
       { id: "EX-105", type: "break", message: "Matching Break: Rate mismatch", stage: "BO" }
    ]
  }
];
