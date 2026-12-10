import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  MessageSquareText,
  ShieldCheck,
  Download,
  Printer,
  Copy,
  Check,
  ArrowLeft,
  Sparkles,
  Building,
  CreditCard,
  AlertCircle,
  Clock,
  Bed,
} from 'lucide-react';
import { formatNaira, siteConfig } from '../data/mockData.js';
import { RoomData } from '../components/RoomCard.js';
import {
  saveReservation,
  getStoredRooms,
  checkCategoryAvailability,
  getStoredSettings,
} from '../services/adminStore.js';
import { SEO } from '../components/SEO.js';
import { SafeImage } from '../components/SafeImage.js';
import { generatePdfReceipt } from '../utils/generatePdfReceipt.js';
import { PaystackModal } from '../components/PaystackModal.js';

export const BookingPage: React.FC = () => {
  const location = useLocation();
  const [availableRooms] = useState<RoomData[]>(() => getStoredRooms());
  const [hotelSettings, setHotelSettings] = useState(() => getStoredSettings());

  useEffect(() => {
    const syncSettings = () => setHotelSettings(getStoredSettings());
    window.addEventListener('emahlen_settings_updated', syncSettings);
    return () => window.removeEventListener('emahlen_settings_updated', syncSettings);
  }, []);

  const queryParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const requestedRoomId = queryParams.get('room') || '';
  const requestedGuests = Number(queryParams.get('guests'));
  const initialGuests =
    Number.isInteger(requestedGuests) && requestedGuests >= 1 && requestedGuests <= 5
      ? requestedGuests
      : '';

  const [roomId, setRoomId] = useState<string>(requestedRoomId);
  const [checkIn, setCheckIn] = useState<string>(queryParams.get('checkIn') || '');
  const [checkOut, setCheckOut] = useState<string>(queryParams.get('checkOut') || '');
  const [guests, setGuests] = useState<number | ''>(initialGuests);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Bank Transfer' | 'Pay at Front Desk' | 'PayStack'>(
    'Bank Transfer'
  );

  // Paystack modal state
  const [isPaystackModalOpen, setIsPaystackModalOpen] = useState(false);

  // Success & Receipt state
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [formError, setFormError] = useState('');

  // Fully booked alert popup state
  const [showFullyBookedModal, setShowFullyBookedModal] = useState(false);
  const [fullyBookedDate, setFullyBookedDate] = useState('');

  // Update room selection only when the requested room in the URL changes
  useEffect(() => {
    if (!requestedRoomId) return;
    if (availableRooms.some((r) => r.id === requestedRoomId)) {
      setRoomId(requestedRoomId);
    }
  }, [requestedRoomId, availableRooms]);

  const selectedRoom: RoomData | undefined = availableRooms.find((r) => r.id === roomId);

  // Calculate nights
  let calculatedNights = 1;
  let hasValidDates = false;
  if (checkIn && checkOut) {
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diffTime = outDate.getTime() - inDate.getTime();
    if (diffTime > 0) {
      calculatedNights = Math.max(1, Math.round(diffTime / (1000 * 3600 * 24)));
      hasValidDates = true;
    }
  }

  const nightlyRate = selectedRoom?.pricePerNight || 0;
  const totalAmount = selectedRoom ? nightlyRate * (hasValidDates ? calculatedNights : 1) : 0;

  const todayStr = new Date().toISOString().split('T')[0];

  const handleCopyCode = () => {
    if (confirmationCode) {
      navigator.clipboard.writeText(confirmationCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleCopyAccount = (accNum: string) => {
    navigator.clipboard.writeText(accNum);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const handleDownloadPdf = () => {
    if (!selectedRoom || !confirmationCode) return;

    generatePdfReceipt({
      confirmationCode,
      guestName: guestName.trim() || 'Valued Guest',
      guestPhone: guestPhone.trim() || 'On Record',
      guestEmail: guestEmail.trim() || 'Not Provided',
      roomName: selectedRoom.name,
      category: selectedRoom.category,
      bedType: selectedRoom.bedType || 'King Bed',
      checkIn: checkIn || todayStr,
      checkOut: checkOut || todayStr,
      nights: hasValidDates ? calculatedNights : 1,
      guests: guests || 1,
      pricePerNight: selectedRoom.pricePerNight,
      totalAmount,
      paymentMethod,
      specialRequests: specialRequests.trim() || 'Standard VIP arrival arrangement',
      bankName: hotelSettings.bankName,
      accountName: hotelSettings.accountName,
      accountNumber: hotelSettings.accountNumber,
    });
  };

  // Escapes guest-supplied values before they are written into the print window (prevents XSS)
  const escapeHtml = (value: unknown): string =>
    String(value ?? '').replace(/[&<>"']/g, (char) => {
      switch (char) {
        case '&':
          return '&amp;';
        case '<':
          return '&lt;';
        case '>':
          return '&gt;';
        case '"':
          return '&quot;';
        default:
          return '&#39;';
      }
    });

  const handlePrintReceipt = () => {
    const printWindow = window.open('', '_blank', 'width=800,height=900');
    if (!printWindow) return;

    const isPaystack = paymentMethod === 'PayStack';
    const isBankTransfer = paymentMethod === 'Bank Transfer';

    const receiptHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Reservation Receipt - ${escapeHtml(confirmationCode)} - Emahlen Suites</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; padding: 28px; color: #111; line-height: 1.5; background: #fff; }
    .box { max-width: 680px; margin: 0 auto; border: 2px solid #D4AF37; padding: 28px; border-radius: 12px; }
    .header { text-align: center; border-bottom: 2px solid #D4AF37; padding-bottom: 16px; margin-bottom: 20px; }
    .title { font-size: 26px; font-weight: bold; color: #02131A; font-family: Georgia, serif; letter-spacing: 1px; }
    .sub { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #b8860b; margin-top: 4px; font-weight: 600; }
    .ref-badge { display: inline-block; background: #02131A; color: #D4AF37; font-family: monospace; font-size: 16px; padding: 6px 16px; border-radius: 6px; margin-top: 12px; font-weight: bold; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 20px; font-size: 13px; background: #fafafa; padding: 14px; border-radius: 8px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 13px; }
    th { background: #02131A; color: #fff; text-align: left; padding: 10px; font-weight: 600; }
    td { padding: 10px; border-bottom: 1px solid #eee; }
    .payment-box { background: #fdfaf0; border: 1.5px solid #D4AF37; padding: 16px; border-radius: 8px; margin: 20px 0; font-size: 13px; }
    .amount-highlight { font-size: 16px; font-weight: bold; color: #02131A; }
    .footer-note { font-size: 11px; color: #666; text-align: center; margin-top: 24px; border-top: 1px dashed #ccc; padding-top: 14px; }
  </style>
</head>
<body>
  <div class="box">
    <div class="header">
      <div class="title">EMAHLEN SUITES</div>
      <div class="sub">Awka · Anambra State · Nigeria</div>
      <div class="ref-badge">RESERVATION REF: ${escapeHtml(confirmationCode)}</div>
    </div>
    <div class="grid">
      <div><strong>Guest Name:</strong> ${escapeHtml(guestName || 'Valued Guest')}</div>
      <div><strong>Guest Phone:</strong> ${escapeHtml(guestPhone || 'On File')}</div>
      <div><strong>Email:</strong> ${escapeHtml(guestEmail || 'On File')}</div>
      <div><strong>Stay Dates:</strong> ${escapeHtml(checkIn)} to ${escapeHtml(checkOut)} (${calculatedNights} nights)</div>
    </div>
    <table>
      <thead>
        <tr>
          <th>Chamber Description</th>
          <th>Rate / Night</th>
          <th style="text-align:right;">Total Bill</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <strong>${escapeHtml(selectedRoom?.name || 'Selected Room')}</strong><br />
            <small style="color: #666;">${escapeHtml(selectedRoom?.category || '')} • ${guests || 1} Guest(s)</small>
          </td>
          <td>NGN ${(nightlyRate).toLocaleString('en-US')}</td>
          <td style="text-align:right; font-weight:bold; color: #b8860b;">NGN ${(totalAmount).toLocaleString('en-US')}</td>
        </tr>
      </tbody>
    </table>

    <div class="payment-box">
      <div><strong>PAYMENT DETAILS:</strong></div>
      <div style="margin-top: 6px;">Payment Method: <strong>${escapeHtml(paymentMethod)}</strong></div>
      <div style="margin-top: 4px;">Status: <strong>${isPaystack ? 'PAID IN FULL (Via PayStack)' : isBankTransfer ? 'PAYMENT PENDING BANK TRANSFER' : 'PAYMENT DUE AT FRONT DESK'}</strong></div>
      <div style="margin-top: 8px; border-top: 1px solid #eee; padding-top: 8px;">
        ${isPaystack ? `
          <div class="amount-highlight" style="color: #15803d;">Amount Paid: NGN ${(totalAmount).toLocaleString('en-US')} (Paid in Full)</div>
          <div style="color: #666; font-size: 12px;">Balance Due at Check-In: NGN 0.00</div>
        ` : `
          <div style="color: #666; font-size: 12px;">Amount Paid: NGN 0.00 (Pending Check-In)</div>
          <div class="amount-highlight" style="color: #b91c1c; margin-top: 4px;">AMOUNT TO BE PAID UPON ARRIVAL: NGN ${(totalAmount).toLocaleString('en-US')}</div>
        `}
      </div>
      ${isBankTransfer ? `
        <div style="margin-top: 10px; padding: 10px; background: #fff; border: 1px dashed #D4AF37; border-radius: 6px;">
          <strong>Hotel Settlement Bank:</strong> ${escapeHtml(hotelSettings.bankName)} | <strong>Account Name:</strong> ${escapeHtml(hotelSettings.accountName)} | <strong>Account Number:</strong> ${escapeHtml(hotelSettings.accountNumber)}
        </div>
      ` : ''}
    </div>

    <div class="footer-note">
      Off Kwata Junction, before Solution Fun City, along Enugu-Onitsha Expressway, Awka, Anambra State.<br />
      Front Desk: ${escapeHtml(siteConfig.phones.join(' / '))} | Email: ${escapeHtml(siteConfig.email)}
    </div>
  </div>
</body>
</html>`;

    try {
      printWindow.document.open();
      printWindow.document.write(receiptHtml);
      printWindow.document.close();
      window.setTimeout(() => {
        printWindow.focus();
        printWindow.print();
      }, 300);
    } catch {
      window.print();
    }
  };

  const handleWhatsAppDirect = () => {
    if (!selectedRoom) return;

    const text = `Hello Emahlen Suites, I have completed a room reservation on your website:
• Ref: ${confirmationCode}
• Chamber: ${selectedRoom.name}
• Check-In: ${checkIn}
• Check-Out: ${checkOut} (${calculatedNights} night${calculatedNights > 1 ? 's' : ''})
• Guest: ${guestName || 'Guest'} (${guestPhone || 'Phone'})
• Payment Option: ${paymentMethod}
• Total Bill: ${formatNaira(totalAmount)}
Please acknowledge and confirm my reservation.`;

    const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      window.location.href = url;
    }
  };

  const handlePaystackSuccess = (ref: string) => {
    if (!selectedRoom) return;

    const randomCode = `ES-AWK-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationCode(randomCode);

    saveReservation({
      code: randomCode,
      guestName: guestName.trim() || 'Valued Guest',
      guestPhone: guestPhone.trim() || 'On Record',
      guestEmail: guestEmail.trim() || '',
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      category: selectedRoom.category,
      checkIn: checkIn || todayStr,
      checkOut: checkOut || todayStr,
      nights: hasValidDates ? calculatedNights : 1,
      guests: guests || 1,
      totalAmount,
      status: 'Confirmed',
      paymentMethod: 'PayStack',
      specialRequests: `${specialRequests ? specialRequests.trim() + ' | ' : ''}PayStack Ref: ${ref}`,
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    });

    setIsPaystackModalOpen(false);
    setIsSuccess(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Strict validation
    if (!roomId || !selectedRoom) {
      setFormError('Please select a Room or Suite from the dropdown.');
      return;
    }

    if (!checkIn) {
      setFormError('Please select a Check-In date.');
      return;
    }

    if (!checkOut) {
      setFormError('Please select a Check-Out date.');
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      setFormError('Check-Out date must be after Check-In date.');
      return;
    }

    if (!guests) {
      setFormError('Please select the Number of Guests.');
      return;
    }

    if (!guestName.trim()) {
      setFormError('Please enter your Full Name.');
      return;
    }

    if (!guestPhone.trim()) {
      setFormError('Please enter your Mobile Phone Number.');
      return;
    }

    // Check if category is fully occupied on the selected dates
    const checkAvailability = checkCategoryAvailability(selectedRoom.id, checkIn, checkOut);
    if (!checkAvailability.available && checkAvailability.fullyBookedDate) {
      setFullyBookedDate(checkAvailability.fullyBookedDate);
      setShowFullyBookedModal(true);
      return;
    }

    // If PayStack selected, open Paystack Modal directly!
    if (paymentMethod === 'PayStack') {
      setIsPaystackModalOpen(true);
      return;
    }

    const randomCode = `ES-AWK-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationCode(randomCode);

    // Save reservation to persistent admin store & trigger live updates
    saveReservation({
      code: randomCode,
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      guestEmail: guestEmail.trim() || '',
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      category: selectedRoom.category,
      checkIn,
      checkOut,
      nights: calculatedNights,
      guests: Number(guests),
      totalAmount,
      status: 'Pending',
      paymentMethod,
      specialRequests: specialRequests.trim() || 'None',
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    });

    setIsSuccess(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    // Reduced padding between "Back to Accommodations" and the nav bar on all screens
    <div className="bg-[#02131A] text-[#F5F1E6] min-h-screen pt-3 sm:pt-4 pb-20">
      <SEO
        title="Book A Room & Suites Reservation"
        description="Reserve your stay at Emahlen Suites, Awka. Instant reservation confirmation, transparent local pricing, 24/7 power, and prime hospitality."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb / Back Link - Reduced margin to sit closely beneath the navbar */}
        <div className="mb-2.5 sm:mb-3">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-1.5 text-xs text-[#F5F1E6]/70 hover:text-[#D4AF37] transition-colors py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Accommodations</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#04202B] border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase mb-3 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Official Hotel Reservation Portal</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F5F1E6] mb-3">
            Reserve Your Luxury Stay
          </h1>
          <p className="text-[#F5F1E6]/80 text-sm sm:text-base font-light leading-relaxed">
            Choose your preferred room, pick your stay dates, and enter your details below for instant confirmation.
          </p>
        </div>

        {/* SUCCESS CONFIRMATION SLIP & RECEIPT DOWNLOAD */}
        {isSuccess && selectedRoom ? (
          <div className="max-w-3xl mx-auto bg-[#04202B] border-2 border-[#D4AF37] rounded-2xl p-6 sm:p-10 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="text-center mb-8 pb-6 border-b border-[#50411E]">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#02131A] border-2 border-[#D4AF37] flex items-center justify-center mx-auto mb-4 text-[#D4AF37] shadow-xl shadow-[#D4AF37]/25">
                <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F1E6] mb-2">
                Reservation Successfully Recorded!
              </h2>
              <p className="text-xs sm:text-sm text-[#F5F1E6]/80 max-w-lg mx-auto font-light">
                Your reservation at Emahlen Suites has been placed in our live operations ledger. You can download your official PDF receipt below.
              </p>

              {/* Confirmation Code Card */}
              <div className="mt-6 bg-[#02131A] border-2 border-[#D4AF37]/80 rounded-xl p-4 sm:p-5 max-w-md mx-auto flex flex-wrap items-center justify-between gap-4 shadow-lg">
                <div className="text-left min-w-0">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">
                    Your Reservation Reference
                  </span>
                  <span className="font-mono text-xl sm:text-2xl font-bold text-white tracking-wider break-all">
                    {confirmationCode}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="min-h-11 bg-[#04202B] hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#02131A] border border-[#D4AF37] px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Copy Reference Code"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Reservation Summary Details */}
            <div className="bg-[#02131A] rounded-xl p-5 border border-[#50411E] mb-6 space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between gap-3 border-b border-[#50411E]/40 pb-2">
                <span className="text-[#F5F1E6]/70">Reserved Chamber:</span>
                <strong className="text-[#D4AF37] font-serif text-sm sm:text-base text-right break-words">
                  {selectedRoom.name} ({selectedRoom.category})
                </strong>
              </div>
              <div className="flex justify-between border-b border-[#50411E]/40 pb-2">
                <span className="text-[#F5F1E6]/70">Guest Name:</span>
                <span className="font-semibold text-white">{guestName}</span>
              </div>
              <div className="flex justify-between border-b border-[#50411E]/40 pb-2">
                <span className="text-[#F5F1E6]/70">Phone Number:</span>
                <span>{guestPhone}</span>
              </div>
              {guestEmail && (
                <div className="flex justify-between gap-3 border-b border-[#50411E]/40 pb-2">
                  <span className="text-[#F5F1E6]/70">Email Address:</span>
                  <span className="text-right break-all">{guestEmail}</span>
                </div>
              )}
              <div className="flex justify-between border-b border-[#50411E]/40 pb-2">
                <span className="text-[#F5F1E6]/70">Stay Duration:</span>
                <span>
                  {checkIn} → {checkOut} ({calculatedNights} night{calculatedNights > 1 ? 's' : ''})
                </span>
              </div>
              <div className="flex justify-between border-b border-[#50411E]/40 pb-2">
                <span className="text-[#F5F1E6]/70">Number of Guests:</span>
                <span>{guests} Guest(s)</span>
              </div>
              <div className="flex justify-between border-b border-[#50411E]/40 pb-2">
                <span className="text-[#F5F1E6]/70">Nightly Rate:</span>
                <span>{formatNaira(nightlyRate)} / night</span>
              </div>
              <div className="flex justify-between gap-3 pt-1 text-sm sm:text-base font-bold">
                <span className="text-[#F5F1E6]">Total Reservation Bill:</span>
                <span className="text-[#D4AF37] font-serif text-lg text-right">{formatNaira(totalAmount)}</span>
              </div>
            </div>

            {/* Explicit Payment & Financial Settlement Breakdown Card */}
            <div className="bg-[#02131A] border-2 border-[#D4AF37]/70 rounded-xl p-5 mb-6 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-[#D4AF37] font-bold uppercase tracking-wider text-xs mb-3">
                <CreditCard className="w-4 h-4" />
                <span>Payment Settlement Breakdown</span>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#F5F1E6]/70">Mode of Payment:</span>
                  <span className="font-semibold text-white">
                    {paymentMethod === 'PayStack'
                      ? 'PayStack (Online Gateway)'
                      : paymentMethod === 'Bank Transfer'
                      ? 'Direct Bank Transfer'
                      : 'Pay at Front Desk'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#F5F1E6]/70">Payment Status:</span>
                  {paymentMethod === 'PayStack' ? (
                    <span className="text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-500/40 px-2 py-0.5 rounded">
                      PAID IN FULL
                    </span>
                  ) : paymentMethod === 'Bank Transfer' ? (
                    <span className="text-amber-400 font-bold bg-amber-950/60 border border-amber-500/40 px-2 py-0.5 rounded">
                      PENDING TRANSFER VERIFICATION
                    </span>
                  ) : (
                    <span className="text-amber-300 font-bold bg-amber-950/60 border border-amber-500/40 px-2 py-0.5 rounded">
                      PAY UPON ARRIVAL
                    </span>
                  )}
                </div>

                {/* Explicit statement of Amount Paid vs Amount to be Paid upon Arrival */}
                <div className="border-t border-[#50411E]/60 pt-3 space-y-2">
                  {paymentMethod === 'PayStack' ? (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-emerald-400 font-medium">Amount Paid:</span>
                        <strong className="text-emerald-400 font-serif text-base">
                          {formatNaira(totalAmount)} (100% Paid via PayStack)
                        </strong>
                      </div>
                      <div className="flex justify-between items-center text-xs text-[#F5F1E6]/70">
                        <span>Balance Due at Check-In:</span>
                        <strong className="text-white">NGN 0.00 (Fully Settled)</strong>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between items-center text-xs text-[#F5F1E6]/70">
                        <span>Amount Paid:</span>
                        <strong className="text-white">NGN 0.00 (Pending Check-In / Verification)</strong>
                      </div>
                      <div className="flex justify-between items-center bg-[#04202B] p-2.5 rounded-lg border border-[#D4AF37]/40">
                        <span className="text-amber-400 font-bold uppercase tracking-wider text-xs">
                          {paymentMethod === 'Bank Transfer'
                            ? 'Amount to Pay via Transfer:'
                            : 'AMOUNT TO BE PAID UPON ARRIVAL:'}
                        </span>
                        <strong className="text-amber-400 font-serif text-lg">
                          {formatNaira(totalAmount)}
                        </strong>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Direct Bank Settlement Notice */}
            <div className="bg-[#02131A] border border-[#50411E] rounded-xl p-5 mb-8 text-xs sm:text-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#D4AF37] font-bold uppercase tracking-wider text-xs flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-[#D4AF37]" />
                  Official Hotel Bank Settlement Account
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyAccount(hotelSettings.accountNumber)}
                  className="text-[11px] text-[#D4AF37] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedAccount ? 'Account Copied' : 'Copy Number'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[#F5F1E6]/90 bg-[#04202B] p-3 rounded-lg border border-[#50411E]/60">
                <div>
                  <span className="text-[#F5F1E6]/60 text-[11px] block">Bank Name:</span>
                  <strong className="text-white text-sm">{hotelSettings.bankName}</strong>
                </div>
                <div>
                  <span className="text-[#F5F1E6]/60 text-[11px] block">Account Name:</span>
                  <strong className="text-white text-sm">{hotelSettings.accountName}</strong>
                </div>
                <div>
                  <span className="text-[#F5F1E6]/60 text-[11px] block">Account Number:</span>
                  <strong className="text-[#D4AF37] font-mono text-base tracking-wider">{hotelSettings.accountNumber}</strong>
                </div>
              </div>
              <p className="text-[11px] text-[#F5F1E6]/60 mt-2.5">
                Please quote your reservation reference <strong>{confirmationCode}</strong> in the transfer narration for instant reconciliation.
              </p>
            </div>

            {/* Action CTAs: Download PDF Receipt, Print, WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="btn-gold-shine bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl shadow-lg shadow-[#D4AF37]/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Download className="w-4 h-4 text-[#02131A]" />
                <span>Download PDF Receipt</span>
              </button>

              <button
                type="button"
                onClick={handlePrintReceipt}
                className="bg-[#02131A] hover:bg-[#07202B] border border-[#D4AF37] text-[#D4AF37] font-semibold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Printer className="w-4 h-4 text-[#D4AF37]" />
                <span>Print Receipt Slip</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppDirect}
                className="bg-[#25D366] hover:bg-[#20ba59] active:bg-[#1caa51] text-white font-semibold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <MessageSquareText className="w-4 h-4 text-white" />
                <span>Notify Front Desk</span>
              </button>
            </div>

            <div className="mt-8 text-center pt-6 border-t border-[#50411E]/70 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  setConfirmationCode('');
                  setRoomId('');
                  setCheckIn('');
                  setCheckOut('');
                  setGuests('');
                  setGuestName('');
                  setGuestPhone('');
                  setGuestEmail('');
                  setSpecialRequests('');
                }}
                className="text-xs text-[#D4AF37] hover:underline cursor-pointer"
              >
                Book Another Chamber
              </button>
              <span className="text-[#50411E]">•</span>
              <Link to="/" className="text-xs text-[#F5F1E6]/70 hover:text-[#D4AF37]">
                Return to Homepage
              </Link>
            </div>
          </div>
        ) : (
          /* BOOKING & RESERVATION FORM (ALL FIELDS EMPTY BY DEFAULT) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column (7 cols): Detailed Form */}
            <div className="lg:col-span-7 bg-[#04202B] border border-[#50411E] rounded-2xl p-6 sm:p-8 shadow-2xl">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F5F1E6] mb-1 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#D4AF37]" />
                <span>Guest Details & Stay Dates</span>
              </h2>
              <p className="text-xs text-[#F5F1E6]/70 mb-6">
                All fields marked with an asterisk (*) are required for room reservation guarantee.
              </p>

              {formError && (
                <div className="mb-6 p-4 rounded-xl bg-red-950/70 border border-red-500/50 flex items-center gap-3 text-red-200 text-xs sm:text-sm">
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Chamber / Suite Selector (No Room Selected by Default) */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-2">
                    Select Room or Suite *
                  </label>
                  <select
                    value={roomId}
                    onChange={(e) => {
                      setRoomId(e.target.value);
                      setFormError('');
                    }}
                    className={`w-full bg-[#02131A] border-2 ${
                      !roomId ? 'border-[#D4AF37]/80 ring-1 ring-[#D4AF37]/30' : 'border-[#50411E]'
                    } focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm sm:text-base text-[#F5F1E6] focus:outline-none transition-colors cursor-pointer`}
                    required
                  >
                    <option value="" disabled className="bg-[#02131A] text-[#F5F1E6]/50">
                      -- Select a Room or Suite --
                    </option>
                    {availableRooms.map((r) => (
                      <option key={r.id} value={r.id} className="bg-[#02131A] text-[#F5F1E6]">
                        {r.name} ({r.category}) — {formatNaira(r.pricePerNight)} / night
                      </option>
                    ))}
                  </select>
                  {!roomId && (
                    <span className="text-[11px] text-[#D4AF37]/80 mt-1.5 block">
                      Please pick a chamber to populate pricing and amenities.
                    </span>
                  )}
                </div>

                {/* Stay Dates (Empty by default) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-2">
                      Check-In Date *
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      min={todayStr}
                      onChange={(e) => {
                        setCheckIn(e.target.value);
                        setFormError('');
                      }}
                      className="w-full bg-[#02131A] border border-[#50411E] focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-[#F5F1E6] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-2">
                      Check-Out Date *
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      min={checkIn || todayStr}
                      onChange={(e) => {
                        setCheckOut(e.target.value);
                        setFormError('');
                      }}
                      className="w-full bg-[#02131A] border border-[#50411E] focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-[#F5F1E6] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Number of Guests (Vacant by Default as requested) */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-2">
                    Number of Guests *
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => {
                      setGuests(e.target.value ? Number(e.target.value) : '');
                      setFormError('');
                    }}
                    className={`w-full bg-[#02131A] border-2 ${
                      !guests ? 'border-[#D4AF37]/80 ring-1 ring-[#D4AF37]/30' : 'border-[#50411E]'
                    } focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-[#F5F1E6] focus:outline-none cursor-pointer`}
                    required
                  >
                    <option value="" disabled className="bg-[#02131A] text-[#F5F1E6]/50">
                      -- Select Number of Guests --
                    </option>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num} className="bg-[#02131A] text-[#F5F1E6]">
                        {num} {num === 1 ? 'Guest' : 'Guests'}{' '}
                        {selectedRoom && num > selectedRoom.capacity
                          ? `(Exceeds standard ${selectedRoom.capacity})`
                          : ''}
                      </option>
                    ))}
                  </select>
                  {!guests && (
                    <span className="text-[11px] text-[#D4AF37]/80 mt-1.5 block">
                      Please select number of guests staying.
                    </span>
                  )}
                </div>

                {/* Guest Contact Details */}
                <div className="pt-4 border-t border-[#50411E]/70 space-y-4">
                  <h3 className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold">
                    Guest Personal Contact Information
                  </h3>

                  <div>
                    <label className="block text-xs text-[#F5F1E6]/80 mb-1.5 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        setFormError('');
                      }}
                      placeholder="e.g., Chief / Engr / Dr / Mr. Emeka Okonkwo"
                      className="w-full bg-[#02131A] border border-[#50411E] focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-[#F5F1E6] focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-[#F5F1E6]/80 mb-1.5 font-medium">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => {
                          setGuestPhone(e.target.value);
                          setFormError('');
                        }}
                        placeholder="e.g., +234 803 123 4567"
                        className="w-full bg-[#02131A] border border-[#50411E] focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-[#F5F1E6] focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-[#F5F1E6]/80 mb-1.5 font-medium">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="guest@example.com"
                        className="w-full bg-[#02131A] border border-[#50411E] focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-[#F5F1E6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#F5F1E6]/80 mb-1.5 font-medium">
                      Special Requests / Estimated Arrival Time
                    </label>
                    <textarea
                      rows={3}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Any airport transit needs, quiet high floor preference, or late arrival time..."
                      className="w-full bg-[#02131A] border border-[#50411E] focus:border-[#D4AF37] rounded-xl px-4 py-2 text-sm text-[#F5F1E6] focus:outline-none"
                    />
                  </div>

                  {/* Preferred Payment Option: Direct Bank Transfer, Pay at Front Desk, PayStack */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-2">
                      Preferred Payment Option
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      {[
                        { id: 'Bank Transfer', label: 'Direct Bank Transfer' },
                        { id: 'Pay at Front Desk', label: 'Pay at Front Desk' },
                        { id: 'PayStack', label: 'PayStack' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setPaymentMethod(opt.id as any);
                            if (opt.id === 'PayStack') {
                              // If user clicked PayStack, launch secured Paystack interface
                              setIsPaystackModalOpen(true);
                            }
                          }}
                          className={`py-3 px-3 rounded-xl border text-center transition-all cursor-pointer font-medium ${
                            paymentMethod === opt.id
                              ? 'bg-[#D4AF37] text-[#02131A] font-bold border-[#D4AF37] shadow-md shadow-[#D4AF37]/20'
                              : 'bg-[#02131A] text-[#F5F1E6] border-[#50411E] hover:border-[#D4AF37]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    {/* DIRECT BANK TRANSFER DETAILS ACCORDION / BOX */}
                    {paymentMethod === 'Bank Transfer' && (
                      <div className="mt-4 p-4 rounded-xl bg-[#02131A] border-2 border-[#D4AF37] animate-in fade-in duration-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs uppercase font-bold tracking-wider text-[#D4AF37] flex items-center gap-1.5">
                            <Building className="w-4 h-4 text-[#D4AF37]" />
                            Hotel Bank Account Details
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyAccount(hotelSettings.accountNumber)}
                            className="text-[11px] text-[#D4AF37] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            {copiedAccount ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedAccount ? 'Copied' : 'Copy Account'}</span>
                          </button>
                        </div>

                        <div className="bg-[#04202B] rounded-lg p-3 border border-[#50411E]/70 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-[#F5F1E6]">
                          <div>
                            <span className="text-[#F5F1E6]/60 text-[10px] block uppercase">Bank Name</span>
                            <strong className="text-white">{hotelSettings.bankName}</strong>
                          </div>
                          <div>
                            <span className="text-[#F5F1E6]/60 text-[10px] block uppercase">Account Name</span>
                            <strong className="text-white">{hotelSettings.accountName}</strong>
                          </div>
                          <div>
                            <span className="text-[#F5F1E6]/60 text-[10px] block uppercase">Account Number</span>
                            <strong className="text-[#D4AF37] font-mono text-sm tracking-wider">{hotelSettings.accountNumber}</strong>
                          </div>
                        </div>

                        <p className="text-[11px] text-[#F5F1E6]/70 mt-2 font-light">
                          Kindly make your transfer directly to this {hotelSettings.bankName} account. Your reservation reference code will be generated upon submitting this form.
                        </p>
                      </div>
                    )}

                    {/* PAYSTACK NOTICE & BUTTON */}
                    {paymentMethod === 'PayStack' && (
                      <div className="mt-4 p-4 rounded-xl bg-[#02131A] border border-[#0BA4DB]/70 text-xs text-[#F5F1E6]/90 animate-in fade-in duration-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2 text-[#0BA4DB] font-semibold">
                            <CreditCard className="w-4 h-4" />
                            <span>PayStack Secured Online Payment</span>
                          </div>
                          <span className="text-[10px] bg-[#0BA4DB]/20 text-[#0BA4DB] px-2 py-0.5 rounded font-mono">
                            256-Bit SSL
                          </span>
                        </div>
                        <p className="font-light text-[11px] leading-relaxed mb-3">
                          Pay instantly and securely using Debit Card, USSD, or Bank Transfer via PayStack. Your PDF receipt will record immediate 100% full settlement.
                        </p>
                        <button
                          type="button"
                          onClick={() => setIsPaystackModalOpen(true)}
                          className="w-full bg-[#0AA564] hover:bg-[#088c54] active:bg-[#077848] text-white font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Open Secured Paystack Interface ({formatNaira(totalAmount)})</span>
                        </button>
                      </div>
                    )}

                    {/* PAY AT FRONT DESK NOTICE */}
                    {paymentMethod === 'Pay at Front Desk' && (
                      <div className="mt-4 p-4 rounded-xl bg-[#02131A] border border-[#50411E] text-xs text-[#F5F1E6]/85 animate-in fade-in duration-200">
                        <div className="flex items-center gap-2 text-[#D4AF37] font-semibold mb-1">
                          <Clock className="w-4 h-4" />
                          <span>Pay Upon Arrival at Hotel</span>
                        </div>
                        <p className="font-light text-[11px] leading-relaxed">
                          Your room will be held in reservation until check-in. Payment can be made with Cash or Debit Card POS at our 24/7 reception desk.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit CTA */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="btn-gold-shine w-full bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-bold text-sm sm:text-base py-4 rounded-xl shadow-xl shadow-[#D4AF37]/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <ShieldCheck className="w-5 h-5 text-[#02131A]" />
                    <span>
                      {paymentMethod === 'PayStack'
                        ? selectedRoom && totalAmount > 0
                          ? `Pay with PayStack (${formatNaira(totalAmount)})`
                          : 'Proceed to Secured PayStack'
                        : selectedRoom && totalAmount > 0
                        ? `Confirm & Complete Reservation (${formatNaira(totalAmount)})`
                        : 'Confirm & Complete Reservation'}
                    </span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column (5 cols): Chamber Summary or Prompt */}
            <div className="lg:col-span-5 space-y-6">
              {selectedRoom ? (
                /* Selected Chamber Summary Card */
                <div className="bg-[#04202B] border-2 border-[#50411E] rounded-2xl overflow-hidden shadow-2xl animate-in fade-in duration-200">
                  {/* Chamber Photo Preview */}
                  <div className="aspect-video relative bg-black">
                    <SafeImage
                      src={selectedRoom.images?.[0]}
                      alt={selectedRoom.name}
                      width="640"
                      height="360"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#02131A]/90 border border-[#D4AF37] text-[#D4AF37] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                      {selectedRoom.category}
                    </span>
                    <div className="absolute bottom-3 right-3 bg-[#02131A]/90 border border-[#50411E] text-xs text-[#F5F1E6] px-3 py-1 rounded-lg">
                      {selectedRoom.bedType || 'King Bed'}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-bold text-[#F5F1E6] mb-1">
                      {selectedRoom.name}
                    </h3>
                    <p className="text-xs text-[#F5F1E6]/75 font-light leading-relaxed mb-4">
                      {selectedRoom.shortDescription}
                    </p>

                    {/* Pricing Breakdown Card */}
                    <div className="bg-[#02131A] border border-[#50411E] rounded-xl p-4 mb-4 space-y-2 text-xs">
                      <div className="flex justify-between text-[#F5F1E6]/70">
                        <span>Nightly Chamber Rate:</span>
                        <strong className="text-white">{formatNaira(selectedRoom.pricePerNight)}</strong>
                      </div>
                      <div className="flex justify-between text-[#F5F1E6]/70">
                        <span>Calculated Stay Duration:</span>
                        <strong className="text-white">
                          {hasValidDates ? `${calculatedNights} Night(s)` : 'Select Dates'}
                        </strong>
                      </div>
                      <div className="flex justify-between text-[#F5F1E6]/70">
                        <span>Taxes & Service Surcharge:</span>
                        <strong className="text-emerald-400">Included (₦0 Surcharge)</strong>
                      </div>
                      <div className="pt-2 border-t border-[#50411E] flex justify-between items-baseline">
                        <span className="font-bold text-sm text-[#F5F1E6]">Total Payable:</span>
                        <span className="font-serif text-xl sm:text-2xl font-bold text-[#D4AF37]">
                          {formatNaira(totalAmount)}
                        </span>
                      </div>
                    </div>

                    {/* Inclusions List */}
                    <div className="space-y-2 text-xs text-[#F5F1E6]/85">
                      <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold block mb-2">
                        Complimentary Privileges Included:
                      </span>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>24/7 Uninterrupted Electricity & AC</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>High-Speed Fiber Broad-band Wi-Fi</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>Complimentary Swimming Pool & Gym Access</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>24-Hour Uniformed Security & Free Parking</span>
                      </div>
                    </div>

                    {/* WhatsApp Direct Help */}
                    <div className="mt-6 pt-4 border-t border-[#50411E]/60 text-center">
                      <a
                        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                          `Hello Emahlen Suites, I am on the booking page looking to reserve the ${selectedRoom.name}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 text-xs text-[#25D366] hover:underline font-semibold"
                      >
                        <MessageSquareText className="w-4 h-4" />
                        <span>Have a question? Chat with Front Desk on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                /* Sleek Empty State Prompt Card when no room is selected */
                <div className="bg-[#04202B] border-2 border-dashed border-[#50411E] rounded-2xl p-8 text-center shadow-xl space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#02131A] border-2 border-[#D4AF37]/50 flex items-center justify-center mx-auto text-[#D4AF37]">
                    <Bed className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#F5F1E6]">
                    Select a Room or Suite
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F1E6]/70 leading-relaxed font-light">
                    Choose from our luxury chambers in the dropdown to preview photography, nightly rates, bed types, and complimentary privileges.
                  </p>
                  <div className="pt-4 border-t border-[#50411E]/60 text-left space-y-2 text-xs text-[#F5F1E6]/80">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      <span>Instant reservation confirmation code</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      <span>Official PDF receipt download upon booking</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      <span>Direct Front Desk WhatsApp communication</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SECURED PAYSTACK INTERFACE MODAL */}
        {isPaystackModalOpen && (
          <PaystackModal
            isOpen
            onClose={() => setIsPaystackModalOpen(false)}
            amount={totalAmount > 0 ? totalAmount : 60000}
            email={guestEmail || 'customer@emahlensuites.com'}
            roomName={selectedRoom?.name || 'Luxury Chamber'}
            bankName={hotelSettings.bankName}
            accountName={hotelSettings.accountName}
            accountNumber={hotelSettings.accountNumber}
            onSuccess={handlePaystackSuccess}
          />
        )}

        {/* FULLY BOOKED MODAL ALERT POPUP */}
        {showFullyBookedModal && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150">
            <div className="bg-[#04202B] border-2 border-[#D4AF37] rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-center shadow-2xl relative text-[#F5F1E6]">
              {/* Gold Crest Icon */}
              <div className="w-16 h-16 rounded-full bg-[#02131A] border-2 border-[#D4AF37] flex items-center justify-center mx-auto mb-4 text-[#D4AF37] shadow-lg shadow-[#D4AF37]/20">
                <Calendar className="w-8 h-8" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-[#F5F1E6] mb-3">
                Room Category Fully Booked
              </h3>

              <p className="text-base text-[#F5F1E6]/90 leading-relaxed font-light mb-8">
                Sorry, this category of room is fully booked on this date ({fullyBookedDate}). Kindly readjust the date or lookout for other room categories. Thank you.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowFullyBookedModal(false);
                    // Switch to another available room category
                    const otherRoom = availableRooms.find((r) => r.id !== roomId);
                    if (otherRoom) setRoomId(otherRoom.id);
                  }}
                  className="btn-gold-shine w-full sm:w-auto bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg shadow-[#D4AF37]/25 cursor-pointer transition-all"
                >
                  OTHER ROOM CATEGORIES
                </button>

                <button
                  type="button"
                  onClick={() => setShowFullyBookedModal(false)}
                  className="w-full sm:w-auto border border-[#50411E] hover:border-[#D4AF37] text-[#F5F1E6] hover:text-[#D4AF37] text-xs font-semibold uppercase tracking-wider px-5 py-3.5 rounded-xl cursor-pointer transition-all"
                >
                  Readjust Date
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
