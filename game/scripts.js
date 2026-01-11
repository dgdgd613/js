import React, { useState } from 'react';
import { ThumbsUp, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';

const FacebookPost = ({ user, timestamp, content, image }) => {
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [commentsList, setCommentsList] = useState([]);

  const handleLike = () => {
    setLikes(isLiked ? likes - 1 : likes + 1);
    setIsLiked(!isLiked);
  };

  const addComment = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      setCommentsList([...commentsList, comment]);
      setComment("");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-lg shadow-sm my-4 font-sans">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {user[0]}
          </div>
          <div>
            <p className="font-semibold text-sm hover:underline cursor-pointer">{user}</p>
            <p className="text-xs text-gray-500">{timestamp}</p>
          </div>
        </div>
        <MoreHorizontal className="text-gray-500 cursor-pointer" />
      </div>

      {/* Post Content */}
      <div className="px-3 pb-2 text-sm text-gray-800">
        {content}
      </div>
      
      {image && (
        <img src={image} alt="Post content" className="w-full h-auto border-y border-gray-100" />
      )}

      {/* Engagement Stats */}
      <div className="flex justify-between px-3 py-2 text-gray-500 text-xs border-b border-gray-100">
        <span>{likes} Likes</span>
        <span>{commentsList.length} Comments</span>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-around p-1">
        <button 
          onClick={handleLike}
          className={`flex items-center space-x-2 w-full justify-center py-2 rounded-md hover:bg-gray-100 transition ${isLiked ? 'text-blue-600' : 'text-gray-600'}`}
        >
          <ThumbsUp size={18} /> <span className="text-sm font-medium">Like</span>
        </button>
        <button className="flex items-center space-x-2 w-full justify-center py-2 rounded-md hover:bg-gray-100 text-gray-600 transition">
          <MessageCircle size={18} /> <span className="text-sm font-medium">Comment</span>
        </button>
      </div>

      {/* Comment Section */}
      <div className="p-3 bg-gray-50 rounded-b-lg">
        {commentsList.map((c, i) => (
          <div key={i} className="bg-gray-200 rounded-2xl px-3 py-1 mb-2 text-xs w-fit">
            <span className="font-bold mr-1">User:</span> {c}
          </div>
        ))}
        <form onSubmit={addComment} className="mt-2">
          <input 
            type="text" 
            placeholder="Write a comment..." 
            className="w-full bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </form>
      </div>
    </div>
  );
};

export default FacebookPost;