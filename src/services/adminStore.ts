/**
 * Emahlen Suites - Centralized Admin & Operations Store
 * Handles authentication, reservations, live room rates, and hotel settings.
 */

import { rooms as initialRooms, siteConfig as initialSiteConfig } from '../data/mockData.js';
import { RoomData } from '../components/RoomCard.js';

export interface Reservation {
  code: string;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  roomId: string;
  roomName: string;
  category: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Checked In' | 'Checked Out' | 'Cancelled';
  paymentMethod: 'Bank Transfer' | 'Pay at Front Desk' | 'PayStack' | 'POS Card' | 'Cash';
  specialRequests?: string;
  createdAt: string;
}

export interface InquiryMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
}

export interface HotelSettings {
  name: string;
  email: string;
  phones: string[];
  whatsapp: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  announcement?: string;
  announcementActive?: boolean;
}

const STORAGE_KEYS = {
  AUTH: 'emahlen_admin_auth',
  ROOMS: 'emahlen_rooms_data_v3',
  RESERVATIONS: 'emahlen_reservations_v3',
  INQUIRIES: 'emahlen_inquiries_v3',
  SETTINGS: 'emahlen_settings_v3',
};

// This is a new site: no demo reservations or inquiries are seeded.
// The admin dashboard starts completely empty.

// 1. Authentication helpers
const ADMIN_EMAIL_HASH = '4c2510fe53fc502c50124a6b6d7fa108377cbea48845b4c0dc13da54c3329858';
const ADMIN_PASSWORD_HASH = '707f73ec962127b8dc65f591975ff3922896ab76cd1e2fd75ebf2d4657b1225e';
const FALLBACK_EMAIL_HASH = '198e9df7';
const FALLBACK_PASSWORD_HASH = '82aa0cb5';

export const ADMIN_DISPLAY_EMAIL = import.meta.env.VITE_ADMIN_EMAIL?.trim() || 'Hotel Administrator';

const hashValue = async (value: string): Promise<string> => {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
};

const hashValueSync = (value: string): string => {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
};

// Admin sessions expire automatically to limit the impact of a shared/stolen device.
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

export const checkAdminAuth = (): boolean => {
  try {
    const auth = localStorage.getItem(STORAGE_KEYS.AUTH);
    if (!auth) return false;

    // Migrate the legacy boolean session to an expiring session.
    if (auth === 'true') {
      localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({ exp: Date.now() + SESSION_TTL_MS }));
      return true;
    }

    const parsed = JSON.parse(auth) as { exp?: number };
    if (typeof parsed?.exp === 'number' && parsed.exp > Date.now()) {
      return true;
    }

    localStorage.removeItem(STORAGE_KEYS.AUTH);
    return false;
  } catch {
    return false;
  }
};

export const loginAdmin = async (email: string, pass: string): Promise<boolean> => {
  const normalizedEmail = email.trim().toLowerCase();
  const configuredEmail = import.meta.env.VITE_ADMIN_EMAIL?.trim().toLowerCase();
  const configuredPassword = import.meta.env.VITE_ADMIN_PASSWORD;

  let isValid = false;

  if (configuredEmail && configuredPassword) {
    isValid = normalizedEmail === configuredEmail && pass === configuredPassword;
  } else if (typeof crypto !== 'undefined' && crypto.subtle) {
    try {
      const [emailHash, passwordHash] = await Promise.all([
        hashValue(normalizedEmail),
        hashValue(pass),
      ]);
      isValid = emailHash === ADMIN_EMAIL_HASH && passwordHash === ADMIN_PASSWORD_HASH;
    } catch {
      isValid =
        hashValueSync(normalizedEmail) === FALLBACK_EMAIL_HASH &&
        hashValueSync(pass) === FALLBACK_PASSWORD_HASH;
    }
  } else {
    isValid =
      hashValueSync(normalizedEmail) === FALLBACK_EMAIL_HASH &&
      hashValueSync(pass) === FALLBACK_PASSWORD_HASH;
  }

  if (!isValid) {
    return false;
  }

  try {
    localStorage.setItem(
      STORAGE_KEYS.AUTH,
      JSON.stringify({ exp: Date.now() + SESSION_TTL_MS })
    );
  } catch {
    // ignore
  }
  return true;
};

export const logoutAdmin = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  } catch {
    // ignore
  }
};

// 2. Rooms helpers
export const getStoredRooms = (): RoomData[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ROOMS);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Ensure all default rooms (such as premium-room) are included
        const parsedIds = new Set(parsed.map((r: RoomData) => r.id));
        const missing = initialRooms.filter((r) => !parsedIds.has(r.id));
        if (missing.length > 0) {
          const merged = [...parsed, ...missing];
          try {
            localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(merged));
          } catch {
            // ignore
          }
          return merged;
        }
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return initialRooms;
};

export const saveRooms = (rooms: RoomData[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(rooms));
    window.dispatchEvent(new Event('emahlen_rooms_updated'));
  } catch {
    // ignore
  }
};

