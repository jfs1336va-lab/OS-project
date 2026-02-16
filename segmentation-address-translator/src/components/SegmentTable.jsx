import React from 'react';

function SegmentTable({ segments, selectedSegment, onSelectSegment, onUpdateSegment, onAddSegment, onDeleteSegment }) {
  return (
    <div className="panel">
      <h2>📋 Segment Table</h2>
      <div className="segment-list">
        <div style={{ display: 'grid', gridTemplateColumns: '50px 1fr 80px 80px 60px', gap: '10px', padding: '10px', background: '#e8eaf6', borderRadius: '6px', fontWeight: '600', fontSize: '0.9em', marginBottom: '10px' }}>
          <div>ID</div>
          <div>Name</div>
          <div>Base</div>
          <div>Limit</div>
          <div>Action</div>
        </div>
        
        {segments.map(segment => (
          <div
            key={segment.id}
            className={`segment-row ${selectedSegment === segment.id ? 'selected' : ''}`}
            onClick={() => onSelectSegment(segment.id)}
          >
            <div style={{ textAlign: 'center', fontWeight: 'bold' }}>{segment.id}</div>
            <input
              type="text"
              className="segment-input"
              value={segment.name}
              onChange={(e) => onUpdateSegment(segment.id, { name: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              placeholder="Segment name"
            />
            <input
              type="number"
              className="segment-input"
              value={segment.base}
              onChange={(e) => onUpdateSegment(segment.id, { base: parseInt(e.target.value) || 0 })}
              onClick={(e) => e.stopPropagation()}
            />
            <input
              type="number"
              className="segment-input"
              value={segment.limit}
              onChange={(e) => onUpdateSegment(segment.id, { limit: parseInt(e.target.value) || 0 })}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="btn btn-danger"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteSegment(segment.id);
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <button className="btn btn-primary add-button" onClick={onAddSegment}>
        + Add Segment
      </button>
    </div>
  );
}

export default SegmentTable;
