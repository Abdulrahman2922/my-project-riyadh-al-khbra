import { doc, onSnapshot, runTransaction, serverTimestamp } from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';

const VISITOR_SESSION_KEY = 'rk_visit_counted_v1';
const VISITOR_DOC_PATH = 'site_stats/visitors';

export async function recordVisitOnce(): Promise<void> {
  try {
    if (sessionStorage.getItem(VISITOR_SESSION_KEY) === '1') {
      return;
    }
    sessionStorage.setItem(VISITOR_SESSION_KEY, '1');
  } catch {
    // Continue even if sessionStorage is unavailable
  }

  const ref = doc(db, 'site_stats', 'visitors');
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        tx.set(ref, {
          count: 1,
          updatedAt: serverTimestamp(),
        });
        return;
      }
      const raw = snap.data()?.count;
      const current = typeof raw === 'number' && Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;
      tx.update(ref, {
        count: current + 1,
        updatedAt: serverTimestamp(),
      });
    });
  } catch (error) {
    try {
      sessionStorage.removeItem(VISITOR_SESSION_KEY);
    } catch {
      // ignore
    }
    console.error('Failed to increment visitor counter:', error);
    try {
      handleFirestoreError(error, OperationType.WRITE, VISITOR_DOC_PATH);
    } catch {
      // Avoid breaking page load if offline or temporarily restricted
    }
  }
}

export function subscribeVisitorCount(onCount: (count: number) => void): () => void {
  const ref = doc(db, 'site_stats', 'visitors');
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onCount(0);
        return;
      }
      const val = snap.data()?.count;
      onCount(typeof val === 'number' && Number.isFinite(val) ? val : 0);
    },
    (error) => {
      console.error('Visitor counter subscription error:', error);
      try {
        handleFirestoreError(error, OperationType.GET, VISITOR_DOC_PATH);
      } catch {
        // Keep UI graceful if listener is interrupted
      }
    }
  );
}
