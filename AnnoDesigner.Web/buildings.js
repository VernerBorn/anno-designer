/**
 * Building presets and categories for Anno Designer Web
 */

const BuildingCategories = {
    'Residence': {
        color: '#00A0A0',
        buildings: [
            { id: 'residence_t1', name: 'Farmers', size: { w: 3, h: 3 }, color: '#A1EAEA', game: 'Anno 1800' },
            { id: 'residence_t2', name: 'Workers', size: { w: 3, h: 3 }, color: '#69C4C4', game: 'Anno 1800' },
            { id: 'residence_t3', name: 'Artisans', size: { w: 3, h: 3 }, color: '#44A6A6', game: 'Anno 1800' },
            { id: 'residence_t4', name: 'Engineers', size: { w: 3, h: 3 }, color: '#008080', game: 'Anno 1800' },
            { id: 'residence_t5', name: 'Investors', size: { w: 3, h: 3 }, color: '#035E5E', game: 'Anno 1800' },
            { id: 'residence_jornaleros', name: 'Jornaleros', size: { w: 3, h: 3 }, color: '#FF9A67', game: 'Anno 1800' },
            { id: 'residence_obreros', name: 'Obreros', size: { w: 3, h: 3 }, color: '#FF6517', game: 'Anno 1800' },
            { id: 'residence_explorers', name: 'Explorers', size: { w: 3, h: 3 }, color: '#55B9FF', game: 'Anno 1800' },
            { id: 'residence_technicians', name: 'Technicians', size: { w: 3, h: 3 }, color: '#0096FF', game: 'Anno 1800' },
            { id: 'residence_scholars', name: 'Scholars', size: { w: 3, h: 3 }, color: '#FFE885', game: 'Anno 1800' },
            { id: 'residence_elders', name: 'Elders', size: { w: 3, h: 3 }, color: '#FFD106', game: 'Anno 1800' },
        ]
    },
    'Production': {
        color: '#BA55D3',
        buildings: [
            { id: 'timber_yard', name: 'Lumberjack\'s Hut', size: { w: 3, h: 3 }, color: '#808000', game: 'Anno 1800' },
            { id: 'sawmill', name: 'Sawmill', size: { w: 3, h: 3 }, color: '#BA55D3', game: 'Anno 1800' },
            { id: 'clay_pit', name: 'Clay Pit', size: { w: 4, h: 4 }, color: '#8B4513', game: 'Anno 1800' },
            { id: 'brick_factory', name: 'Brick Factory', size: { w: 3, h: 4 }, color: '#8B4513', game: 'Anno 1800' },
            { id: 'iron_mine', name: 'Iron Mine', size: { w: 4, h: 4 }, color: '#8B4513', game: 'Anno 1800' },
            { id: 'coal_mine', name: 'Coal Mine', size: { w: 4, h: 4 }, color: '#8B4513', game: 'Anno 1800' },
            { id: 'steelworks', name: 'Steelworks', size: { w: 4, h: 5 }, color: '#73436C', game: 'Anno 1800' },
            { id: 'weapon_factory', name: 'Weapon Factory', size: { w: 4, h: 5 }, color: '#73436C', game: 'Anno 1800' },
            { id: 'window_factory', name: 'Window Factory', size: { w: 3, h: 4 }, color: '#BA55D3', game: 'Anno 1800' },
            { id: 'concrete_factory', name: 'Concrete Factory', size: { w: 3, h: 4 }, color: '#BA55D3', game: 'Anno 1800' },
        ]
    },
    'Farms': {
        color: '#FFA500',
        buildings: [
            { id: 'grain_farm', name: 'Grain Farm', size: { w: 3, h: 4 }, color: '#FFA500', game: 'Anno 1800' },
            { id: 'cattle_farm', name: 'Cattle Farm', size: { w: 3, h: 4 }, color: '#ADFF2F', game: 'Anno 1800' },
            { id: 'sheep_farm', name: 'Sheep Farm', size: { w: 3, h: 4 }, color: '#ADFF2F', game: 'Anno 1800' },
            { id: 'pig_farm', name: 'Pig Farm', size: { w: 3, h: 4 }, color: '#ADFF2F', game: 'Anno 1800' },
            { id: 'hop_farm', name: 'Hop Farm', size: { w: 3, h: 4 }, color: '#FFA500', game: 'Anno 1800' },
            { id: 'potato_farm', name: 'Potato Farm', size: { w: 3, h: 4 }, color: '#FFA500', game: 'Anno 1800' },
            { id: 'vineyard', name: 'Vineyard', size: { w: 3, h: 4 }, color: '#FFA500', game: 'Anno 1800' },
            { id: 'pepper_farm', name: 'Pepper Farm', size: { w: 3, h: 4 }, color: '#FFA500', game: 'Anno 1800' },
        ]
    },
    'Food Production': {
        color: '#008000',
        buildings: [
            { id: 'bakery', name: 'Bakery', size: { w: 3, h: 3 }, color: '#008000', game: 'Anno 1800' },
            { id: 'butcher', name: 'Butcher', size: { w: 3, h: 3 }, color: '#008000', game: 'Anno 1800' },
            { id: 'brewery', name: 'Brewery', size: { w: 3, h: 4 }, color: '#008000', game: 'Anno 1800' },
            { id: 'schnapps', name: 'Schnapps Distillery', size: { w: 3, h: 3 }, color: '#008000', game: 'Anno 1800' },
            { id: 'canned_food', name: 'Cannery', size: { w: 3, h: 4 }, color: '#008000', game: 'Anno 1800' },
            { id: 'flour_mill', name: 'Flour Mill', size: { w: 3, h: 3 }, color: '#BA55D3', game: 'Anno 1800' },
        ]
    },
    'Consumer Goods': {
        color: '#6A5ACD',
        buildings: [
            { id: 'framework_knitters', name: 'Framework Knitters', size: { w: 3, h: 3 }, color: '#6A5ACD', game: 'Anno 1800' },
            { id: 'tailor', name: 'Tailor\'s Shop', size: { w: 3, h: 3 }, color: '#6A5ACD', game: 'Anno 1800' },
            { id: 'fur_dealer', name: 'Fur Dealer', size: { w: 3, h: 3 }, color: '#6A5ACD', game: 'Anno 1800' },
            { id: 'sewing_machine', name: 'Sewing Machine Factory', size: { w: 4, h: 4 }, color: '#6A5ACD', game: 'Anno 1800' },
            { id: 'soap_factory', name: 'Soap Factory', size: { w: 3, h: 3 }, color: '#6A5ACD', game: 'Anno 1800' },
            { id: 'light_bulb', name: 'Light Bulb Factory', size: { w: 3, h: 4 }, color: '#6A5ACD', game: 'Anno 1800' },
            { id: 'phonograph', name: 'Phonograph Factory', size: { w: 4, h: 4 }, color: '#6A5ACD', game: 'Anno 1800' },
            { id: 'pocket_watch', name: 'Clockmaker\'s Workshop', size: { w: 3, h: 3 }, color: '#6A5ACD', game: 'Anno 1800' },
            { id: 'glasses', name: 'Spectacle Factory', size: { w: 3, h: 3 }, color: '#6A5ACD', game: 'Anno 1800' },
            { id: 'jewelry', name: 'Goldsmith', size: { w: 3, h: 3 }, color: '#6A5ACD', game: 'Anno 1800' },
        ]
    },
    'Public Services': {
        color: '#FFDAB9',
        buildings: [
            { id: 'marketplace', name: 'Marketplace', size: { w: 4, h: 4 }, color: '#FFDAB9', game: 'Anno 1800' },
            { id: 'pub', name: 'Pub', size: { w: 3, h: 3 }, color: '#FFDAB9', game: 'Anno 1800' },
            { id: 'school', name: 'School', size: { w: 3, h: 4 }, color: '#FFDAB9', game: 'Anno 1800' },
            { id: 'church', name: 'Church', size: { w: 4, h: 6 }, color: '#FFDAB9', game: 'Anno 1800' },
            { id: 'university', name: 'University', size: { w: 5, h: 6 }, color: '#FFDAB9', game: 'Anno 1800' },
            { id: 'bank', name: 'Bank', size: { w: 4, h: 4 }, color: '#FFDAB9', game: 'Anno 1800' },
            { id: 'club_house', name: 'Members Club', size: { w: 4, h: 4 }, color: '#FFDAB9', game: 'Anno 1800' },
            { id: 'cabaret', name: 'Variety Theatre', size: { w: 5, h: 5 }, color: '#CD5C5C', game: 'Anno 1800' },
        ]
    },
    'Infrastructure': {
        color: '#8FBC8F',
        buildings: [
            { id: 'warehouse', name: 'Warehouse', size: { w: 3, h: 4 }, color: '#8FBC8F', game: 'Anno 1800' },
            { id: 'depot', name: 'Depot', size: { w: 4, h: 4 }, color: '#8FBC8F', game: 'Anno 1800' },
            { id: 'oil_storage', name: 'Oil Storage', size: { w: 3, h: 4 }, color: '#8FBC8F', game: 'Anno 1800' },
            { id: 'trading_post', name: 'Trading Post', size: { w: 6, h: 4 }, color: '#8FBC8F', game: 'Anno 1800' },
            { id: 'power_plant', name: 'Oil Power Plant', size: { w: 5, h: 4 }, color: '#FFFF00', game: 'Anno 1800' },
            { id: 'commuter_pier', name: 'Commuter Pier', size: { w: 5, h: 2 }, color: '#4B0082', game: 'Anno 1800' },
        ]
    },
    'Emergency Services': {
        color: '#FF0000',
        buildings: [
            { id: 'fire_station', name: 'Fire Station', size: { w: 3, h: 3 }, color: '#FF0000', game: 'Anno 1800' },
            { id: 'police', name: 'Police Station', size: { w: 3, h: 4 }, color: '#1E90FF', game: 'Anno 1800' },
            { id: 'hospital', name: 'Hospital', size: { w: 4, h: 4 }, color: '#9ACD32', game: 'Anno 1800' },
        ]
    },
    'Harbour': {
        color: '#4682B4',
        buildings: [
            { id: 'harbor_depot', name: 'Harbour Depot', size: { w: 4, h: 4 }, color: '#6495ED', game: 'Anno 1800' },
            { id: 'shipyard_sail', name: 'Sailing Shipyard', size: { w: 8, h: 8 }, color: '#4682B4', game: 'Anno 1800' },
            { id: 'shipyard_steam', name: 'Steam Shipyard', size: { w: 10, h: 10 }, color: '#4682B4', game: 'Anno 1800' },
            { id: 'repair_crane', name: 'Repair Crane', size: { w: 3, h: 4 }, color: '#4682B4', game: 'Anno 1800' },
            { id: 'pier', name: 'Pier', size: { w: 3, h: 2 }, color: '#4682B4', game: 'Anno 1800' },
            { id: 'cannon_tower', name: 'Cannon Tower', size: { w: 3, h: 3 }, color: '#000080', game: 'Anno 1800' },
        ]
    },
    'Culture': {
        color: '#CD853F',
        buildings: [
            { id: 'zoo', name: 'Zoo', size: { w: 6, h: 6 }, color: '#CD853F', game: 'Anno 1800' },
            { id: 'museum', name: 'Museum', size: { w: 6, h: 6 }, color: '#CD853F', game: 'Anno 1800' },
            { id: 'botanical_garden', name: 'Botanical Garden', size: { w: 6, h: 6 }, color: '#CD853F', game: 'Anno 1800' },
            { id: 'zoo_module', name: 'Zoo Module', size: { w: 4, h: 4 }, color: '#CD853F', game: 'Anno 1800' },
            { id: 'museum_module', name: 'Museum Module', size: { w: 4, h: 4 }, color: '#CD853F', game: 'Anno 1800' },
        ]
    },
    'Palace': {
        color: '#800080',
        buildings: [
            { id: 'palace_main', name: 'Palace', size: { w: 8, h: 8 }, color: '#800080', game: 'Anno 1800' },
            { id: 'palace_wing', name: 'Palace Wing', size: { w: 4, h: 4 }, color: '#800080', game: 'Anno 1800' },
            { id: 'palace_gate', name: 'Palace Gate', size: { w: 2, h: 3 }, color: '#800080', game: 'Anno 1800' },
        ]
    },
    'Ornaments': {
        color: '#FFD700',
        buildings: [
            { id: 'park_1x1', name: 'Park 1×1', size: { w: 1, h: 1 }, color: '#00FF00', game: 'Anno 1800' },
            { id: 'park_2x2', name: 'Park 2×2', size: { w: 2, h: 2 }, color: '#00FF00', game: 'Anno 1800' },
            { id: 'park_3x3', name: 'Park 3×3', size: { w: 3, h: 3 }, color: '#00FF00', game: 'Anno 1800' },
            { id: 'fountain', name: 'Fountain', size: { w: 2, h: 2 }, color: '#FFD700', game: 'Anno 1800' },
            { id: 'statue', name: 'Statue', size: { w: 1, h: 1 }, color: '#FFD700', game: 'Anno 1800' },
            { id: 'tree', name: 'Tree', size: { w: 1, h: 1 }, color: '#00FF00', game: 'Anno 1800' },
            { id: 'hedge', name: 'Hedge', size: { w: 1, h: 1 }, color: '#00FF00', game: 'Anno 1800' },
            { id: 'fence', name: 'Fence', size: { w: 1, h: 1 }, color: '#E9967A', game: 'Anno 1800' },
        ]
    },
    'Roads': {
        color: '#A9A9A9',
        buildings: [
            { id: 'road_1x1', name: 'Road', size: { w: 1, h: 1 }, color: '#A9A9A9', borderless: true, road: true, game: 'Anno 1800' },
            { id: 'road_1x2', name: 'Road 1×2', size: { w: 1, h: 2 }, color: '#A9A9A9', borderless: true, road: true, game: 'Anno 1800' },
            { id: 'road_1x3', name: 'Road 1×3', size: { w: 1, h: 3 }, color: '#A9A9A9', borderless: true, road: true, game: 'Anno 1800' },
            { id: 'road_1x4', name: 'Road 1×4', size: { w: 1, h: 4 }, color: '#A9A9A9', borderless: true, road: true, game: 'Anno 1800' },
            { id: 'road_1x5', name: 'Road 1×5', size: { w: 1, h: 5 }, color: '#A9A9A9', borderless: true, road: true, game: 'Anno 1800' },
        ]
    },
    'Custom': {
        color: '#808080',
        buildings: [
            { id: 'custom_1x1', name: 'Block 1×1', size: { w: 1, h: 1 }, color: '#808080', game: 'Anno 1800' },
            { id: 'custom_2x2', name: 'Block 2×2', size: { w: 2, h: 2 }, color: '#808080', game: 'Anno 1800' },
            { id: 'custom_3x3', name: 'Block 3×3', size: { w: 3, h: 3 }, color: '#808080', game: 'Anno 1800' },
            { id: 'custom_4x4', name: 'Block 4×4', size: { w: 4, h: 4 }, color: '#808080', game: 'Anno 1800' },
            { id: 'custom_5x5', name: 'Block 5×5', size: { w: 5, h: 5 }, color: '#808080', game: 'Anno 1800' },
            { id: 'blocker', name: 'Blocker', size: { w: 1, h: 1 }, color: '#000000', game: 'Anno 1800' },
        ]
    }
};

