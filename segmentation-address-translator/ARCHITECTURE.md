# Component Architecture & Responsibilities

## Frontend Architecture

### Core Application (`App.jsx`)
**Responsibility:** Application orchestration and state management

**Props Management:**
- `segments`: Array of segment objects
- `selectedSegment`: Currently selected segment ID
- `logicalAddress`: Current address being translated
- `translationResult`: Result of translation operation
- `animationStep`: Current step in animation

**Key Methods:**
- `updateSegment()` - Modify segment properties
- `addSegment()` - Create new segment
- `deleteSegment()` - Remove segment
- `translateAddress()` - Perform translation logic
- `loadExample()` - Load example scenario

---

## Components

### 1. SegmentTable Component
**File:** `src/components/SegmentTable.jsx`

**Purpose:** Display and manage segment table

**Inputs:**
- `segments`: Array of segments
- `selectedSegment`: Currently selected ID
- `onSelectSegment`: Callback for selection
- `onUpdateSegment`: Callback for property updates
- `onAddSegment`: Callback for adding segment
- `onDeleteSegment`: Callback for deletion

**Displays:**
- Table header (ID, Name, Base, Limit, Action)
- Segment rows with:
  - ID (auto, read-only)
  - Name (editable text input)
  - Base (editable number)
  - Limit (editable number)
  - Delete button
- "Add Segment" button

**Features:**
- Click row to select
- Edit inline values
- Visual highlighting of selected segment
- Delete button for each row

---

### 2. AddressTranslator Component
**File:** `src/components/AddressTranslator.jsx`

**Purpose:** Input segment and address, show validation

**Inputs:**
- `segments`: Array of segments
- `selectedSegment`: Currently selected
- `logicalAddress`: Current address value
- `onSelectSegment`: Segment selection callback
- `onSetLogicalAddress`: Address input callback
- `onTranslate`: Translate button callback

**Displays:**
- Segment dropdown selector
- Address input field
- Valid range hint (0 to limit-1)
- Current segment information box
  - Segment ID, Name, Base, Limit
- "Translate Address" button

**Features:**
- Dropdown to pick segment
- Number input for address
- Real-time validation visual
- Current segment details
- Large button to trigger translation

---

### 3. VisualizationPanel Component
**File:** `src/components/VisualizationPanel.jsx`

**Purpose:** Display translation process and results

**Inputs:**
- `translationResult`: Result object or null
- `animationStep`: Current step (0-3)
- `onNextStep`: Callback to advance step
- `onReset`: Callback to reset animation

**Displays When No Result:**
- "Select a segment and enter address" message

**Displays When Result Available:**
- **Memory Diagram:**
  - Base address block
  - Memory blocks for offsets
  - Highlighted current offset
  - Limit boundary
  - Full segment extent

- **Translation Steps (4 steps):**
  1. Input Processing
     - Shows logical address extraction
  2. Segment Selection
     - Shows which segment found
     - Base/Limit retrieved
  3. Limit Check
     - Shows: offset < limit ?
     - Result: PASS ✓ or FAIL ✗
  4. Physical Address Calculation
     - Shows formula: base + offset
     - Shows result or error

- **Result Box:**
  - Header: ✓ Successful or ✗ Failed
  - Segment ID and name
  - Logical address
  - Offset value
  - Base address
  - Limit value
  - Physical address (if success)
  - Error message (if failed)
  - Formula explanation
  - Success/Error message box

- **Controls:**
  - "Next Step" button (disabled when done)
  - "Reset" button (always enabled)

---

### 4. ExamplesPanel Component
**File:** `src/components/ExamplesPanel.jsx`

**Purpose:** Show learning examples

**Inputs:**
- `onLoadExample`: Callback when example clicked

**Displays:**
- 6 Example items:
  1. Valid Translation
  2. Boundary Check
  3. Limit Violation
  4. Zero Offset
  5. Large Segment
  6. Multiple Segments
  
- Each example shows:
  - Title
  - Description
  - Number of segments
  - Address being tested

- "How to Use" guide box:
  - Click example to load
  - Modify segments
  - Enter address and translate
  - Watch step-by-step process

---

## Backend Architecture

### Server Setup (`server.js`)
**Responsibility:** Express server configuration

**Features:**
- CORS middleware setup
- Body parser middleware
- Route mounting
- Error handling
- 404 handling
- Health check endpoint

**Ports:**
- Default: 5000
- Configurable via PORT env variable

---

### Core Engine (`backend/models/segmentationEngine.js`)
**Responsibility:** All translation logic

**Static Methods:**

#### `translate(segmentId, offset, segments)`
- Main translation function
- Returns: `{success, physicalAddress, details, error}`
- Performs all 4 steps of translation
- Returns detailed result object

#### `validateInput(segmentId, offset)`
- Validates input parameters
- Returns: boolean (valid/invalid)

#### `checkLimit(offset, limit)`
- Boundary checking
- Returns: `{valid, reason}`

#### `calculatePhysicalAddress(base, offset)`
- Math calculation
- Returns: number (physical address)

#### `validateRange(segmentId, startOffset, endOffset, segments)`
- Range validation
- Returns: coverage details and statistics

#### `getSegmentationStats(segments)`
- Memory statistics
- Returns: capacity, usage, overlaps

#### `detectOverlaps(segments)`
- Find overlapping segments
- Returns: array of overlap details

