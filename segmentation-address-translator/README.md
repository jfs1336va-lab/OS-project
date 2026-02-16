# Segmentation Address Translation System

## 🎯 Project Overview

An interactive educational system that demonstrates how operating systems translate logical addresses to physical addresses using segmentation memory management techniques.

## 🎨 Frontend Features

### 1. **Interactive Segment Table**
- View and modify segment properties (Base, Limit)
- Add/Remove segments dynamically
- Visual highlighting of selected segments
- Real-time validation

### 2. **Address Translator**
- Select segments from dropdown
- Enter logical addresses (offsets)
- Real-time validation against segment limits
- Clear display of current segment information

### 3. **Step-by-Step Visualization**
- Visual memory layout diagram
- 4-step translation process:
  1. Input Processing
  2. Segment Selection
  3. Limit Check (Critical for validity)
  4. Base Translation (Calculate physical address)
- Animation-based step progression

### 4. **Error Detection & Feedback**
- Validates address against segment limit
- Provides clear error messages for limit violations
- Shows successful translations with complete details

### 5. **Pre-built Examples**
- Valid translation example
- Boundary check scenario
- Limit violation scenario
- Zero offset access
- Large segment handling
- Multiple segment complexity

### 6. **Responsive Design**
- Works on desktop, tablet, and mobile
- Beautiful gradient UI with smooth animations
- Clear visual hierarchy

## 📐 Segmentation Address Translation Process

```
Logical Address = Segment ID | Offset

Translation Steps:
1. Extract Segment ID and Offset from Logical Address
2. Look up Segment in Segment Table
3. Verify: Offset < Segment Limit
   ✓ If valid: Continue to step 4
   ✗ If invalid: Segment Fault (error)
4. Physical Address = Segment Base + Offset
```

## 🚀 Getting Started

### Frontend Setup

```bash
cd segmentation-address-translator
npm install
npm start
```

The application will open at `http://localhost:3000`

### Backend Setup (Optional)

```bash
cd backend
npm install
npm start
```

Backend API will run at `http://localhost:5000`

## 📚 Key Concepts Demonstrated

### Memory Segmentation
- How segments divide memory into logical units
- Base address: Starting physical address of segment
- Limit: Maximum offset within segment
- Segment table: Maps segment IDs to base/limit pairs

### Address Translation
- Logical address (from program perspective)
- Physical address (actual memory location)
- Offset calculation within segment boundaries

### Protection Mechanism
- Segment limit checking prevents memory access violations
- Generates segment fault if limit exceeded
- Ensures memory protection and isolation

### Data Structures
- Segment table entries
- Address components
- Translation verification

## 🛠️ Architecture

```
segmentation-address-translator/
├── src/
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Styling
│   ├── components/
│   │   ├── SegmentTable.jsx    # Segment management
│   │   ├── AddressTranslator.jsx # Address input/selection
│   │   ├── VisualizationPanel.jsx # Translation visualization
│   │   └── ExamplesPanel.jsx   # Example scenarios
│   └── index.js                # Entry point
├── package.json
└── README.md

backend/
├── server.js                   # Express server
├── routes/
│   └── segmentation.js        # Translation API endpoints
├── models/
│   └── segmentationEngine.js  # Core translation logic
├── package.json
└── README.md
```

## 🔧 Interactive Features Explained

### Real-time Validation
- As you enter an address, the system immediately checks bounds
- Visual feedback shows whether address is valid or invalid

### Drag-and-Drop Segments (Future)
- Reorder segments by dragging
- Update multiple segment properties simultaneously

### Animation
- Step-by-step walkthrough of translation process
- Visual highlighting shows processing at each step
- Memory diagram highlights accessed addresses

### Test Cases
- Pre-built examples cover common scenarios
- Users can create custom test cases
- Save/load scenario configurations

## 💡 Educational Value

This system helps students understand:
1. How address translation works in real OS
2. Memory protection through limit checking
3. Segment table design and lookup
4. Protection faults and error handling
5. Trade-offs in segmentation (fragmentation, complexity)

## 🔌 API Endpoints (Backend)

```
POST /api/translate
- Request: { segmentId, logicalAddress, segments }
- Response: { success, physicalAddress or error }

GET /api/validate
- Request: { segmentId, offset, limit }
- Response: { valid, details }

POST /api/batch-translate
- Request: { translations: [...] }
- Response: { results: [...] }
```

## 🎓 Learning Path

1. Start with "Valid Translation" example
2. Modify segment values to see impact
3. Try "Boundary Check" to understand limits
4. Explore "Limit Violation" to see error handling
5. Create custom segments for practice
6. Connect to backend for advanced features

## 🚨 Key Concepts for Implementation

### Segment Fault Detection
```javascript
if (offset >= limit) {
  // Segment fault!
  return error;
}
```

### Physical Address Calculation
```javascript
physicalAddress = base + offset;
```

### Segment Table Lookup
```javascript
segment = segmentTable[segmentId];
```

## 📦 Technologies

- **Frontend**: React 19+
- **Backend**: Node.js + Express (optional)
- **Styling**: CSS3 with gradients and animations
- **Testing**: Jest + React Testing Library

## 🔒 Security Considerations

- Input validation for all addresses
- Range checking for performance
- Segment boundary protection
- Error handling for invalid segments
