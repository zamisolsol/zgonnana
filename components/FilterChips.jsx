// FilterChips.jsx
const FilterChips = ({ selectedFilter, onFilterChange, showHeatmap, onToggleHeatmap }) => {
    const FilterChip = ({ label, value, active, onClick }) => (
        <button 
            onClick={onClick}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                active 
                    ? 'ocean-gradient text-white premium-shadow' 
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="absolute top-20 left-0 right-0 px-4 z-10">
            <div className="max-w-md mx-auto">
                <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
                    <FilterChip 
                        label="전체" 
                        value="all"
                        active={selectedFilter === 'all'}
                        onClick={() => onFilterChange('all')}
                    />
                    <FilterChip 
                        label="긴급 🚨" 
                        value="urgent"
                        active={selectedFilter === 'urgent'}
                        onClick={() => onFilterChange('urgent')}
                    />
                    <FilterChip 
                        label="내 바다 💙" 
                        value="adopted"
                        active={selectedFilter === 'adopted'}
                        onClick={() => onFilterChange('adopted')}
                    />
                    <button
                        onClick={onToggleHeatmap}
                        className="px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap bg-white text-gray-600 border border-gray-200 flex items-center gap-2 hover:border-gray-300 transition-all"
                    >
                        {showHeatmap ? '🌡️ 히트맵' : '📍 마커'}
                    </button>
                </div>
            </div>
        </div>
    );
};

window.FilterChips = FilterChips;