#### `explain(segmentId, offset, segments)`
- Detailed walkthrough
- Returns: step-by-step explanation

---

### Routes (`backend/routes/segmentation.js`)
**Responsibility:** API endpoint definitions

**Endpoints:**

#### POST `/translate`
- Single address translation
- Input: `{segmentId, offset, segments}`
- Output: translation result

#### POST `/validate`
- Bytes checking
- Input: `{offset, limit}`
- Output: valid/invalid

#### POST `/batch-translate`
- Multiple translations
- Input: `{translations: [...], segments}`
- Output: batch results with stats

#### POST `/explain`
- Detailed explanation
- Input: `{segmentId, offset, segments}`
- Output: step-by-step walkthrough

#### POST `/validate-range`
- Range validation
- Input: `{segmentId, startOffset, endOffset, segments}`
- Output: range validity and coverage

#### POST `/stats`
- Statistics calculation
- Input: `{segments}`
- Output: memory usage stats

#### GET `/examples`
- Example scenarios
- Output: array of example objects

---

## Data Structures

### Segment Object
```javascript
{
  id: number,           // Unique identifier
  base: number,         // Physical start address
  limit: number,        // Maximum offset allowed
  name: string         // Human-readable name
}
```

### Translation Result
```javascript
{
  success: boolean,
  physicalAddress: number,  // if successful
  details: {
    segmentId: number,
    segment: string,
    logicalAddress: number,
    offset: number,
    base: number,
    limit: number,
    physicalAddress: number,
    formula: string,
    memoryUsage: number,
    memoryAvailable: number
  },
  timestamp: string,
  request: {...}
}
```

### Error Result
```javascript
{
  success: false,
  error: string,  // Error message
  details: {
    segmentId: number,
    segment: string,
    offset: number,
    limit: number,
    violationType: string  // e.g., "LIMIT_EXCEEDED"
  }
}
```

---

## Event Flow

### User Interaction Flow

```
User selects segment
    ↓
User enters address
    ↓
User clicks "Translate"
    ↓
App.jsx calls translateAddress()
    ↓
SegmentationEngine.translate() is called
    ↓
Translation result stored in state
    ↓
VisualizationPanel receives result
    ↓
User clicks "Next Step"
    ↓
animationStep incremented
    ↓
VisualizationPanel re-renders with new step
    ↓
Continue until all 4 steps shown
    ↓
User clicks "Reset"
    ↓
State cleared, ready for new translation
```

---

## Styling Architecture

### CSS Structure (`src/App.css`)

**Sections:**
1. **Global Styles** - Base styling
2. **Layout** - Grid and flexbox
3. **Components** - Individual component styling
4. **Panels** - Panel containers
5. **Forms** - Input styling
6. **Buttons** - Button variants
7. **Visualization** - Diagram styling
8. **Responsive** - Media queries
9. **Animations** - Keyframes and transitions

**Color Scheme:**
- Primary: `#667eea` (purple)
- Secondary: `#764ba2` (dark purple)
- Success: `#51cf66` (green)
- Error: `#ff6b6b` (red)
- Background: Gradients
- Text: Dark gray (#333, #555, #666)

**Responsive Breakpoints:**
- Desktop: 1200px+
- Tablet: 768px-1199px
- Mobile: < 768px

---

## State Management

### App-level State (`App.jsx`)

```javascript
segments              // Array of segment objects
selectedSegment       // Currently selected segment ID
logicalAddress        // Current address input
translationResult     // Result of translation
animationStep         // Current animation step (0-3)
```

**State Setters:**
- `setSegments()` - Update segments array
- `setSelectedSegment()` - Change selected segment
- `setLogicalAddress()` - Update address input
- `setTranslationResult()` - Store translation result
- `setAnimationStep()` - Advance animation

---

## Component Hierarchy

```
App (State container)
├── SegmentTable (Displays & edits segments)
├── AddressTranslator (Input & controls)
├── VisualizationPanel (Shows results)
│   ├── Memory Diagram
│   ├── Translation Steps
│   ├── Result Box
│   └── Step Controls
└── ExamplesPanel (Learning scenarios)
```

---

## Data Flow

### Unidirectional Data Flow

```
App State
    ↓
Pass props to components
    ↓
Components render UI
    ↓
User interacts (click, type)
    ↓
Component calls callback
    ↓
Callback updates App state
    ↓
Components re-render with new data
```

This follows React best practices for maintainability.

---

## Module Dependencies

### Frontend
```
React 19.2.4
├── react-dom 19.2.4
└── react-scripts 5.0.1
```

### Backend
```
Express 4.18.2
├── cors 2.8.5
└── body-parser 1.20.2
```

### Development (Optional)
```
nodemon (auto-reload)
jest (testing)
```

---

## Performance Considerations

- Components are lightweight
- Minimal re-renders (proper props)
- No unnecessary computations
- Small bundle size
- Fast animations (CSS transforms)
- Efficient memory usage
- Scalable to 100+ segments

---

## Extensibility Points

1. **Add new components** - Follow existing pattern
2. **Add new endpoints** - Extend backend/routes/segmentation.js
3. **Add new logic** - Extend SegmentationEngine
4. **Add new styling** - Follow CSS pattern
5. **Add new examples** - Update ExamplesPanel

All extensible without breaking existing code.
