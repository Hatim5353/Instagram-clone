import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/utils/api';
import Link from 'next/link';

interface Post {
  _id: string;
  image: string;
  caption: string;
  likes: any[];
  comments: any[];
  user: {
    _id: string;
    username: string;
    profilePicture?: string;
  };
  createdAt: string;
}

export default function Home() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentText, setCommentText] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (!user) return;

    const fetchFeed = async () => {
      try {
        const data = await api.posts.getFeed();
        setPosts(data);
      } catch (err) {
        setError('Failed to load feed');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, [user]);

  const handleLike = async (postId: string) => {
    try {
      const post = posts.find(p => p._id === postId);
      if (!post) return;

      const isLiked = post.likes.some(like => like._id === user?._id);
      
      if (isLiked) {
        await api.posts.unlikePost(postId);
      } else {
        await api.posts.likePost(postId);
      }

      const updatedPosts = posts.map(p => {
        if (p._id === postId) {
          if (isLiked) {
            return {
              ...p,
              likes: p.likes.filter(like => like._id !== user?._id)
            };
          } else {
            return {
              ...p,
              likes: [...p.likes, { _id: user?._id }]
            };
          }
        }
        return p;
      });
      setPosts(updatedPosts);
    } catch (err) {
      console.error('Failed to like post', err);
    }
  };

  const handleAddComment = async (postId: string) => {
    const text = commentText[postId];
    if (!text?.trim()) return;

    try {
      await api.posts.addComment(postId, text);
      setCommentText({ ...commentText, [postId]: '' });

      const updatedPosts = posts.map(p => {
        if (p._id === postId) {
          return {
            ...p,
            comments: [...p.comments, { text, user: { _id: user?._id, username: user?.username } }]
          };
        }
        return p;
      });
      setPosts(updatedPosts);
    } catch (err) {
      console.error('Failed to add comment', err);
    }
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold mb-4">Welcome to MiniGram</h1>
        <p className="text-gray-600 mb-6">Please login or register to continue</p>
        <div className="space-x-4">
          <Link
            href="/login"
            className="px-6 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 inline-block"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-6 py-2 border border-pink-600 text-pink-600 rounded-lg hover:bg-pink-50 inline-block"
          >
            Register
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center py-12">Loading feed...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-500">{error}</div>;
  }

  return (
    <div className="space-y-6">
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No posts to show. Follow some users to see their posts!</p>
        </div>
      ) : (
        posts.map((post) => (
          <div key={post._id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 flex items-center space-x-3 border-b">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white font-bold">
                {post.user.username.charAt(0).toUpperCase()}
              </div>
              <Link href={`/profile/${post.user._id}`} className="font-medium hover:text-pink-600">
                {post.user.username}
              </Link>
            </div>

            <img
              src={post.image}
              alt={post.caption}
              className="w-full h-96 object-cover"
            />

            <div className="p-4">
              <div className="flex items-center space-x-4 mb-3">
                <button
                  onClick={() => handleLike(post._id)}
                  className="text-2xl hover:opacity-70"
                >
                  {post.likes.some(like => like._id === user?._id) ? '❤️' : '🤍'}
                </button>
                <Link href={`/post/${post._id}`} className="text-2xl hover:opacity-70">
                  💬
                </Link>
              </div>

              <p className="font-medium text-sm mb-2">{post.likes.length} likes</p>

              <div className="mb-3">
                <p>
                  <span className="font-medium">{post.user.username}</span>
                  {' '}
                  {post.caption}
                </p>
              </div>

              {post.comments.length > 0 && (
                <button className="text-gray-500 text-sm mb-3 hover:text-gray-700">
                  View all {post.comments.length} comments
                </button>
              )}

              <div className="pt-3 border-t border-gray-100">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={commentText[post._id] || ''}
                    onChange={(e) => setCommentText({ ...commentText, [post._id]: e.target.value })}
                    className="flex-1 border-0 focus:ring-0 p-0 text-sm bg-transparent"
                  />
                  <button
                    onClick={() => handleAddComment(post._id)}
                    className="text-pink-600 hover:text-pink-700 font-medium text-sm"
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
