import { useEffect, useRef, useState } from "react";
import socket from "../socket/socket";
import Message from "./Message";
import InputBox from "./InputBox";
import NameInput from "./NameInput";
import "../styles/styles.css";
 function Chat(){
    const[messages,setMessages]=useState([]);
    const[username, setUsername]=useState("");
    const hasJoinedRef = useRef(false);
    useEffect (()=>{
        const handleMessage = (msg) => {
            setMessages((prev)=>[...prev,msg]);
        };
        socket.on("message", handleMessage);
        return ()=>{
            socket.off("message", handleMessage);
        };
    },[]);

    const handleJoin = (name) => {
        if (hasJoinedRef.current) return;
        const trimmedName = name.trim();
        if (!trimmedName) return;

        hasJoinedRef.current = true;
        setUsername(trimmedName);
        socket.emit("join", trimmedName);
    };

    const sendMessage=(text)=>{
        socket.emit("sendMessage",text);
    };

    if (!username) {
        return (
            <div className="chat-container">
                <NameInput onSubmit={handleJoin} />
            </div>
        );
    }

    return(
        <div className="chat-container">
                {messages.map((msg,index)=>(
                    <Message key={index} msg={msg} currentUser={username}/>
                ))}
            <InputBox sendMessage={sendMessage}/>
        </div>
          
    )
}

export default Chat;
