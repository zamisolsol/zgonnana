// MapControls.jsx
const MapControls = ({ map }) => {
    const handleZoomIn = () => {
        if (map) map.setLevel(map.getLevel() - 1);
    };

    const handleZoomOut = () => {
        if (map) map.setLevel(map.getLevel() + 1);
    };

    const handleCenter = () => {
        if (map) {
            map.setCenter(new window.kakao.maps.LatLng(36.0, 127.8));
        }
    };

    return (
        <div style={{ position: 'fixed', top: '80px', right: '20px', zIndex: 100 }}>
            <div className="glass rounded-2xl p-2 space-y-2 card-shadow">
                <button 
                    onClick={handleZoomIn}
                    className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-bold text-xl hover:bg-gray-50 transition-colors"
                >
                    +
                </button>
                <button 
                    onClick={handleZoomOut}
                    className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-bold text-xl hover:bg-gray-50 transition-colors"
                >
                    −
                </button>
                <button 
                    onClick={handleCenter}
                    className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-xl hover:bg-gray-50 transition-colors"
                >
                    🎯
                </button>
            </div>
        </div>
    );
};

window.MapControls = MapControls;
