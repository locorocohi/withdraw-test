export interface Withdrawal {
  id: string;
  amount: number;
  destination: string;
  status: string;
  createdAt: string;
}

export interface CreateWithdrawalBody {
  amount: number;
  destination: string;
}
