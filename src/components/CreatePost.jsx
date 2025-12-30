import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPost } from '../store/slices/postsSlice';

const CreatePost = () => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.posts);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (content.trim().length < 3) {
      alert('Content must be at least 3 characters');
      return;
    }

    dispatch(createPost({ content, image }));
    setContent('');
    setImage('');
  };

  return (
    <div className="create-post-card">
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit} className="create-post-form">
        <div className="form-group">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            rows="4"
            required
            className="post-textarea"
          />
        </div>

        <div className="form-group">
          <input
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Image URL (optional)"
            className="post-image-input"
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? 'Posting...' : 'Post'}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;

