# SOLGIVERS Official Website (`www.sgivers.com`)

주식회사 솔기버즈(SOLGIVERS Co., Ltd.) 공식 기업 홈페이지 소스 저장소입니다.

## 주요 구성
- **프론트엔드**: 순수 HTML5 / CSS3 / Vanilla JS + Three.js (`GLTFLoader` + `RoomEnvironment` PBR 스튜디오 반사)
- **디자인**: Anthropic × Apple 웜 아이보리(`#FAF8F5`) + 명조 세리프 + 딥 인디고(`#4338CA`) + 다크 반전 아키텍처 섹션
- **Blender 5.3.1 3D 에셋** (`assets/*.glb`, 생성 스크립트 `blender/*.py`):
  - `assets/solgivers-logo.glb` — 히어로 공식 육각형 심볼 (360° 드래그 회전)
  - `assets/solgivers-icons.glb` — 사업 영역 4대 아이콘 (단일 공유 WebGL 60fps 실시간 회전)
  - `assets/solgivers-solutions.glb` — 다크 솔루션 섹션 3종 스위칭 3D 쇼케이스
  - `assets/solgivers-connect.glb` — 문의 섹션 3D 커넥트 링
- **배포**: GitHub Pages (`main` 브랜치 자동 배포) + GitHub Verified Domain (`sgivers.com Verified`) + Squarespace DNS

## 로컬 미리보기
```powershell
python -m http.server 8080
# http://127.0.0.1:8080
```

## 블렌더 3D 모델 재생성 (Blender 5.3+)
```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python .\blender\build_solgivers_glb.py
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python .\blender\build_icons_glb.py
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python .\blender\build_all_assets.py
```
