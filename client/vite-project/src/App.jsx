
import './App.css'
import { io } from "socket.io-client"
import { useEffect, useState } from 'react';
import JoinChatRoom from './components/joinChatRoom';
import ChatWindow from './components/chatWindow';

let socket = io("http://localhost:3001");
function App() {
  let [userName, setUserName] = useState("");
  let [roomID, setRoomID] = useState("");

  let [isInRoom, setIsInRoom] = useState(false);
  useEffect(() => {
    socket.on("connect", () => {
      console.log("user connected");
    })
    return () => {
      socket.off("connect");
    }
  },[]);
  let handleJoinRoom = ()=>{
    console.log(userName);
    console.log(roomID);
    setIsInRoom(true);
    socket.emit("user-join-room", {userName, roomID});
  }
  return (
    <>
      {isInRoom ? <ChatWindow userName = {userName} roomID = {roomID} socket={socket}/> : <JoinChatRoom onJoin={handleJoinRoom} username={userName} roomID={roomID} setUserName={setUserName} setRoomID={setRoomID}/>}
    </>
  )
}

export default App
