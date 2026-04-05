import React from "react";

function Message({ msg, currentUser }) {
  const isOwn = msg.user === currentUser;

  return (
    <div className={`message ${isOwn ? "own" : ""}`} text-wrap>      
      <p>{msg.text}</p>
    </div>
  );
}

export default Message;
