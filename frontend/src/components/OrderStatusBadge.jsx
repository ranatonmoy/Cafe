import React from 'react';
import { Clock, Flame, CheckCircle, CheckCheck, XCircle } from 'lucide-react';

export const OrderStatusBadge = ({ status }) => {
  const base = 'badge';

  switch (status) {
    case 'Pending':
      return (
        <span className={`${base} bg-cafeamber/15 text-cafeamber border-cafeamber/40`}>
          <Clock size={13} className="text-cafeamber" />
          Pending
        </span>
      );
    case 'Preparing':
      return (
        <span className={`${base} bg-cafeamber/25 text-cafegold border-cafeamber/50`}>
          <Flame size={13} className="animate-pulse text-cafeamber" />
          Preparing
        </span>
      );
    case 'Ready':
      return (
        <span className={`${base} bg-emerald-500/20 text-emerald-300 border-emerald-500/40 animate-pulse-glow`}>
          <CheckCircle size={13} className="text-emerald-400" />
          Ready for Table
        </span>
      );
    case 'Completed':
      return (
        <span className={`${base} bg-cafeamber/10 text-cafemuted border-cafeborder`}>
          <CheckCheck size={13} className="text-cafeamber/80" />
          Completed
        </span>
      );
    case 'Cancelled':
      return (
        <span className={`${base} bg-rose-950/60 text-rose-300 border-rose-900/50 line-through`}>
          <XCircle size={13} className="text-rose-400" />
          Cancelled
        </span>
      );
    default:
      return (
        <span className={`${base} bg-cafeamber/15 text-cafeamber border-cafeamber/30`}>
          {status}
        </span>
      );
  }
};