export const updateRoomRate = (roomId: string, newRate: number): RoomData[] => {
  const current = getStoredRooms();
  const updated = current.map((r) => (r.id === roomId ? { ...r, pricePerNight: newRate } : r));
  saveRooms(updated);
  return updated;
};

// 3. Reservations helpers
export const getStoredReservations = (): Reservation[] => {
  try {
    // Drop any legacy demo data from earlier builds.
    localStorage.removeItem('emahlen_reservations_v2');

    const data = localStorage.getItem(STORAGE_KEYS.RESERVATIONS);
    if (!data) return [];

    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveReservation = (reservation: Reservation): void => {
  try {
    const current = getStoredReservations();
    const updated = [reservation, ...current];
    localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(updated));
    window.dispatchEvent(new Event('emahlen_reservations_updated'));
  } catch {
    // ignore
  }
};

export const updateReservationStatus = (code: string, newStatus: Reservation['status']): Reservation[] => {
  const current = getStoredReservations();
  const updated = current.map((res) => (res.code === code ? { ...res, status: newStatus } : res));
  try {
    localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(updated));
    window.dispatchEvent(new Event('emahlen_reservations_updated'));
  } catch {
    // ignore
  }
  return updated;
};

export const deleteReservation = (code: string): Reservation[] => {
  const current = getStoredReservations();
  const updated = current.filter((res) => res.code !== code);
  try {
    localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(updated));
    window.dispatchEvent(new Event('emahlen_reservations_updated'));
  } catch {
    // ignore
  }
  return updated;
};

// 4. Inquiries helpers
export const getStoredInquiries = (): InquiryMessage[] => {
  try {
    // Drop any legacy demo data from earlier builds.
    localStorage.removeItem('emahlen_inquiries_v2');

    const data = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
    if (!data) return [];

    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveInquiry = (inquiry: Omit<InquiryMessage, 'id' | 'date' | 'read'>): void => {
  try {
    const current = getStoredInquiries();
    const newInquiry: InquiryMessage = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      read: false,
    };
    const updated = [newInquiry, ...current];
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  } catch {
    // ignore
  }
};

// 5. Settings helpers
export const getStoredSettings = (): HotelSettings => {
  const defaults: HotelSettings = {
    name: 'Emahlen Suites',
    email: 'info@emahlensuites.com',
    phones: initialSiteConfig.phones,
    whatsapp: initialSiteConfig.whatsapp,
    bankName: initialSiteConfig.bankName,
    accountName: initialSiteConfig.accountName,
    accountNumber: initialSiteConfig.accountNumber,
    announcement: 'Welcome to Emahlen Suites Awka. Direct booking holds room without advance surcharge.',
    announcementActive: false,
  };

  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (data) {
      return { ...defaults, ...JSON.parse(data) };
    }
  } catch {
    // ignore
  }
  return defaults;
};

export const saveSettings = (settings: HotelSettings): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    window.dispatchEvent(new Event('emahlen_settings_updated'));
  } catch {
    // ignore
  }
};

// -------------------------------------------------------------
// 6. Hotel Room Inventory & Definite Capacities (Total: 75 Rooms)
// Shown ONLY on the Admin Page
// -------------------------------------------------------------
export interface CategoryInventoryConfig {
  id: string;
  name: string;
  category: 'Luxury' | 'Business' | 'Budget';
  totalRooms: number;
}

// Allocation: Apartment 4 + Double Suite 8 + Mini Suite 8 + Deluxe 8 + Premium 12 + Standard 35 = 75
export const TOTAL_HOTEL_ROOMS = 75;

export const HOTEL_ROOM_INVENTORY: Record<string, CategoryInventoryConfig> = {
  'apartment': {
    id: 'apartment',
    name: 'Apartment',
    category: 'Luxury',
    totalRooms: 4,
  },
  'double-suite': {
    id: 'double-suite',
    name: 'Double Suite',
    category: 'Luxury',
    totalRooms: 8,
  },
  'mini-suite': {
    id: 'mini-suite',
    name: 'Mini Suite',
    category: 'Luxury',
    totalRooms: 8,
  },
  'deluxe-room': {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'Business',
    totalRooms: 8,
  },
  'premium-room': {
    id: 'premium-room',
    name: 'Premium Room',
    category: 'Business',
    totalRooms: 12,
  },
  'standard-room': {
    id: 'standard-room',
    name: 'Standard Room',
    category: 'Budget',
    totalRooms: 35,
  },
};

// -------------------------------------------------------------
// 7. Date-Based Availability & Capacity Checker
// Prevents overbooking when a room category is fully occupied on a date
// -------------------------------------------------------------
export interface AvailabilityCheckResult {
  available: boolean;
  fullyBookedDate?: string;
  categoryName?: string;
  totalCapacity?: number;
  bookedCount?: number;
}

