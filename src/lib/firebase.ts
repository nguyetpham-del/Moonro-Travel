import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  BookingRecord,
  ImageKey,
  StoryCategory,
  StoryCommentItem,
  TravelStoryItem,
} from '../types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Vui lòng kiểm tra cấu hình kết nối Firebase.');
    }
  }
}

export function subscribeAuth(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

function timestampToIso(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

export async function fetchUserBookingsFromCloud(uid: string): Promise<BookingRecord[]> {
  const path = 'bookings';
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    const items: BookingRecord[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: String(data.ownerId ?? uid),
        bookingCode: String(data.bookingCode ?? ''),
        itemType:
          data.itemType === 'hotel'
            ? 'hotel'
            : data.itemType === 'restaurant'
              ? 'restaurant'
              : 'tour',
        itemId: String(data.itemId ?? ''),
        itemTitle: String(data.itemTitle ?? ''),
        destination: String(data.destination ?? ''),
        startDate: String(data.startDate ?? ''),
        endDate: String(data.endDate ?? ''),
        guests: Number(data.guests ?? 1),
        rooms: Number(data.rooms ?? 0),
        roomType: String(data.roomType ?? ''),
        nights: Number(data.nights ?? 0),
        unitPrice: Number(data.unitPrice ?? 0),
        totalPrice: Number(data.totalPrice ?? 0),
        travelerName: String(data.travelerName ?? ''),
        travelerPhone: String(data.travelerPhone ?? ''),
        travelerNote: String(data.travelerNote ?? ''),
        status: data.status === 'cancelled' ? 'cancelled' : 'confirmed',
        createdAtIso: timestampToIso(data.createdAt),
        storageSource: 'cloud',
      };
    });
    return items.sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveBookingToCloud(booking: BookingRecord): Promise<void> {
  const path = `bookings/${booking.id}`;
  try {
    await setDoc(doc(db, 'bookings', booking.id), {
      id: booking.id,
      ownerId: booking.ownerId,
      bookingCode: booking.bookingCode,
      itemType: booking.itemType,
      itemId: booking.itemId,
      itemTitle: booking.itemTitle.slice(0, 160),
      destination: booking.destination.slice(0, 80),
      startDate: booking.startDate,
      endDate: booking.endDate || '',
      guests: Math.min(20, Math.max(1, Math.round(booking.guests))),
      rooms: Math.min(10, Math.max(0, Math.round(booking.rooms))),
      roomType: booking.roomType.slice(0, 80),
      nights: Math.min(30, Math.max(0, Math.round(booking.nights))),
      unitPrice: Math.max(0, Math.round(booking.unitPrice)),
      totalPrice: Math.max(0, Math.round(booking.totalPrice)),
      travelerName: booking.travelerName.trim().slice(0, 100),
      travelerPhone: booking.travelerPhone.trim().slice(0, 18),
      travelerNote: booking.travelerNote.trim().slice(0, 500),
      status: 'confirmed',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function cancelBookingInCloud(bookingId: string): Promise<void> {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      status: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchStoriesFromCloud(): Promise<TravelStoryItem[]> {
  const path = 'stories';
  try {
    const q = query(collection(db, path), where('likesCount', '>=', 0), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          authorId: String(data.authorId ?? ''),
          authorName: String(data.authorName ?? ''),
          title: String(data.title ?? ''),
          destination: String(data.destination ?? ''),
          category: (data.category as StoryCategory) || 'Cẩm nang',
          summary: String(data.summary ?? ''),
          content: String(data.content ?? ''),
          tripCostVnd: Number(data.tripCostVnd ?? 0),
          readTimeMinutes: Number(data.readTimeMinutes ?? 3),
          imageKey: (data.imageKey as ImageKey) || 'danang',
          likesCount: Number(data.likesCount ?? 0),
          commentsCount: Number(data.commentsCount ?? 0),
          createdAtIso: timestampToIso(data.createdAt),
          source: 'cloud' as const,
        };
      })
      .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
  } catch (error) {
    // Public catalog read falls back quietly to seeded content if rules or quota block
    console.warn('Không tải được bài viết cộng đồng từ đám mây:', error);
    return [];
  }
}

export async function publishStoryToCloud(story: TravelStoryItem): Promise<void> {
  const path = `stories/${story.id}`;
  try {
    await setDoc(doc(db, 'stories', story.id), {
      id: story.id,
      authorId: story.authorId,
      authorName: story.authorName.trim().slice(0, 80),
      title: story.title.trim().slice(0, 140),
      destination: story.destination.trim().slice(0, 80),
      category: story.category,
      summary: story.summary.trim().slice(0, 320),
      content: story.content.trim().slice(0, 8000),
      tripCostVnd: Math.max(0, Math.round(story.tripCostVnd)),
      readTimeMinutes: Math.min(30, Math.max(1, Math.round(story.readTimeMinutes))),
      imageKey: story.imageKey,
      likesCount: 0,
      commentsCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchCommentsFromCloud(storyId: string): Promise<StoryCommentItem[]> {
  const path = `stories/${storyId}/comments`;
  try {
    const q = query(collection(db, path), where('authorId', '!=', ''), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          authorId: String(data.authorId ?? ''),
          authorName: String(data.authorName ?? ''),
          body: String(data.body ?? ''),
          createdAtIso: timestampToIso(data.createdAt),
        };
      })
      .sort((a, b) => a.createdAtIso.localeCompare(b.createdAtIso));
  } catch (error) {
    console.warn('Không tải được bình luận:', error);
    return [];
  }
}

export async function addCommentToCloud(
  storyId: string,
  comment: StoryCommentItem
): Promise<void> {
  const path = `stories/${storyId}/comments/${comment.id}`;
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'stories', storyId, 'comments', comment.id), {
      authorId: comment.authorId,
      authorName: comment.authorName.trim().slice(0, 80),
      body: comment.body.trim().slice(0, 800),
      createdAt: serverTimestamp(),
    });
    batch.update(doc(db, 'stories', storyId), {
      commentsCount: increment(1),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function toggleLikeInCloud(
  storyId: string,
  userId: string,
  currentlyLiked: boolean
): Promise<void> {
  const path = `stories/${storyId}/likes/${userId}`;
  try {
    const batch = writeBatch(db);
    const likeRef = doc(db, 'stories', storyId, 'likes', userId);
    const storyRef = doc(db, 'stories', storyId);
    if (currentlyLiked) {
      batch.delete(likeRef);
      batch.update(storyRef, {
        likesCount: increment(-1),
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(likeRef, {
        userId,
        createdAt: serverTimestamp(),
      });
      batch.update(storyRef, {
        likesCount: increment(1),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
