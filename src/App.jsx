import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { likePost, dislikePost } from './store/postSlice';

function App() {
  const posts = useSelector((state) => state.posts);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">👍 Like / Dislike System</h1>

      <div className="max-w-2xl mx-auto space-y-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white p-6 rounded shadow flex flex-col gap-4"
          >
            <p className="text-lg font-medium">{post.content}</p>

            <div className="flex gap-4 items-center">
              <button
                onClick={() => dispatch(likePost(post.id))}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                👍 Like ({post.likes})
              </button>

              <button
                onClick={() => dispatch(dislikePost(post.id))}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                👎 Dislike ({post.dislikes})
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