export const checkCategoryAvailability = (
  roomId: string,
  checkInDate: string,
  checkOutDate: string
): AvailabilityCheckResult => {
  const inv = HOTEL_ROOM_INVENTORY[roomId];
  if (!inv) {
    return { available: true };
  }

  if (!checkInDate) {
    return { available: true };
  }

  // Active reservations that occupy rooms
  const allReservations = getStoredReservations().filter(
    (r) =>
      r.roomId === roomId &&
      (r.status === 'Confirmed' || r.status === 'Checked In' || r.status === 'Pending')
  );

  const start = new Date(checkInDate);
  const end = checkOutDate ? new Date(checkOutDate) : new Date(checkInDate);

  // If start is after or equal to end, at least check checkInDate
  const cur = new Date(start);
  const last = end > start ? end : new Date(start.getTime() + 86400000);

  // Iterate each day of the booking range
  while (cur < last) {
    const curDateStr = cur.toISOString().split('T')[0];

    // Count how many reservations overlap with curDateStr
    const overlapping = allReservations.filter((res) => {
      const resIn = res.checkIn;
      const resOut = res.checkOut || res.checkIn;
      // Overlaps if curDateStr >= resIn and curDateStr < resOut (or curDateStr === resIn if 1-night)
      if (resIn === resOut) {
        return curDateStr === resIn;
      }
      return curDateStr >= resIn && curDateStr < resOut;
    });

    if (overlapping.length >= inv.totalRooms) {
      return {
        available: false,
        fullyBookedDate: curDateStr,
        categoryName: inv.name,
        totalCapacity: inv.totalRooms,
        bookedCount: overlapping.length,
      };
    }

    cur.setDate(cur.getDate() + 1);
  }

  return { available: true };
};

// -------------------------------------------------------------
// 8. Admin Authentication & Verification of Reservations by ID
// -------------------------------------------------------------
export interface AuthenticationResult {
  success: boolean;
  message: string;
  reservation?: Reservation;
}

export const authenticateReservationById = (rawId: string): AuthenticationResult => {
  const codeToFind = rawId.trim().toUpperCase();
  if (!codeToFind) {
    return {
      success: false,
      message: 'Please enter a valid Reservation ID (e.g., ES-AWK-892104).',
    };
  }

  const reservations = getStoredReservations();
  const matched = reservations.find(
    (r) => r.code.toUpperCase() === codeToFind
  );

  if (!matched) {
    return {
      success: false,
      message: `No reservation found with Reservation ID "${rawId.trim()}". Please verify the code and try again.`,
    };
  }

  // If reservation is Pending, authenticate and upgrade to Confirmed
  let updatedRes = matched;
  if (matched.status === 'Pending') {
    updatedRes = { ...matched, status: 'Confirmed' };
    updateReservationStatus(matched.code, 'Confirmed');
  }

  return {
    success: true,
    message: `Reservation #${matched.code} has been successfully authenticated and verified for guest ${matched.guestName}.`,
    reservation: updatedRes,
  };
};

// -------------------------------------------------------------
// 9. Automated Room Occupancy Statistics for Admin Chart
// (Vacant, Reserved, Occupied, Total: 75 Rooms)
// -------------------------------------------------------------
export interface CategoryOccupancyStat {
  id: string;
  name: string;
  category: string;
  totalRooms: number;
  occupied: number; // Checked In
  reserved: number; // Confirmed or Pending
  vacant: number;   // totalRooms - occupied - reserved
}

export interface HotelOccupancySummary {
  totalRooms: number;
  totalOccupied: number;
  totalReserved: number;
  totalVacant: number;
  occupancyRatePercent: number;
  categories: CategoryOccupancyStat[];
}

export const getRoomOccupancyStats = (): HotelOccupancySummary => {
  const reservations = getStoredReservations();

  // Active reservations currently in house (Checked In)
  const checkedIn = reservations.filter((r) => r.status === 'Checked In');
  // Active reservations reserved for future/pending (Confirmed or Pending)
  const reserved = reservations.filter((r) => r.status === 'Confirmed' || r.status === 'Pending');

  const categories: CategoryOccupancyStat[] = Object.values(HOTEL_ROOM_INVENTORY).map((inv) => {
    const catOccupied = checkedIn.filter((r) => r.roomId === inv.id).length;
    const catReserved = reserved.filter((r) => r.roomId === inv.id).length;
    const catVacant = Math.max(0, inv.totalRooms - catOccupied - catReserved);

    return {
      id: inv.id,
      name: inv.name,
      category: inv.category,
      totalRooms: inv.totalRooms,
      occupied: catOccupied,
      reserved: catReserved,
      vacant: catVacant,
    };
  });

  const totalOccupied = categories.reduce((sum, c) => sum + c.occupied, 0);
  const totalReserved = categories.reduce((sum, c) => sum + c.reserved, 0);
  const totalVacant = Math.max(0, TOTAL_HOTEL_ROOMS - totalOccupied - totalReserved);
  const occupancyRatePercent = Math.round(((totalOccupied + totalReserved) / TOTAL_HOTEL_ROOMS) * 100);

  return {
    totalRooms: TOTAL_HOTEL_ROOMS,
    totalOccupied,
    totalReserved,
    totalVacant,
    occupancyRatePercent,
    categories,
  };
};
