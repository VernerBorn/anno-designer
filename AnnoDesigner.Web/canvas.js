/**
 * Canvas rendering and interaction for Anno Designer Web
 */

class AnnoCanvas {
    constructor(canvasId, wrapperId) {
        this.canvas = document.getElementById(canvasId);
        this.wrapper = document.getElementById(wrapperId);
        this.ctx = this.canvas.getContext('2d');
        
        // Grid settings
        this.gridSize = 20; // pixels per grid cell
        this.minGridSize = 8;
        this.maxGridSize = 60;
        
        // Viewport
        this.offsetX = 0;
        this.offsetY = 0;
        this.zoom = 1;
        
        // Objects on canvas
        this.objects = [];
        this.selectedObjects = [];
        this.hoveredObject = null;
        
        // Ghost building for placement preview
        this.ghostBuilding = null;
        
        // Interaction state
        this.isDragging = false;
        this.isPanning = false;
        this.isSelecting = false;
        this.dragStart = { x: 0, y: 0 };
        this.dragOffset = { x: 0, y: 0 };
        this.selectionBox = null;
        
        // Tool mode
        this.currentTool = 'select'; // 'select', 'move', 'place'
        
        // Render settings
        this.showGrid = true;
        this.showLabels = false;
        this.gridColor = '#E2E8F0';
        this.gridColorMajor = '#CBD5E1';
        this.selectionColor = '#3B82F6';
        this.backgroundColor = '#F8FAFC';
        
        // Clipboard
        this.clipboard = [];
        
        // Undo/Redo
        this.undoStack = [];
        this.redoStack = [];
        this.maxUndoSteps = 50;
        
        // Event callbacks
        this.onSelectionChanged = null;
        this.onObjectsChanged = null;
        this.onMousePositionChanged = null;
        
        // Initialize
        this.resize();
        this.setupEventListeners();
        this.centerView();
        this.render();
    }
    
    resize() {
        const rect = this.wrapper.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        this.render();
    }
    
    setupEventListeners() {
        // Resize handler
        window.addEventListener('resize', () => this.resize());
        
        // Mouse events
        this.canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
        this.canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.canvas.addEventListener('mouseup', (e) => this.onMouseUp(e));
        this.canvas.addEventListener('mouseleave', (e) => this.onMouseLeave(e));
        this.canvas.addEventListener('wheel', (e) => this.onWheel(e));
        this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
        
        // Drag and drop
        this.canvas.addEventListener('dragover', (e) => this.onDragOver(e));
        this.canvas.addEventListener('drop', (e) => this.onDrop(e));
    }
    
    // Coordinate conversion
    screenToGrid(screenX, screenY) {
        const gridX = Math.floor((screenX - this.offsetX) / (this.gridSize * this.zoom));
        const gridY = Math.floor((screenY - this.offsetY) / (this.gridSize * this.zoom));
        return { x: gridX, y: gridY };
    }
    
    gridToScreen(gridX, gridY) {
        const screenX = gridX * this.gridSize * this.zoom + this.offsetX;
        const screenY = gridY * this.gridSize * this.zoom + this.offsetY;
        return { x: screenX, y: screenY };
    }
    
    // View manipulation
    centerView() {
        this.offsetX = this.canvas.width / 2;
        this.offsetY = this.canvas.height / 2;
    }
    
    setZoom(newZoom) {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        const gridBefore = this.screenToGrid(centerX, centerY);
        this.zoom = Math.max(0.25, Math.min(4, newZoom));
        const gridAfter = this.screenToGrid(centerX, centerY);
        
        this.offsetX += (gridAfter.x - gridBefore.x) * this.gridSize * this.zoom;
        this.offsetY += (gridAfter.y - gridBefore.y) * this.gridSize * this.zoom;
        
        this.render();
    }
    
    zoomIn() {
        this.setZoom(this.zoom * 1.25);
    }
    
    zoomOut() {
        this.setZoom(this.zoom / 1.25);
    }
    
