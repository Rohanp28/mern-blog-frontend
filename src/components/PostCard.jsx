import { useDispatch, useSelector } from 'react-redux';
import { toggleLike } from '../store/slices/postsSlice';
import { format } from 'date-fns';

const PostCard = ({ post }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const isLiked = user && post.likes && post.likes.some(
    (likeId) => likeId.toString() === user.id.toString()
  );

  const handleLike = () => {
    if (!user) {
      alert('Please login to like posts');
      return;
    }
    dispatch(toggleLike(post._id));
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy • h:mm a');
    } catch {
      return dateString;
    }
  };

  // Handle author - could be populated object or ID string
  const getAuthorName = () => {
    if (typeof post.author === 'object' && post.author !== null) {
      return post.author.name || 'Unknown User';
    }
    return 'Unknown User';
  };

  const getAuthorInitial = () => {
    if (typeof post.author === 'object' && post.author !== null) {
      return post.author.name?.charAt(0).toUpperCase() || 'U';
    }
    return 'U';
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-author-info">
          <div className="author-avatar">
            {getAuthorInitial()}
          </div>
          <div className="author-details">
            <h3 className="author-name">{getAuthorName()}</h3>
            <p className="post-date">{formatDate(post.createdAt)}</p>
          </div>
        </div>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
        {post.image && (
          <div className="post-image-container">
            <img src={post.image} alt="Post" className="post-image" />
          </div>
        )}
      </div>

      <div className="post-footer">
        <button
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
          disabled={!user}
          title={!user ? 'Login to like posts' : ''}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={isLiked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          <span>{post.likes?.length || 0} {post.likes?.length === 1 ? 'like' : 'likes'}</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;

