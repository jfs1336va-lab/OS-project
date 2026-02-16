import React from 'react';

function VisualizationPanel({ translationResult, animationStep, onNextStep, onReset }) {
  if (!translationResult) {
    return (
      <div className="panel">
        <h2>📊 Visualization</h2>
        <div style={{ textAlign: 'center', color: '#999', padding: '40px 20px' }}>
          <p style={{ fontSize: '1.1em' }}>👈 Select a segment and enter an address to see the translation visualization</p>
        </div>
      </div>
    );
  }

  const steps = [
    {
      title: '1. Input Processing',
      description: `Logical Address: ${translationResult.logicalAddress} (Offset: ${translationResult.offset})`,
      detail: `Extracted offset from logical address`
    },
    {
      title: '2. Segment Selection',
      description: `Segment ${translationResult.segmentId}: ${translationResult.segmentName}`,
      detail: `Retrieved segment information from segment table`
    },
    {
      title: '3. Limit Check',
      description: `${translationResult.offset} < ${translationResult.limit} ?`,
      detail: translationResult.success ? '✓ Address is within segment limit' : '✗ Address exceeds segment limit (FAULT)'
    },
    {
      title: '4. Base Translation',
      description: `${translationResult.offset} + ${translationResult.base}`,
      detail: translationResult.success ? `Physical Address: ${translationResult.physicalAddress}` : 'Translation failed due to limit violation'
    }
  ];

  return (
    <div className="panel">
      <h2>📊 Visualization & Steps</h2>
      
      <div className="visualization-area">
        {/* Segment Display */}
        <div className="memory-diagram">
          <h3>Segment Memory Layout</h3>
          <div style={{ marginTop: '15px' }}>
            <div className="memory-block" style={{ background: '#e8eaf6', borderColor: '#667eea' }}>
              <strong>Base Address: {translationResult.base}</strong>
            </div>
            {[...Array(Math.min(5, translationResult.limit))].map((_, i) => (
              <div
                key={i}
                className={`memory-block ${i === translationResult.offset % 5 ? 'highlight' : ''}`}
                style={{
                  background: i === translationResult.offset % 5 ? '#fff3cd' : '#f8f9fa'
                }}
              >
                Address {translationResult.base + i} (Offset {i})
              </div>
            ))}
            {translationResult.limit > 5 && <div style={{ textAlign: 'center', color: '#999' }}>... ({translationResult.limit - 5} more)</div>}
            <div className="memory-block" style={{ background: '#ffe8e8', borderColor: '#ff6b6b' }}>
              <strong>Limit Boundary: {translationResult.base + translationResult.limit}</strong>
            </div>
          </div>
        </div>

        {/* Translation Steps */}
        <div className="translation-steps">
          <h3>Translation Steps</h3>
          {steps.map((step, index) => (
            <div
              key={index}
              className={`step ${index <= animationStep ? 'completed' : ''} ${index === animationStep ? 'active' : ''}`}
            >
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{step.title}</div>
              <div style={{ margin: '5px 0', fontFamily: 'Courier New, monospace', fontSize: '0.95em' }}>
                {step.description}
              </div>
              <div style={{ fontSize: '0.85em', color: '#666', marginTop: '5px' }}>
                {step.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Result Box */}
      <div className={`result-box ${translationResult.success ? '' : 'error'}`}>
        <h3 style={{ marginTop: 0, marginBottom: '15px' }}>
          {translationResult.success ? '✓ Translation Successful' : '✗ Translation Failed'}
        </h3>
        
        <div className="result-row">
          <div className="result-label">Segment ID:</div>
          <div className="result-value">{translationResult.segmentId} ({translationResult.segmentName})</div>
        </div>
        
        <div className="result-row">
          <div className="result-label">Logical Address:</div>
          <div className="result-value">{translationResult.logicalAddress}</div>
        </div>
        
        <div className="result-row">
          <div className="result-label">Offset (within segment):</div>
          <div className="result-value">{translationResult.offset}</div>
        </div>
        
        <div className="result-row">
          <div className="result-label">Segment Base:</div>
          <div className="result-value">{translationResult.base}</div>
        </div>
        
        <div className="result-row">
          <div className="result-label">Segment Limit:</div>
          <div className="result-value">{translationResult.limit}</div>
        </div>

        {translationResult.success && (
          <div className="result-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
            <div className="result-label" style={{ fontWeight: 'bold', fontSize: '1.1em' }}>Physical Address:</div>
            <div className="result-value" style={{ fontWeight: 'bold', fontSize: '1.1em', color: '#667eea' }}>
              {translationResult.physicalAddress}
            </div>
          </div>
        )}

        {translationResult.error && (
          <div className="error-message">
            {translationResult.error}
          </div>
        )}

        {translationResult.success && (
          <div className="success-message">
            Address translation completed successfully. Formula: Base ({translationResult.base}) + Offset ({translationResult.offset}) = Physical Address ({translationResult.physicalAddress})
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
        <button
          className="btn btn-primary"
          onClick={onNextStep}
          disabled={animationStep >= 3}
          style={{ flex: 1, opacity: animationStep >= 3 ? 0.5 : 1 }}
        >
          ▶ Next Step
        </button>
        <button className="btn btn-primary" onClick={onReset} style={{ flex: 1 }}>
          ↻ Reset
        </button>
      </div>
    </div>
  );
}

export default VisualizationPanel;