    fitToContent() {
        if (this.objects.length === 0) {
            this.centerView();
            this.zoom = 1;
            this.render();
            return;
        }
        
        // Calculate bounding box
        let minX = Infinity, minY = Infinity;
        let maxX = -Infinity, maxY = -Infinity;
        
        for (const obj of this.objects) {
            minX = Math.min(minX, obj.x);
            minY = Math.min(minY, obj.y);
            maxX = Math.max(maxX, obj.x + obj.width);
            maxY = Math.max(maxY, obj.y + obj.height);
        }
        
        const contentWidth = (maxX - minX) * this.gridSize;
        const contentHeight = (maxY - minY) * this.gridSize;
        
        const padding = 50;
        const scaleX = (this.canvas.width - padding * 2) / contentWidth;
        const scaleY = (this.canvas.height - padding * 2) / contentHeight;
        
        this.zoom = Math.min(scaleX, scaleY, 2);
        
        const centerGridX = (minX + maxX) / 2;
        const centerGridY = (minY + maxY) / 2;
        
        this.offsetX = this.canvas.width / 2 - centerGridX * this.gridSize * this.zoom;
        this.offsetY = this.canvas.height / 2 - centerGridY * this.gridSize * this.zoom;
        
        this.render();
    }
    
    // Object management
    addObject(obj) {
        this.saveUndoState();
        this.objects.push(obj);
        this.notifyObjectsChanged();
        this.render();
    }
    
    addObjects(objects) {
        this.saveUndoState();
        this.objects.push(...objects);
        this.notifyObjectsChanged();
        this.render();
    }
    
    removeObjects(objectsToRemove) {
        this.saveUndoState();
        this.objects = this.objects.filter(obj => !objectsToRemove.includes(obj));
        this.selectedObjects = this.selectedObjects.filter(obj => !objectsToRemove.includes(obj));
        this.notifyObjectsChanged();
        this.notifySelectionChanged();
        this.render();
    }
    
    deleteSelected() {
        if (this.selectedObjects.length > 0) {
            this.removeObjects([...this.selectedObjects]);
        }
    }
    
    clearAll() {
        this.saveUndoState();
        this.objects = [];
        this.selectedObjects = [];
        this.notifyObjectsChanged();
        this.notifySelectionChanged();
        this.render();
    }
    
    selectObject(obj, addToSelection = false) {
        if (addToSelection) {
            if (this.selectedObjects.includes(obj)) {
                this.selectedObjects = this.selectedObjects.filter(o => o !== obj);
            } else {
                this.selectedObjects.push(obj);
            }
        } else {
            this.selectedObjects = obj ? [obj] : [];
        }
        this.notifySelectionChanged();
        this.render();
    }
    
    selectAll() {
        this.selectedObjects = [...this.objects];
        this.notifySelectionChanged();
        this.render();
    }
    
    selectNone() {
        this.selectedObjects = [];
        this.notifySelectionChanged();
        this.render();
    }
    
    getObjectAt(gridX, gridY) {
        // Search in reverse order (top to bottom)
        for (let i = this.objects.length - 1; i >= 0; i--) {
            const obj = this.objects[i];
            if (gridX >= obj.x && gridX < obj.x + obj.width &&
                gridY >= obj.y && gridY < obj.y + obj.height) {
                return obj;
            }
        }
        return null;
    }
    
    getObjectsInRect(x1, y1, x2, y2) {
        const minX = Math.min(x1, x2);
        const maxX = Math.max(x1, x2);
        const minY = Math.min(y1, y2);
        const maxY = Math.max(y1, y2);
        
        return this.objects.filter(obj => {
            return obj.x < maxX && obj.x + obj.width > minX &&
                   obj.y < maxY && obj.y + obj.height > minY;
        });
    }
    
    moveSelectedObjects(deltaX, deltaY) {
        if (this.selectedObjects.length === 0) return;
        
        this.saveUndoState();
        for (const obj of this.selectedObjects) {
            obj.x += deltaX;
            obj.y += deltaY;
        }
        this.notifyObjectsChanged();
        this.render();
    }
    
    rotateSelectedObjects() {
        if (this.selectedObjects.length === 0) return;
        
        this.saveUndoState();
        for (const obj of this.selectedObjects) {
            // Swap width and height
            const temp = obj.width;
            obj.width = obj.height;
            obj.height = temp;
        }
        this.notifyObjectsChanged();
        this.render();
    }
    
