import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LogOut,
  LayoutDashboard,
  CalendarCheck,
  BedDouble,
  MessageSquare,
  Settings as SettingsIcon,
  Search,
  Plus,
  Trash2,
  Printer,
  Download,
  Phone,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  DollarSign,
  TrendingUp,
  X,
  FileText,
  ShieldCheck,
  PieChart,
  Images,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  logoutAdmin,
  getStoredReservations,
  updateReservationStatus,
  deleteReservation,
  saveReservation,
  getStoredRooms,
  updateRoomRate,
  getStoredInquiries,
  getStoredSettings,
  saveSettings,
  Reservation,
  ADMIN_DISPLAY_EMAIL,
  getRoomOccupancyStats,
  authenticateReservationById,
  checkCategoryAvailability,
  HOTEL_ROOM_INVENTORY,
  TOTAL_HOTEL_ROOMS,
} from '../services/adminStore.js';
import { formatNaira, gallery, services, siteConfig } from '../data/mockData.js';
import { RoomData } from '../components/RoomCard.js';
import { ServiceCard } from '../components/ServiceCard.js';
import { AdminFooter } from '../components/AdminFooter.js';
import { SafeImage } from '../components/SafeImage.js';
import { SEO } from '../components/SEO.js';
import { generatePdfReceipt } from '../utils/generatePdfReceipt.js';

export type AdminSection =
  | 'overview'
  | 'reservations'
  | 'rooms'
  | 'gallery'
  | 'services'
  | 'inquiries'
  | 'settings'
  | 'users';

interface AdminPageProps {
  section: AdminSection;
}

const STAFF_DIRECTORY = [
  {
    name: 'Hotel Administrator',
    role: 'Administrator',
    email: ADMIN_DISPLAY_EMAIL,
    status: 'Active',
  },
  {
    name: 'Front Desk',
    role: 'Bookings & Guest Services',
    email: siteConfig.email,
    status: 'Active',
  },
  {
    name: 'Housekeeping',
    role: 'Housekeeping Supervisor',
    email: 'housekeeping@emahlensuites.com',
    status: 'Active',
  },
];

