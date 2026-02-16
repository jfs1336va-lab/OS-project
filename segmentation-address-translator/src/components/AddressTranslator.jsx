import React from 'react';

function AddressTranslator({ segments, selectedSegment, logicalAddress, onSelectSegment, onSetLogicalAddress, onTranslate }) {
  const currentSegment = segments.find(s => s.id === selectedSegment);

  return (
    <div className="panel">
      <h2>🎯 Address Translator</h2>
      
      <div className="control-group">
        <label htmlFor="segment-select">Select Segment:</label>
        <select
          id="segment-select"
          className="segment-selector"
          value={selectedSegment}
          onChange={(e) => onSelectSegment(parseInt(e.target.value))}
        >
          {segments.map(segment => (
            <option key={segment.id} value={segment.id}>
              Segment {segment.id} - {segment.name} (Base: {segment.base}, Limit: {segment.limit})
            </option>
          ))}
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="address-input">Logical Address (offset):</label>
        <input
          id="address-input"
          type="number"
          className="address-input"
          value={logicalAddress}
          onChange={(e) => onSetLogicalAddress(parseInt(e.target.value) || 0)}
          min="0"
        />
        {currentSegment && (
          <small style={{ color: '#666', display: 'block', marginTop: '5px' }}>
            Valid range: 0 - {currentSegment.limit - 1}
          </small>
        )}
      </div>

      <button className="btn btn-success" onClick={onTranslate} style={{ width: '100%', padding: '12px' }}>
        🔄 Translate Address
      </button>

      {currentSegment && (
        <div style={{ marginTop: '15px', padding: '12px', background: '#e8eaf6', borderRadius: '8px', fontSize: '0.95em' }}>
          <p><strong>Current Segment Info:</strong></p>
          <p>Segment ID: <code>{currentSegment.id}</code></p>
          <p>Name: <code>{currentSegment.name}</code></p>
          <p>Base Address: <code>{currentSegment.base}</code></p>
          <p>Limit: <code>{currentSegment.limit}</code></p>
        </div>
      )}
    </div>
  );
}

export default AddressTranslator;
