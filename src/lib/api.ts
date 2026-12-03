import type {
  BeforeAfterCase,
  EvaluationRequest,
  GalleryItem,
  InstitutionalSettings,
  Professional,
  PublicBootstrapData,
  RequestStatus,
  Treatment,
} from '../types.ts';

async function requestJson<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const data = (await response.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;

  if (!response.ok) {
    const errMsg =
      typeof data.error === 'string'
        ? data.error
        : 'Não foi possível concluir a solicitação.';
    throw new Error(errMsg);
  }

  return data as T;
}

export function fetchPublicBootstrap(): Promise<PublicBootstrapData> {
  return requestJson<PublicBootstrapData>('/api/public/bootstrap');
}

export function submitEvaluationRequest(payload: {
  client_name: string;
  procedure_name: string;
  treatment_id: number | null;
  preferred_period: string;
  message: string;
  lgpd_consent: boolean;
}): Promise<{ id: number; message: string }> {
  return requestJson<{ id: number; message: string }>(
    '/api/public/evaluation-requests',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export function fetchAdminAuthStatus(): Promise<{
  requiresSetup: boolean;
  usesEnvOverride: boolean;
}> {
  return requestJson('/api/admin/auth/status');
}

export function setupAdminPassword(
  password: string
): Promise<{ token: string }> {
  return requestJson('/api/admin/auth/setup', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export function loginAdmin(password: string): Promise<{ token: string }> {
  return requestJson('/api/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export function verifyAdminToken(
  token: string
): Promise<{ authenticated: boolean }> {
  return requestJson('/api/admin/auth/verify', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function fetchAdminOverview(token: string): Promise<{
  settings: InstitutionalSettings;
  treatments: Treatment[];
  professionals: Professional[];
  gallery: GalleryItem[];
  requests: EvaluationRequest[];
  beforeAfterCases: BeforeAfterCase[];
}> {
  return requestJson('/api/admin/overview', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function uploadAdminImage(
  token: string,
  dataUrl: string
): Promise<{ url: string }> {
  return requestJson('/api/admin/upload', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ dataUrl }),
  });
}

export function updateAdminSettings(
  token: string,
  payload: Partial<InstitutionalSettings>
): Promise<{ settings: InstitutionalSettings }> {
  return requestJson('/api/admin/settings', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function createAdminTreatment(
  token: string,
  payload: Partial<Treatment>
): Promise<{ id: number; treatments: Treatment[] }> {
  return requestJson('/api/admin/treatments', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function updateAdminTreatment(
  token: string,
  id: number,
  payload: Partial<Treatment>
): Promise<{ treatments: Treatment[] }> {
  return requestJson(`/api/admin/treatments/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function deleteAdminTreatment(
  token: string,
  id: number
): Promise<{ treatments: Treatment[] }> {
  return requestJson(`/api/admin/treatments/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function createAdminProfessional(
  token: string,
  payload: Partial<Professional>
): Promise<{ id: number; professionals: Professional[] }> {
  return requestJson('/api/admin/professionals', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function updateAdminProfessional(
  token: string,
  id: number,
  payload: Partial<Professional>
): Promise<{ professionals: Professional[] }> {
  return requestJson(`/api/admin/professionals/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function createAdminGalleryItem(
  token: string,
  payload: Partial<GalleryItem>
): Promise<{ gallery: GalleryItem[] }> {
  return requestJson('/api/admin/gallery', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function updateAdminGalleryItem(
  token: string,
  id: number,
  payload: Partial<GalleryItem>
): Promise<{ gallery: GalleryItem[] }> {
  return requestJson(`/api/admin/gallery/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function reorderAdminGallery(
  token: string,
  orderedIds: number[]
): Promise<{ gallery: GalleryItem[] }> {
  return requestJson('/api/admin/gallery/reorder', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ orderedIds }),
  });
}

export function deleteAdminGalleryItem(
  token: string,
  id: number
): Promise<{ gallery: GalleryItem[] }> {
  return requestJson(`/api/admin/gallery/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function updateAdminRequestStatus(
  token: string,
  id: number,
  payload: { status?: RequestStatus; admin_notes?: string }
): Promise<{ requests: EvaluationRequest[] }> {
  return requestJson(`/api/admin/requests/${id}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function purgeExpiredAdminRequests(
  token: string
): Promise<{ requests: EvaluationRequest[] }> {
  return requestJson('/api/admin/requests/purge-expired', {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function createAdminBeforeAfter(
  token: string,
  payload: Partial<BeforeAfterCase>
): Promise<{ id: number; beforeAfterCases: BeforeAfterCase[] }> {
  return requestJson('/api/admin/before-after', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function updateAdminBeforeAfter(
  token: string,
  id: number,
  payload: Partial<BeforeAfterCase>
): Promise<{ beforeAfterCases: BeforeAfterCase[] }> {
  return requestJson(`/api/admin/before-after/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function reorderAdminBeforeAfter(
  token: string,
  orderedIds: number[]
): Promise<{ beforeAfterCases: BeforeAfterCase[] }> {
  return requestJson('/api/admin/before-after/reorder', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ orderedIds }),
  });
}

export function deleteAdminBeforeAfter(
  token: string,
  id: number
): Promise<{ beforeAfterCases: BeforeAfterCase[] }> {
  return requestJson(`/api/admin/before-after/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