export const AdminPage: React.FC<AdminPageProps> = ({ section }) => {
  const navigate = useNavigate();
  const activeTab = section;

  // Data states
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [rooms, setRooms] = useState<RoomData[]>([]);
  const [inquiries, setInquiries] = useState(() => getStoredInquiries());
  const [settings, setSettings] = useState(() => getStoredSettings());

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modals state
  const [selectedReceiptReservation, setSelectedReceiptReservation] = useState<Reservation | null>(null);
  const [isAddReservationOpen, setIsAddReservationOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // New Reservation Form State
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestPhone, setNewGuestPhone] = useState('');
  const [newGuestEmail, setNewGuestEmail] = useState('');
  const [newRoomId, setNewRoomId] = useState('apartment');
  const [newCheckIn, setNewCheckIn] = useState('');
  const [newCheckOut, setNewCheckOut] = useState('');
  const [newGuests, setNewGuests] = useState(2);
  const [newSpecialRequests, setNewSpecialRequests] = useState('');
  const [newPaymentMethod, setNewPaymentMethod] = useState<'Bank Transfer' | 'Pay at Front Desk' | 'PayStack' | 'POS Card' | 'Cash'>('Bank Transfer');

  // Reservation ID authentication state
  const [authSearchId, setAuthSearchId] = useState('');
  const [authResult, setAuthResult] = useState<{
    success: boolean;
    message: string;
    reservation?: Reservation;
  } | null>(null);

  // Occupancy stats (automated math for total 75 rooms)
  const [occupancyStats, setOccupancyStats] = useState(() => getRoomOccupancyStats());

  // Load dashboard data and wire instant live sync
  useEffect(() => {
    loadData();

    // Instant live sync across browser tabs and website updates
    const handleSync = () => {
      loadData();
    };
    window.addEventListener('emahlen_reservations_updated', handleSync);
    window.addEventListener('emahlen_rooms_updated', handleSync);
    window.addEventListener('emahlen_settings_updated', handleSync);
    window.addEventListener('emahlen_inquiries_updated', handleSync);

    return () => {
      window.removeEventListener('emahlen_reservations_updated', handleSync);
      window.removeEventListener('emahlen_rooms_updated', handleSync);
      window.removeEventListener('emahlen_settings_updated', handleSync);
      window.removeEventListener('emahlen_inquiries_updated', handleSync);
    };
  }, []);

  const loadData = () => {
    setReservations(getStoredReservations());
    setRooms(getStoredRooms());
    setInquiries(getStoredInquiries());
    setSettings(getStoredSettings());
    setOccupancyStats(getRoomOccupancyStats());
  };

  const showToast = (msg: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleAuthenticateReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const result = authenticateReservationById(authSearchId);
    setAuthResult(result);
    if (result.success) {
      loadData();
      showToast(result.message);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  const handleStatusChange = (code: string, newStatus: Reservation['status']) => {
    const updated = updateReservationStatus(code, newStatus);
    setReservations(updated);
    showToast(`Reservation #${code} status updated to "${newStatus}"`);
  };

  const handleDeleteReservation = (code: string) => {
    if (window.confirm(`Are you sure you want to delete reservation ${code}?`)) {
      const updated = deleteReservation(code);
      setReservations(updated);
      showToast(`Reservation ${code} deleted.`);
    }
  };

  const handlePriceUpdate = (roomId: string, newRate: number) => {
    if (newRate <= 0 || isNaN(newRate)) return;
    const updated = updateRoomRate(roomId, newRate);
    setRooms(updated);
    showToast(`Room rate updated successfully to ${formatNaira(newRate)}`);
  };

  const handleCreateNewReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const currentRoom = rooms.find((r) => r.id === newRoomId) || rooms[0];

    if (!currentRoom) {
      showToast('No rooms are configured yet. Add a room before creating a booking.');
      return;
    }

    if (!newCheckIn || !newCheckOut) {
      showToast('Please select both check-in and check-out dates.');
      return;
    }

    if (new Date(newCheckOut) <= new Date(newCheckIn)) {
      showToast('Check-out date must be after the check-in date.');
      return;
    }

    const availability = checkCategoryAvailability(currentRoom.id, newCheckIn, newCheckOut);
    if (!availability.available) {
      showToast(
        `${currentRoom.name} is fully booked on ${availability.fullyBookedDate}. Choose another room or different dates.`
      );
      return;
    }

    const nights = Math.max(
      1,
      Math.round((new Date(newCheckOut).getTime() - new Date(newCheckIn).getTime()) / (1000 * 3600 * 24))
    );

    const total = currentRoom.pricePerNight * nights;
    const code = `ES-AWK-${Math.floor(100000 + Math.random() * 900000)}`;

    const newRes: Reservation = {
      code,
      guestName: newGuestName.trim() || 'Front Desk Guest',
      guestPhone: newGuestPhone.trim() || 'On File',
      guestEmail: newGuestEmail.trim(),
      roomId: currentRoom.id,
      roomName: currentRoom.name,
      category: currentRoom.category,
      checkIn: newCheckIn,
      checkOut: newCheckOut,
      nights,
      guests: newGuests,
      totalAmount: total,
      status: 'Confirmed',
      paymentMethod: newPaymentMethod,
      specialRequests: newSpecialRequests.trim() || 'Walk-in booking entered by Front Desk Admin',
      createdAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    };

    saveReservation(newRes);
    setReservations(getStoredReservations());
    setIsAddReservationOpen(false);

    // Reset inputs
    setNewGuestName('');
    setNewGuestPhone('');
    setNewGuestEmail('');
    setNewSpecialRequests('');

    showToast(`Walk-in reservation ${code} created for ${newRes.guestName}!`);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveSettings(settings);
    showToast('Hotel operational settings saved successfully.');
  };

  // Calculations for overview KPIs
  const totalRevenue = reservations
    .filter((r) => r.status !== 'Cancelled')
    .reduce((acc, curr) => acc + curr.totalAmount, 0);

  const activeReservationsCount = reservations.filter((r) => r.status === 'Confirmed' || r.status === 'Checked In').length;
  const unreadInquiriesCount = inquiries.filter((inq) => !inq.read).length;

  // Filtered reservations
  const filteredReservations = reservations.filter((res) => {
    const matchesSearch =
      res.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.guestPhone.includes(searchQuery) ||
      res.roomName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || res.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  // Escapes guest-supplied values before injecting them into the print window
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

  // Print helper
  const handlePrintReceipt = (res: Reservation) => {
    const printWindow = window.open('', '_blank', 'width=800,height=900');
    if (!printWindow) return;

    const receiptHtml = `<!DOCTYPE html>
<html>
<head>
  <title>Receipt - ${escapeHtml(res.code)} - Emahlen Suites</title>
  <style>
    body { font-family: sans-serif; padding: 24px; color: #111; }
    .box { max-width: 650px; margin: 0 auto; border: 2px solid #D4AF37; padding: 24px; border-radius: 8px; }
    .title { font-size: 22px; font-weight: bold; color: #04202B; text-align: center; margin-bottom: 4px; }
    .sub { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #b8860b; text-align: center; margin-bottom: 20px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; font-size: 12px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 12px; }
    th { background: #04202B; color: #fff; text-align: left; padding: 8px; }
    td { padding: 8px; border-bottom: 1px solid #ddd; }
    .total { font-size: 16px; font-weight: bold; color: #b8860b; text-align: right; }
    .note { font-size: 11px; color: #666; margin-top: 15px; border-top: 1px dashed #ccc; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="box">
    <div class="title">EMAHLEN SUITES</div>
    <div class="sub">Awka · Anambra State · Official Guest Folio</div>
    <div class="grid">
      <div><strong>Confirmation Code:</strong> ${escapeHtml(res.code)}</div>
      <div><strong>Date Issued:</strong> ${escapeHtml(res.createdAt)}</div>
      <div><strong>Guest Name:</strong> ${escapeHtml(res.guestName)}</div>
      <div><strong>Guest Phone:</strong> ${escapeHtml(res.guestPhone)}</div>
      <div><strong>Status:</strong> ${escapeHtml(res.status)}</div>
      <div><strong>Payment Method:</strong> ${escapeHtml(res.paymentMethod)}</div>
    </div>
    <table>
      <thead>
        <tr><th>Description</th><th>Dates</th><th style="text-align:right;">Amount</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>${escapeHtml(res.roomName)}</strong> (${escapeHtml(res.category)})</td>
          <td>${escapeHtml(res.checkIn)} → ${escapeHtml(res.checkOut)} (${escapeHtml(res.nights)} nights)</td>
          <td style="text-align:right;">${formatNaira(res.totalAmount)}</td>
        </tr>
      </tbody>
    </table>
    <div class="total">Total: ${formatNaira(res.totalAmount)}</div>
    <div class="note">
      Emahlen Suites, Awka. Near Kwata Junction Flyover & Solution Fun City.<br />
      Telephone: ${escapeHtml(settings.phones.join(' / '))}
    </div>
  </div>
</body>
</html>`;

    printWindow.document.open();
    printWindow.document.write(receiptHtml);
    printWindow.document.close();
    window.setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 300);
  };

  const navItems: Array<{
    key: AdminSection;
    to: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { key: 'overview', to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    {
      key: 'reservations',
      to: '/admin/bookings',
      label: `Bookings (${reservations.length})`,
      icon: CalendarCheck,
    },
    { key: 'rooms', to: '/admin/rooms', label: 'Rooms', icon: BedDouble },
    { key: 'gallery', to: '/admin/gallery', label: 'Gallery', icon: Images },
    { key: 'services', to: '/admin/services', label: 'Services', icon: Sparkles },
    {
      key: 'inquiries',
      to: '/admin/inquiries',
      label: `Messages (${inquiries.length})`,
      icon: MessageSquare,
    },
    { key: 'settings', to: '/admin/settings', label: 'Settings', icon: SettingsIcon },
    { key: 'users', to: '/admin/users', label: 'Users', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#02131A] text-[#F5F1E6] flex flex-col">
      <SEO title="Staff Control Console" description="Emahlen Suites staff control console." noindex />
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#D4AF37] text-[#02131A] px-4 py-3 rounded-xl shadow-2xl font-semibold text-xs sm:text-sm flex items-center gap-2 animate-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-4 h-4 text-[#02131A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Top Navigation Bar */}
      <header className="bg-[#04202B] border-b border-[#50411E] sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full border-2 border-[#D4AF37] bg-black overflow-hidden shrink-0">
              <SafeImage
                src={siteConfig.logoUrl}
                alt="Emahlen Suites Crest"
                width="48"
                height="48"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-serif font-bold text-sm sm:text-lg text-[#F5F1E6] leading-none truncate">
                  Emahlen Suites
                </span>
                <span className="hidden sm:inline-flex bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full shrink-0">
                  Admin Panel
                </span>
              </div>
              <span className="hidden sm:block text-[11px] text-[#F5F1E6]/60 mt-1 truncate">
                Awka, Anambra State · Staff Operations Console
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden lg:flex flex-col text-right">
              <span className="text-xs text-[#D4AF37] font-semibold">{ADMIN_DISPLAY_EMAIL}</span>
              <span className="text-[10px] text-emerald-400 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Sync Active
              </span>
            </div>

            <Link
              to="/"
              className="min-h-11 text-xs bg-[#02131A] hover:bg-[#07202B] border border-[#50411E] text-[#F5F1E6] hover:text-[#D4AF37] p-2.5 sm:px-3 sm:py-2 rounded-lg transition-colors flex items-center gap-1.5"
              target="_blank"
              rel="noopener noreferrer"
              title="Open public website in new tab"
              aria-label="Open public website in a new tab"
            >
              <ExternalLink className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#D4AF37]" />
              <span className="hidden sm:inline">View Live Site</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="min-h-11 text-xs bg-red-950/60 hover:bg-red-900/70 border border-red-800 text-red-200 p-2.5 sm:px-3 sm:py-2 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Sign Out"
              aria-label="Sign out of admin panel"
            >
              <LogOut className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-red-300" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Admin Section Links */}
        <div className="lg:hidden max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center gap-1.5 sm:gap-2 overflow-x-auto border-t border-[#50411E]/40 text-xs sm:text-sm">
          {navItems.map(({ key, to, label, icon: Icon }) => (
            <Link
              key={key}
              to={to}
              aria-current={activeTab === key ? 'page' : undefined}
              className={`shrink-0 py-3.5 px-3 sm:px-3.5 font-medium border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
                activeTab === key
                  ? 'border-[#D4AF37] text-[#D4AF37] font-semibold bg-[#02131A]/40'
                  : 'border-transparent text-[#F5F1E6]/70 hover:text-[#F5F1E6]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </header>

      {/* Main Admin Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex flex-col lg:flex-row gap-8">
        <aside className="hidden lg:block w-56 shrink-0">
          <nav
            className="sticky top-28 bg-[#04202B] border border-[#50411E] rounded-xl p-3 shadow-lg space-y-1"
            aria-label="Admin sections"
          >
            <span className="block px-3 pb-2 pt-1 text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]/80 font-bold">
              Operations
            </span>
            {navItems.map(({ key, to, label, icon: Icon }) => (
              <Link
                key={key}
                to={to}
                aria-current={activeTab === key ? 'page' : undefined}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === key
                    ? 'bg-[#D4AF37] text-[#02131A] font-bold shadow-md'
                    : 'text-[#F5F1E6]/75 hover:text-[#D4AF37] hover:bg-[#02131A]/60'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="leading-snug">{label}</span>
              </Link>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1">
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-150">
            {/* Top Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider text-[#F5F1E6]/70 font-medium">Total Bookings</span>
                  <CalendarCheck className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="font-serif text-3xl font-bold text-[#F5F1E6]">{reservations.length}</div>
                <span className="text-[11px] text-[#D4AF37] mt-1 block">Recorded across system</span>
              </div>

              <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider text-[#F5F1E6]/70 font-medium">Gross Bookings</span>
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-emerald-400">
                  {formatNaira(totalRevenue)}
                </div>
                <span className="text-[11px] text-[#F5F1E6]/60 mt-1 block">Active reservation value</span>
              </div>

              <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider text-[#F5F1E6]/70 font-medium">Confirmed / In House</span>
                  <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="font-serif text-3xl font-bold text-[#F5F1E6]">{activeReservationsCount}</div>
                <span className="text-[11px] text-[#D4AF37] mt-1 block">Occupied & Guaranteed</span>
              </div>

              <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider text-[#F5F1E6]/70 font-medium">Unread Web Inquiries</span>
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div className="font-serif text-3xl font-bold text-amber-400">{unreadInquiriesCount}</div>
                <span className="text-[11px] text-[#F5F1E6]/60 mt-1 block">Awaiting front desk reply</span>
              </div>
            </div>

            {/* Quick Actions Band */}
            <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#F5F1E6]">Front Desk Operations</h2>
                <p className="text-xs text-[#F5F1E6]/70">Directly record guest walk-in or edit room configurations</p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setIsAddReservationOpen(true)}
                  className="btn-gold-shine min-h-11 bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-md w-full sm:w-auto"
                >
                  <Plus className="w-4 h-4 text-[#02131A]" />
                  <span>New Walk-In Booking</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/admin/rooms')}
                  className="min-h-11 bg-[#02131A] hover:bg-[#07202B] border border-[#50411E] text-[#D4AF37] font-medium text-xs sm:text-sm px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
                >
                  <BedDouble className="w-4 h-4" />
                  <span>Manage Room Rates</span>
                </button>
              </div>
            </div>

            {/* Authenticate & Confirm Reservation by ID */}
            <div className="bg-[#04202B] border-2 border-[#D4AF37]/60 rounded-xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4AF37] font-bold">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                    <span>Reservation Verification & Authentication Console</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#F5F1E6] mt-0.5">
                    Confirm / Authenticate Booking by Reservation ID
                  </h3>
                  <p className="text-xs text-[#F5F1E6]/70 mt-0.5">
                    Enter the guest's confirmation code (e.g., ES-AWK-892104) to look up and authenticate their booking.
                  </p>
                </div>
              </div>

              <form onSubmit={handleAuthenticateReservation} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={authSearchId}
                    onChange={(e) => setAuthSearchId(e.target.value)}
                    placeholder="Enter Reservation ID (e.g., ES-AWK-892104)"
                    className="w-full bg-[#02131A] border border-[#50411E] rounded-lg pl-10 pr-4 py-2.5 text-sm text-[#F5F1E6] font-mono uppercase tracking-wider focus:border-[#D4AF37] focus:outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn-gold-shine min-h-11 bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all whitespace-nowrap"
                >
                  <ShieldCheck className="w-4 h-4 text-[#02131A]" />
                  <span>Authenticate Reservation</span>
                </button>
              </form>

              {/* Authentication Result Display */}
              {authResult && (
                <div
                  className={`mt-4 p-4 rounded-xl border text-xs sm:text-sm animate-in fade-in duration-200 ${
                    authResult.success
                      ? 'bg-[#02131A] border-emerald-500/60 text-[#F5F1E6]'
                      : 'bg-red-950/40 border-red-500/60 text-red-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {authResult.success ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                      )}
                      <span className="font-semibold">{authResult.message}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAuthResult(null)}
                      className="text-xs text-[#F5F1E6]/60 hover:text-[#D4AF37] px-2 py-2 min-h-11"
                    >
                      Dismiss
                    </button>
                  </div>

                  {authResult.success && authResult.reservation && (
                    <div className="mt-3 pt-3 border-t border-[#50411E]/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div>
                        <span className="text-[11px] text-[#D4AF37] uppercase block">Guest</span>
                        <strong className="text-white text-sm">{authResult.reservation.guestName}</strong>
                        <div className="text-[11px] text-[#F5F1E6]/70">{authResult.reservation.guestPhone}</div>
                      </div>
                      <div>
                        <span className="text-[11px] text-[#D4AF37] uppercase block">Chamber</span>
                        <strong className="text-white text-sm">{authResult.reservation.roomName}</strong>
                        <div className="text-[11px] text-[#F5F1E6]/70">{authResult.reservation.category}</div>
                      </div>
                      <div>
                        <span className="text-[11px] text-[#D4AF37] uppercase block">Stay Dates</span>
                        <strong className="text-white text-sm">
                          {authResult.reservation.checkIn} → {authResult.reservation.checkOut}
                        </strong>
                        <div className="text-[11px] text-[#F5F1E6]/70">{authResult.reservation.nights} nights</div>
                      </div>
                      <div className="flex flex-col justify-between">
                        <div>
                          <span className="text-[11px] text-[#D4AF37] uppercase block">Status & Amount</span>
                          <span className="font-bold text-emerald-400 mr-2">{authResult.reservation.status}</span>
                          <span className="text-[#D4AF37] font-semibold">{formatNaira(authResult.reservation.totalAmount)}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          {authResult.reservation.status !== 'Checked In' && (
                            <button
                              type="button"
                              onClick={() => handleStatusChange(authResult.reservation!.code, 'Checked In')}
                              className="bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-[11px] px-2.5 py-1 rounded-md cursor-pointer"
                            >
                              Check In Guest
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handlePrintReceipt(authResult.reservation!)}
                            className="bg-[#04202B] border border-[#D4AF37] text-[#D4AF37] font-semibold text-[11px] px-2.5 py-1 rounded-md flex items-center gap-1 cursor-pointer"
                          >
                            <Printer className="w-3 h-3" />
                            <span>Receipt</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* HOTEL ROOM INVENTORY & OCCUPANCY CHART (TOTAL: 75 ROOMS) */}
            <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-5 sm:p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#50411E]">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4AF37] font-bold">
                    <PieChart className="w-4 h-4 text-[#D4AF37]" />
                    <span>Live Hotel Capacity & Inventory Math (Total: 75 Rooms)</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-2xl font-bold text-[#F5F1E6] mt-0.5">
                    Room Occupancy Breakdown (Vacant, Reserved, Occupied)
                  </h3>
                  <p className="text-xs text-[#F5F1E6]/70 mt-0.5">
                    Calculated automatically from live reservations. (Visible only on the Admin Page).
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto bg-[#02131A] px-3.5 py-1.5 rounded-lg border border-[#50411E]">
                  <span className="text-xs text-[#F5F1E6]/70">Occupancy:</span>
                  <span className="font-bold text-[#D4AF37] text-sm">{occupancyStats.occupancyRatePercent}%</span>
                </div>
              </div>

              {/* 3 Metric Cards for Vacant, Reserved, Occupied */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                <div className="bg-[#02131A] border-2 border-emerald-500/50 rounded-xl p-4 text-center shadow-md">
                  <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold block mb-1">
                    Vacant Rooms
                  </span>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-emerald-400">
                    {occupancyStats.totalVacant}
                  </div>
                  <span className="text-[11px] text-[#F5F1E6]/60 mt-1 block">
                    Available for immediate walk-in or web booking
                  </span>
                </div>

                <div className="bg-[#02131A] border-2 border-amber-500/50 rounded-xl p-4 text-center shadow-md">
                  <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold block mb-1">
                    Reserved Rooms
                  </span>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-amber-400">
                    {occupancyStats.totalReserved}
                  </div>
                  <span className="text-[11px] text-[#F5F1E6]/60 mt-1 block">
                    Confirmed / Pending reservations
                  </span>
                </div>

                <div className="bg-[#02131A] border-2 border-blue-500/50 rounded-xl p-4 text-center shadow-md">
                  <span className="text-xs uppercase tracking-wider text-blue-400 font-semibold block mb-1">
                    Occupied Rooms
                  </span>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-blue-400">
                    {occupancyStats.totalOccupied}
                  </div>
                  <span className="text-[11px] text-[#F5F1E6]/60 mt-1 block">
                    Checked In / Guests currently in house
                  </span>
                </div>
              </div>

              {/* Visual Multi-Segment Distribution Chart Bar */}
              <div className="space-y-2 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#F5F1E6]/80 font-medium">
                  <span>Capacity Distribution ({TOTAL_HOTEL_ROOMS} Rooms Total)</span>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      Vacant ({occupancyStats.totalVacant})
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      Reserved ({occupancyStats.totalReserved})
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                      Occupied ({occupancyStats.totalOccupied})
                    </span>
                  </div>
                </div>

                <div className="h-6 w-full rounded-full bg-[#02131A] border border-[#50411E] overflow-hidden flex shadow-inner">
                  <div
                    style={{ width: `${(occupancyStats.totalVacant / TOTAL_HOTEL_ROOMS) * 100}%` }}
                    className="bg-emerald-500 h-full transition-all duration-500 relative group flex items-center justify-center text-[10px] text-black font-bold"
                    title={`Vacant: ${occupancyStats.totalVacant}`}
                  >
                    {occupancyStats.totalVacant > 5 && occupancyStats.totalVacant}
                  </div>
                  <div
                    style={{ width: `${(occupancyStats.totalReserved / TOTAL_HOTEL_ROOMS) * 100}%` }}
                    className="bg-amber-500 h-full transition-all duration-500 relative group flex items-center justify-center text-[10px] text-black font-bold"
                    title={`Reserved: ${occupancyStats.totalReserved}`}
                  >
                    {occupancyStats.totalReserved > 3 && occupancyStats.totalReserved}
                  </div>
                  <div
                    style={{ width: `${(occupancyStats.totalOccupied / TOTAL_HOTEL_ROOMS) * 100}%` }}
                    className="bg-blue-500 h-full transition-all duration-500 relative group flex items-center justify-center text-[10px] text-white font-bold"
                    title={`Occupied: ${occupancyStats.totalOccupied}`}
                  >
                    {occupancyStats.totalOccupied > 3 && occupancyStats.totalOccupied}
                  </div>
                </div>
              </div>

              {/* Definite Category Inventory Math Table */}
              <div className="overflow-x-auto rounded-xl border border-[#50411E]/80 bg-[#02131A]">
                <table className="w-full min-w-[720px] text-left text-xs sm:text-sm">
                  <thead className="bg-[#04202B] text-[#D4AF37] text-[11px] uppercase tracking-wider border-b border-[#50411E]">
                    <tr>
                      <th className="py-3 px-4">Room Category</th>
                      <th className="py-3 px-4 text-center">Total Inventory</th>
                      <th className="py-3 px-4 text-center text-blue-400">Occupied</th>
                      <th className="py-3 px-4 text-center text-amber-400">Reserved</th>
                      <th className="py-3 px-4 text-center text-emerald-400 font-bold">Vacant</th>
                      <th className="py-3 px-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#50411E]/40 text-[#F5F1E6]/90">
                    {occupancyStats.categories.map((cat) => (
                      <tr key={cat.id} className="hover:bg-[#04202B]/40 transition-colors">
                        <td className="py-3 px-4">
                          <span className="font-semibold block text-[#F5F1E6]">{cat.name}</span>
                          <span className="text-[10px] text-[#D4AF37] uppercase">{cat.category}</span>
                        </td>
                        <td className="py-3 px-4 text-center font-bold text-white">
                          {cat.totalRooms} rooms
                        </td>
                        <td className="py-3 px-4 text-center text-blue-400 font-medium">
                          {cat.occupied}
                        </td>
                        <td className="py-3 px-4 text-center text-amber-400 font-medium">
                          {cat.reserved}
                        </td>
                        <td className="py-3 px-4 text-center text-emerald-400 font-bold text-base">
                          {cat.vacant}
                        </td>
                        <td className="py-3 px-4 text-right">
                          {cat.vacant === 0 ? (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-950 text-red-300 border border-red-700">
                              Fully Booked
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-700">
                              {cat.vacant} Available
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {/* Total Row */}
                    <tr className="bg-[#04202B] font-bold text-[#F5F1E6] border-t-2 border-[#50411E]">
                      <td className="py-3.5 px-4 text-[#D4AF37] uppercase text-xs">Total Across Hotel</td>
                      <td className="py-3.5 px-4 text-center text-base text-white">{TOTAL_HOTEL_ROOMS} rooms</td>
                      <td className="py-3.5 px-4 text-center text-blue-400">{occupancyStats.totalOccupied}</td>
                      <td className="py-3.5 px-4 text-center text-amber-400">{occupancyStats.totalReserved}</td>
                      <td className="py-3.5 px-4 text-center text-emerald-400 text-lg">{occupancyStats.totalVacant}</td>
                      <td className="py-3.5 px-4 text-right text-xs text-[#D4AF37]">
                        {occupancyStats.occupancyRatePercent}% Occupied
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Bookings Preview */}
            <div className="bg-[#04202B] border border-[#50411E] rounded-xl overflow-hidden shadow-lg">
              <div className="p-4 sm:p-5 border-b border-[#50411E] flex items-center justify-between">
                <h3 className="font-serif text-base sm:text-lg font-medium text-[#F5F1E6]">
                  Recent Guest Reservations
                </h3>
                <button
                  type="button"
                  onClick={() => navigate('/admin/bookings')}
                  className="min-h-11 px-2 text-xs text-[#D4AF37] hover:underline"
                >
                  View All ({reservations.length}) →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                  <thead className="bg-[#02131A] text-[#D4AF37] text-[11px] uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Ref Code</th>
                      <th className="py-3 px-4">Guest</th>
                      <th className="py-3 px-4">Room</th>
                      <th className="py-3 px-4">Dates</th>
                      <th className="py-3 px-4">Total</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#50411E]/40 text-[#F5F1E6]/90">
                    {reservations.slice(0, 5).map((res) => (
                      <tr key={res.code} className="hover:bg-[#02131A]/40 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-[#D4AF37]">{res.code}</td>
                        <td className="py-3 px-4">
                          <span className="font-medium block">{res.guestName}</span>
                          <span className="text-[11px] text-[#F5F1E6]/60">{res.guestPhone}</span>
                        </td>
                        <td className="py-3 px-4">{res.roomName}</td>
                        <td className="py-3 px-4 text-xs">
                          {res.checkIn} → {res.checkOut} ({res.nights}n)
                        </td>
                        <td className="py-3 px-4 font-semibold text-[#D4AF37]">{formatNaira(res.totalAmount)}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                              res.status === 'Checked In'
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-600'
                                : res.status === 'Confirmed'
                                ? 'bg-blue-950 text-blue-300 border border-blue-600'
                                : res.status === 'Pending'
                                ? 'bg-amber-950 text-amber-300 border border-amber-600'
                                : 'bg-zinc-800 text-zinc-300'
                            }`}
                          >
                            {res.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RESERVATIONS */}
        {activeTab === 'reservations' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            {/* Header with Search and New Booking */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F5F1E6]">Reservations Ledger</h2>
                <p className="text-xs text-[#F5F1E6]/70">Track, update statuses, print folios, or add walk-in bookings</p>
              </div>

              <button
                type="button"
                onClick={() => setIsAddReservationOpen(true)}
                className="btn-gold-shine min-h-11 bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Plus className="w-4 h-4 text-[#02131A]" />
                <span>Add Walk-In / Phone Reservation</span>
              </button>
            </div>

            {/* Filter and Search Bar */}
            <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-md">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-[#D4AF37] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search guest, code, room..."
                  className="w-full bg-[#02131A] border border-[#50411E] rounded-lg pl-9 pr-4 py-2 text-xs sm:text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
                {['all', 'confirmed', 'pending', 'checked in', 'checked out', 'cancelled'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`min-h-11 px-3 py-2.5 rounded-lg text-xs capitalize whitespace-nowrap transition-colors cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#D4AF37] text-[#02131A] font-bold shadow-sm'
                        : 'bg-[#02131A] text-[#F5F1E6]/70 hover:text-[#D4AF37] border border-[#50411E]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Reservations Table */}
            <div className="bg-[#04202B] border border-[#50411E] rounded-xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[980px] text-left text-xs sm:text-sm">
                  <thead className="bg-[#02131A] text-[#D4AF37] text-[11px] uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Code</th>
                      <th className="py-3 px-4">Guest Information</th>
                      <th className="py-3 px-4">Room & Duration</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Status & Update</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#50411E]/40 text-[#F5F1E6]/90">
                    {filteredReservations.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-sm text-[#F5F1E6]/50">
                          No reservations match your search or filter.
                        </td>
                      </tr>
                    ) : (
                      filteredReservations.map((res) => (
                        <tr key={res.code} className="hover:bg-[#02131A]/40 transition-colors">
                          <td className="py-3.5 px-4 font-mono font-bold text-[#D4AF37] whitespace-nowrap">
                            {res.code}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-semibold block text-[#F5F1E6]">{res.guestName}</span>
                            <span className="text-[11px] text-[#F5F1E6]/70 block">{res.guestPhone}</span>
                            {res.guestEmail && (
                              <span className="text-[10px] text-[#F5F1E6]/50 block">{res.guestEmail}</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-medium text-[#F5F1E6] block">{res.roomName}</span>
                            <span className="text-xs text-[#D4AF37] block">
                              {res.checkIn} → {res.checkOut} ({res.nights}n · {res.guests}g)
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-[#D4AF37] whitespace-nowrap">
                            {formatNaira(res.totalAmount)}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={res.status}
                              onChange={(e) => handleStatusChange(res.code, e.target.value as Reservation['status'])}
                              className="bg-[#02131A] border border-[#50411E] text-xs text-[#F5F1E6] rounded-lg px-2.5 py-1.5 focus:border-[#D4AF37] focus:outline-none"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Checked In">Checked In</option>
                              <option value="Checked Out">Checked Out</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => handlePrintReceipt(res)}
                                className="min-w-11 min-h-11 flex items-center justify-center rounded-lg bg-[#02131A] hover:bg-[#07202B] text-[#D4AF37] border border-[#50411E] transition-colors cursor-pointer"
                                title="Print Guest Receipt Folio"
                              >
                                <Printer className="w-3.5 h-3.5" />
                              </button>

                              <button
                                type="button"
                                onClick={() => setSelectedReceiptReservation(res)}
                                className="min-w-11 min-h-11 flex items-center justify-center rounded-lg bg-[#02131A] hover:bg-[#07202B] text-[#F5F1E6] border border-[#50411E] transition-colors cursor-pointer"
                                title="View Details Modal"
                              >
                                <FileText className="w-3.5 h-3.5" />
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteReservation(res.code)}
                                className="min-w-11 min-h-11 flex items-center justify-center rounded-lg bg-red-950/50 hover:bg-red-900 text-red-300 border border-red-800 transition-colors cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ROOM INVENTORY & RATES */}
        {activeTab === 'rooms' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#04202B] p-4 sm:p-5 rounded-xl border border-[#50411E]">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4AF37] font-bold">
                  <BedDouble className="w-4 h-4 text-[#D4AF37]" />
                  <span>Total Hotel Rooms: {TOTAL_HOTEL_ROOMS} Rooms</span>
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F5F1E6] mt-0.5">
                  Room Inventory & Pricing Control
                </h2>
                <p className="text-xs text-[#F5F1E6]/70 mt-1">
                  Definite Allocations: Apartment (4) · Double Suite (8) · Mini Suite (8) · Deluxe Room (8) · Premium Room (12) · Standard Room (35).
                </p>
              </div>

              <div className="bg-[#02131A] px-3.5 py-2 rounded-lg border border-[#50411E] text-xs">
                <span className="text-[#F5F1E6]/70">Total Hotel Capacity:</span>{' '}
                <strong className="text-[#D4AF37] font-bold text-sm">75 Chambers</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-[#04202B] border-2 border-[#50411E] hover:border-[#D4AF37]/60 rounded-xl overflow-hidden shadow-xl transition-all"
                >
                  <div className="h-40 relative bg-black">
                    <SafeImage
                      src={room.images?.[0]}
                      alt={room.name}
                      width="600"
                      height="400"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 right-3 bg-[#02131A]/90 border border-[#D4AF37] text-[#D4AF37] text-[10px] uppercase font-bold px-2 py-0.5 rounded-md">
                      {room.category}
                    </span>
                    {/* Definite Inventory Badge (Admin Only) */}
                    <span className="absolute bottom-3 left-3 bg-[#02131A]/95 border border-emerald-500/70 text-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-md">
                      Definite Allocation: {HOTEL_ROOM_INVENTORY[room.id]?.totalRooms || 0} Rooms
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#F5F1E6]">{room.name}</h3>
                      <p className="text-xs text-[#F5F1E6]/70 mt-1 line-clamp-2">{room.shortDescription}</p>
                    </div>

                    <div className="text-xs text-[#F5F1E6]/80 space-y-1">
                      <div>Capacity: <strong>{room.capacity} Guests</strong></div>
                      <div>Bed: <strong>{room.bedType || 'King Bed'}</strong></div>
                      <div>Hotel Inventory: <strong className="text-emerald-400 font-bold">{HOTEL_ROOM_INVENTORY[room.id]?.totalRooms || 0} Rooms</strong></div>
                    </div>

                    {/* Live Price Editor */}
                    <div className="pt-2 border-t border-[#50411E]/70">
                      <label className="block text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold mb-1">
                        Nightly Rate (NGN)
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="text-[#D4AF37] font-serif font-bold text-base">₦</span>
                        <input
                          key={`price-input-${room.id}-${room.pricePerNight}`}
                          type="number"
                          defaultValue={room.pricePerNight}
                          step={1000}
                          id={`price-input-${room.id}`}
                          className="bg-[#02131A] border border-[#50411E] rounded-lg px-3 py-1.5 text-sm text-[#F5F1E6] font-semibold focus:border-[#D4AF37] focus:outline-none w-full"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const inputEl = document.getElementById(`price-input-${room.id}`) as HTMLInputElement;
                            if (inputEl) {
                              handlePriceUpdate(room.id, Number(inputEl.value));
                            }
                          }}
                          className="btn-gold-shine min-h-11 bg-[#D4AF37] hover:bg-[#C59B27] text-[#02131A] font-bold text-xs px-3 py-2 rounded-lg cursor-pointer whitespace-nowrap shadow-sm"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY */}
        {activeTab === 'gallery' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F5F1E6]">Gallery Management</h2>
                <p className="text-xs text-[#F5F1E6]/70">
                  Review the images currently published on the public gallery page.
                </p>
              </div>
              <Link
                to="/gallery"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-2 bg-[#02131A] hover:bg-[#07202B] border border-[#50411E] text-[#D4AF37] text-xs font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Public Gallery</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#04202B] border border-[#50411E] rounded-xl overflow-hidden shadow-lg"
                >
                  <div className="aspect-[4/3] bg-black">
                    <SafeImage
                      src={item.url}
                      alt={item.caption}
                      width="600"
                      height="450"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex items-start justify-between gap-3">
                    <p className="text-sm text-[#F5F1E6]/90 leading-relaxed line-clamp-2">
                      {item.caption}
                    </p>
                    <span className="shrink-0 text-[10px] uppercase tracking-wider text-[#D4AF37] border border-[#D4AF37]/40 rounded-full px-2 py-0.5">
                      {item.aspect}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-4 text-xs text-[#F5F1E6]/70">
              Gallery captions and image URLs are managed in <code className="text-[#D4AF37]">src/data/mockData.js</code>.
            </div>
          </div>
        )}

        {/* SERVICES */}
        {activeTab === 'services' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F5F1E6]">Services & Amenities</h2>
                <p className="text-xs text-[#F5F1E6]/70">
                  Review the hotel services and amenities shown to guests.
                </p>
              </div>
              <Link
                to="/services"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-2 bg-[#02131A] hover:bg-[#07202B] border border-[#50411E] text-[#D4AF37] text-xs font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Public Services</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>

            <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-4 text-xs text-[#F5F1E6]/70">
              Service descriptions and imagery are managed in <code className="text-[#D4AF37]">src/data/mockData.js</code>.
            </div>
          </div>
        )}

        {/* STAFF USERS */}
        {activeTab === 'users' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#F5F1E6]">Staff Accounts</h2>
              <p className="text-xs text-[#F5F1E6]/70">
                Directory of staff roles with access to hotel operations.
              </p>
            </div>

            <div className="bg-[#04202B] border border-[#50411E] rounded-xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
                  <thead className="bg-[#02131A] text-[#D4AF37] text-[11px] uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Staff Member</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#50411E]/40 text-[#F5F1E6]/90">
                    {STAFF_DIRECTORY.map((member) => (
                      <tr key={member.email} className="hover:bg-[#02131A]/40 transition-colors">
                        <td className="py-3.5 px-4">
                          <span className="font-semibold text-[#F5F1E6]">{member.name}</span>
                        </td>
                        <td className="py-3.5 px-4 text-[#F5F1E6]/75">{member.role}</td>
                        <td className="py-3.5 px-4 text-[#F5F1E6]/75">{member.email}</td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            {member.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-4 text-xs text-[#F5F1E6]/70 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                Signed in as <strong className="text-[#F5F1E6]">{ADMIN_DISPLAY_EMAIL}</strong>. Staff
                accounts are read-only in this demo; connect a backend to invite or remove users.
              </span>
            </div>
          </div>
        )}

        {/* TAB 4: INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#F5F1E6]">Guest Contact Inquiries</h2>
              <p className="text-xs text-[#F5F1E6]/70">Messages received through the Contact & Location page</p>
            </div>

            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <div className="bg-[#04202B] border border-[#50411E] rounded-xl p-8 text-center text-sm text-[#F5F1E6]/60">
                  No incoming inquiries at this time.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-[#04202B] border border-[#50411E] rounded-xl p-5 shadow-lg space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#50411E]/60 pb-3">
                      <div>
                        <span className="font-serif font-bold text-base text-[#F5F1E6]">{inq.name}</span>
                        <div className="text-xs text-[#D4AF37] mt-0.5">{inq.subject}</div>
                      </div>
                      <span className="text-[11px] text-[#F5F1E6]/60">{inq.date}</span>
                    </div>

                    <p className="text-sm text-[#F5F1E6]/85 leading-relaxed bg-[#02131A] p-3.5 rounded-lg border border-[#50411E]/40 font-light">
                      "{inq.message}"
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                      <div className="text-[#F5F1E6]/70 flex flex-wrap gap-x-3 gap-y-1 break-all">
                        <span>Tel: <strong className="text-white">{inq.phone}</strong></span>
                        <span>Email: <strong className="text-white">{inq.email}</strong></span>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hello ${inq.name}, thank you for contacting Emahlen Suites Awka regarding "${inq.subject}". How may our concierge assist you today?`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-11 bg-[#25D366] hover:bg-[#20ba59] text-white font-medium px-3 py-2.5 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors"
                        >
                          <span>Reply on WhatsApp</span>
                        </a>

                        <a
                          href={`tel:${inq.phone.replace(/\s+/g, '')}`}
                          className="min-h-11 bg-[#02131A] hover:bg-[#07202B] border border-[#50411E] text-[#D4AF37] font-medium px-3 py-2.5 rounded-lg flex items-center gap-1.5 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call Guest</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 5: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl space-y-6 animate-in fade-in duration-150">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#F5F1E6]">Hotel Operations & Bank Details</h2>
              <p className="text-xs text-[#F5F1E6]/70">
                Configure payment account details for receipts, official phone contacts, and announcement alerts.
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="bg-[#04202B] border border-[#50411E] rounded-xl p-6 shadow-xl space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-1">
                    Hotel Legal Trade Name
                  </label>
                  <input
                    type="text"
                    value={settings.name}
                    onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                    className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-2 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-1">
                    Official Email
                  </label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-2 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Bank Details for Direct Bank Transfer */}
              <div className="border-t border-[#50411E]/70 pt-4">
                <span className="text-xs font-serif font-bold text-[#D4AF37] uppercase tracking-wider block mb-3">
                  Direct Bank Transfer Details (For Receipts & Booking Confirmations)
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#F5F1E6]/70 font-medium mb-1">
                      Bank Name
                    </label>
                    <input
                      type="text"
                      value={settings.bankName}
                      onChange={(e) => setSettings({ ...settings, bankName: e.target.value })}
                      className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3 py-2 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#F5F1E6]/70 font-medium mb-1">
                      Account Name
                    </label>
                    <input
                      type="text"
                      value={settings.accountName}
                      onChange={(e) => setSettings({ ...settings, accountName: e.target.value })}
                      className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3 py-2 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#F5F1E6]/70 font-medium mb-1">
                      Account Number
                    </label>
                    <input
                      type="text"
                      value={settings.accountNumber}
                      onChange={(e) => setSettings({ ...settings, accountNumber: e.target.value })}
                      className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3 py-2 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Announcement Banner */}
              <div className="border-t border-[#50411E]/70 pt-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold">
                    Guest Notice / Special Announcement
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={settings.announcementActive}
                      onChange={(e) => setSettings({ ...settings, announcementActive: e.target.checked })}
                      className="rounded accent-[#D4AF37]"
                    />
                    <span>Show on Website</span>
                  </label>
                </div>
                <textarea
                  value={settings.announcement || ''}
                  onChange={(e) => setSettings({ ...settings, announcement: e.target.value })}
                  rows={2}
                  placeholder="Special notice banner for guests..."
                  className="w-full bg-[#02131A] border border-[#50411E] rounded-lg p-3 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="btn-gold-shine min-h-11 bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-semibold text-sm px-6 py-2.5 rounded-lg shadow-lg cursor-pointer"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        )}
        </main>
      </div>

      {/* MODAL 1: ADD WALK-IN RESERVATION */}
      {isAddReservationOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg bg-[#02131A] border-2 border-[#D4AF37] rounded-2xl p-6 shadow-2xl text-[#F5F1E6] max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsAddReservationOpen(false)}
              className="absolute top-4 right-4 text-[#F5F1E6]/70 hover:text-[#D4AF37] min-w-11 min-h-11 flex items-center justify-center rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-[#F5F1E6] mb-1">
              Record Walk-In / Phone Reservation
            </h3>
            <p className="text-xs text-[#D4AF37] mb-5">Front Desk Booking Entry</p>

            <form onSubmit={handleCreateNewReservation} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block uppercase tracking-wider text-[#D4AF37] text-xs font-semibold mb-1">
                  Chamber / Suite
                </label>
                <select
                  value={newRoomId}
                  onChange={(e) => setNewRoomId(e.target.value)}
                  className="w-full bg-[#04202B] border border-[#50411E] rounded-lg px-3 py-2 text-[#F5F1E6]"
                >
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({formatNaira(r.pricePerNight)} / night)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase tracking-wider text-[#D4AF37] text-xs font-semibold mb-1">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    value={newCheckIn}
                    onChange={(e) => setNewCheckIn(e.target.value)}
                    required
                    className="w-full bg-[#04202B] border border-[#50411E] rounded-lg px-3 py-2 text-[#F5F1E6]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D4AF37] text-xs font-semibold mb-1">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    value={newCheckOut}
                    onChange={(e) => setNewCheckOut(e.target.value)}
                    required
                    className="w-full bg-[#04202B] border border-[#50411E] rounded-lg px-3 py-2 text-[#F5F1E6]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase tracking-wider text-[#D4AF37] text-xs font-semibold mb-1">
                    Guest Name *
                  </label>
                  <input
                    type="text"
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    placeholder="Chief / Barrister / Mr."
                    required
                    className="w-full bg-[#04202B] border border-[#50411E] rounded-lg px-3 py-2 text-[#F5F1E6]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D4AF37] text-xs font-semibold mb-1">
                    Guest Phone *
                  </label>
                  <input
                    type="tel"
                    value={newGuestPhone}
                    onChange={(e) => setNewGuestPhone(e.target.value)}
                    placeholder="+234 814..."
                    required
                    className="w-full bg-[#04202B] border border-[#50411E] rounded-lg px-3 py-2 text-[#F5F1E6]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D4AF37] text-xs font-semibold mb-1">
                  Guest Email
                </label>
                <input
                  type="email"
                  value={newGuestEmail}
                  onChange={(e) => setNewGuestEmail(e.target.value)}
                  placeholder="guest@email.com"
                  className="w-full bg-[#04202B] border border-[#50411E] rounded-lg px-3 py-2 text-[#F5F1E6]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase tracking-wider text-[#D4AF37] text-xs font-semibold mb-1">
                    Payment Method
                  </label>
                  <select
                    value={newPaymentMethod}
                    onChange={(e) => setNewPaymentMethod(e.target.value as any)}
                    className="w-full bg-[#04202B] border border-[#50411E] rounded-lg px-3 py-2 text-[#F5F1E6]"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="PayStack">PayStack</option>
                    <option value="POS Card">POS Card</option>
                    <option value="Cash">Cash at Reception</option>
                    <option value="Pay at Front Desk">Pay at Front Desk</option>
                  </select>
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D4AF37] text-xs font-semibold mb-1">
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={newGuests}
                    onChange={(e) => setNewGuests(Number(e.target.value))}
                    className="w-full bg-[#04202B] border border-[#50411E] rounded-lg px-3 py-2 text-[#F5F1E6]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D4AF37] text-xs font-semibold mb-1">
                  Special Notes / Demands
                </label>
                <textarea
                  value={newSpecialRequests}
                  onChange={(e) => setNewSpecialRequests(e.target.value)}
                  placeholder="Late check-in, dietary preferences, pool access notes..."
                  rows={2}
                  className="w-full bg-[#04202B] border border-[#50411E] rounded-lg px-3 py-2 text-[#F5F1E6] resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddReservationOpen(false)}
                  className="px-4 py-2 border border-[#50411E] rounded-lg text-xs text-[#F5F1E6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-gold-shine bg-[#D4AF37] hover:bg-[#C59B27] text-[#02131A] font-bold text-xs px-5 py-2.5 rounded-lg shadow-md"
                >
                  Confirm & Save Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: GUEST DETAILS & RECEIPT VIEW */}
      {selectedReceiptReservation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 animate-in fade-in duration-150">
          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-[#02131A] border-2 border-[#D4AF37] rounded-2xl p-6 shadow-2xl text-[#F5F1E6]">
            <button
              type="button"
              onClick={() => setSelectedReceiptReservation(null)}
              className="absolute top-4 right-4 text-[#F5F1E6]/70 hover:text-[#D4AF37] min-w-11 min-h-11 flex items-center justify-center rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center pb-4 border-b border-[#50411E] mb-4">
              <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                Guest Folio Particulars
              </span>
              <h3 className="font-mono text-xl font-bold text-[#D4AF37] mt-0.5">
                {selectedReceiptReservation.code}
              </h3>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between border-b border-[#50411E]/40 pb-1.5">
                <span className="text-[#F5F1E6]/70">Guest Name:</span>
                <span className="font-semibold text-white">{selectedReceiptReservation.guestName}</span>
              </div>
              <div className="flex justify-between border-b border-[#50411E]/40 pb-1.5">
                <span className="text-[#F5F1E6]/70">Phone:</span>
                <span>{selectedReceiptReservation.guestPhone}</span>
              </div>
              <div className="flex justify-between border-b border-[#50411E]/40 pb-1.5">
                <span className="text-[#F5F1E6]/70">Chamber:</span>
                <span className="font-semibold text-[#D4AF37]">{selectedReceiptReservation.roomName}</span>
              </div>
              <div className="flex justify-between border-b border-[#50411E]/40 pb-1.5">
                <span className="text-[#F5F1E6]/70">Dates:</span>
                <span>
                  {selectedReceiptReservation.checkIn} → {selectedReceiptReservation.checkOut} ({selectedReceiptReservation.nights} nights)
                </span>
              </div>
              <div className="flex justify-between border-b border-[#50411E]/40 pb-1.5">
                <span className="text-[#F5F1E6]/70">Payment Method:</span>
                <span>{selectedReceiptReservation.paymentMethod}</span>
              </div>
              <div className="flex justify-between border-b border-[#50411E]/40 pb-1.5">
                <span className="text-[#F5F1E6]/70">Status:</span>
                <span className="font-bold text-emerald-400">{selectedReceiptReservation.status}</span>
              </div>
              <div className="flex justify-between pt-1 text-base font-bold">
                <span className="text-[#F5F1E6]">Total Amount:</span>
                <span className="text-[#D4AF37] font-serif">{formatNaira(selectedReceiptReservation.totalAmount)}</span>
              </div>

              {selectedReceiptReservation.specialRequests && (
                <div className="pt-2 text-[11px] text-[#F5F1E6]/70 bg-[#04202B] p-2.5 rounded-lg border border-[#50411E]/50">
                  <strong className="text-[#D4AF37] block">Notes:</strong>
                  {selectedReceiptReservation.specialRequests}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#50411E] flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  generatePdfReceipt({
                    confirmationCode: selectedReceiptReservation.code,
                    guestName: selectedReceiptReservation.guestName,
                    guestPhone: selectedReceiptReservation.guestPhone,
                    guestEmail: selectedReceiptReservation.guestEmail,
                    roomName: selectedReceiptReservation.roomName,
                    category: selectedReceiptReservation.category,
                    checkIn: selectedReceiptReservation.checkIn,
                    checkOut: selectedReceiptReservation.checkOut,
                    nights: selectedReceiptReservation.nights,
                    guests: selectedReceiptReservation.guests,
                    pricePerNight: Math.round(selectedReceiptReservation.totalAmount / (selectedReceiptReservation.nights || 1)),
                    totalAmount: selectedReceiptReservation.totalAmount,
                    paymentMethod: selectedReceiptReservation.paymentMethod,
                    specialRequests: selectedReceiptReservation.specialRequests,
                    bankName: settings.bankName,
                    accountName: settings.accountName,
                    accountNumber: settings.accountNumber,
                    issuedAt: selectedReceiptReservation.createdAt,
                  });
                }}
                className="bg-[#02131A] hover:bg-[#04202B] border border-[#D4AF37] text-[#D4AF37] font-bold text-xs px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Download PDF</span>
              </button>
              <button
                type="button"
                onClick={() => handlePrintReceipt(selectedReceiptReservation)}
                className="btn-gold-shine bg-[#D4AF37] hover:bg-[#C59B27] text-[#02131A] font-bold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Slip</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedReceiptReservation(null)}
                className="px-4 py-2 rounded-lg text-xs border border-[#50411E] text-[#F5F1E6] hover:bg-[#04202B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Page Footer Section */}
      <AdminFooter onLogout={handleLogout} />
    </div>
  );
};
