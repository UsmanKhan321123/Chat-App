// import React, { useEffect } from 'react'
// import { getFormatedTime } from '../utils'
// import { v4 as uuidv4 } from 'uuid';
// const ChatWindow = ({ userName, roomID, socket }) => {
//   let [currentMessage, setCurrentMessage] = React.useState("");
//   let [allMessages, setAllMessages] = useState([]);
//   let [activityMessage, setActivityMessage] = useState("");

//   let handleInput = (e) => {
//     let value = e.target.value;
//     setCurrentMessage(value)
//   };

//   let handleSubmit = (e) => {
//     let userid = uuidv4();
//     e.preventDefault();
//     setAllMessages(prevMsgs => [...prevMsgs, { "id": userid, text: currentMessage, user: userName }]);

//     socket.emit("send-message", { id: userid, text: currentMessage, user: userName, roomID: roomID });
//     setCurrentMessage("");
//   }
//   useEffect(() => {

//     socket.on("message", ({ user, text, type }) => {
//       let uid = uuidv4()
//       setAllMessages(prevMessages => [...prevMessages, { user, text, type, id: uid }])

//     })
//     return () => {
//       socket.off("message")
//     }

//   }, [])
//   return (
//     <div>
//       <div>
//         <h1>Room Name : {roomID}</h1>
//         <h3>Welcome : {userName}</h3>
//       </div>
//       <div>
//         {allMessages.map((message, ind) => {
//           let { id, text, type, user } = message || {};
//           if (type === "notif") {
//             return <div>{text}</div>
//           } else {
//             return <div key={ind} className={user === userName ? "my-message" : "other-message"}>{user}:{text}</div>
//           }
//         })}
//       </div>
//       <div>{getFormatedTime()}</div>
//       <form action="" onSubmit={handleSubmit}>
//         <input type="text" placeholder='Enter your message' value={currentMessage} onchange={handleInput} />
//         <button type='submit'></button>
//       </form>
//     </div>
//   )
// }

// export default ChatWindow;

import { useEffect, useState } from 'react'
import getFormatedTime from '../utils.js'
import { v4 as uuidv4 } from 'uuid';

const ChatWindow = ({ userName, roomID, socket }) => {
  let [currentMessage, setCurrentMessage] = useState("");
  let [activityMessage, setActivityMessage] = useState("");
  let [allMessages, setAllMessages] = useState([]);

  let handleInput = (e) => {
    setCurrentMessage(e.target.value);
  };

  let handleInputChange = () => {
    socket.emit("user-typing", { userName, roomID })


  }
  let handleSubmit = (e) => {
    e.preventDefault();
    if (!currentMessage.trim()) return;

    let userid = uuidv4();

    setAllMessages(prev => [
      ...prev,
      { id: userid, text: currentMessage, user: userName }
    ]);

    socket.emit("send-message", {
      id: userid,
      text: currentMessage,
      user: userName,
      roomID
    });

    setCurrentMessage("");
  };
  useEffect(() => {

    let timer;

    socket.on("user-typing", (userName) => {
      setActivityMessage(`${userName} is typing...`)
      clearTimeout(timer)
      timer = setTimeout(() => {
        setActivityMessage("")
      }, 1000)
    })
    return () => {
      socket.off("user-typing")
    }
  }, [])
  useEffect(() => {
    socket.on("message", ({ user, text, type }) => {
      setAllMessages(prev => [
        ...prev,
        { id: uuidv4(), user, text, type }
      ]);
    });


    return () => socket.off("message");
  }, [socket]);


  useEffect(() => {
    socket.on("user-join-room", (message) => {
      let uid = uuidv4()
      setAllMessages(prev => [...prev, {
        id: uid,
        type: "notif",
        text: message
      }])
    })
    return () => {
      socket.off("user-join-room")
    }
  }, [])


  useEffect(() => {
    let handelBeforeUnload = () => {

      let userid = uuidv4();
      socket.emit("user-left-room", {
        id: userid,
        text: currentMessage,
        user: userName,
        roomID
      });


    }
    window.addEventListener("beforeunload", handelBeforeUnload)

    return () => window.removeEventListener("beforeunload", handelBeforeUnload)

  }, [])


  return (
    <div className="chat-container">

      <div className="chat-header">
        <h2>Room: {roomID}</h2>
        <span>Welcome, {userName} 👋</span>
      </div>

      <div className="chat-messages">
        {allMessages.map((msg) => {
          if (msg.type === "notif") {
            return (
              <div key={msg.id} className="chat-notif">
                {msg.text}
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`chat-message ${msg.user === userName ? "my-message" : "other-message"
                }`}
            >
              <span className="chat-user">{msg.user}</span>
              <p className="chat-text">{msg.text}</p>
            </div>
          );
        })}
      </div>

      <div className="chat-time">{getFormatedTime()}</div>
      <div>{activityMessage}</div>
      <form className="chat-input-area" onChange={handleInputChange} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Type your message..."
          value={currentMessage}
          onChange={handleInput}
        />
        <button type="submit">Send</button>
      </form>

    </div>
  );
};

export default ChatWindow;
