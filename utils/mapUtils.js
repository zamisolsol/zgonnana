// utils/mapUtils.js

const mapUtils = {
    // 오염도와 타입에 따른 색상 반환
    getColor: (level, type = 'debris') => {
        if (type === 'fishing') {
            // 조업 활동 = 파란색 계열
            if (level >= 90) return '#1e40af'; // 진한 파랑
            if (level >= 70) return '#3b82f6'; // 파랑
            if (level >= 50) return '#60a5fa'; // 밝은 파랑
            return '#93c5fd'; // 연한 파랑
        } else {
            // 해양쓰레기 = 빨간색 계열
            if (level >= 90) return '#ef4444'; // 빨강
            if (level >= 70) return '#f97316'; // 주황
            if (level >= 50) return '#eab308'; // 노랑
            return '#22c55e'; // 초록
        }
    },

    // 오염도에 따른 마커 크기 반환
    getSize: (level) => {
        return Math.max(30, (level / 100) * 80);
    },

    // 히트맵 마커 생성
    createHeatmapMarker: (map, position, data, onClick) => {
        const color = mapUtils.getColor(data.level, data.type);
        const size = mapUtils.getSize(data.level);

        const content = document.createElement('div');
        content.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            opacity: 0.7;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 12px;
            box-shadow: 0 0 30px ${color};
            cursor: pointer;
            transition: all 0.3s;
            flex-direction: column;
            line-height: 1.2;
        `;
        
        // 타입 아이콘
        const icon = data.type === 'fishing' ? '🎣' : '🗑️';
        
        content.innerHTML = `
            <div style="font-size: 14px; font-weight: 800;">${data.level}%</div>
            <div style="font-size: 16px;">${icon}</div>
        `;
        
        content.addEventListener('mouseenter', () => {
            content.style.transform = 'scale(1.3)';
            content.style.opacity = '1';
            content.style.zIndex = '1000';
        });
        
        content.addEventListener('mouseleave', () => {
            content.style.transform = 'scale(1)';
            content.style.opacity = '0.7';
            content.style.zIndex = 'auto';
        });

        if (onClick) {
            content.addEventListener('click', () => onClick(data));
        }

        const overlay = new window.kakao.maps.CustomOverlay({
            position: position,
            content: content
        });

        overlay.setMap(map);
        return overlay;
    },

    // 일반 마커 생성
    createNormalMarker: (map, position, data, onClick) => {
        const marker = new window.kakao.maps.Marker({
            position: position,
            clickable: true
        });

        marker.setMap(map);

        if (onClick) {
            window.kakao.maps.event.addListener(marker, 'click', () => {
                onClick(data);
            });
        }

        return marker;
    }
};

window.mapUtils = mapUtils;
