import React from 'react'
import "../App.css"
const JoinChatRoom = ({ onJoin, username, roomID, setUserName, setRoomID }) => {

  let handleSubmit = (e) => {
    e.preventDefault();
    onJoin();
  }
  return (
    <div className="join-container">
      <h1>Join a Room</h1>

      <form className="join-form" onSubmit={handleSubmit}>
        <input type="text" required placeholder="Enter Name" onChange={(e) => { setUserName(e.target.value) }} value={username} />
        <input type="text" required placeholder="Enter Room ID" onChange={(e) => { setRoomID(e.target.value) }} value={roomID} />
        <button type="submit" >Join Chat</button>
      </form>
    </div>
  )
}

export default JoinChatRoom;
