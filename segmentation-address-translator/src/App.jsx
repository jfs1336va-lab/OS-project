import React, { useState } from 'react';
import './App.css';
import SegmentTable from './components/SegmentTable';
import AddressTranslator from './components/AddressTranslator';
import VisualizationPanel from './components/VisualizationPanel';
import ExamplesPanel from './components/ExamplesPanel';

function App() {
  const [currentPage, setCurrentPage] = useState('input'); // 'input' or 'visualization'
  
  const [segments, setSegments] = useState([
    { id: 0, base: 100, limit: 50, name: 'Code' },
    { id: 1, base: 200, limit: 100, name: 'Data' },
    { id: 2, base: 350, limit: 75, name: 'Stack' }
  ]);

  const [selectedSegment, setSelectedSegment] = useState(0);
  const [logicalAddress, setLogicalAddress] = useState(25);
  const [translationResult, setTranslationResult] = useState(null);
  const [animationStep, setAnimationStep] = useState(0);

  const updateSegment = (id, updatedSegment) => {
    setSegments(segments.map(s => s.id === id ? { ...s, ...updatedSegment } : s));
  };

  const addSegment = () => {
    const newId = Math.max(...segments.map(s => s.id), -1) + 1;
    setSegments([...segments, { id: newId, base: 0, limit: 100, name: `Segment ${newId}` }]);
  };

  const deleteSegment = (id) => {
    setSegments(segments.filter(s => s.id !== id));
  };

  const translateAddress = async () => {
    const segment = segments.find(s => s.id === selectedSegment);
    if (!segment) return;

    const offset = logicalAddress;
    const payload = {
      segment_id: selectedSegment,
      offset: offset,
      segments: segments
    };

    try {
      // Try to use backend API first (if available)
      const response = await fetch('http://localhost:8000/api/segmentation/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const result = await response.json();
        setTranslationResult({
          success: result.success,
          segmentId: result.segment_id,
          segmentName: result.segment_name,
          logicalAddress: result.logical_address,
          offset: result.offset,
          base: result.base,
          limit: result.limit,
          physicalAddress: result.physical_address || undefined,
          error: result.error || undefined
        });
      } else {
        // Fallback to local calculation if backend error
        fallbackTranslation(offset, segment);
      }
    } catch (error) {
      // Fallback to local calculation if backend unavailable
      console.log('Backend not available, using local calculation');
      fallbackTranslation(offset, segment);
    }

    setAnimationStep(0);
    setCurrentPage('visualization'); // Go to visualization page
  };

  const fallbackTranslation = (offset, segment) => {
    const isValid = offset < segment.limit;
    
    if (isValid) {
      const physicalAddress = segment.base + offset;
      setTranslationResult({
        success: true,
        segmentId: segment.id,
        segmentName: segment.name,
        logicalAddress: offset,
        offset: offset,
        base: segment.base,
        limit: segment.limit,
        physicalAddress: physicalAddress
      });
    } else {
      setTranslationResult({
        success: false,
        segmentId: segment.id,
        segmentName: segment.name,
        logicalAddress: offset,
        offset: offset,
        base: segment.base,
        limit: segment.limit,
        error: `Address ${offset} exceeds segment limit ${segment.limit}`
      });
    }
  };

  const loadExample = (example) => {
    setSegments(example.segments);
    setSelectedSegment(example.segments[0].id);
    setLogicalAddress(example.address);
    setTranslationResult(null);
    setAnimationStep(0);
    setCurrentPage('input'); // Stay on input page
  };

  const handleReset = () => {
    setTranslationResult(null);
    setAnimationStep(0);
    setCurrentPage('input'); // Go back to input page
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔄 Segmentation Address Translation System</h1>
        <p>Learn how operating systems translate logical addresses to physical addresses using segmentation</p>
      </header>

      {currentPage === 'input' ? (
        // PAGE 1: Input & Setup
        <div className="page page-input">
          <div className="input-container">
            <div className="left-section">
              <SegmentTable 
                segments={segments}
                selectedSegment={selectedSegment}
                onSelectSegment={setSelectedSegment}
                onUpdateSegment={updateSegment}
                onAddSegment={addSegment}
                onDeleteSegment={deleteSegment}
              />
            </div>

            <div className="right-section">
              <AddressTranslator
                segments={segments}
                selectedSegment={selectedSegment}
                logicalAddress={logicalAddress}
                onSelectSegment={setSelectedSegment}
                onSetLogicalAddress={setLogicalAddress}
                onTranslate={translateAddress}
              />

              <ExamplesPanel onLoadExample={loadExample} />
            </div>
          </div>
        </div>
      ) : (
        // PAGE 2: Visualization
        <div className="page page-visualization">
          <button className="btn-back" onClick={handleReset}>
            ← Back to Setup
          </button>
          
          <VisualizationPanel
            translationResult={translationResult}
            animationStep={animationStep}
            onNextStep={() => setAnimationStep(animationStep + 1)}
            onReset={handleReset}
          />
        </div>
      )}
    </div>
  );
}

export default App;
