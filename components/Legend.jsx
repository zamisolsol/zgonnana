// Legend.jsx
const Legend = () => {
    return (
        <div style={{ position: 'fixed', bottom: '100px', right: '20px', zIndex: 100 }}>
            <div className="glass rounded-2xl p-3 card-shadow">
                <p className="text-xs font-bold mb-2 text-gray-900">오염도</p>
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span className="text-xs text-gray-600">90%+ 긴급</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span className="text-xs text-gray-600">70-89% 높음</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <span className="text-xs text-gray-600">50-69% 중간</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-xs text-gray-600">~49% 낮음</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

window.Legend = Legend;