// Farm field definitions
const FarmFields = {
    'grain_field': { name: 'Grain Field', size: { w: 1, h: 1 }, color: '#FFA500' },
    'hop_field': { name: 'Hop Field', size: { w: 1, h: 1 }, color: '#FFA500' },
    'potato_field': { name: 'Potato Field', size: { w: 1, h: 1 }, color: '#FFA500' },
    'pasture': { name: 'Pasture', size: { w: 1, h: 1 }, color: '#ADFF2F' },
};

// Color presets based on building templates
const ColorPresets = {
    'Residence_Old_World': { default: '#A1EAEA', face: '#A1EAEA' },
    'Residence_tier02': { default: '#69C4C4', face: '#69C4C4' },
    'Residence_tier03': { default: '#44A6A6', face: '#44A6A6' },
    'Residence_tier04': { default: '#008080', face: '#008080' },
    'Residence_tier05': { default: '#035E5E', face: '#035E5E' },
    'FactoryBuilding': { default: '#BA55D3', face: '#BA55D3' },
    'FarmBuilding': { default: '#FFA500', face: '#FFA500' },
    'PublicBuilding': { default: '#FFDAB9', face: '#FFDAB9' },
    'Warehouse': { default: '#8FBC8F', face: '#8FBC8F' },
    'Road': { default: '#A9A9A9', face: '#A9A9A9' },
    'OrnamentalBuilding': { default: '#FFD700', face: '#FFD700' },
};

