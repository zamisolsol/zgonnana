#!/usr/bin/env python3
"""
My Ocean - 실제 해양 데이터 처리 스크립트
"""

import pandas as pd
import json
from pathlib import Path
import numpy as np

# Windows 경로 설정
BASE_DIR = Path(r"C:\Users\kimsol\Desktop\front3")
FISHING_DIR = BASE_DIR / "data" / "(완료)고정자망 조업활동 데이터"
DEBRIS_DIR = BASE_DIR / "data" / "(완료)어업기인 해안쓰레기"
OUTPUT_DIR = BASE_DIR / "ocean-app-react" / "data"

def find_csv_file(directory, pattern):
    """디렉토리에서 CSV 파일 찾기"""
    files = list(Path(directory).rglob(f"*{pattern}*.csv"))
    if not files:
        print(f"❌ CSV 파일을 찾을 수 없습니다: {directory}")
        return None
    print(f"✅ 파일 발견: {files[0].name}")
    return files[0]

def load_fishing_data():
    """고정자망 조업활동 데이터 로드"""
    print("\n📊 고정자망 조업활동 데이터 로드 중...")
    
    fishing_file = find_csv_file(FISHING_DIR, "2023")
    if not fishing_file:
        return None
    
    try:
        df = pd.read_csv(fishing_file, encoding='utf-8-sig')
        print(f"   총 {len(df):,}건의 조업 기록")
        
        # 위도(LA), 경도(LO) 추출
        if 'LA' in df.columns and 'LO' in df.columns:
            locations = df[['LA', 'LO']].copy()
            locations.columns = ['lat', 'lng']
        else:
            print("   ⚠️ LA, LO 컬럼을 찾을 수 없습니다")
            return None
        
        # 유효한 좌표만 필터링
        locations = locations.dropna()
        locations = locations[
            (locations['lat'] >= 32) & (locations['lat'] <= 39) &
            (locations['lng'] >= 124) & (locations['lng'] <= 132)
        ]
        
        print(f"   유효한 좌표: {len(locations):,}건")
        return locations
        
    except Exception as e:
        print(f"   ❌ 에러: {e}")
        return None

def load_debris_data():
    """어업기인 해안쓰레기 데이터 로드"""
    print("\n🗑️  어업기인 해안쓰레기 데이터 로드 중...")
    
    debris_file = find_csv_file(DEBRIS_DIR, "2021")
    if not debris_file:
        return None
    
    try:
        df = pd.read_csv(debris_file, encoding='utf-8-sig')
        print(f"   총 {len(df):,}건의 쓰레기 기록")
        
        # 시작 위도(STR_LA), 시작 경도(STR_LO) 추출
        if 'STR_LA' in df.columns and 'STR_LO' in df.columns:
            locations = df[['STR_LA', 'STR_LO']].copy()
            locations.columns = ['lat', 'lng']
        else:
            print("   ⚠️ STR_LA, STR_LO 컬럼을 찾을 수 없습니다")
            return None
        
        # 유효한 좌표만 필터링
        locations = locations.dropna()
        locations = locations[
            (locations['lat'] >= 32) & (locations['lat'] <= 39) &
            (locations['lng'] >= 124) & (locations['lng'] <= 132)
        ]
        
        print(f"   유효한 좌표: {len(locations):,}건")
        return locations
        
    except Exception as e:
        print(f"   ❌ 에러: {e}")
        return None

def create_hotspots(locations, grid_size=0.1):
    """
    그리드 기반 핫스팟 생성
    grid_size: 0.1도 ≈ 11km
    """
    print(f"\n🔥 {grid_size}도 그리드로 핫스팟 생성 중...")
    
    # 그리드 좌표 생성
    locations['grid_lat'] = (locations['lat'] / grid_size).round() * grid_size
    locations['grid_lng'] = (locations['lng'] / grid_size).round() * grid_size
    
    # 그리드별 집계
    hotspots = locations.groupby(['grid_lat', 'grid_lng']).size().reset_index()
    hotspots.columns = ['lat', 'lng', 'activity_count']
    
    # 강도 계산 (0-100)
    max_count = hotspots['activity_count'].max()
    if max_count > 0:
        hotspots['intensity'] = (hotspots['activity_count'] / max_count * 100).round(1)
    else:
        hotspots['intensity'] = 0
    
    # level 컬럼 추가 (기존 pollutionData 형식과 호환)
    hotspots['level'] = hotspots['intensity'].round().astype(int)
    
    print(f"   생성된 핫스팟: {len(hotspots)}개")
    return hotspots

