/**
 * Firestore <-> local cache sync layer (Stage Two).
 *
 * The UI reads synchronously from the local cache (localStorage) that
 * `adminStore` manages. This module keeps that cache in sync with Firestore
 * in real time and pushes admin/guest writes to Firestore.
 */
import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  setDoc,
  deleteDoc,
} from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db, isFirebaseConfigured } from './firebase.js';
import type { Reservation, InquiryMessage, HotelSettings } from './adminStore.js';
import type { RoomData } from '../components/RoomCard.js';
import { rooms as defaultRooms, siteConfig } from '../data/mockData.js';

const KEYS = {
  ROOMS: 'emahlen_rooms_data_v3',
  RESERVATIONS: 'emahlen_reservations_v3',
  INQUIRIES: 'emahlen_inquiries_v3',
  SETTINGS: 'emahlen_settings_v3',
};

const COLLECTIONS = {
  ROOMS: 'rooms',
  RESERVATIONS: 'reservations',
  INQUIRIES: 'inquiries',
  SETTINGS: 'settings',
};

const SETTINGS_DOC = 'hotel';

const defaultSettings: HotelSettings = {
  name: siteConfig.name,
  email: siteConfig.email,
  phones: siteConfig.phones,
  whatsapp: siteConfig.whatsapp,
  bankName: siteConfig.bankName,
  accountName: siteConfig.accountName,
  accountNumber: siteConfig.accountNumber,
  announcement: 'Welcome to Emahlen Suites Awka. Direct booking holds room without advance surcharge.',
  announcementActive: false,
};

const writeCache = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore (storage may be unavailable)
  }
};

const emit = (eventName: string) => {
  try {
    window.dispatchEvent(new Event(eventName));
  } catch {
    // ignore
  }
};

const logError = (label: string, error: unknown) => {
  console.warn(`[Firebase] ${label}:`, error);
};

/** Firestore rejects `undefined` values, so strip them before every write. */
const sanitize = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

let publicStarted = false;
let authWatcherStarted = false;
let seeding = false;
const publicUnsubs: Array<() => void> = [];
const adminUnsubs: Array<() => void> = [];

/** Subscribe the public site (rooms + settings) to real-time Firestore updates. */
export const startPublicSync = (): void => {
  if (!isFirebaseConfigured || !db || publicStarted) return;
  publicStarted = true;

  publicUnsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.ROOMS),
      (snapshot) => {
        if (snapshot.empty) return; // keep bundled defaults until seeded
        const rooms = snapshot.docs.map((item) => ({
          ...(item.data() as RoomData),
          id: item.id,
        }));
        writeCache(KEYS.ROOMS, rooms);
        emit('emahlen_rooms_updated');
      },
      (error) => logError('rooms listener', error)
    )
  );

  publicUnsubs.push(
    onSnapshot(
      doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC),
      (snapshot) => {
        if (!snapshot.exists()) return;
        writeCache(KEYS.SETTINGS, { ...defaultSettings, ...snapshot.data() });
        emit('emahlen_settings_updated');
      },
      (error) => logError('settings listener', error)
    )
  );
};

/** Subscribe admin-only data (reservations + inquiries). Call after sign-in. */
export const startAdminSync = (): void => {
  if (!isFirebaseConfigured || !db || adminUnsubs.length > 0) return;

  adminUnsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.RESERVATIONS),
      (snapshot) => {
        const reservations = snapshot.docs
          .map((item) => ({ ...(item.data() as Reservation), code: item.id }))
          .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
        writeCache(KEYS.RESERVATIONS, reservations);
        emit('emahlen_reservations_updated');
      },
      (error) => logError('reservations listener', error)
    )
  );

  adminUnsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.INQUIRIES),
      (snapshot) => {
        const inquiries = snapshot.docs
          .map((item) => ({ ...(item.data() as InquiryMessage), id: item.id }))
          .sort((a, b) => String(b.date).localeCompare(String(a.date)));
        writeCache(KEYS.INQUIRIES, inquiries);
        emit('emahlen_inquiries_updated');
      },
      (error) => logError('inquiries listener', error)
    )
  );
};

export const stopAdminSync = (): void => {
  adminUnsubs.forEach((unsubscribe) => unsubscribe());
  adminUnsubs.length = 0;
};

/** Seed Firestore with the hotel's default rooms and settings on first admin sign-in. */
const ensureSeed = async (): Promise<void> => {
  if (!db || seeding) return;
  seeding = true;
  try {
    const roomsSnapshot = await getDocs(collection(db, COLLECTIONS.ROOMS));
    if (roomsSnapshot.empty) {
      await Promise.all(
        defaultRooms.map((room) => setDoc(doc(db!, COLLECTIONS.ROOMS, room.id), sanitize(room)))
      );
    }

    const settingsRef = doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC);
    const settingsSnapshot = await getDoc(settingsRef);
    if (!settingsSnapshot.exists()) {
      await setDoc(settingsRef, sanitize(defaultSettings));
    }
  } catch (error) {
    logError('seed', error);
  } finally {
    seeding = false;
  }
};

/** Watch auth state: start/stop admin sync and seed data when an admin signs in. */
export const startAuthWatcher = (): void => {
  if (!isFirebaseConfigured || !auth || authWatcherStarted) return;
  authWatcherStarted = true;

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      await ensureSeed();
      startAdminSync();
    } else {
      stopAdminSync();
    }
  });
};

// ----- Write helpers (fire-and-forget; UI already updated optimistically) -----

export const pushRoom = (room: RoomData): void => {
  if (!db) return;
  void setDoc(doc(db, COLLECTIONS.ROOMS, room.id), sanitize(room)).catch((error) =>
    logError('save room', error)
  );
};

export const pushSettings = (settings: HotelSettings): void => {
  if (!db) return;
  void setDoc(doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC), sanitize(settings), { merge: true }).catch(
    (error) => logError('save settings', error)
  );
};

export const pushReservation = (reservation: Reservation): void => {
  if (!db) return;
  void setDoc(doc(db, COLLECTIONS.RESERVATIONS, reservation.code), sanitize(reservation)).catch(
    (error) => logError('save reservation', error)
  );
};

export const pushReservationStatus = (code: string, status: Reservation['status']): void => {
  if (!db) return;
  void setDoc(doc(db, COLLECTIONS.RESERVATIONS, code), { status }, { merge: true }).catch((error) =>
    logError('update reservation status', error)
  );
};

export const deleteReservationDoc = (code: string): void => {
  if (!db) return;
  void deleteDoc(doc(db, COLLECTIONS.RESERVATIONS, code)).catch((error) =>
    logError('delete reservation', error)
  );
};

export const pushInquiry = (inquiry: InquiryMessage): void => {
  if (!db) return;
  void setDoc(doc(db, COLLECTIONS.INQUIRIES, inquiry.id), sanitize(inquiry)).catch((error) =>
    logError('save inquiry', error)
  );
};
