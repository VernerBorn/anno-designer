# Anno Designer Web

A web-based building layout designer for Ubisoft's Anno series games. This is a browser-based reimplementation of the desktop [Anno Designer](https://github.com/AnnoDesigner/anno-designer) application.

## Features

- **Grid-based Canvas**: Infinite canvas with zoom and pan support
- **Building Palette**: Pre-defined buildings for Anno 1800 with proper colors and sizes
- **Drag & Drop**: Place buildings by dragging from the palette or clicking to select
- **Multi-selection**: Select multiple buildings using Ctrl+Click or selection box
- **Object Manipulation**: Move, rotate, copy, paste, and delete buildings
- **Properties Panel**: Edit building properties (name, position, size, color)
- **Statistics**: View building counts, total area, and breakdown by type
- **Save/Load**: Export and import layouts in JSON format (compatible with desktop app)
- **Export Image**: Export your layout as a PNG image
- **Undo/Redo**: Full undo/redo support for all operations
- **Keyboard Shortcuts**: Efficient workflow with keyboard shortcuts

## Usage

### Quick Start

1. Open `index.html` in a modern web browser
2. Select a building from the left sidebar
3. Click on the canvas to place the building
4. Use the tools to manipulate your layout

### Controls

#### Mouse Controls
- **Left Click**: Select/Place building
- **Left Drag**: Move selected buildings or create selection box
- **Right Drag / Middle Drag**: Pan the canvas
- **Scroll Wheel**: Zoom in/out

#### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+N` | New layout |
| `Ctrl+O` | Open layout |
| `Ctrl+S` | Save layout |
| `Ctrl+Z` | Undo |
| `Ctrl+Y` | Redo |
| `Ctrl+C` | Copy selection |
| `Ctrl+V` | Paste |
| `Ctrl+D` | Duplicate |
| `Ctrl+A` | Select all |
| `Delete` | Delete selection |
| `R` | Rotate selection |
| `V` | Select tool |
| `M` | Move tool |
| `Escape` | Cancel placement / Deselect |
| `Arrow Keys` | Move selection |

### Building Palette

Buildings are organized by category:
- **Residence**: Housing buildings for different population tiers
- **Production**: Factories and processing buildings
- **Farms**: Agricultural production buildings
- **Food Production**: Food processing facilities
- **Consumer Goods**: Luxury goods production
- **Public Services**: Markets, churches, schools, etc.
- **Infrastructure**: Warehouses and logistics
- **Emergency Services**: Fire, police, hospital
- **Harbour**: Maritime buildings and defenses
- **Culture**: Zoo, museum, botanical garden
- **Palace**: Palace modules
- **Ornaments**: Decorative elements
- **Roads**: Road segments
- **Custom**: Generic building blocks

### File Format

Layouts are saved in JSON format compatible with the desktop Anno Designer application:

```json
{
  "FileVersion": 4,
  "Objects": [
    {
      "Identifier": "residence_t1",
      "Label": "Farmers",
      "Position": { "X": 0, "Y": 0 },
      "Size": { "Width": 3, "Height": 3 },
      "Color": { "A": 255, "R": 161, "G": 234, "B": 234 },
      "Borderless": false,
      "Road": false,
      "Template": "Residence"
    }
  ]
}
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

Requires a modern browser with ES6 support and HTML5 Canvas.

## Development

The application consists of three main JavaScript files:

- `buildings.js` - Building presets and categories
- `canvas.js` - Canvas rendering and interaction logic
- `app.js` - Main application controller

### Running Locally

Simply open `index.html` in your browser, or serve with any static file server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## License

MIT - Same as the original Anno Designer project.

## Credits

- Original [Anno Designer](https://github.com/AnnoDesigner/anno-designer) by JcBernack and contributors
- Building data and color schemes based on the original preset files
