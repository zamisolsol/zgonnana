// components/Header.jsx

const Header = () => {
    return (
        <div className="glass fixed top-0 left-0 right-0 z-50 px-4 py-3 premium-shadow">
            <div className="max-w-md mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full ocean-gradient flex items-center justify-center float-animation">
                        <span className="text-white text-xl wave-animation">🌊</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            My ocean
                        </h1>
                        <p className="text-xs text-gray-500">나의 바다를 나의 이름으로 보호해주세요</p>
                    </div>
                </div>
                <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center card-shadow">
                    <span className="text-xl">🔔</span>
                </button>
            </div>
        </div>
    );
};

window.Header = Header;
