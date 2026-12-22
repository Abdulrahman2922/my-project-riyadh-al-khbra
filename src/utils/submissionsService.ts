import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';
import {
  ServiceRequestStatus,
  ServiceRequestType,
  ServiceSubmission,
} from '../types/content';

const COLLECTION_NAME = 'service_submissions';
const ALLOWED_TYPES: ServiceRequestType[] = ['شكوى', 'طلب خدمة', 'اقتراح', 'استفسار'];
const ALLOWED_ROLES = ['مقيم في المحافظة', 'زائر', 'طالب', 'معلم'] as const;

export interface CreateSubmissionInput {
  type: ServiceRequestType;
  subject: string;
  details: string;
  senderRole: string;
  rating: number;
}

function toIsoString(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') {
    return val;
  }
  return new Date().toISOString();
}

function generateSubmissionId(): string {
  const rand = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, 'x');
  return `req_${Date.now()}_${rand}`;
}

export async function createSubmission(input: CreateSubmissionInput): Promise<ServiceSubmission> {
  const id = generateSubmissionId();
  const safeType: ServiceRequestType = ALLOWED_TYPES.includes(input.type) ? input.type : 'طلب خدمة';
  const safeRole: string = (ALLOWED_ROLES as readonly string[]).includes(input.senderRole)
    ? input.senderRole
    : 'زائر';
  const safeSubject = input.subject.trim().slice(0, 160);
  const safeDetails = input.details.trim().slice(0, 2000);
  const safeRating = Math.min(5, Math.max(1, Math.round(Number(input.rating) || 5)));

  const path = `${COLLECTION_NAME}/${id}`;
  try {
    await setDoc(doc(db, COLLECTION_NAME, id), {
      type: safeType,
      subject: safeSubject,
      details: safeDetails,
      senderRole: safeRole,
      rating: safeRating,
      status: 'جديد',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return {
    id,
    type: safeType,
    subject: safeSubject,
    details: safeDetails,
    senderRole: safeRole,
    rating: safeRating,
    status: 'جديد',
    createdAt: new Date().toISOString(),
  };
}

export function subscribeSubmissions(
  onData: (items: ServiceSubmission[]) => void,
  onError: (err: Error) => void
): () => void {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy('createdAt', 'desc'),
    limit(100)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const rows: ServiceSubmission[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          type: (data.type as ServiceRequestType) || 'طلب خدمة',
          subject: String(data.subject || ''),
          details: String(data.details || ''),
          senderRole: String(data.senderRole || 'زائر'),
          rating: typeof data.rating === 'number' ? data.rating : 5,
          status: (data.status as ServiceRequestStatus) || 'جديد',
          createdAt: toIsoString(data.createdAt),
        };
      });
      onData(rows);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(error)));
      }
    }
  );
}

export async function updateSubmissionStatus(
  id: string,
  status: ServiceRequestStatus
): Promise<void> {
  const path = `${COLLECTION_NAME}/${id}`;
  try {
    await updateDoc(doc(db, COLLECTION_NAME, id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteSubmission(id: string): Promise<void> {
  const path = `${COLLECTION_NAME}/${id}`;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
