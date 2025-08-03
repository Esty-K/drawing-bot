import React, { useEffect, useRef, useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { generateDrawing } from '../services/OpenAIService';
import { Dropdown } from 'primereact/dropdown';


export default function ChatPanel({ prompt, setPrompt, messages, setMessages, commands, setCommands, history, setHistory, index, setIndex, recognitionRef }) {

  const [listening, setListening] = useState(false);
  const [language, setLanguage] = useState('he-IL'); 
  const languageOptions = [
    { label: 'עב', value: 'he-IL' },
    { label: 'En', value: 'en-US' }
  ];

  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    setMessages(prev => [...prev, { from: 'user', text: prompt }]);
      setPrompt("");

    try {
      const result = await generateDrawing(prompt, commands);
      console.log('OpenAI response:', result);

      if (!Array.isArray(result.commands)) return;

      const newCommands = [...commands, ...result.commands];
      const newHistory = [...history.slice(0, index + 1), { commands: newCommands }];

      setCommands(newCommands);
      setHistory(newHistory);
      setIndex(newHistory.length - 1);
      setMessages(prev => [...prev, { from: 'bot', text: result.text }]);
    } catch (error) {
      console.error('Error on submit:', error);
      alert('Error sending. Try again.');
    }
  };
  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
    }
  };
 ;

 
  useEffect(() => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Your browser does not support speech recognition');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = language; 
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);  
    };

    recognition.onend = () => {
      setListening(false); 
    };

    recognition.onresult = (event) => {
      const speechResult = event.results[0][0].transcript;
      setPrompt(prev => prev ? prev + ' ' + speechResult : speechResult);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error);
      setListening(false); 
    };

    recognitionRef.current = recognition;
  }, [language]);


  return (
    <div style={{ width: '30%', borderRight: '1px solid #ccc', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px' }}>
        <h2>Chat</h2>
        {messages.map((m, i) => (
          <div key={i} style={{ background: m.from === 'user' ? '#B2DFDB' : '#EEEEEE', margin: '5px 0', padding: '8px', borderRadius: '4px' }}>
            <strong>{m.from === 'user' ? 'You' : 'Bot'}:</strong> {m.text}
          </div>
        ))}
      </div>
<div style={{ display: 'flex', alignItems: 'center', padding: '10px', gap: '8px' }}>
        <InputText
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Type your prompt..."
          style={{ flex: 1, marginRight: '8px' }}
          onKeyDown={e => { if (e.key === 'Enter') handleSubmit(); }}
        />
        
        <Button label="Send" icon="pi pi-send" onClick={handleSubmit} className="p-button-success" />
  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>

        <Dropdown
          value={language}
          options={languageOptions}
          onChange={e => setLanguage(e.value)}
          placeholder="Select Language"
      style={{ width: '38px', height: '38px' }}
        />
        <Button icon="pi pi-microphone" onClick={startListening} className="p-button-secondary" style={{ marginLeft: '8px' }} disabled={listening}
        />
      </div>

      </div>
    </div>
  );
}