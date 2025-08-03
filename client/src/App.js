import React, { useState, useEffect, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Panel } from 'primereact/panel';
import { Dropdown } from 'primereact/dropdown';
import ChatPanel from './components/Chat';
import Drawing from './components/Drawing';
import Buttons from './components/Button';
import { Route, Router, Routes } from 'react-router-dom';
import Auth from './components/Auth';

export default function App() {
  const recognitionRef = useRef(null);
  const [prompt, setPrompt] = useState("");
  const [commands, setCommands] = useState([]);
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [index, setIndex] = useState(-1);
  const [selectedDrawingId, setSelectedDrawingId] = useState(null);
  const [drawings, setDrawings] = useState([]);

  const canvasRef = useRef(null);
  const [user, setUser] = useState(() => {
    const storedId = localStorage.getItem('userId');
    return storedId ? { id: storedId } : null;
  });

  useEffect(() => {
    if (index >= 0 && index < history.length) {
      setCommands(history[index].commands);
    }
  }, [index, history]);
  useEffect(() => {
    const pendingDrawing = sessionStorage.getItem('pendingDrawing');
    if (pendingDrawing) {
      setCommands(JSON.parse(pendingDrawing));
      setHistory([{ commands: JSON.parse(pendingDrawing) }]);
      setIndex(0);
      sessionStorage.removeItem('pendingDrawing');
    }
  }, []);

  return (


    <Routes>
      <Route path="/login" element={<Auth setUser={setUser}  />} />
      <Route path="/" element={
<div style={{ display: 'flex', height: '100vh', background: '#E0F7F1', overflow: 'hidden' }}>
          <ChatPanel prompt={prompt} setPrompt={setPrompt} messages={messages} setMessages={setMessages} commands={commands} setCommands={setCommands} history={history} setHistory={setHistory} index={index} setIndex={setIndex} recognitionRef={recognitionRef}></ChatPanel>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Buttons user={user} setUser={setUser} commands={commands} setCommands={setCommands} prompt={prompt} setPrompt={setPrompt} messages={messages} setMessages={setMessages} history={history} setHistory={setHistory} index={index} setIndex={setIndex} drawings={drawings} setDrawings={setDrawings} setSelectedDrawingId={setSelectedDrawingId} canvasRef={canvasRef}></Buttons>
            <Drawing commands={commands} canvasRef={canvasRef} />
          </div>
        </div>
      } />
    </Routes>
  );
}

