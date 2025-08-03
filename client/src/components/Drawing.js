import React from 'react';
import { Panel } from 'primereact/panel';
import DrawingCanvas from './DrawingCanvas';

export default function Drawing({ commands,canvasRef }) {

  return (
    <Panel header="🎨 Draw with Text" style={{ margin: '1rem', flex: 1 }}>
      <div style={{
        border: '2px dashed #ccc',
        borderRadius: '8px',
        padding: '12px',
        background: '#fff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%'
      }}>
        <DrawingCanvas commands={commands}  canvasRef={canvasRef}/>
      </div>
    </Panel>
  );
}
