import React, { useEffect, useRef, useState } from 'react';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { useLocation, useNavigate } from 'react-router-dom';
  import { saveDrawing } from '../services/DrawingService';
  import { getDrawingCommandsById } from '../services/DrawingService';
import { getDrawingsByUserId } from '../services/DrawingService';


export default function Buttons({
  prompt, setPrompt,
  messages, setMessages,
  commands, setCommands,
  history, setHistory,
  index, setIndex,
  selectedDrawingId, setSelectedDrawingId,
  drawings, setDrawings,
  canvasRef,
  user, setUser

}) {

  const navigate = useNavigate();
  const location = useLocation();

  const undo = () => { if (index > 0) setIndex(index - 1); };
  const redo = () => { if (index < history.length - 1) setIndex(index + 1); };
  const clearAll = () => {
    setPrompt("");
    setCommands([]);
    setHistory([]);
    setMessages([]);
    setIndex(-1);
  };


const handleSaveDrawing = async () => {
  if (!user) {
    sessionStorage.setItem('pendingDrawing', JSON.stringify(commands));
    alert("Please log in to save your drawing.");
    navigate('/login', { state: { from: location.pathname } });
    return;
  }

  const title = window.prompt("Enter drawing title:");
if (!title) {
  alert("You must enter a name for the drawing before saving");
  return;
}

  const drawing = {
    userId: localStorage.getItem('userId'),
    title,
    drawingCommands: commands
  };

  try {
    const res = await saveDrawing(drawing);
    if (res.status === 200 || res.status === 201) {
      alert("Drawing saved successfully!");
           await fetchUserDrawings()

    } else {
      alert("Failed to save drawing.");
    }
  } catch (err) {
    console.error("Error saving drawing:", err);
    alert("Error saving drawing.");
  }
};


  const printCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      alert("Canvas does not exist yet.");
      return;
    }
    const dataUrl = canvas.toDataURL('image/png');
    const win = window.open('', '_blank');
    win.document.write(`
    <html><head><title>Print</title></head><body>
    <img src="${dataUrl}" style="max-width:100%;" />
    <script>
      window.onload = () => {
        window.print();
        window.onafterprint = () => window.close();
      };
    </script></body></html>`);
    win.document.close();
  };



const handleDrawingSelect = async (drawingId) => {
  try {
    setSelectedDrawingId(drawingId);
    const drawing = await getDrawingCommandsById(drawingId);

    console.log(drawing);

    setCommands(drawing);
    setHistory([{ commands: drawing }]);
    setIndex(0);
  } catch (err) {
    console.error("Error loading drawing:", err);
    alert("Failed to load drawing.");
  }
};




  const fetchUserDrawings = async () => {
  const userId = localStorage.getItem('userId');
  if (!userId) return;

  try {
    const data = await getDrawingsByUserId(userId);
    setDrawings(data);
  } catch (error) {
    console.error("Error loading drawings:", error);
  }
};
  useEffect(() => {
    fetchUserDrawings();
  }, [user]);

  const openNewTab = () => {
    window.open(window.location.href, '_blank');
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', gap: '0.5rem', padding: '1rem', justifyContent: 'center', background: '#E0F7F1' }}>               <Dropdown
        value={selectedDrawingId}
        onChange={(e) => handleDrawingSelect(e.value)}
        options={drawings.map(d => ({ label: d.title, value: d.id }))}
        placeholder="Select an existing drawing"
        style={{ minWidth: '200px' }}
      />
        <Button
          label="Add drawing"
          icon="pi pi-plus"
          className="p-button-help"
          onClick={openNewTab}
        />

        <Button label="Save" icon="pi pi-save" onClick={handleSaveDrawing} className="p-button-info" />
        <Button label="Undo" icon="pi pi-undo" onClick={undo} className="p-button-warning" />
        <Button label="Redo" icon="pi pi-refresh" onClick={redo} className="p-button-warning" />
        <Button label="Clear" icon="pi pi-trash" onClick={clearAll} className="p-button-danger" />
        <Button label="Print" icon="pi pi-print" onClick={printCanvas} className="p-button-secondary" />
        {user ? (
          <Button label="Logout" icon="pi pi-sign-out" className="p-button-secondary"
            onClick={() => {
              localStorage.removeItem('userId');
              setUser(null);
              setDrawings([]);
            }}
          />
        ) : (
          <Button label="Login" icon="pi pi-sign-in" className="p-button-secondary"
            onClick={() => window.location.href = '/login'}
          />
        )}

      </div>
    </div>
  );
}
