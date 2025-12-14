import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/utils/api';
import Link from 'next/link';

interface UserProfile {
  _id: string;
  username: string;
  email: string;
  profilePicture?: string;
  followers: any[];
  following: any[];
}

interface Post {
  _id: string;
  image: string;
  caption: string;
  likes: any[];
  comments: any[];
}

export default function Profile() {
  const router = useRouter();
  const { id } = router.query;
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchProfile = async () => {
      try {
        const userData = await api.users.getById(id as string);
        setProfile(userData);
        setIsFollowing(userData.followers.some((f: any) => f._id === currentUser?._id));

        const postsData = await api.posts.getUserPosts(id as string);
        setPosts(postsData);
      } catch (err) {
        setError('Failed to load profile');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id, currentUser]);

  const handleFollowToggle = async () => {
    if (!profile) return;

    try {
      if (isFollowing) {
        await api.users.unfollow(profile._id);
        setIsFollowing(false);
      } else {
        await api.users.follow(profile._id);
        setIsFollowing(true);
      }
    } catch (err) {
      console.error('Failed to toggle follow', err);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading profile...</div>;
  }

  if (error || !profile) {
    return <div className="text-center py-12 text-red-500">{error || 'Profile not found'}</div>;
  }

  const isOwnProfile = currentUser?._id === profile._id;

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-6">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white text-3xl font-bold">
              {profile.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">{profile.username}</h1>
              <p className="text-gray-600">{profile.email}</p>
            </div>
          </div>

          {!isOwnProfile && currentUser && (
            <button
              onClick={handleFollowToggle}
              className={`px-6 py-2 rounded-lg font-medium ${
                isFollowing
                  ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  : 'bg-pink-600 text-white hover:bg-pink-700'
              }`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          )}
        </div>

        <div className="flex space-x-8">
          <div className="text-center">
            <p className="text-2xl font-bold">{posts.length}</p>
            <p className="text-gray-600">Posts</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{profile.followers.length}</p>
            <p className="text-gray-600">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{profile.following.length}</p>
            <p className="text-gray-600">Following</p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Posts</h2>
        {posts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500">No posts yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <Link
                key={post._id}
                href={`/post/${post._id}`}
                className="relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-64 object-cover group-hover:opacity-75 transition-opacity"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-center">
                    <p className="text-2xl font-bold">{post.likes.length}</p>
                    <p className="text-sm">likes</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
