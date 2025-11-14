// components/KakaoMap.jsx

const { useEffect, useRef } = React;

const KakaoMap = ({ pollutionData, selectedFilter, showHeatmap, onMarkerClick }) => {
    const mapRef = useRef(null);
    const [map, setMap] = React.useState(null);
    const overlaysRef = useRef([]);

    // 지도 초기화
    useEffect(() => {
        if (!mapRef.current) return;

        window.kakao.maps.load(() => {
            const container = mapRef.current;
            const options = {
                center: new window.kakao.maps.LatLng(36.0, 127.8),
                level: 13
            };
            
            const kakaoMap = new window.kakao.maps.Map(container, options);
            setMap(kakaoMap);
        });
    }, []);

    // 마커 업데이트
    useEffect(() => {
        if (!map) return;

        // 기존 마커 제거
        overlaysRef.current.forEach(overlay => overlay.setMap(null));
        overlaysRef.current = [];

        // 필터링된 데이터
        let filteredData = pollutionData;
        if (selectedFilter === 'urgent') {
            filteredData = pollutionData.filter(d => d.level > 80);
        }

        // 새 마커 생성
        filteredData.forEach(data => {
            const position = new window.kakao.maps.LatLng(data.lat, data.lng);
            
            let overlay;
            if (showHeatmap) {
                overlay = window.mapUtils.createHeatmapMarker(
                    map, 
                    position, 
                    data, 
                    onMarkerClick
                );
            } else {
                overlay = window.mapUtils.createNormalMarker(
                    map, 
                    position, 
                    data, 
                    onMarkerClick
                );
            }
            
            overlaysRef.current.push(overlay);
        });
    }, [map, pollutionData, selectedFilter, showHeatmap, onMarkerClick]);

    return <div ref={mapRef} className="map-container" />;
};

window.KakaoMap = KakaoMap;
