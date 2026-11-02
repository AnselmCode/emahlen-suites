import { jsPDF } from 'jspdf';
import { siteConfig } from '../data/mockData.js';

export interface ReceiptData {
  confirmationCode: string;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  roomName: string;
  category: string;
  bedType?: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  totalAmount: number;
  paymentMethod: 'Bank Transfer' | 'Pay at Front Desk' | 'PayStack' | 'POS Card' | 'Cash';
  specialRequests?: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  issuedAt?: string;
}

export const generatePdfReceipt = (data: ReceiptData): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const margin = 14;
  const contentWidth = pageWidth - margin * 2; // 182mm

  // Colors
  const darkNavy = [2, 19, 26]; // #02131A
  const royalGold = [212, 175, 55]; // #D4AF37
  const charcoal = [30, 41, 59];
  const muted = [100, 116, 139];
  const lightBg = [248, 250, 252];
  const goldLightBg = [253, 250, 240];

  let y = 14;

  // Header Banner Background
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.roundedRect(margin, y, contentWidth, 38, 3, 3, 'F');

  // Gold accent line on top of banner
  doc.setFillColor(royalGold[0], royalGold[1], royalGold[2]);
  doc.rect(margin, y, contentWidth, 2, 'F');

  // Header text inside banner
  doc.setTextColor(245, 241, 230);
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.text('EMAHLEN SUITES', pageWidth / 2, y + 12, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(royalGold[0], royalGold[1], royalGold[2]);
  doc.text('ROYAL SPLENDOR & UNMATCHED HOSPITALITY • AWKA, ANAMBRA STATE', pageWidth / 2, y + 18, { align: 'center' });

  doc.setTextColor(200, 210, 220);
  doc.setFontSize(7.5);
  doc.text(
    'Off Kwata Junction, before Solution Fun City, Enugu-Onitsha Expressway, Awka, Anambra State, Nigeria',
    pageWidth / 2,
    y + 24,
    { align: 'center' }
  );
  doc.text(
    `Tel: ${siteConfig.phones.join('  |  ')}   •   Email: ${siteConfig.email}   •   Web: www.emahlensuites.com`,
    pageWidth / 2,
    y + 30,
    { align: 'center' }
  );

  y += 44;

  // Receipt Title Bar
  doc.setFillColor(goldLightBg[0], goldLightBg[1], goldLightBg[2]);
  doc.setDrawColor(royalGold[0], royalGold[1], royalGold[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, 18, 2, 2, 'FD');

  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text('OFFICIAL RESERVATION CONFIRMATION & GUEST RECEIPT', margin + 4, y + 8);

  // Reservation Reference & Issue Date
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(`REFERENCE: `, margin + 4, y + 14);

  doc.setFont('courier', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(170, 120, 20);
  doc.text(`${data.confirmationCode}`, margin + 28, y + 14);

  const issuedDateStr =
    data.issuedAt ||
    new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text(`Issued: ${issuedDateStr}`, pageWidth - margin - 4, y + 14, { align: 'right' });

  y += 24;

  // Two Column Grid: Guest Particulars & Stay Particulars
  const colWidth = (contentWidth - 6) / 2;

  // Column 1: Guest Details
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, colWidth, 42, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text('GUEST INFORMATION', margin + 4, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('Guest Name:', margin + 4, y + 15);
  doc.text('Phone Number:', margin + 4, y + 22);
  doc.text('Email Address:', margin + 4, y + 29);
  doc.text('Occupancy:', margin + 4, y + 36);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text(data.guestName || 'Valued Guest', margin + 28, y + 15);
  doc.text(data.guestPhone || 'On Record', margin + 28, y + 22);
  doc.text(data.guestEmail || 'Not Provided', margin + 28, y + 29);
  doc.text(`${data.guests} Guest(s)`, margin + 28, y + 36);

  // Column 2: Stay Particulars
  const col2X = margin + colWidth + 6;
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(col2X, y, colWidth, 42, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text('STAY & ITINERARY', col2X + 4, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('Check-In Date:', col2X + 4, y + 15);
  doc.text('Check-Out Date:', col2X + 4, y + 22);
  doc.text('Duration:', col2X + 4, y + 29);
  doc.text('Arrival Standard:', col2X + 4, y + 36);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text(`${data.checkIn} (From 2:00 PM)`, col2X + 32, y + 15);
  doc.text(`${data.checkOut} (Until 12:00 PM)`, col2X + 32, y + 22);
  doc.text(`${data.nights} Night(s)`, col2X + 32, y + 29);
  doc.text('Standard VIP Protocol', col2X + 32, y + 36);

  y += 48;

  // Table: Chamber Itemized Details
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.rect(margin, y, contentWidth, 7, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(245, 241, 230);
  doc.text('CHAMBER DESCRIPTION & CATEGORY', margin + 4, y + 5);
  doc.text('NIGHTLY RATE', margin + 110, y + 5);
  doc.text('NIGHTS', margin + 140, y + 5);
  doc.text('LINE TOTAL', pageWidth - margin - 4, y + 5, { align: 'right' });

  y += 7;

  // Table row
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.rect(margin, y, contentWidth, 14, 'FD');

  doc.setFont('times', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(data.roomName, margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text(`Category: ${data.category}  •  Bed: ${data.bedType || 'King Bed'}  •  24/7 Power & High-Speed Wi-Fi`, margin + 4, y + 11);

// Clean PDF currency formatter without unsupported Unicode glyphs
const formatPdfCurrency = (amount: number): string => {
  const num = typeof amount === 'number' && !isNaN(amount) ? amount : (Number(amount) || 0);
  return 'NGN ' + num.toLocaleString('en-US');
};

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text(formatPdfCurrency(data.pricePerNight), margin + 110, y + 8);
  doc.text(`${data.nights}`, margin + 145, y + 8);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(formatPdfCurrency(data.totalAmount), pageWidth - margin - 4, y + 8, { align: 'right' });

  y += 18;

  // Total Summary & Mode of Payment Box (Explicitly state Amount Paid / Amount to Pay)
  const isPaystack = data.paymentMethod === 'PayStack';
  const isBankTransfer = data.paymentMethod === 'Bank Transfer';
  const isFrontDesk = data.paymentMethod === 'Pay at Front Desk';

  doc.setFillColor(goldLightBg[0], goldLightBg[1], goldLightBg[2]);
  doc.setDrawColor(royalGold[0], royalGold[1], royalGold[2]);
  doc.roundedRect(margin, y, contentWidth, 44, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text('PAYMENT & FINANCIAL SETTLEMENT SUMMARY', margin + 4, y + 7);

  // Left side: Mode and Status
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('Payment Method:', margin + 4, y + 15);
  doc.text('Settlement Status:', margin + 4, y + 23);
  doc.text('Special Requests:', margin + 4, y + 31);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text(
    isPaystack
      ? 'PayStack (Instant Online Payment)'
      : isBankTransfer
      ? 'Direct Bank Transfer'
      : isFrontDesk
      ? 'Pay at Front Desk (Cash / POS Terminal)'
      : data.paymentMethod,
    margin + 36,
    y + 15
  );

  // Status with color code
  if (isPaystack) {
    doc.setTextColor(16, 120, 60); // green
    doc.text('PAID IN FULL (Payment Processed & Verified)', margin + 36, y + 23);
  } else if (isBankTransfer) {
    doc.setTextColor(180, 100, 10); // amber
    doc.text('PENDING TRANSFER VERIFICATION (Transfer Receipt Required)', margin + 36, y + 23);
  } else {
    doc.setTextColor(180, 100, 10);
    doc.text('PAYABLE UPON ARRIVAL AT RECEPTION DESK', margin + 36, y + 23);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  const reqText = doc.splitTextToSize(data.specialRequests || 'Standard VIP arrival arrangement', 90);
  doc.text(reqText, margin + 36, y + 31);

  // Right side: Exact Amount Paid vs Amount to Pay Upon Arrival
  const rightBoxX = margin + 110;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('Total Reservation Bill:', rightBoxX, y + 14);
  doc.text('Amount Paid:', rightBoxX, y + 22);

  if (isPaystack) {
    doc.text('Balance Due at Check-In:', rightBoxX, y + 30);
  } else if (isBankTransfer) {
    doc.text('Amount to Pay via Transfer:', rightBoxX, y + 30);
  } else {
    doc.text('AMOUNT TO BE PAID UPON ARRIVAL:', rightBoxX, y + 30);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text(formatPdfCurrency(data.totalAmount), pageWidth - margin - 4, y + 14, { align: 'right' });

  if (isPaystack) {
    doc.setTextColor(16, 120, 60);
    doc.text(formatPdfCurrency(data.totalAmount), pageWidth - margin - 4, y + 22, { align: 'right' });
    doc.setTextColor(16, 120, 60);
    doc.text('NGN 0.00 (Fully Settled)', pageWidth - margin - 4, y + 30, { align: 'right' });
  } else {
    doc.setTextColor(muted[0], muted[1], muted[2]);
    doc.text('NGN 0.00 (Pending Check-In)', pageWidth - margin - 4, y + 22, { align: 'right' });
    doc.setTextColor(180, 40, 20); // prominent reddish
    doc.setFontSize(10.5);
    doc.text(formatPdfCurrency(data.totalAmount), pageWidth - margin - 4, y + 30, { align: 'right' });
  }

  // Clear callout line for Amount to be paid upon arrival
  if (!isPaystack) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(180, 40, 20);
    const arrivalNote = isFrontDesk
      ? `PLEASE NOTE: The amount of ${formatPdfCurrency(data.totalAmount)} is to be paid upon arrival at the hotel reception.`
      : `PLEASE NOTE: Please transfer ${formatPdfCurrency(data.totalAmount)} to Access Bank account before arrival or present slip.`;
    doc.text(arrivalNote, margin + 4, y + 40);
  }

  y += 50;

  // Bank details section (Always displayed or highlighted for Bank Transfer)
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.setDrawColor(royalGold[0], royalGold[1], royalGold[2]);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text('OFFICIAL HOTEL BANK SETTLEMENT ACCOUNT (DIRECT TRANSFER)', margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('Bank Name:', margin + 4, y + 14);
  doc.text('Account Name:', margin + 55, y + 14);
  doc.text('Account Number:', margin + 115, y + 14);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(data.bankName, margin + 4, y + 19);
  doc.text(data.accountName, margin + 55, y + 19);

  doc.setFont('courier', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(170, 120, 20);
  doc.text(data.accountNumber, margin + 115, y + 19);

  y += 28;

  // Policies and Guest Privileges Box
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text('COMPLIMENTARY PRIVILEGES & HOTEL POLICIES:', margin + 2, y + 4);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text(
    '• 24/7 Uninterrupted Electricity & Whisper-Quiet Climate Control included.',
    margin + 2,
    y + 9
  );
  doc.text(
    '• Complimentary access to Outdoor Swimming Pool, Cabanas, and Fitness Gym.',
    margin + 2,
    y + 13
  );
  doc.text(
    '• Valid Government ID is required during registration at the reception desk.',
    margin + 2,
    y + 17
  );
  doc.text(
    '• Check-In commences at 2:00 PM; Check-Out is scheduled for 12:00 PM noon.',
    margin + 2,
    y + 21
  );

  y += 26;

  // Digital Verification Stamp / Footer
  doc.setDrawColor(royalGold[0], royalGold[1], royalGold[2]);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);

  doc.setFont('times', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('Thank you for selecting Emahlen Suites. We wish you a peaceful and regal stay in Awka.', pageWidth / 2, y + 5, {
    align: 'center',
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text(
    `Emahlen Suites • Verified Digital Slip • Ref: ${data.confirmationCode} • Concierge Helpdesk: ${siteConfig.phones[0]}`,
    pageWidth / 2,
    y + 9,
    { align: 'center' }
  );

  // Trigger download
  const safeFilename = `Emahlen-Suites-Receipt-${data.confirmationCode}.pdf`;
  doc.save(safeFilename);
};
