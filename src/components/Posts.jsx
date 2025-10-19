import React, { useEffect } from "react";
import "../Posts.css";
import { postsData } from "../redux/posts/posts.actions";
import { useDispatch, useSelector } from "react-redux";

const Posts = () => {
  const { data, loading, error } = useSelector((store) => store.postsManager);
  const dispatch = useDispatch();

  useEffect(() => {
    postsData(dispatch);
  }, []);

  if (loading) return <h4>Loading Posts...</h4>;
  if (error) return <h4>Error loading posts 😢</h4>;

  return (
    <div className="posts-container">
      <h2 className="posts-heading">User Posts</h2>
      {data.map((post) => (
        <div key={post.id} className="post-card">
          <div className="post-header">
            <img
              src={post.avatar}
              alt={post.username}
              className="post-avatar"
            />
            <div>
              <h4 className="post-username">@{post.username}</h4>
              <p className="post-time">{post.time}</p>
            </div>
          </div>
          <p className="post-message">{post.message}</p>
          <div className="post-footer">
            <span>❤️ {post.likes}</span>
            <span>💬 {post.comments}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Posts;
