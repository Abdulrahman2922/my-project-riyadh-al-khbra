import { ServiceRequestStatus, ServiceSubmission } from '../types/content';
import { CreateSubmissionInput } from './submissionsService';

// Keep admin session token strictly in memory (never in localStorage or sessionStorage)
let inMemoryAdminToken: string | null = null;

export function getAdminToken(): string | null {
  return inMemoryAdminToken;
}

export function clearAdminToken(): void {
  inMemoryAdminToken = null;
}

export async function unlockAdminServer(passcode: string): Promise<string | null> {
  const res = await fetch('/api/admin/unlock', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    cache: 'no-store',
    body: JSON.stringify({ passcode }),
  });

  if (!res.ok) {
    return null;
  }

  const data = (await res.json()) as { token?: unknown };
  if (typeof data.token !== 'string' || !data.token) {
    return null;
  }

  inMemoryAdminToken = data.token;
  return data.token;
}

export async function createServerSubmission(
  input: CreateSubmissionInput
): Promise<ServiceSubmission> {
  const res = await fetch('/api/submissions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    cache: 'no-store',
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    throw new Error(`Submission request failed (${res.status})`);
  }

  return (await res.json()) as ServiceSubmission;
}

export async function fetchAdminSubmissions(token: string): Promise<ServiceSubmission[]> {
  const res = await fetch('/api/admin/submissions', {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    cache: 'no-store',
  });

  if (res.status === 401) {
    inMemoryAdminToken = null;
    throw new Error('UNAUTHORIZED');
  }
  if (!res.ok) {
    throw new Error(`Failed to load submissions (${res.status})`);
  }

  const data = (await res.json()) as { items?: ServiceSubmission[] };
  return Array.isArray(data.items) ? data.items : [];
}

export async function updateServerSubmissionStatus(
  token: string,
  id: string,
  status: ServiceRequestStatus
): Promise<ServiceSubmission> {
  const res = await fetch(`/api/admin/submissions/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    cache: 'no-store',
    body: JSON.stringify({ status }),
  });

  if (res.status === 401) {
    inMemoryAdminToken = null;
    throw new Error('UNAUTHORIZED');
  }
  if (!res.ok) {
    throw new Error(`Failed to update submission (${res.status})`);
  }

  return (await res.json()) as ServiceSubmission;
}

export async function deleteServerSubmission(token: string, id: string): Promise<void> {
  const res = await fetch(`/api/admin/submissions/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    cache: 'no-store',
  });

  if (res.status === 401) {
    inMemoryAdminToken = null;
    throw new Error('UNAUTHORIZED');
  }
  if (!res.ok) {
    throw new Error(`Failed to delete submission (${res.status})`);
  }
}
