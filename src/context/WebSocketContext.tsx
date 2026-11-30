import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { useAuth } from './AuthContext';
import { getWsUrl } from '../services/api';

export interface ActivityNotification {
  name: string;
  action: string;
  type: string;
  timestamp?: number;
}

interface WebSocketContextType {
  isConnected: boolean;
  activityList: ActivityNotification[];
  latestAlert: { title: string; message: string; type?: string } | null;
  clearAlert: () => void;
}

const WebSocketContext = createContext<WebSocketContextType>({} as WebSocketContextType);

// Standart boshlang'ich notifikatsiyalar (XF AI oddiy va aniq faollik oqimi)
const INITIAL_ACTIVITIES: ActivityNotification[] = [
  { name: "Sultonbek", action: "XF AI Signallar obunasini ochdi", type: "SIGNAL" },
  { name: "Sherbek", action: "Haftalik daromadidan 850$ yechib oldi", type: "WITHDRAW" },
  { name: "Sherzod", action: "XF AI g'aznasiga 1 500$ sarmoya kiritdi", type: "DEPOSIT" },
  { name: "Ruxshona", action: "Sarmoyasidan +$240 kunlik foyda oldi", type: "PROFIT" },
  { name: "Quvondiq", action: "XF AI Video darsliklarini yakunladi", type: "ACADEMY" },
  { name: "Aziz", action: "Do'stlarining daromadidan 5% ulush ($45) oldi", type: "REFERRAL" },
  { name: "Mohira", action: "XF AI Signallar orqali +120 pips foyda oldi", type: "PROFIT" },
  { name: "Bahrom", action: "Haftalik juma daromadini yechib oldi", type: "WITHDRAW" },
  { name: "Elbek", action: "2 500$ sarmoya kiritib daromad olishni boshladi", type: "DEPOSIT" },
];

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token, refreshProfile } = useAuth();
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [activityList, setActivityList] = useState<ActivityNotification[]>(INITIAL_ACTIVITIES);
  const [latestAlert, setLatestAlert] = useState<{ title: string; message: string; type?: string } | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const wsUrl = getWsUrl(token);
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        const { event: evtName, payload } = data;

        if (evtName === 'new_activity_ticker' && payload) {
          setActivityList((prev) => [
            {
              name: payload.name || "Investor",
              action: payload.action || "operatsiyani bajardi",
              type: payload.type || "INFO",
              timestamp: Date.now(),
            },
            ...prev.slice(0, 40),
          ]);
        }

        if (
          evtName === 'profit_distributed' ||
          evtName === 'deposit_approved' ||
          evtName === 'deposit_rejected' ||
          evtName === 'withdrawal_paid' ||
          evtName === 'withdrawal_rejected' ||
          evtName === 'referral_bonus_credited' ||
          evtName === 'prop_exam_credentials' ||
          evtName === 'prop_exam_result' ||
          evtName === 'trader_cabinet_unlocked' ||
          evtName === 'pool_approved' ||
          evtName === 'pool_liquidated' ||
          evtName === 'pool_status_changed' ||
          evtName === 'allocation_updated' ||
          evtName === 'wallet_adjusted' ||
          evtName === 'trader_profit_credited'
        ) {
          refreshProfile();
          setLatestAlert({
            title: "Yangi Xabarnoma",
            message: payload.message || "Hisobingizda o‘zgarish yuz berdi!",
            type: evtName.includes('rejected') || evtName.includes('liquidated') ? "WARNING" : "PROFIT",
          });
        }

        if (evtName === 'trade_session_completed') {
          setLatestAlert({
            title: "Yangi Savdo Sessiyasi!",
            message: `Foyda: +$${payload.gross_profit_usd} (Investorlar ulushi: +$${payload.investors_share_usd}). Yangi NAV: $${payload.new_nav}`,
            type: "PROFIT",
          });
        }

        if (evtName === 'new_deposit_request' || evtName === 'new_withdrawal_request' || evtName === 'new_prop_exam_application') {
          setLatestAlert({
            title: "So‘rovingiz qabul qilindi",
            message: payload.message,
            type: "INFO",
          });
        }
      } catch (err) {
        console.error("WS Parse Error:", err);
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
    };

    // Ping interval
    const pingInterval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'ping' }));
      }
    }, 25000);

    return () => {
      clearInterval(pingInterval);
      ws.close();
    };
  }, [token]);

  const clearAlert = () => setLatestAlert(null);

  return (
    <WebSocketContext.Provider
      value={{
        isConnected,
        activityList,
        latestAlert,
        clearAlert,
      }}
    >
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocket = () => useContext(WebSocketContext);

