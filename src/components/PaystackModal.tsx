import React, { useEffect, useRef, useState } from 'react';
import {
  ShieldCheck,
  CreditCard,
  Building,
  Smartphone,
  Lock,
  X,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

interface PaystackModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  email: string;
  roomName: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  onSuccess: (reference: string) => void;
}

export const PaystackModal: React.FC<PaystackModalProps> = ({
  isOpen,
  onClose,
  amount,
  email,
  roomName,
  bankName,
  accountName,
  accountNumber,
  onSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'card' | 'bank' | 'ussd'>('card');
  const [cardNumber, setCardNumber] = useState('4084 0000 0000 1234');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('456');
  const [selectedUssdBank, setSelectedUssdBank] = useState('gtb');

  // Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<string>('');
  const [isDone, setIsDone] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  };

  useEffect(() => {
    if (isOpen) {
      clearTimers();
      setIsProcessing(false);
      setProcessingStep('');
      setIsDone(false);
      setActiveTab('card');
    }
  }, [isOpen]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  if (!isOpen) return null;

  const formattedAmount = (amount || 60000).toLocaleString('en-NG');

  const handleFormatCardNumber = (val: string) => {
    const raw = val.replace(/\D/g, '').slice(0, 16);
    const parts = raw.match(/.{1,4}/g);
    setCardNumber(parts ? parts.join(' ') : raw);
  };

  const handleFormatExpiry = (val: string) => {
    const raw = val.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 3) {
      setCardExpiry(`${raw.slice(0, 2)}/${raw.slice(2)}`);
    } else {
      setCardExpiry(raw);
    }
  };

  const handlePay = () => {
    clearTimers();
    setIsProcessing(true);
    setProcessingStep('Connecting to Paystack 256-bit secure gateway...');

    timersRef.current.push(
      window.setTimeout(() => {
        setProcessingStep('Authorizing 3D-Secure transaction with issuing bank...');
      }, 900)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setProcessingStep('Payment Approved! Finalizing reservation booking...');
      }, 1800)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setIsProcessing(false);
        setIsDone(true);
        timersRef.current.push(
          window.setTimeout(() => {
            const ref = `pstk_${Math.random().toString(36).substring(2, 10)}_${Date.now().toString().slice(-4)}`;
            onSuccess(ref);
          }, 700)
        );
      }, 2500)
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#ffffff] text-[#1e293b] rounded-2xl shadow-2xl border border-slate-200">
        {/* Paystack Top Header */}
        <div className="bg-[#0BA4DB] px-4 sm:px-5 py-4 text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Lock className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm tracking-wide">Paystack</span>
                <span className="text-[10px] bg-white/25 px-1.5 py-0.2 rounded font-medium">Secured</span>
              </div>
              <p className="text-[11px] text-white/90">Emahlen Suites Awka</p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-[10px] text-white/80 block uppercase tracking-wider">Amount to Pay</span>
            <span className="font-serif font-bold text-sm sm:text-lg">NGN {formattedAmount}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            className="min-w-11 min-h-11 flex items-center justify-center text-white/80 hover:text-white rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            aria-label="Close Paystack modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Customer Badge */}
        <div className="bg-slate-50 px-4 sm:px-5 py-2.5 border-b border-slate-200 flex items-center justify-between gap-3 text-xs text-slate-600">
          <div className="min-w-0">
            Paying for: <strong className="text-slate-800">{roomName || 'Luxury Chamber'}</strong>
          </div>
          <div className="text-[11px] text-slate-500 font-mono truncate max-w-[45%] text-right">
            {email || 'guest@emahlensuites.com'}
          </div>
        </div>

        {isDone ? (
          /* Payment Success State */
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-serif">
              Payment Successful!
            </h3>
            <p className="text-sm text-slate-600">
              Your transaction of <strong>NGN {formattedAmount}</strong> has been confirmed by Paystack.
            </p>
            <div className="text-xs text-slate-500 flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span>Generating your official reservation confirmation and PDF receipt...</span>
            </div>
          </div>
        ) : isProcessing ? (
          /* Processing State */
          <div className="p-10 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-sky-50 text-[#0BA4DB] flex items-center justify-center mx-auto">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900 mb-1">
                Processing Secure Payment
              </h4>
              <p className="text-xs text-slate-600">{processingStep}</p>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div className="bg-[#0BA4DB] h-full w-full animate-pulse" />
            </div>
            <p className="text-[11px] text-slate-400">
              Please do not refresh or close this window while we verify your transaction.
            </p>
          </div>
        ) : (
          /* Main Payment Interface */
          <div>
            {/* Channel Tabs */}
            <div className="grid grid-cols-3 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => setActiveTab('card')}
                className={`py-3 px-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer border-b-2 ${
                  activeTab === 'card'
                    ? 'border-[#0BA4DB] text-[#0BA4DB] bg-sky-50/50'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Card</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('bank')}
                className={`py-3 px-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer border-b-2 ${
                  activeTab === 'bank'
                    ? 'border-[#0BA4DB] text-[#0BA4DB] bg-sky-50/50'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                <Building className="w-4 h-4" />
                <span>Bank Transfer</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ussd')}
                className={`py-3 px-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer border-b-2 ${
                  activeTab === 'ussd'
                    ? 'border-[#0BA4DB] text-[#0BA4DB] bg-sky-50/50'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>USSD</span>
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              {activeTab === 'card' && (
                <div className="space-y-3.5">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                        Card Number
                      </label>
                      <span className="text-[10px] text-emerald-600 font-medium">Mastercard / Visa / Verve</span>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => handleFormatCardNumber(e.target.value)}
                        placeholder="0000 0000 0000 0000"
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm font-mono tracking-wider text-slate-900 focus:outline-none focus:border-[#0BA4DB] focus:ring-1 focus:ring-[#0BA4DB]"
                      />
                      <CreditCard className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => handleFormatExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:outline-none focus:border-[#0BA4DB] focus:ring-1 focus:ring-[#0BA4DB]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="123"
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:outline-none focus:border-[#0BA4DB] focus:ring-1 focus:ring-[#0BA4DB]"
                      />
                    </div>
                  </div>

                  <div className="bg-sky-50 border border-sky-200 rounded-lg p-2.5 flex items-center justify-between text-xs text-sky-900">
                    <span className="text-[11px]">Demo Mode: Do not enter real card details. Click Pay to simulate.</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCardNumber('4084 0000 0000 1234');
                        setCardExpiry('12/28');
                        setCardCvv('456');
                      }}
                      className="text-[11px] text-[#0BA4DB] font-semibold hover:underline cursor-pointer"
                    >
                      Autofill Test Card
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'bank' && (
                <div className="space-y-3 text-xs text-slate-700">
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase block">
                      Transfer to Hotel Settlement Account:
                    </span>
                    <div className="flex justify-between items-center gap-3 text-sm">
                      <span className="text-slate-600 shrink-0">Bank:</span>
                      <strong className="text-slate-900 text-right break-words">{bankName}</strong>
                    </div>
                    <div className="flex justify-between items-center gap-3 text-sm">
                      <span className="text-slate-600 shrink-0">Account Number:</span>
                      <strong className="text-[#0BA4DB] font-mono text-base tracking-wider text-right break-all">{accountNumber}</strong>
                    </div>
                    <div className="flex justify-between items-center gap-3 text-sm">
                      <span className="text-slate-600 shrink-0">Beneficiary:</span>
                      <strong className="text-slate-900 text-right break-words">{accountName}</strong>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Pay directly from your mobile banking app. Your reservation will be automatically updated as soon as transfer is detected.
                  </p>
                </div>
              )}

              {activeTab === 'ussd' && (
                <div className="space-y-3 text-xs text-slate-700">
                  <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Select Your Bank
                  </label>
                  <select
                    value={selectedUssdBank}
                    onChange={(e) => setSelectedUssdBank(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none"
                  >
                    <option value="gtb">GTBank (*737#)</option>
                    <option value="access">Access Bank (*901#)</option>
                    <option value="zenith">Zenith Bank (*966#)</option>
                    <option value="uba">UBA (*919#)</option>
                    <option value="firstbank">First Bank (*894#)</option>
                  </select>

                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-center space-y-1">
                    <span className="text-[11px] text-slate-500">Dial this code on your mobile phone:</span>
                    <div className="font-mono text-lg font-bold text-[#0BA4DB]">
                      {selectedUssdBank === 'gtb'
                        ? '*737*50*60000*129#'
                        : selectedUssdBank === 'access'
                        ? '*901*000*60000#'
                        : '*966*00*60000#'}
                    </div>
                  </div>
                </div>
              )}

              {/* Action Button: Pay NGN [amount] */}
              <button
                type="button"
                onClick={handlePay}
                className="w-full bg-[#0AA564] hover:bg-[#088c54] active:bg-[#077848] text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Pay NGN {formattedAmount}</span>
              </button>

              <div className="pt-2 text-center text-[10px] text-slate-400 flex items-center justify-center gap-1.5">
                <Lock className="w-3 h-3 text-slate-400" />
                <span>Secured 256-Bit SSL Encrypted by Paystack Payment Systems</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
