/**
 * Main application logic for Anno Designer Web
 */

class AnnoDesignerApp {
    constructor() {
        // Initialize canvas
        this.canvas = new AnnoCanvas('main-canvas', 'canvas-wrapper');
        
        // Current building for placement
        this.selectedBuilding = null;
        
        // Bind event handlers
        this.setupCanvas();
        this.setupToolbar();
        this.setupSidebar();
        this.setupFileOperations();
        this.setupKeyboardShortcuts();
        
        // Initial render of building tree
        this.renderBuildingTree();
        
        // Show welcome message
        this.showToast('Welcome to Anno Designer Web!', 'info');
    }
    
    setupCanvas() {
        // Canvas event callbacks
        this.canvas.onSelectionChanged = (selected) => {
            this.updatePropertiesPanel(selected);
            this.updateSelectionInfo(selected);
        };
        
        this.canvas.onObjectsChanged = (objects) => {
            this.updateStatistics(objects);
        };
        
        this.canvas.onMousePositionChanged = (x, y) => {
            document.getElementById('mouse-position').textContent = `X: ${x}, Y: ${y}`;
        };
        
        this.canvas.onZoomChanged = (zoom) => {
            document.getElementById('zoom-level').textContent = `${Math.round(zoom * 100)}%`;
        };
    }
    
    setupToolbar() {
        // Tool buttons
        document.getElementById('btn-select').addEventListener('click', () => {
            this.setTool('select');
        });
        
        document.getElementById('btn-move').addEventListener('click', () => {
            this.setTool('move');
        });
        
        document.getElementById('btn-delete').addEventListener('click', () => {
            this.canvas.deleteSelected();
        });
        
        document.getElementById('btn-rotate').addEventListener('click', () => {
            this.canvas.rotateSelectedObjects();
        });
        
        document.getElementById('btn-copy').addEventListener('click', () => {
            this.canvas.copySelected();
            this.showToast('Copied to clipboard', 'success');
        });
        
        document.getElementById('btn-paste').addEventListener('click', () => {
            this.canvas.paste(0, 0);
        });
        
        document.getElementById('btn-undo').addEventListener('click', () => {
            this.canvas.undo();
        });
        
        document.getElementById('btn-redo').addEventListener('click', () => {
            this.canvas.redo();
        });
        
        // Zoom controls
        document.getElementById('btn-zoom-in').addEventListener('click', () => {
            this.canvas.zoomIn();
            document.getElementById('zoom-level').textContent = `${Math.round(this.canvas.zoom * 100)}%`;
        });
        
        document.getElementById('btn-zoom-out').addEventListener('click', () => {
            this.canvas.zoomOut();
            document.getElementById('zoom-level').textContent = `${Math.round(this.canvas.zoom * 100)}%`;
        });
        
        document.getElementById('btn-zoom-fit').addEventListener('click', () => {
            this.canvas.fitToContent();
            document.getElementById('zoom-level').textContent = `${Math.round(this.canvas.zoom * 100)}%`;
        });
        
        // Toggle options
        document.getElementById('show-grid').addEventListener('change', (e) => {
            this.canvas.showGrid = e.target.checked;
            this.canvas.render();
        });
        
        document.getElementById('show-labels').addEventListener('change', (e) => {
            this.canvas.showLabels = e.target.checked;
            this.canvas.render();
        });
    }
    
    setupSidebar() {
        // Search
        document.getElementById('building-search').addEventListener('input', (e) => {
            this.filterBuildings(e.target.value);
        });
        
        // Game version filter
        document.getElementById('game-version').addEventListener('change', (e) => {
            this.renderBuildingTree(e.target.value);
        });
    }
    
