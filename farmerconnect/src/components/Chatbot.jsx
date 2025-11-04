import React, { useState, useRef, useEffect } from "react";

export default function Chatbot({ user }){
  const [messages, setMessages] = useState([
    { id:1, from:"bot", text:`வணக்கம்  ${user?.name || "விவசாயியே"}! உங்களுக்கு எப்படி உதவலாம்?` }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const fileRef = useRef();

  useEffect(()=> {
    // scroll to bottom if needed (simple)
    const el = document.querySelector(".chat-messages");
    if(el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  function send(){
    if(!input.trim()) return;
    setMessages(m => [...m, { id:Date.now(), from:"user", text:input }]);
    setInput("");
    // demo typing
    setTyping(true);
    setTimeout(()=> {
      setTyping(false);
      setMessages(m => [...m, { id:Date.now()+1, from:"bot", text:"(Demo) Bot will be connected here. Your query received." }]);
    }, 900);
  }

  function onFile(e){
    const f = e.target.files[0];
    if(!f) return;
    setMessages(m => [...m, { id:Date.now(), from:"user", text:`Uploaded: ${f.name}` }]);
    // send to backend later via FormData
  }

  return (
    <div className="card chat-panel">
      <div className="chat-header">
        <div style={{fontWeight:600}}>AI Assistant</div>
        <div className="small" style={{marginLeft:8}}>Ask by text, image, or voice</div>
      </div>

      <div className="chat-messages" id="chat-area">
        {messages.map(m => (
          <div key={m.id} className={`msg ${m.from==='bot' ? 'bot' : 'user'}`}>{m.text}</div>
        ))}
        {typing && <div className="msg bot"><span className="dots"><span></span><span></span><span></span></span></div>}
      </div>

      <div className="chat-input">
        <input type="file" accept="image/*,audio/*" ref={fileRef} style={{display:'none'}} onChange={onFile} />
        <button className="icon-btn" onClick={()=>fileRef.current.click()}>📎</button>
        <input type="text" placeholder="Type your question here..." value={input} onChange={(e)=>setInput(e.target.value)} onKeyDown={(e)=>{ if(e.key==='Enter') send(); }} />
        <div className="chat-actions">
          <button className="icon-btn">🎤</button>
          <button className="btn-primary" onClick={send}>✓</button>
        </div>
      </div>
    </div>
  );
}
