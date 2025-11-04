import React from "react";
import posts from "../data/samplePosts";
import PostCard from "./PostCard";

export default function Dashboard(){
  return (
    <div>
      <div className="page-header">
        <h2>Farmer Success Stories</h2>
        <button className="cta">Share Your Story</button>
      </div>

      <section className="posts-grid">
        {posts.map((p,i)=> <PostCard key={i} post={p} />)}
      </section>
    </div>
  );
}