    setupFileOperations() {
        // New
        document.getElementById('btn-new').addEventListener('click', () => {
            if (this.canvas.objects.length > 0) {
                if (confirm('Create a new layout? Unsaved changes will be lost.')) {
                    this.canvas.clearAll();
                    this.showToast('New layout created', 'success');
                }
            }
        });
        
        // Open
        document.getElementById('btn-open').addEventListener('click', () => {
            document.getElementById('file-input').click();
        });
        
        document.getElementById('file-input').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.loadFile(file);
            }
            e.target.value = ''; // Reset for next selection
        });
        
        // Save
        document.getElementById('btn-save').addEventListener('click', () => {
            this.saveLayout();
        });
        
        // Export Image
        document.getElementById('btn-export-image').addEventListener('click', () => {
            this.exportImage();
        });
    }
    
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Don't trigger shortcuts when typing in input fields
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }
            
            const key = e.key.toLowerCase();
            const ctrl = e.ctrlKey || e.metaKey;
            
            // File operations
            if (ctrl && key === 'n') {
                e.preventDefault();
                document.getElementById('btn-new').click();
            }
            if (ctrl && key === 'o') {
                e.preventDefault();
                document.getElementById('btn-open').click();
            }
            if (ctrl && key === 's') {
                e.preventDefault();
                this.saveLayout();
            }
            
            // Edit operations
            if (ctrl && key === 'z') {
                e.preventDefault();
                this.canvas.undo();
            }
            if (ctrl && key === 'y') {
                e.preventDefault();
                this.canvas.redo();
            }
            if (ctrl && key === 'c') {
                e.preventDefault();
                this.canvas.copySelected();
            }
            if (ctrl && key === 'v') {
                e.preventDefault();
                this.canvas.paste(0, 0);
            }
            if (ctrl && key === 'd') {
                e.preventDefault();
                this.canvas.duplicate();
            }
            if (ctrl && key === 'a') {
                e.preventDefault();
                this.canvas.selectAll();
            }
            
            // Delete
            if (key === 'delete' || key === 'backspace') {
                e.preventDefault();
                this.canvas.deleteSelected();
            }
            
            // Rotate
            if (key === 'r' && !ctrl) {
                this.canvas.rotateSelectedObjects();
            }
            
            // Escape - cancel placement or deselect
            if (key === 'escape') {
                this.canvas.setGhostBuilding(null);
                this.canvas.selectNone();
                this.selectedBuilding = null;
            }
            
            // Tool shortcuts
            if (key === 'v' && !ctrl) {
                this.setTool('select');
            }
            if (key === 'm' && !ctrl) {
                this.setTool('move');
            }
            
            // Arrow keys for moving selected objects
            if (this.canvas.selectedObjects.length > 0) {
                let dx = 0, dy = 0;
                if (key === 'arrowleft') dx = -1;
                if (key === 'arrowright') dx = 1;
                if (key === 'arrowup') dy = -1;
                if (key === 'arrowdown') dy = 1;
                
                if (dx !== 0 || dy !== 0) {
                    e.preventDefault();
                    this.canvas.moveSelectedObjects(dx, dy);
                }
            }
        });
    }
    
    setTool(tool) {
        this.canvas.currentTool = tool;
        
        // Update button states
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const btnId = `btn-${tool}`;
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.classList.add('active');
        }
    }
    
    renderBuildingTree(gameFilter = 'Anno 1800') {
        const container = document.getElementById('building-tree');
        container.innerHTML = '';
        
        for (const [categoryName, categoryData] of Object.entries(BuildingCategories)) {
            const buildings = filterBuildingsByGame(categoryData.buildings, gameFilter);
            if (buildings.length === 0) continue;
            
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'building-category';
            
            const header = document.createElement('div');
            header.className = 'category-header';
            header.innerHTML = `
                <span class="arrow">▶</span>
                <span class="building-color" style="background-color: ${categoryData.color}"></span>
                <span>${categoryName}</span>
                <span class="building-size" style="margin-left: auto">${buildings.length}</span>
            `;
            
            header.addEventListener('click', () => {
                header.classList.toggle('expanded');
            });
            
            const items = document.createElement('div');
            items.className = 'category-items';
            
            for (const building of buildings) {
                const item = document.createElement('div');
                item.className = 'building-item';
                item.draggable = true;
                item.innerHTML = `
                    <span class="building-color" style="background-color: ${building.color}"></span>
                    <span class="building-name">${building.name}</span>
                    <span class="building-size">${building.size.w}×${building.size.h}</span>
                `;
                
                // Drag start
                item.addEventListener('dragstart', (e) => {
                    e.dataTransfer.setData('application/json', JSON.stringify({
                        ...building,
                        category: categoryName
                    }));
                    item.classList.add('dragging');
                    
                    // Set ghost building
                    this.canvas.setGhostBuilding({
                        ...building,
                        category: categoryName
                    });
                });
                
                item.addEventListener('dragend', (e) => {
                    item.classList.remove('dragging');
                });
                
                // Click to select for placement
                item.addEventListener('click', () => {
                    this.selectedBuilding = {
                        ...building,
                        category: categoryName
                    };
                    this.canvas.setGhostBuilding(this.selectedBuilding);
                    this.showToast(`Selected: ${building.name}. Click on canvas to place.`, 'info');
                });
                
                items.appendChild(item);
            }
            
            categoryDiv.appendChild(header);
            categoryDiv.appendChild(items);
            container.appendChild(categoryDiv);
        }
    }
    
    filterBuildings(query) {
        const gameFilter = document.getElementById('game-version').value;
        const container = document.getElementById('building-tree');
        
        if (!query) {
            this.renderBuildingTree(gameFilter);
            return;
        }
        
        const lowerQuery = query.toLowerCase();
        container.innerHTML = '';
        
        for (const [categoryName, categoryData] of Object.entries(BuildingCategories)) {
            let buildings = filterBuildingsByGame(categoryData.buildings, gameFilter);
            buildings = buildings.filter(b => 
                b.name.toLowerCase().includes(lowerQuery)
            );
            
            if (buildings.length === 0) continue;
            
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'building-category';
            
            const header = document.createElement('div');
            header.className = 'category-header expanded';
            header.innerHTML = `
                <span class="arrow">▶</span>
                <span class="building-color" style="background-color: ${categoryData.color}"></span>
                <span>${categoryName}</span>
                <span class="building-size" style="margin-left: auto">${buildings.length}</span>
            `;
            
            header.addEventListener('click', () => {
                header.classList.toggle('expanded');
            });
            
            const items = document.createElement('div');
            items.className = 'category-items';
            
            for (const building of buildings) {
                const item = document.createElement('div');
                item.className = 'building-item';
                item.draggable = true;
                item.innerHTML = `
                    <span class="building-color" style="background-color: ${building.color}"></span>
                    <span class="building-name">${building.name}</span>
                    <span class="building-size">${building.size.w}×${building.size.h}</span>
                `;
                
                item.addEventListener('dragstart', (e) => {
                    e.dataTransfer.setData('application/json', JSON.stringify({
                        ...building,
                        category: categoryName
                    }));
                    item.classList.add('dragging');
                    this.canvas.setGhostBuilding({
                        ...building,
                        category: categoryName
                    });
                });
                
                item.addEventListener('dragend', () => {
                    item.classList.remove('dragging');
                });
                
                item.addEventListener('click', () => {
                    this.selectedBuilding = {
                        ...building,
                        category: categoryName
                    };
                    this.canvas.setGhostBuilding(this.selectedBuilding);
                    this.showToast(`Selected: ${building.name}`, 'info');
                });
                
                items.appendChild(item);
            }
            
            categoryDiv.appendChild(header);
            categoryDiv.appendChild(items);
            container.appendChild(categoryDiv);
        }
    }
    
    updatePropertiesPanel(selected) {
        const panel = document.getElementById('properties-panel');
        
        if (selected.length === 0) {
            panel.innerHTML = '<p class="empty-state">Select an object to edit its properties</p>';
            return;
        }
        
        if (selected.length === 1) {
            const obj = selected[0];
            panel.innerHTML = `
                <div class="property-row">
                    <label class="property-label">Name</label>
                    <input type="text" class="property-input" id="prop-label" value="${obj.label || ''}">
                </div>
                <div class="property-row">
                    <label class="property-label">Position</label>
                    <div style="display: flex; gap: 8px;">
                        <input type="number" class="property-input" id="prop-x" value="${obj.x}" style="width: 50%">
                        <input type="number" class="property-input" id="prop-y" value="${obj.y}" style="width: 50%">
                    </div>
                </div>
                <div class="property-row">
                    <label class="property-label">Size</label>
                    <div style="display: flex; gap: 8px;">
                        <input type="number" class="property-input" id="prop-width" value="${obj.width}" min="1" style="width: 50%">
                        <input type="number" class="property-input" id="prop-height" value="${obj.height}" min="1" style="width: 50%">
                    </div>
                </div>
                <div class="property-row">
                    <label class="property-label">Color</label>
                    <div class="color-picker-row">
                        <input type="color" id="prop-color" value="${obj.color || '#808080'}">
                        <input type="text" class="property-input" id="prop-color-hex" value="${obj.color || '#808080'}" style="flex: 1">
                    </div>
                </div>
                <div class="property-row">
                    <label class="checkbox-label">
                        <input type="checkbox" id="prop-borderless" ${obj.borderless ? 'checked' : ''}>
                        <span>Borderless</span>
                    </label>
                </div>
                <div class="property-row">
                    <label class="checkbox-label">
                        <input type="checkbox" id="prop-road" ${obj.road ? 'checked' : ''}>
                        <span>Road</span>
                    </label>
                </div>
            `;
            
            // Add event listeners for property changes
            document.getElementById('prop-label').addEventListener('change', (e) => {
                obj.label = e.target.value;
                this.canvas.render();
            });
            
            document.getElementById('prop-x').addEventListener('change', (e) => {
                obj.x = parseInt(e.target.value) || 0;
                this.canvas.render();
            });
            
            document.getElementById('prop-y').addEventListener('change', (e) => {
                obj.y = parseInt(e.target.value) || 0;
                this.canvas.render();
            });
            
            document.getElementById('prop-width').addEventListener('change', (e) => {
                obj.width = Math.max(1, parseInt(e.target.value) || 1);
                this.canvas.render();
            });
            
            document.getElementById('prop-height').addEventListener('change', (e) => {
                obj.height = Math.max(1, parseInt(e.target.value) || 1);
                this.canvas.render();
            });
            
            document.getElementById('prop-color').addEventListener('input', (e) => {
                obj.color = e.target.value;
                document.getElementById('prop-color-hex').value = e.target.value;
                this.canvas.render();
            });
            
            document.getElementById('prop-color-hex').addEventListener('change', (e) => {
                const color = e.target.value;
                if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
                    obj.color = color;
                    document.getElementById('prop-color').value = color;
                    this.canvas.render();
                }
            });
            
            document.getElementById('prop-borderless').addEventListener('change', (e) => {
                obj.borderless = e.target.checked;
                this.canvas.render();
            });
            
            document.getElementById('prop-road').addEventListener('change', (e) => {
                obj.road = e.target.checked;
                this.canvas.render();
            });
            
        } else {
            panel.innerHTML = `
                <p class="empty-state">${selected.length} objects selected</p>
                <div class="property-row">
                    <label class="property-label">Color (apply to all)</label>
                    <div class="color-picker-row">
                        <input type="color" id="prop-color-multi" value="#808080">
                        <button class="btn btn-secondary" id="apply-color" style="font-size: 12px; padding: 4px 8px;">Apply</button>
                    </div>
                </div>
            `;
            
            document.getElementById('apply-color').addEventListener('click', () => {
                const color = document.getElementById('prop-color-multi').value;
                for (const obj of selected) {
                    obj.color = color;
                }
                this.canvas.render();
            });
        }
    }
    
    updateSelectionInfo(selected) {
        const info = document.getElementById('selection-info');
        if (selected.length === 0) {
            info.textContent = 'No selection';
        } else if (selected.length === 1) {
            info.textContent = `Selected: ${selected[0].label || selected[0].identifier}`;
        } else {
            info.textContent = `Selected: ${selected.length} objects`;
        }
    }
    
    updateStatistics(objects) {
        // Total count
        document.getElementById('stat-total').textContent = objects.length;
        
        // Total area
        let totalArea = 0;
        for (const obj of objects) {
            totalArea += obj.width * obj.height;
        }
        document.getElementById('stat-area').textContent = `${totalArea} tiles`;
        
        // Bounding box
        if (objects.length > 0) {
            let minX = Infinity, minY = Infinity;
            let maxX = -Infinity, maxY = -Infinity;
            
            for (const obj of objects) {
                minX = Math.min(minX, obj.x);
                minY = Math.min(minY, obj.y);
                maxX = Math.max(maxX, obj.x + obj.width);
                maxY = Math.max(maxY, obj.y + obj.height);
            }
            
            document.getElementById('stat-bounds').textContent = `${maxX - minX} × ${maxY - minY}`;
        } else {
            document.getElementById('stat-bounds').textContent = '0 × 0';
        }
        
        // Object count
        document.getElementById('object-count').textContent = `Objects: ${objects.length}`;
        
        // Breakdown by type
        const breakdown = document.getElementById('statistics-breakdown');
        const counts = {};
        
        for (const obj of objects) {
            const key = obj.label || obj.identifier || 'Unknown';
            if (!counts[key]) {
                counts[key] = { count: 0, color: obj.color };
            }
            counts[key].count++;
        }
        
        // Sort by count
        const sorted = Object.entries(counts).sort((a, b) => b[1].count - a[1].count);
        
        breakdown.innerHTML = sorted.slice(0, 15).map(([name, data]) => `
            <div class="breakdown-item">
                <span class="breakdown-color" style="background-color: ${data.color}"></span>
                <span class="breakdown-name">${name}</span>
                <span class="breakdown-count">${data.count}</span>
            </div>
        `).join('');
    }
    
    loadFile(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            if (this.canvas.importFromJSON(content)) {
                this.showToast(`Loaded: ${file.name}`, 'success');
            } else {
                this.showToast('Failed to load file. Invalid format.', 'error');
            }
        };
        reader.readAsText(file);
    }
    
    saveLayout() {
        const json = this.canvas.exportToJSON();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = 'layout.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showToast('Layout saved!', 'success');
    }
    
    exportImage() {
        if (this.canvas.objects.length === 0) {
            this.showToast('No objects to export', 'warning');
            return;
        }
        
        const dataUrl = this.canvas.exportToImage();
        
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'layout.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        this.showToast('Image exported!', 'success');
    }
    
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AnnoDesignerApp();
});