    // Copy/Paste
    copySelected() {
        if (this.selectedObjects.length === 0) return;
        
        // Find bounding box center
        let minX = Infinity, minY = Infinity;
        for (const obj of this.selectedObjects) {
            minX = Math.min(minX, obj.x);
            minY = Math.min(minY, obj.y);
        }
        
        // Copy with relative positions
        this.clipboard = this.selectedObjects.map(obj => ({
            ...obj,
            x: obj.x - minX,
            y: obj.y - minY
        }));
    }
    
    paste(gridX = 0, gridY = 0) {
        if (this.clipboard.length === 0) return;
        
        this.saveUndoState();
        const newObjects = this.clipboard.map(obj => ({
            ...obj,
            x: obj.x + gridX,
            y: obj.y + gridY,
            id: Date.now() + Math.random()
        }));
        
        this.objects.push(...newObjects);
        this.selectedObjects = newObjects;
        this.notifyObjectsChanged();
        this.notifySelectionChanged();
        this.render();
    }
    
    duplicate() {
        if (this.selectedObjects.length === 0) return;
        
        this.copySelected();
        
        // Find offset position
        let maxX = -Infinity;
        for (const obj of this.selectedObjects) {
            maxX = Math.max(maxX, obj.x + obj.width);
        }
        
        this.paste(maxX + 1, this.selectedObjects[0].y);
    }
    
    // Undo/Redo
    saveUndoState() {
        this.undoStack.push(JSON.stringify(this.objects));
        if (this.undoStack.length > this.maxUndoSteps) {
            this.undoStack.shift();
        }
        this.redoStack = [];
    }
    
    undo() {
        if (this.undoStack.length === 0) return;
        
        this.redoStack.push(JSON.stringify(this.objects));
        const state = this.undoStack.pop();
        this.objects = JSON.parse(state);
        this.selectedObjects = [];
        this.notifyObjectsChanged();
        this.notifySelectionChanged();
        this.render();
    }
    
    redo() {
        if (this.redoStack.length === 0) return;
        
        this.undoStack.push(JSON.stringify(this.objects));
        const state = this.redoStack.pop();
        this.objects = JSON.parse(state);
        this.selectedObjects = [];
        this.notifyObjectsChanged();
        this.notifySelectionChanged();
        this.render();
    }
    
