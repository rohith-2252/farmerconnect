import React from "react";

export default function PostCard({ post }){
  return (
    <article className="card post-card">
      <img src={post.image} alt={post.title} />
      <div className="post-body">
        <div className="post-title">{post.title}</div>
        <div className="post-meta">By {post.author} • {post.location}</div>
        <div className="post-excerpt">{post.excerpt}</div>
        <div className="tags">
          {post.tags.map(t => <span className="tag" key={t}>#{t}</span>)}
        </div>
      </div>
    </article>
  );
}
