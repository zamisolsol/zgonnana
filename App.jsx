const { useState } = React;

const App = () => {
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [showHeatmap, setShowHeatmap] = useState(true);
    const [myZones, setMyZones] = useState([]);  // ← 추가

    const handleMarkerClick = (data) => {
        alert(`${data.name}\n오염도: ${data.level}%\n구역 ID: ${data.id}`);
    };

    return (
        <div className="relative h-screen">
            <Header />
            <FilterChips 
                selectedFilter={selectedFilter}
                setSelectedFilter={setSelectedFilter}
                showHeatmap={showHeatmap}
                setShowHeatmap={setShowHeatmap}
            />
            <KakaoMap 
                pollutionData={window.pollutionData}
                selectedFilter={selectedFilter}
                showHeatmap={showHeatmap}
                onMarkerClick={handleMarkerClick}
            />
            <MapControls map={null} />
            {showHeatmap && <Legend />}
            <StatsOverlay 
                pollutionData={window.pollutionData} 
                myZones={myZones}
            />
        </div>
    );
};

window.App = App;