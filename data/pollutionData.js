// data/pollutionData.js

const pollutionData = [
    // 부산 근처
    { lat: 35.1, lng: 129.05, level: 95, name: '부산항', id: 'B-52' },
    { lat: 35.15, lng: 129.12, level: 85, name: '광안리', id: 'B-53' },
    { lat: 35.18, lng: 129.2, level: 72, name: '해운대', id: 'B-54' },
    { lat: 35.08, lng: 128.98, level: 88, name: '가덕도', id: 'B-55' },
    
    // 여수 근처
    { lat: 34.76, lng: 127.66, level: 91, name: '여수', id: 'Y-88' },
    { lat: 34.82, lng: 127.72, level: 78, name: '돌산', id: 'Y-89' },
    
    // 제주
    { lat: 33.25, lng: 126.56, level: 72, name: '서귀포', id: 'J-12' },
    { lat: 33.51, lng: 126.53, level: 65, name: '제주항', id: 'J-13' },
    
    // 인천
    { lat: 37.38, lng: 126.64, level: 65, name: '송도', id: 'I-34' },
    { lat: 37.45, lng: 126.58, level: 70, name: '영종도', id: 'I-35' },
    
    // 통영
    { lat: 34.85, lng: 128.43, level: 83, name: '통영', id: 'T-21' },
    
    // 속초
    { lat: 38.21, lng: 128.59, level: 58, name: '속초', id: 'S-41' }
];

window.pollutionData = pollutionData;
