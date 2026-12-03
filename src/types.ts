export interface UserPositionSummary {
  id: number;
  pool_id: number;
  pool_name: string;
  pool_type: 'MASTER' | 'TRADER';
  pool_status: 'PENDING_APPROVAL' | 'ACTIVE' | 'FROZEN' | 'SUSPENDED';
  trader_name: string;
  current_nav: string;
  units: string;
  current_value_usd: string;
  total_deposited_usd: string;
  total_withdrawn_usd: string;
  total_profit_earned_usd: string;
  today_profit_usd?: string;
  weekly_profit_usd?: string;
  referral_earnings_usd: string;
  updated_at: string;
}

export interface ManagedPoolSummary {
  id: number;
  name: string;
  status: 'PENDING_APPROVAL' | 'ACTIVE' | 'FROZEN' | 'SUSPENDED';
  current_nav: string;
  total_equity_usd: string;
  total_units: string;
  total_investors_count: number;
  xf_fee_percent: string;
  trader_fee_percent: string;
  is_accepting_investments: boolean;
  is_trading_enabled: boolean;
  total_trader_earned_usd: string;
}

export interface User {
  id: number;
  phone: string;
  full_name: string;
  role: 'ADMIN' | 'INVESTOR' | 'TRADER';
  referral_code: string;
  referred_by_name?: string | null;
  xp_points: number;
  wallet_balance_usd: string;
  is_withdrawal_frozen: boolean;
  is_active: boolean;
  telegram_id?: string;
  has_real_phone?: boolean;
  created_at: string;
  units: string;
  current_value_usd: string;
  total_deposited_usd: string;
  total_withdrawn_usd: string;
  total_profit_earned_usd: string;
  today_profit_usd?: string;
  weekly_profit_usd?: string;
  referral_earnings_usd: string;
  invited_users_count?: number;
  invited_users?: Array<{ id: number; full_name: string; phone_masked: string; date: string; xp: number }>;
  is_onboarded?: boolean;
  onboarding_goal?: string;
  investment_plan_usd?: string | number;
  investment_strategy?: string;
  risk_tolerance?: string;
  experience_level?: string;
  onboarding_answers?: Record<string, any>;
  onboarded_at?: string;
  positions?: UserPositionSummary[];
  managed_pool?: ManagedPoolSummary | null;
}

export interface InvestmentPool {
  id: number;
  name: string;
  pool_type: 'MASTER' | 'TRADER';
  trader?: number | null;
  trader_name: string;
  trader_xp?: number;
  status: 'PENDING_APPROVAL' | 'ACTIVE' | 'FROZEN' | 'SUSPENDED';
  description: string;
  trading_style: string;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  mt5_login?: string;
  mt5_investor_password?: string;
  mt5_server?: string;
  xf_fee_percent: string;
  trader_fee_percent: string;
  min_investment_usd: string;
  max_equity_cap_usd: string;
  max_pool_capacity_usd?: string;
  collection_status?: 'COLLECTING' | 'TRADING' | 'SETTLED';
  collection_deadline?: string | null;
  current_round_number?: number;
  is_accepting_investments: boolean;
  is_trading_enabled: boolean;
  current_nav: string;
  nav_high_water_mark: string;
  total_units: string;
  total_equity_usd: string;
  high_water_mark: string;
  total_gross_profit_usd: string;
  total_xf_earned_usd: string;
  total_trader_earned_usd: string;
  total_investors_count: number;
  roi_percent: string;
  updated_at: string;
}

export interface NAVHistoryPoint {
  id: number;
  pool_id?: number;
  pool_name?: string;
  nav: string;
  total_units: string;
  total_equity_usd: string;
  event_type: string;
  note: string;
  recorded_at: string;
}

export interface SessionDistribution {
  id: number;
  session: number;
  investor_name: string;
  units_at_session: string;
  gross_share_usd: string;
  referral_deducted_usd: string;
  net_share_usd: string;
  referrer_name?: string | null;
  created_at: string;
}

export interface TradeSession {
  id: number;
  pool_id?: number;
  pool_name?: string;
  session_id: string;
  trader_type: 'XF' | 'EXTERNAL';
  trader_name?: string | null;
  gross_profit_usd: string;
  xf_share_usd: string;
  trader_share_usd: string;
  investors_share_usd: string;
  nav_before: string;
  nav_after: string;
  total_units_snapshot: string;
  notes: string;
  created_at: string;
  distributions?: SessionDistribution[];
}

