import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 1, content: 'React is awesome!', likes: 0, dislikes: 0 },
  { id: 2, content: 'Redux Toolkit makes state easy.', likes: 0, dislikes: 0 },
  { id: 3, content: 'TailwindCSS is great for styling.', likes: 0, dislikes: 0 },
];

const postSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    likePost: (state, action) => {
      const post = state.find(p => p.id === action.payload);
      if (post) post.likes += 1;
    },
    dislikePost: (state, action) => {
      const post = state.find(p => p.id === action.payload);
      if (post) post.dislikes += 1;
    },
  },
});

export const { likePost, dislikePost } = postSlice.actions;
export default postSlice.reducer;
