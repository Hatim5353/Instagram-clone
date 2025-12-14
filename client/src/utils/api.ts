const API_URL = 'http://localhost:5000/api';

export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token');
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Something went wrong');
  }

  return response.json();
}

export const api = {
  auth: {
    login: (email: string, password: string) =>
      fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      }).then(r => r.json()),
    
    register: (username: string, email: string, password: string) =>
      fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      }).then(r => r.json()),
  },
  
  posts: {
    getFeed: () => fetchWithAuth('/posts/feed'),
    getUserPosts: (userId: string) => fetchWithAuth(`/posts/user/${userId}`),
    getPostById: (id: string) => fetchWithAuth(`/posts/${id}`),
    createPost: (image: string, caption: string) =>
      fetchWithAuth('/posts', {
        method: 'POST',
        body: JSON.stringify({ image, caption }),
      }),
    deletePost: (id: string) =>
      fetchWithAuth(`/posts/${id}`, { method: 'DELETE' }),
    likePost: (id: string) =>
      fetchWithAuth(`/posts/like/${id}`, { method: 'PUT' }),
    unlikePost: (id: string) =>
      fetchWithAuth(`/posts/unlike/${id}`, { method: 'PUT' }),
    addComment: (id: string, text: string) =>
      fetchWithAuth(`/posts/comment/${id}`, {
        method: 'POST',
        body: JSON.stringify({ text }),
      }),
    deleteComment: (postId: string, commentId: string) =>
      fetchWithAuth(`/posts/comment/${postId}/${commentId}`, {
        method: 'DELETE',
      }),
  },
  
  users: {
    getAll: () => fetchWithAuth('/users'),
    getById: (id: string) => fetchWithAuth(`/users/${id}`),
    follow: (id: string) =>
      fetchWithAuth(`/users/follow/${id}`, { method: 'PUT' }),
    unfollow: (id: string) =>
      fetchWithAuth(`/users/unfollow/${id}`, { method: 'PUT' }),
  },
};
