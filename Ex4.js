import React, { useState } from "react";

const Post = ({ title, initialLikes = 0, initialDislikes = 0 }) => {
  const [like, setLike] = useState(initialLikes);
  const [dislike, setDislike] = useState(initialDislikes);

  const Like = () => {
    setLike(like + 1);
  };

  const Dislike = () => {
    setDislike(dislike + 1);
  };

  return (
    <div style={{ border: "1px solid #000", padding: "10px", margin: "10px" }}>
      <h4>{title}</h4>
      <div>
        <button onClick={Like}>👍{like}</button>
        <button onClick={Dislike}>👎{dislike}</button>
      </div>
    </div>
  );
};

const LikeDislikePost = () => {
  const posts = [
    { id: 1, title: "Học ReactJS có khó không?" },
    { id: 2, title: "Props và State là gì?" },
    { id: 3, title: "Lập trình web có vui không?" },
  ];

  return (
    <div>
      <h2> Like/Dislike Post</h2>
      {posts.map((post) => (
        <Post title={post.title} />
      ))}
    </div>
  );
};

export default LikeDislikePost;