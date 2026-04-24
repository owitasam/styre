import React from 'react'
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPosts } from "../actions/posts.js";

const CollectionsDB = () => {
  const dispatch = useDispatch();
    const { posts, isLoading } = useSelector((state) => state.posts);
  
    useEffect(() => {
      dispatch(getPosts());
    }, [dispatch]);
  
  
  return (
    <div>
      {isLoading ? (
        <p className="text-center text-text-secondary">Loading products...</p>
      ) : posts.length === 0 ? (
        <p className="text-center text-text-secondary">No products available</p>
      ) : (
        <div>
          
        </div>
      )}
    </div>
  )
}

export default CollectionsDB