/**
 * Get all buildings as a flat list
 */
function getAllBuildings() {
    const buildings = [];
    for (const [category, data] of Object.entries(BuildingCategories)) {
        for (const building of data.buildings) {
            buildings.push({
                ...building,
                category: category,
                categoryColor: data.color
            });
        }
    }
    return buildings;
}

/**
 * Get building by ID
 */
function getBuildingById(id) {
    for (const [category, data] of Object.entries(BuildingCategories)) {
        const building = data.buildings.find(b => b.id === id);
        if (building) {
            return {
                ...building,
                category: category,
                categoryColor: data.color
            };
        }
    }
    return null;
}

/**
 * Filter buildings by game version
 */
function filterBuildingsByGame(buildings, gameVersion) {
    if (gameVersion === 'all') return buildings;
    return buildings.filter(b => b.game === gameVersion);
}

/**
 * Search buildings by name
 */
function searchBuildings(query) {
    const buildings = getAllBuildings();
    if (!query) return buildings;
    
    const lowerQuery = query.toLowerCase();
    return buildings.filter(b => 
        b.name.toLowerCase().includes(lowerQuery) ||
        b.category.toLowerCase().includes(lowerQuery)
    );
}

// Export for use in other files
window.BuildingCategories = BuildingCategories;
window.FarmFields = FarmFields;
window.ColorPresets = ColorPresets;
window.getAllBuildings = getAllBuildings;
window.getBuildingById = getBuildingById;
window.filterBuildingsByGame = filterBuildingsByGame;
window.searchBuildings = searchBuildings;