def generate_pollution_data():
    """My Ocean 앱용 오염 데이터 생성"""
    print("\n" + "="*60)
    print("🌊 My Ocean - 실제 데이터 처리 시작")
    print("="*60)
    
    # 데이터 로드
    fishing_data = load_fishing_data()
    debris_data = load_debris_data()
    
    if fishing_data is None and debris_data is None:
        print("\n❌ 데이터를 로드할 수 없습니다")
        return None
    
    # 핫스팟 생성
    fishing_hotspots = create_hotspots(fishing_data, grid_size=0.15) if fishing_data is not None else pd.DataFrame()
    debris_hotspots = create_hotspots(debris_data, grid_size=0.15) if debris_data is not None else pd.DataFrame()
    
    # 상위 50개 핫스팟 선택
    top_fishing = fishing_hotspots.nlargest(30, 'intensity') if not fishing_hotspots.empty else pd.DataFrame()
    top_debris = debris_hotspots.nlargest(30, 'intensity') if not debris_hotspots.empty else pd.DataFrame()
    
    # My Ocean 형식으로 변환
    pollution_data = []
    
    # 조업 활동 데이터 추가 (파란색)
    if not top_fishing.empty:
        for idx, row in top_fishing.iterrows():
            pollution_data.append({
                'lat': float(row['lat']),
                'lng': float(row['lng']),
                'level': int(row['level']),
                'name': f'조업구역-{len(pollution_data)+1}',
                'id': f'F-{len(pollution_data)+1}',
                'type': 'fishing',
                'activity_count': int(row['activity_count'])
            })
    
    # 해양쓰레기 데이터 추가 (빨간색)
    if not top_debris.empty:
        for idx, row in top_debris.iterrows():
            pollution_data.append({
                'lat': float(row['lat']),
                'lng': float(row['lng']),
                'level': int(row['level']),
                'name': f'쓰레기집중-{len(pollution_data)+1}',
                'id': f'D-{len(pollution_data)+1}',
                'type': 'debris',
                'activity_count': int(row['activity_count'])
            })
    
    # 레벨 기준으로 정렬
    pollution_data.sort(key=lambda x: x['level'], reverse=True)
    
    print(f"\n✅ 생성된 데이터:")
    print(f"   - 조업 활동: {len(top_fishing)}개")
    print(f"   - 해양쓰레기: {len(top_debris)}개")
    print(f"   - 총 핫스팟: {len(pollution_data)}개")
    
    return pollution_data

def save_to_js(pollution_data):
    """JavaScript 파일로 저장"""
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    output_file = OUTPUT_DIR / "realPollutionData.js"
    
    js_content = f"""// 실제 해양 데이터 (자동 생성됨)
// 생성 시간: {pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S')}

const realPollutionData = {json.dumps(pollution_data, indent=2, ensure_ascii=False)};

window.realPollutionData = realPollutionData;
"""
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"\n✅ 저장 완료: {output_file}")
    
    # 상위 5개 출력
    print("\n📍 상위 5개 핫스팟:")
    for i, spot in enumerate(pollution_data[:5], 1):
        print(f"   {i}. {spot['name']} - Level {spot['level']}%")
        print(f"      위치: ({spot['lat']:.3f}, {spot['lng']:.3f})")
        print(f"      활동: {spot['activity_count']}건")

if __name__ == "__main__":
    try:
        # 경로 확인
        print(f"🔍 데이터 폴더 확인...")
        print(f"   조업 데이터: {FISHING_DIR}")
        print(f"   쓰레기 데이터: {DEBRIS_DIR}")
        
        if not FISHING_DIR.exists():
            print(f"\n❌ 폴더가 없습니다: {FISHING_DIR}")
        if not DEBRIS_DIR.exists():
            print(f"\n❌ 폴더가 없습니다: {DEBRIS_DIR}")
        
        # 데이터 생성
        pollution_data = generate_pollution_data()
        
        if pollution_data and len(pollution_data) > 0:
            save_to_js(pollution_data)
            print("\n" + "="*60)
            print("🎉 성공! 데이터가 준비되었습니다.")
            print(f"   파일: ocean-app-react/data/realPollutionData.js")
            print(f"   총 {len(pollution_data)}개의 핫스팟")
            print("="*60)
        else:
            print("\n❌ 데이터 생성 실패")
            
    except Exception as e:
        print(f"\n❌ 에러 발생: {e}")
        import traceback
        traceback.print_exc()