export interface P2PCardSetting {
  id: number;
  card_number: string;
  card_holder: string;
  bank_name: string;
  payment_type?: string;
  exchange_rate_usd_uzs: string;
  is_active: boolean;
  updated_at: string;
  methods?: P2PCardSetting[];
}

export interface DepositRequest {
  id: number;
  deposit_id: string;
  user_name: string;
  user_phone: string;
  target_pool_id?: number | null;
  target_pool_name?: string;
  credit_to_wallet: boolean;
  amount_uzs: string;
  amount_usd: string;
  units_credited: string;
  card_used: string;
  receipt_image?: string | null;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  admin_notes: string;
  created_at: string;
  resolved_at?: string | null;
}

export interface WithdrawalRequest {
  id: number;
  withdrawal_id: string;
  user_name: string;
  user_phone: string;
  source_pool_id?: number | null;
  source_pool_name?: string;
  from_wallet: boolean;
  amount_usd: string;
  amount_uzs: string;
  units_to_redeem: string;
  target_card_number: string;
  target_card_holder: string;
  status: 'PENDING' | 'APPROVED' | 'PAID' | 'REJECTED';
  admin_notes: string;
  created_at: string;
  resolved_at?: string | null;
}

export interface TransactionLedgerItem {
  id: number;
  pool_id?: number | null;
  pool_name?: string;
  tx_type: string;
  amount_usd: string;
  amount_uzs: string;
  units_delta: string;
  balance_after_usd: string;
  description: string;
  created_at: string;
}

export interface PropExam {
  id: number;
  exam_id: string;
  user_name: string;
  user_phone: string;
  fee_uzs: string;
  card_info_used: string;
  receipt_image?: string | null;
  status: 'PENDING_PAYMENT_APPROVAL' | 'ACTIVE' | 'PASSED' | 'FAILED' | 'REJECTED';
  mt5_login?: string;
  mt5_password?: string;
  mt5_server: string;
  demo_balance_usd: string;
  current_equity_usd?: string;
  highest_equity_usd?: string;
  target_profit_percent: string;
  max_loss_percent: string;
  daily_loss_percent: string;
  failure_reason?: string;
  certificate_url?: string;
  admin_notes: string;
  created_at: string;
  activated_at?: string | null;
  completed_at?: string | null;
}

export interface LeaderboardUser {
  id: number;
  full_name: string;
  xp_points: number;
  role: string;
  current_value_usd: string;
  units: string;
  total_deposited_usd?: string;
  total_profit_earned_usd?: string;
  roi_percent?: string;
}

export interface TraderCabinetData {
  has_pool: boolean;
  role: string;
  wallet_balance_usd: string;
  pool: InvestmentPool | null;
  investors: {
    investor_label: string;
    units: string;
    current_value_usd: string;
    share_percent: string;
    joined_at: string;
  }[];
  sessions: TradeSession[];
  prop_exams: PropExam[];
}

export interface CollectionRound {
  id: number;
  pool: number;
  pool_name: string;
  trader_name: string;
  round_number: number;
  status: 'COLLECTING' | 'TRADING' | 'SETTLED';
  target_amount_usd: string;
  collected_amount_usd: string;
  investors_count: number;
  progress_percent: number;
  collection_deadline?: string | null;
  profit_percent: string;
  profit_usd: string;
  trade_session?: number | null;
  notes?: string;
  opened_at: string;
  closed_at?: string | null;
}

export interface LiveStats {
  total_aum_usd: number;
  total_investors_count: number;
  total_traders_count: number;
  total_payout_usd: number;
  today_profit_usd?: number;
  total_trades_count?: number;
  winning_trades_count?: number;
  losing_trades_count?: number;
  win_rate?: number;
  average_monthly_roi: string;
  active_rounds_count: number;
}

export interface LiveActivityItem {
  id: string;
  name: string;
  action: string;
  type: 'ALLOCATE' | 'DEPOSIT' | 'PROFIT' | 'WITHDRAWAL' | 'PROP' | 'GENERAL';
  amount_usd: number;
  created_at: string;
  is_real: boolean;
}