    // Event handlers
    onMouseDown(e) {
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const gridPos = this.screenToGrid(mouseX, mouseY);
        
        this.dragStart = { x: mouseX, y: mouseY };
        
        // Middle mouse or right mouse: start panning
        if (e.button === 1 || e.button === 2) {
            this.isPanning = true;
            this.canvas.style.cursor = 'grabbing';
            return;
        }
        
        // Left click
        if (e.button === 0) {
            // If we have a ghost building, place it
            if (this.ghostBuilding) {
                this.placeGhostBuilding(gridPos.x, gridPos.y);
                if (!e.shiftKey) {
                    this.ghostBuilding = null;
                    this.canvas.style.cursor = 'crosshair';
                }
                return;
            }
            
            const clickedObject = this.getObjectAt(gridPos.x, gridPos.y);
            
            if (clickedObject) {
                // Check if clicking on already selected object
                if (this.selectedObjects.includes(clickedObject)) {
                    if (e.ctrlKey || e.metaKey) {
                        // Deselect
                        this.selectedObjects = this.selectedObjects.filter(o => o !== clickedObject);
                        this.notifySelectionChanged();
                    } else {
                        // Start dragging
                        this.isDragging = true;
                        this.dragOffset = {
                            x: gridPos.x - clickedObject.x,
                            y: gridPos.y - clickedObject.y
                        };
                    }
                } else {
                    // Select new object
                    this.selectObject(clickedObject, e.ctrlKey || e.metaKey || e.shiftKey);
                    this.isDragging = true;
                    this.dragOffset = {
                        x: gridPos.x - clickedObject.x,
                        y: gridPos.y - clickedObject.y
                    };
                }
            } else {
                // Start selection box
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                    this.selectNone();
                }
                this.isSelecting = true;
                this.selectionBox = {
                    startX: gridPos.x,
                    startY: gridPos.y,
                    endX: gridPos.x,
                    endY: gridPos.y
                };
            }
            
            this.render();
        }
    }
    
    onMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const gridPos = this.screenToGrid(mouseX, mouseY);
        
        // Update mouse position callback
        if (this.onMousePositionChanged) {
            this.onMousePositionChanged(gridPos.x, gridPos.y);
        }
        
        // Panning
        if (this.isPanning) {
            this.offsetX += mouseX - this.dragStart.x;
            this.offsetY += mouseY - this.dragStart.y;
            this.dragStart = { x: mouseX, y: mouseY };
            this.render();
            return;
        }
        
        // Dragging objects
        if (this.isDragging && this.selectedObjects.length > 0) {
            const firstObj = this.selectedObjects[0];
            const newX = gridPos.x - this.dragOffset.x;
            const newY = gridPos.y - this.dragOffset.y;
            const deltaX = newX - firstObj.x;
            const deltaY = newY - firstObj.y;
            
            if (deltaX !== 0 || deltaY !== 0) {
                for (const obj of this.selectedObjects) {
                    obj.x += deltaX;
                    obj.y += deltaY;
                }
                this.render();
            }
            return;
        }
        
        // Selection box
        if (this.isSelecting && this.selectionBox) {
            this.selectionBox.endX = gridPos.x;
            this.selectionBox.endY = gridPos.y;
            this.render();
            return;
        }
        
        // Ghost building preview
        if (this.ghostBuilding) {
            this.ghostBuilding.x = gridPos.x;
            this.ghostBuilding.y = gridPos.y;
            this.render();
            return;
        }
        
        // Hover detection
        const hoveredObj = this.getObjectAt(gridPos.x, gridPos.y);
        if (hoveredObj !== this.hoveredObject) {
            this.hoveredObject = hoveredObj;
            this.canvas.style.cursor = hoveredObj ? 'move' : 'crosshair';
            this.render();
        }
    }
    
    onMouseUp(e) {
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const gridPos = this.screenToGrid(mouseX, mouseY);
        
        if (this.isPanning) {
            this.isPanning = false;
            this.canvas.style.cursor = this.ghostBuilding ? 'crosshair' : 'crosshair';
        }
        
        if (this.isDragging) {
            this.isDragging = false;
            this.notifyObjectsChanged();
        }
        
        if (this.isSelecting && this.selectionBox) {
            this.isSelecting = false;
            const selectedInBox = this.getObjectsInRect(
                this.selectionBox.startX,
                this.selectionBox.startY,
                this.selectionBox.endX + 1,
                this.selectionBox.endY + 1
            );
            
            if (e.ctrlKey || e.metaKey || e.shiftKey) {
                // Add to selection
                for (const obj of selectedInBox) {
                    if (!this.selectedObjects.includes(obj)) {
                        this.selectedObjects.push(obj);
                    }
                }
            } else {
                this.selectedObjects = selectedInBox;
            }
            
            this.selectionBox = null;
            this.notifySelectionChanged();
            this.render();
        }
    }
    
    onMouseLeave(e) {
        this.isPanning = false;
        this.isDragging = false;
        this.isSelecting = false;
        this.selectionBox = null;
        this.hoveredObject = null;
        this.render();
    }
    
    onWheel(e) {
        e.preventDefault();
        
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        const gridBefore = this.screenToGrid(mouseX, mouseY);
        
        if (e.deltaY < 0) {
            this.zoom = Math.min(4, this.zoom * 1.1);
        } else {
            this.zoom = Math.max(0.25, this.zoom / 1.1);
        }
        
        const gridAfter = this.screenToGrid(mouseX, mouseY);
        
        this.offsetX += (gridAfter.x - gridBefore.x) * this.gridSize * this.zoom;
        this.offsetY += (gridAfter.y - gridBefore.y) * this.gridSize * this.zoom;
        
        this.render();
        
        // Notify zoom change
        if (this.onZoomChanged) {
            this.onZoomChanged(this.zoom);
        }
    }
    
    onDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const gridPos = this.screenToGrid(mouseX, mouseY);
        
        if (this.ghostBuilding) {
            this.ghostBuilding.x = gridPos.x;
            this.ghostBuilding.y = gridPos.y;
            this.render();
        }
    }
    
    onDrop(e) {
        e.preventDefault();
        
        const buildingData = e.dataTransfer.getData('application/json');
        if (buildingData) {
            const building = JSON.parse(buildingData);
            const rect = this.canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            const gridPos = this.screenToGrid(mouseX, mouseY);
            
            this.placeBuilding(building, gridPos.x, gridPos.y);
        }
        
        this.ghostBuilding = null;
        this.render();
    }
    
    // Building placement
    setGhostBuilding(building) {
        if (building) {
            this.ghostBuilding = {
                ...building,
                x: 0,
                y: 0,
                width: building.size.w,
                height: building.size.h
            };
            this.canvas.style.cursor = 'crosshair';
        } else {
            this.ghostBuilding = null;
        }
        this.render();
    }
    
    placeGhostBuilding(gridX, gridY) {
        if (!this.ghostBuilding) return;
        
        const newObject = {
            id: Date.now() + Math.random(),
            identifier: this.ghostBuilding.id,
            label: this.ghostBuilding.name,
            x: gridX,
            y: gridY,
            width: this.ghostBuilding.width,
            height: this.ghostBuilding.height,
            color: this.ghostBuilding.color,
            borderless: this.ghostBuilding.borderless || false,
            road: this.ghostBuilding.road || false,
            template: this.ghostBuilding.category || ''
        };
        
        this.addObject(newObject);
    }
    
    placeBuilding(building, gridX, gridY) {
        const newObject = {
            id: Date.now() + Math.random(),
            identifier: building.id,
            label: building.name,
            x: gridX,
            y: gridY,
            width: building.size.w,
            height: building.size.h,
            color: building.color,
            borderless: building.borderless || false,
            road: building.road || false,
            template: building.category || ''
        };
        
        this.addObject(newObject);
    }
    
    // Rendering
    render() {
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;
        
        // Clear canvas
        ctx.fillStyle = this.backgroundColor;
        ctx.fillRect(0, 0, width, height);
        
        // Draw grid
        if (this.showGrid) {
            this.renderGrid();
        }
        
        // Draw objects
        for (const obj of this.objects) {
            this.renderObject(obj, this.selectedObjects.includes(obj));
        }
        
        // Draw ghost building
        if (this.ghostBuilding) {
            this.renderGhostBuilding();
        }
        
        // Draw selection box
        if (this.selectionBox) {
            this.renderSelectionBox();
        }
    }
    
    renderGrid() {
        const ctx = this.ctx;
        const cellSize = this.gridSize * this.zoom;
        
        // Calculate visible grid range
        const startX = Math.floor(-this.offsetX / cellSize);
        const startY = Math.floor(-this.offsetY / cellSize);
        const endX = Math.ceil((this.canvas.width - this.offsetX) / cellSize);
        const endY = Math.ceil((this.canvas.height - this.offsetY) / cellSize);
        
        ctx.strokeStyle = this.gridColor;
        ctx.lineWidth = 1;
        
        // Draw vertical lines
        for (let x = startX; x <= endX; x++) {
            const screenX = x * cellSize + this.offsetX;
            ctx.beginPath();
            ctx.strokeStyle = x % 10 === 0 ? this.gridColorMajor : this.gridColor;
            ctx.moveTo(screenX, 0);
            ctx.lineTo(screenX, this.canvas.height);
            ctx.stroke();
        }
        
        // Draw horizontal lines
        for (let y = startY; y <= endY; y++) {
            const screenY = y * cellSize + this.offsetY;
            ctx.beginPath();
            ctx.strokeStyle = y % 10 === 0 ? this.gridColorMajor : this.gridColor;
            ctx.moveTo(0, screenY);
            ctx.lineTo(this.canvas.width, screenY);
            ctx.stroke();
        }
        
        // Draw origin marker
        ctx.fillStyle = '#64748B';
        ctx.beginPath();
        ctx.arc(this.offsetX, this.offsetY, 4, 0, Math.PI * 2);
        ctx.fill();
    }
    
    renderObject(obj, isSelected) {
        const ctx = this.ctx;
        const cellSize = this.gridSize * this.zoom;
        
        const screenPos = this.gridToScreen(obj.x, obj.y);
        const width = obj.width * cellSize;
        const height = obj.height * cellSize;
        
        // Fill
        ctx.fillStyle = obj.color || '#808080';
        ctx.fillRect(screenPos.x, screenPos.y, width, height);
        
        // Border
        if (!obj.borderless) {
            ctx.strokeStyle = isSelected ? this.selectionColor : 'rgba(0, 0, 0, 0.3)';
            ctx.lineWidth = isSelected ? 3 : 1;
            ctx.strokeRect(screenPos.x, screenPos.y, width, height);
        }
        
        // Selection highlight
        if (isSelected) {
            ctx.strokeStyle = this.selectionColor;
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 3]);
            ctx.strokeRect(screenPos.x - 2, screenPos.y - 2, width + 4, height + 4);
            ctx.setLineDash([]);
        }
        
        // Hover highlight
        if (obj === this.hoveredObject && !isSelected) {
            ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
            ctx.lineWidth = 2;
            ctx.strokeRect(screenPos.x, screenPos.y, width, height);
        }
        
        // Label
        if (this.showLabels && obj.label && cellSize > 15) {
            const fontSize = Math.max(10, Math.min(14, cellSize / 2));
            ctx.font = `${fontSize}px Inter, sans-serif`;
            ctx.fillStyle = this.getContrastColor(obj.color || '#808080');
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            const labelX = screenPos.x + width / 2;
            const labelY = screenPos.y + height / 2;
            
            // Truncate label if needed
            const maxWidth = width - 4;
            let label = obj.label;
            while (ctx.measureText(label).width > maxWidth && label.length > 3) {
                label = label.slice(0, -4) + '...';
            }
            
            ctx.fillText(label, labelX, labelY, maxWidth);
        }
    }
    
    renderGhostBuilding() {
        const ctx = this.ctx;
        const cellSize = this.gridSize * this.zoom;
        
        const screenPos = this.gridToScreen(this.ghostBuilding.x, this.ghostBuilding.y);
        const width = this.ghostBuilding.width * cellSize;
        const height = this.ghostBuilding.height * cellSize;
        
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = this.ghostBuilding.color || '#808080';
        ctx.fillRect(screenPos.x, screenPos.y, width, height);
        
        ctx.strokeStyle = this.selectionColor;
        ctx.lineWidth = 2;
        ctx.strokeRect(screenPos.x, screenPos.y, width, height);
        ctx.globalAlpha = 1;
    }
    
    renderSelectionBox() {
        const ctx = this.ctx;
        
        const start = this.gridToScreen(this.selectionBox.startX, this.selectionBox.startY);
        const end = this.gridToScreen(this.selectionBox.endX + 1, this.selectionBox.endY + 1);
        
        const x = Math.min(start.x, end.x);
        const y = Math.min(start.y, end.y);
        const width = Math.abs(end.x - start.x);
        const height = Math.abs(end.y - start.y);
        
        ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
        ctx.fillRect(x, y, width, height);
        
        ctx.strokeStyle = this.selectionColor;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.strokeRect(x, y, width, height);
        ctx.setLineDash([]);
    }
    
    getContrastColor(hexColor) {
        // Convert hex to RGB
        const r = parseInt(hexColor.slice(1, 3), 16);
        const g = parseInt(hexColor.slice(3, 5), 16);
        const b = parseInt(hexColor.slice(5, 7), 16);
        
        // Calculate luminance
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        
        return luminance > 0.5 ? '#000000' : '#FFFFFF';
    }
    
    // Notification callbacks
    notifySelectionChanged() {
        if (this.onSelectionChanged) {
            this.onSelectionChanged(this.selectedObjects);
        }
    }
    
    notifyObjectsChanged() {
        if (this.onObjectsChanged) {
            this.onObjectsChanged(this.objects);
        }
    }
    
    // Export/Import
    exportToJSON() {
        const layoutFile = {
            FileVersion: 4,
            Objects: this.objects.map(obj => ({
                Identifier: obj.identifier,
                Label: obj.label || '',
                Position: { X: obj.x, Y: obj.y },
                Size: { Width: obj.width, Height: obj.height },
                Color: this.hexToRgba(obj.color),
                Borderless: obj.borderless || false,
                Road: obj.road || false,
                Template: obj.template || ''
            }))
        };
        
        return JSON.stringify(layoutFile, null, 2);
    }
    
    importFromJSON(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            
            this.saveUndoState();
            this.objects = [];
            
            const objects = data.Objects || data.objects || [];
            
            for (const obj of objects) {
                // Handle different property naming conventions
                const position = obj.Position || obj.position || { X: 0, Y: 0 };
                const size = obj.Size || obj.size || { Width: 1, Height: 1 };
                const color = obj.Color || obj.color;
                
                this.objects.push({
                    id: Date.now() + Math.random(),
                    identifier: obj.Identifier || obj.identifier || 'unknown',
                    label: obj.Label || obj.label || '',
                    x: position.X ?? position.x ?? 0,
                    y: position.Y ?? position.y ?? 0,
                    width: size.Width ?? size.width ?? 1,
                    height: size.Height ?? size.height ?? 1,
                    color: this.rgbaToHex(color) || '#808080',
                    borderless: obj.Borderless ?? obj.borderless ?? false,
                    road: obj.Road ?? obj.road ?? false,
                    template: obj.Template || obj.template || ''
                });
            }
            
            this.selectedObjects = [];
            this.notifyObjectsChanged();
            this.notifySelectionChanged();
            this.fitToContent();
            
            return true;
        } catch (e) {
            console.error('Failed to import layout:', e);
            return false;
        }
    }
    
    hexToRgba(hex) {
        if (!hex) return { A: 255, R: 128, G: 128, B: 128 };
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return { A: 255, R: r, G: g, B: b };
    }
    
    rgbaToHex(rgba) {
        if (!rgba) return null;
        const r = (rgba.R ?? rgba.r ?? 128).toString(16).padStart(2, '0');
        const g = (rgba.G ?? rgba.g ?? 128).toString(16).padStart(2, '0');
        const b = (rgba.B ?? rgba.b ?? 128).toString(16).padStart(2, '0');
        return `#${r}${g}${b}`;
    }
    
    exportToImage() {
        // Create a temporary canvas with white background
        const tempCanvas = document.createElement('canvas');
        const padding = 20;
        
        // Calculate bounds
        let minX = Infinity, minY = Infinity;
        let maxX = -Infinity, maxY = -Infinity;
        
        if (this.objects.length === 0) {
            tempCanvas.width = 400;
            tempCanvas.height = 300;
        } else {
            for (const obj of this.objects) {
                minX = Math.min(minX, obj.x);
                minY = Math.min(minY, obj.y);
                maxX = Math.max(maxX, obj.x + obj.width);
                maxY = Math.max(maxY, obj.y + obj.height);
            }
            
            tempCanvas.width = (maxX - minX) * this.gridSize + padding * 2;
            tempCanvas.height = (maxY - minY) * this.gridSize + padding * 2;
        }
        
        const tempCtx = tempCanvas.getContext('2d');
        
        // White background
        tempCtx.fillStyle = '#FFFFFF';
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
        
        // Draw objects
        for (const obj of this.objects) {
            const x = (obj.x - minX) * this.gridSize + padding;
            const y = (obj.y - minY) * this.gridSize + padding;
            const width = obj.width * this.gridSize;
            const height = obj.height * this.gridSize;
            
            tempCtx.fillStyle = obj.color || '#808080';
            tempCtx.fillRect(x, y, width, height);
            
            if (!obj.borderless) {
                tempCtx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
                tempCtx.lineWidth = 1;
                tempCtx.strokeRect(x, y, width, height);
            }
        }
        
        return tempCanvas.toDataURL('image/png');
    }
}

// Export for use
window.AnnoCanvas = AnnoCanvas;
