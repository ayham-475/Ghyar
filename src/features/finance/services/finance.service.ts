import { apiRequest, apiPaginatedRequest } from '../../../lib/api/client';
import { API_ENDPOINTS } from '../../../lib/api/endpoints';
import type {
  WalletSummaryStats,
  WalletTransaction,
  PayoutRequest,
} from '../types';
export interface LedgerBatchParams{
   walletId: number;
  page: number;
  limit?: number;
  search?: string;
  transactionType?: string;
  flowDirection?: string;
  gatewayName?: string;
  signal?: AbortSignal;
 }
export interface PayoutBatchParams {
  walletId: number;
  page: number;
  limit?: number;
  status?: string;
  signal?: AbortSignal;
}
export  const  FinanceService ={

    async GetFinanceData(storeId: string, walletId?: number, signal?: AbortSignal){
        const [wallets,ledgers,payouts]=await Promise.all([
            apiRequest<WalletSummaryStats[]>(
                `${API_ENDPOINTS.vendorWallets}?store_id=${storeId}`,
                {method:"GET",signal}
            ),
         apiPaginatedRequest<WalletTransaction>(
        `${API_ENDPOINTS.walletLedgerTransactions}?wallet_id=${walletId}&_page=1&_limit=20&_sort=created_at&_order=desc`,
        {method:"GET",signal}
        ),
        apiPaginatedRequest<PayoutRequest>(
            `${API_ENDPOINTS.payoutRequests}?wallet_id=${walletId}&_page=1&_limit=20&_sort=created_at&_order=desc`,
        )

          
        ])
       return {
      wallets: wallets[0] ?? null,
      ledgers,   // { items, totalCount }
      payouts,  // { items, totalCount }
    };
    }
    
   


  
}
