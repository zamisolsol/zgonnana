// StatsOverlay.jsx
const StatsOverlay = ({ pollutionData }) => {
    const urgentCount = pollutionData.filter(d => d.level > 80).length;
    const totalCount = pollutionData.length;

    return (
        <div className="absolute bottom-24 left-4 right-4 z-10">
            <div className="max-w-md mx-auto glass rounded-2xl p-4 card-shadow">
                <div className="grid grid-cols-2 gap-6 text-center">
                    <div>
                        <p className="text-3xl font-bold text-red-600">{urgentCount}</p>
                        <p className="text-sm text-gray-600 mt-1">🚨 긴급 구역</p>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-blue-600">{totalCount}</p>
                        <p className="text-sm text-gray-600 mt-1">📍 전체 구역</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

window.StatsOverlay = StatsOverlay;