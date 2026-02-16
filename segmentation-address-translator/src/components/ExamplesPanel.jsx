import React from 'react';

function ExamplesPanel({ onLoadExample }) {
  const examples = [
    {
      title: 'Valid Translation',
      description: 'Address within segment limit',
      segments: [
        { id: 0, base: 100, limit: 50, name: 'Code' },
        { id: 1, base: 200, limit: 100, name: 'Data' }
      ],
      address: 25
    },
    {
      title: 'Boundary Check',
      description: 'Address near the limit',
      segments: [
        { id: 0, base: 0, limit: 100, name: 'Segment 0' },
        { id: 1, base: 150, limit: 50, name: 'Segment 1' }
      ],
      address: 99
    },
    {
      title: 'Limit Violation',
      description: 'Address exceeds segment limit',
      segments: [
        { id: 0, base: 100, limit: 50, name: 'Code' }
      ],
      address: 75
    },
    {
      title: 'Zero Offset',
      description: 'Accessing the base address',
      segments: [
        { id: 0, base: 1000, limit: 256, name: 'Stack' }
      ],
      address: 0
    },
    {
      title: 'Large Segment',
      description: 'Large segment with big limit',
      segments: [
        { id: 0, base: 0, limit: 1000, name: 'Memory' }
      ],
      address: 512
    },
    {
      title: 'Multiple Segments',
      description: 'Complex memory layout',
      segments: [
        { id: 0, base: 0, limit: 100, name: 'Kernel' },
        { id: 1, base: 200, limit: 300, name: 'User Data' },
        { id: 2, base: 600, limit: 200, name: 'Stack' },
        { id: 3, base: 900, limit: 100, name: 'Heap' }
      ],
      address: 150
    }
  ];

  return (
    <div className="panel">
      <h2>📚 Examples</h2>
      <div>
        {examples.map((example, index) => (
          <div
            key={index}
            className="example-item"
            onClick={() => onLoadExample(example)}
          >
            <div className="example-title">
              {example.title}
            </div>
            <div className="example-description">
              {example.description}
            </div>
            <small style={{ color: '#999', marginTop: '5px', display: 'block' }}>
              {example.segments.length} segment(s) • Address: {example.address}
            </small>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px', padding: '15px', background: '#e8f5e9', borderRadius: '8px', borderLeft: '4px solid #51cf66' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>💡 How to Use:</h4>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.9em', color: '#333' }}>
          <li>Click an example to load pre-configured segments</li>
          <li>Modify segments by editing values in the table</li>
          <li>Enter a logical address and click "Translate"</li>
          <li>Watch the step-by-step translation process</li>
        </ul>
      </div>
    </div>
  );
}

export default ExamplesPanel;
