import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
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

export default function PostDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      try {
        const data = await api.posts.getPostById(id as string);
        setPost(data);
      } catch (err) {
        setError('Failed to load post');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleLike = async () => {
    if (!post) return;

    try {
      const isLiked = post.likes.some(like => like._id === user?._id);

      if (isLiked) {
        await api.posts.unlikePost(post._id);
        setPost({
          ...post,
          likes: post.likes.filter(like => like._id !== user?._id)
        });
      } else {
        await api.posts.likePost(post._id);
        setPost({
          ...post,
          likes: [...post.likes, { _id: user?._id }]
        });
      }
    } catch (err) {
      console.error('Failed to like post', err);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !post) return;

    try {
      await api.posts.addComment(post._id, commentText);
      setPost({
        ...post,
        comments: [...post.comments, { text: commentText, user: { _id: user?._id, username: user?.username } }]
      });
      setCommentText('');
    } catch (err) {
      console.error('Failed to add comment', err);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading post...</div>;
  }

  if (error || !post) {
    return <div className="text-center py-12 text-red-500">{error || 'Post not found'}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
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
              onClick={handleLike}
              className="text-2xl hover:opacity-70"
            >
              {post.likes.some(like => like._id === user?._id) ? '❤️' : '🤍'}
            </button>
          </div>

          <p className="font-medium text-sm mb-3">{post.likes.length} likes</p>

          <div className="mb-4">
            <p>
              <span className="font-medium">{post.user.username}</span>
              {' '}
              {post.caption}
            </p>
          </div>

          <div className="border-t border-gray-100 pt-4">
            <h3 className="font-medium mb-4">Comments ({post.comments.length})</h3>

            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {post.comments.map((comment, idx) => (
                <div key={idx} className="text-sm">
                  <span className="font-medium">{comment.user.username}</span>
                  {' '}
                  {comment.text}
                </div>
              ))}
            </div>

            {user && (
              <form onSubmit={handleAddComment} className="flex gap-2 pt-4 border-t border-gray-100">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1 border-0 focus:ring-0 p-0 text-sm bg-transparent"
                />
                <button
                  type="submit"
                  className="text-pink-600 hover:text-pink-700 font-medium text-sm"
                >
                  Post
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
