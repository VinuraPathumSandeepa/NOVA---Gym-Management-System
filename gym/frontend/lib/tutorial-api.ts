export type TutorialCategory = {
  id: string;
  name: string;
  description?: string;
  thumbnailImageUrl?: string;
  videoCount?: number;
};

export type TutorialVideo = {
  id: string;
  title: string;
  description?: string;
  categoryId: string;
  youtubeUrl: string;
  thumbnailImageUrl?: string;
  durationSeconds: number;
  watchedSeconds?: number;
  completed?: boolean;
  lastWatchedAt?: string | null;
  progressPercent?: number;
};

const API_BASE_URL = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/+$/, '');

async function request<T>(path: string, token: string, method = 'GET', body?: unknown): Promise<T> {
  if (!API_BASE_URL) throw new Error('EXPO_PUBLIC_API_URL is missing.');
  const response = await fetch(`${API_BASE_URL}/api/tutorials${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Tutorial request failed.');
  return data as T;
}

type CategoryInput = Pick<TutorialCategory, 'name' | 'description'>;
type VideoInput = Pick<TutorialVideo, 'title' | 'description' | 'categoryId' | 'youtubeUrl'>;

export const tutorialApi = {
  listCategories: (token: string) => request<{ categories: TutorialCategory[] }>('/categories', token),
  createCategory: (body: CategoryInput, token: string) => request('/categories', token, 'POST', body),
  updateCategory: (id: string, body: CategoryInput, token: string) => request(`/categories/${id}`, token, 'PATCH', body),
  deleteCategory: (id: string, token: string) => request(`/categories/${id}`, token, 'DELETE'),
  listVideos: (token: string, categoryId?: string) =>
    request<{ videos: TutorialVideo[] }>(`/videos${categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : ''}`, token),
  getVideo: (id: string, token: string) =>
    request<{ video: TutorialVideo; progress: Required<Pick<TutorialVideo, 'watchedSeconds' | 'completed' | 'lastWatchedAt' | 'progressPercent'>> }>(`/videos/${id}`, token),
  createVideo: (body: VideoInput, token: string) => request('/videos', token, 'POST', body),
  updateVideo: (id: string, body: VideoInput, token: string) => request(`/videos/${id}`, token, 'PATCH', body),
  deleteVideo: (id: string, token: string) => request(`/videos/${id}`, token, 'DELETE'),
  updateProgress: (id: string, body: { watchedSeconds: number; durationSeconds: number }, token: string) =>
    request<{ progress: Required<Pick<TutorialVideo, 'watchedSeconds' | 'completed' | 'lastWatchedAt' | 'progressPercent'>> }>(`/videos/${id}/progress`, token, 'PATCH', body),
};
