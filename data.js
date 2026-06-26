// ============================================================
// M365 License & Product Master Data
// ============================================================

// ── 서비스 컴포넌트 상세 설명 DB ────────────────────────────
const SERVICE_DETAILS = {
  "Exchange Online (Plan 1)": {
    icon: "📧",
    desc: "사용자당 50GB 메일박스, 웹·모바일·Outlook 클라이언트 지원. 기본 스팸·악성메일 필터 포함.",
    features: ["메일박스 50GB", "Outlook Web Access (OWA)", "공유 캘린더·연락처", "자동응답 및 메일 규칙", "기본 스팸·바이러스 필터", "모바일 ActiveSync 지원"],
    notes: "Litigation Hold·무제한 아카이브는 Plan 2 전용"
  },
  "Exchange Online (Plan 2)": {
    icon: "📧",
    desc: "100GB 메일박스, 무제한 아카이브(자동 확장), Litigation Hold, 저널링 포함. 컴플라이언스 필수 환경에 적합.",
    features: ["메일박스 100GB", "인플레이스 아카이브 무제한(자동 확장, 최대 1.5TB)", "소송 보존 (Litigation Hold)", "저널링 지원", "In-Place eDiscovery (기본)", "DLP (메일 전용 기본)"],
    notes: "Exchange Online Plan 1의 모든 기능 포함"
  },
  "Exchange Online Kiosk": {
    icon: "📧",
    desc: "F1 현장직에 프로비저닝되는 Exchange Kiosk 플랜. 단, F1에서는 메일박스 사용 권한 자체가 없으며 Teams 캘린더 동기화 목적으로만 내부 프로비저닝됩니다.",
    features: ["내부 프로비저닝 (2GB 슬롯)", "Teams 캘린더 동기화 전용", "메일 수발신 권한 없음 (F1 기준)"],
    notes: "⚠️ F1 사용자는 이메일 사용 권한이 없습니다. 이메일이 필요하면 F3(2GB) 또는 Exchange Online Plan 1(50GB)으로 업그레이드 필요."
  },
  "Exchange Online (2GB, Outlook on the web 전용)": {
    icon: "📧",
    desc: "F3 현장직 전용 2GB 메일박스. Outlook on the web(브라우저)으로만 접근 가능. Outlook 데스크톱 앱은 미지원.",
    features: ["메일박스 2GB", "Outlook on the web (OWA, 브라우저 전용)", "기본 캘린더·연락처", "기본 스팸 필터 (EOP)", "모바일 OWA 접근"],
    notes: "⚠️ Outlook 데스크톱 앱 완전 미지원. 50GB 필요 시 Exchange Online Plan 1, 무제한은 Plan 2 필요. F1은 메일박스 권한 자체가 없음."
  },
  "Teams": {
    icon: "💬",
    desc: "채팅·음성·화상회의·파일 공동작업을 통합한 Microsoft 협업 허브.",
    features: ["1:1 및 그룹 채팅", "화상 회의 (최대 1,000명)", "Teams Phone (옵션)", "채널 기반 팀 협업", "앱 및 봇 통합", "화면 공유·녹화", "라이브 이벤트", "파일 공동 편집 (SharePoint 연동)"],
    notes: "E1/Business Basic은 웹·모바일, E3 이상은 데스크톱 앱 포함"
  },
  "SharePoint Online": {
    icon: "📁",
    desc: "클라우드 기반 팀 사이트·인트라넷·문서 관리 플랫폼. OneDrive의 팀 저장소 역할.",
    features: ["팀 사이트 (무제한)", "인트라넷 포털 구축", "문서 라이브러리·버전 관리", "외부 공유 정책 제어", "검색 및 메타데이터 관리", "Power Automate 연동", "민감도 레이블 적용"],
    notes: "Plan 1은 1TB/사용자, Plan 2는 무제한 저장소"
  },
  "SharePoint Online (Plan 1)": {
    icon: "📁",
    desc: "기본 팀 사이트·문서 관리. E1·Business Basic에 포함.",
    features: ["팀 사이트", "문서 라이브러리", "기본 외부 공유", "검색"],
    notes: "Plan 2 대비 저장소 제한 및 일부 엔터프라이즈 기능 미포함"
  },
  "SharePoint Online (Plan 2)": {
    icon: "📁",
    desc: "엔터프라이즈급 무제한 저장소 + 고급 규정 준수·검색 기능. E3/E5 포함.",
    features: ["무제한 저장소", "고급 규정 준수", "eDiscovery 연동", "고급 검색·Analytics", "대용량 파일 지원"],
    notes: "E3 이상에 포함"
  },
  "OneDrive 1TB": {
    icon: "☁️",
    desc: "개인 클라우드 저장소 1TB. PC·Mac·모바일 동기화, Office 문서 자동 저장.",
    features: ["1TB 개인 저장소", "PC·Mac·iOS·Android 동기화", "Office 문서 실시간 공동편집", "파일 공유 링크", "버전 기록 (30일)", "오프라인 접근"],
    notes: "E3 이상은 무제한 저장소 제공"
  },
  "OneDrive 1TB (관리자 설정 시 최대 5TB)": {
    icon: "☁️",
    desc: "E3/E5 기본 개인 클라우드 저장소 1TB. 관리자가 최대 5TB까지 확장 가능. 테넌트 내 E3 이상 라이선스 5명 이상 보유 시 신청 가능.",
    features: ["기본 1TB 개인 저장소", "PC·Mac·iOS·Android 동기화", "고급 버전 기록 (180일)", "파일 공동편집", "외부 공유 정책 연동", "관리자 요청 시 최대 5TB 확장"],
    notes: "⚠️ '무제한'이 아님. E5도 동일하게 1TB 기본. 5TB 초과 시 Microsoft에 별도 요청 필요 (25TB까지 가능한 경우도 있으나 정책에 따라 다름)"
  },
  "OneDrive 2GB": {
    icon: "☁️",
    desc: "현장직(F1) 전용 2GB 개인 저장소.",
    features: ["2GB 저장소", "모바일 동기화"],
    notes: "Frontline Worker 전용 최소 사양"
  },
  "Office Web Apps": {
    icon: "🌐",
    desc: "브라우저에서 Word·Excel·PowerPoint·OneNote를 편집하는 웹 전용 앱.",
    features: ["Word Online", "Excel Online", "PowerPoint Online", "OneNote Online", "실시간 공동편집", "자동 저장 (OneDrive·SharePoint)"],
    notes: "데스크톱 앱 대비 일부 고급 기능 제한"
  },
  "Office 365 앱 (데스크톱)": {
    icon: "💻",
    desc: "Word·Excel·PowerPoint·Outlook·OneNote·Access·Publisher 최신 버전 데스크톱 설치본. 사용자당 PC 5대+Mac 5대+모바일 5대.",
    features: ["Word (최신)", "Excel (최신)", "PowerPoint (최신)", "Outlook (최신)", "OneNote", "Access (Windows만)", "Publisher (Windows만)", "PC 5대+Mac 5대+모바일 5대 설치"],
    notes: "항상 최신 버전 자동 업데이트 (Microsoft 365 채널)"
  },
  "Office Mobile Apps": {
    icon: "📱",
    desc: "iOS·Android용 Word·Excel·PowerPoint·Outlook 모바일 앱.",
    features: ["Word Mobile", "Excel Mobile", "PowerPoint Mobile", "Outlook Mobile", "편집 기능 (10인치 이하 무료)"],
    notes: "10인치 초과 기기 편집은 라이선스 필요"
  },
  "Intune": {
    icon: "📱",
    desc: "MDM(모바일 기기 관리)·MAM(모바일 앱 관리) 솔루션. Windows·iOS·Android·macOS 전 플랫폼 지원.",
    features: ["MDM 기기 등록·정책 적용", "MAM 앱 보호 정책 (BYOD)", "Windows Autopilot 자동 배포", "조건부 준수 정책", "기업 Wi-Fi·VPN·인증서 프로필", "앱 배포·업데이트 관리", "원격 초기화·잠금"],
    notes: "Intune Plan 1은 E3/Business Premium 포함. Plan 2(Suite)는 원격지원 등 추가 기능"
  },
  "Intune Plan 1": {
    icon: "📱",
    desc: "기본 MDM·MAM 관리. E3/Business Premium에 포함.",
    features: ["MDM 기기 등록·정책 적용", "MAM 앱 보호 정책", "Windows Autopilot", "조건부 준수 정책", "원격 초기화·잠금"],
    notes: "E3/Business Premium 포함. Plan 2 대비 원격지원·터널 기능 미포함"
  },
  "Entra ID P1": {
    icon: "🔐",
    desc: "조건부 액세스, MFA, SSPR, 하이브리드 ID 관리. 대부분의 엔터프라이즈 보안 기반.",
    features: ["조건부 액세스 (위치·기기·앱 기반)", "MFA (다단계 인증)", "SSPR (셀프서비스 암호 재설정)", "그룹 기반 라이선스 할당", "Entra ID 조인 (AADJ)", "Hybrid Azure AD Join", "엔터프라이즈 앱 SSO", "B2B 게스트 액세스 (기본)"],
    notes: "E3/Business Premium 포함. PIM·Identity Protection은 P2 전용"
  },
  "Entra ID P2": {
    icon: "🔐",
    desc: "P1 전체 포함 + PIM(권한 있는 ID 관리), ID 보호, 액세스 검토. E5에 포함.",
    features: ["Entra ID P1 전체 기능", "PIM (Just-In-Time 권한)", "Identity Protection (위험 기반 로그인 차단)", "Access Review (주기적 권한 검토)", "Entitlement Management (접근 패키지)", "Privileged Access Groups"],
    notes: "E5 포함 또는 단독 구매 가능"
  },
  "Defender for Business": {
    icon: "🛡️",
    desc: "중소기업(300명 이하)용 EDR. 엔드포인트 위협 탐지·자동 조사·복구.",
    features: ["EDR (Endpoint Detection & Response)", "취약점 관리 (MDVM)", "자동 조사 및 복구", "위협 인텔리전스", "Microsoft 365 Defender 포털", "iOS·Android 모바일 위협 방어"],
    notes: "Business Premium에 포함. 엔터프라이즈용은 Defender for Endpoint P2"
  },
  "Purview 기본": {
    icon: "🔒",
    desc: "기본 데이터 손실 방지, 민감도 레이블(AIP P1) 포함.",
    features: ["민감도 레이블 (수동 분류)", "기본 DLP 정책 (Exchange·SharePoint·Teams)", "Azure Information Protection P1 (암호화)"],
    notes: "고급 자동 레이블링·Communication Compliance·eDiscovery Premium은 E5 전용"
  },
  "Azure Information Protection P1": {
    icon: "🔑",
    desc: "민감도 레이블 기반 문서 암호화·접근 제어(AIP P1). 수동 분류 지원.",
    features: ["민감도 레이블 적용 (수동)", "AES-256 기반 문서 암호화", "접근 권한 제어 (열람·편집·인쇄 제한)", "Office 앱 내 레이블 버튼", "Windows·Mac·iOS·Android 지원"],
    notes: "자동 레이블링은 AIP P2(E5) 전용"
  },
  "Forms": {
    icon: "📝",
    desc: "웹 기반 설문·퀴즈·설문조사 도구.",
    features: ["설문지 작성·배포", "실시간 응답 집계", "Excel 내보내기", "외부 공유 가능", "분기 로직"],
    notes: "M365 전 플랜에 포함"
  },
  "Planner": {
    icon: "📋",
    desc: "칸반 보드 기반 팀 작업 관리 도구.",
    features: ["칸반 보드", "작업 할당·기한 설정", "Teams 탭 통합", "차트·일정 뷰", "Outlook 통합"],
    notes: "M365 전 플랜에 포함. Project Plan은 별도"
  },
  "Power Apps (기본)": {
    icon: "⚡",
    desc: "Low-code 앱 개발 플랫폼 기본 버전. M365 데이터 연결 앱 제작.",
    features: ["캔버스 앱 (M365 데이터 연결)", "SharePoint·Teams 통합", "기본 커넥터 사용"],
    notes: "Premium 커넥터·Dataverse는 Power Apps Premium 별도 필요"
  },
  "Power Automate (기본)": {
    icon: "🔄",
    desc: "업무 자동화 플로우 도구 기본 버전. M365 서비스 간 자동화.",
    features: ["M365 서비스 간 자동화 플로우", "승인 워크플로", "예약 실행", "모바일 앱"],
    notes: "Premium 커넥터·RPA는 Power Automate Premium 별도 필요"
  },
  "Power BI Pro": {
    icon: "📊",
    desc: "데이터 시각화·대시보드 작성·공유 플랜. E5에 포함.",
    features: ["보고서 작성 및 게시", "대시보드 공유 (조직 내)", "데이터세트 공유", "페이지를 나눈 보고서", "Power BI Mobile", "자동 새로 고침", "Excel 통합"],
    notes: "외부 공유·대용량 처리는 Power BI Premium 필요"
  },
  "Bookings": {
    icon: "📅",
    desc: "고객 예약 관리 웹 서비스. Business Standard 이상 포함.",
    features: ["온라인 예약 페이지", "일정 자동 반영", "직원별 가용 시간 설정", "고객 이메일 자동 발송"],
    notes: "Business Standard/Premium 포함"
  },
  "MileIQ": {
    icon: "🚗",
    desc: "업무용 차량 주행 거리 자동 추적 앱. Business Standard 포함.",
    features: ["주행 거리 자동 기록", "업무/개인 분류", "세금 공제 보고서"],
    notes: "Business Standard 포함 (일부 지역)"
  },
  "Windows 11 Enterprise E3": {
    icon: "🪟",
    desc: "Windows 11 Enterprise 라이선스. E3에 포함, Windows 10/11 Pro 기기 대상 업그레이드 권한.",
    features: ["Windows 11 Enterprise 기능", "Windows Autopilot", "BitLocker (전체 디스크 암호화)", "Windows Defender (통합)", "가상화 권한 (VDA)", "SA(Software Assurance) 포함"],
    notes: "기존 Windows 10/11 Pro 디바이스에 적용. Enterprise에만 해당"
  },
  "Defender for Office 365 P1": {
    icon: "🛡️",
    desc: "이메일·Office 앱 대상 고급 위협 방어(ATP). 피싱·악성파일·링크 차단.",
    features: ["Safe Attachments (첨부 파일 샌드박스 검사)", "Safe Links (URL 실시간 검사)", "안티피싱 정책 (사칭 방지)", "스푸핑 방지", "실시간 탐지 보고서"],
    notes: "E3 포함. P2(E5)에는 자동 조사·위협 추적기 추가"
  },
  "Defender for Office 365 P2": {
    icon: "🛡️",
    desc: "P1 전체 포함 + 자동 조사·응답(AIR), 위협 추적기, 공격 시뮬레이터.",
    features: ["Defender for Office P1 전체", "자동 조사 및 응답 (AIR)", "위협 탐색기 (실시간 위협 시각화)", "공격 시뮬레이션 훈련", "Campaign Views"],
    notes: "E5 포함"
  },
  "Defender for Endpoint P2": {
    icon: "🛡️",
    desc: "엔터프라이즈 EDR. 고급 위협 헌팅·라이브 응답·SIEM 연동. E5 포함.",
    features: ["EDR (Endpoint Detection & Response)", "고급 위협 헌팅 (KQL)", "Live Response (원격 쉘)", "Threat Analytics", "취약점 관리 (MDVM)", "Microsoft Sentinel 연동", "iOS·Android·Linux 지원"],
    notes: "E5 포함 또는 단독 구매"
  },
  "Defender for Identity": {
    icon: "🛡️",
    desc: "온-프레미스 AD 기반 내부자 위협·측면 이동 탐지. E5 포함.",
    features: ["AD 로그인 이상 탐지", "측면 이동 경로 시각화", "Pass-the-Hash 공격 탐지", "LDAP 정찰 탐지", "Defender 포털 통합"],
    notes: "AD DS 환경 필요. E5 포함"
  },
  "Defender for Cloud Apps": {
    icon: "☁️",
    desc: "CASB 솔루션. 클라우드 앱 가시성·제어·보호. Shadow IT 탐지, 세션 제어. E5 포함.",
    features: ["Cloud Discovery (Shadow IT 탐지)", "앱 커넥터 (Salesforce·Box·AWS 등 200+)", "조건부 액세스 앱 제어 (CAAC)", "세션 정책 (다운로드 차단·워터마크)", "활동 정책·이상 탐지", "SSPM (SaaS 보안 태세 관리)"],
    notes: "E5/EMS E5 포함. MDE와 연동 시 Cloud Discovery 자동화"
  },
  "Purview 기본 (DLP, Sensitivity Labels)": {
    icon: "🔒",
    desc: "민감도 레이블 기반 분류·암호화 + DLP 정책. E3 포함.",
    features: ["민감도 레이블 (수동·권장 자동)", "DLP 정책 (Exchange·SharePoint·Teams·Endpoint)", "AIP P1 (문서 암호화)", "기본 규정 준수 보고"],
    notes: "자동 레이블링(머신러닝 기반)·eDiscovery Premium·Communication Compliance는 E5 전용"
  },
  "Purview Advanced (eDiscovery, Audit Premium)": {
    icon: "🔒",
    desc: "E5 전용 고급 컴플라이언스. eDiscovery Premium, Audit Premium, Communication Compliance, IRM 포함.",
    features: ["eDiscovery Premium (케이스 관리·AI 분류)", "Audit Premium (최대 10년 로그·고급 이벤트)", "Communication Compliance (규제 커뮤니케이션 감시)", "Information Barriers (정보 장벽)", "Customer Lockbox", "Advanced Message Encryption"],
    notes: "E5 포함 또는 Purview Compliance Add-on"
  },
  "Microsoft Sentinel 커넥터": {
    icon: "🔭",
    desc: "Microsoft Sentinel SIEM 연동. M365 보안 로그를 Sentinel로 통합 전송.",
    features: ["Microsoft 365 Defender 로그 전송", "Entra ID 로그 통합", "Exchange·Teams 감사 로그", "커스텀 KQL 쿼리", "인시던트 자동 상관 분석"],
    notes: "Sentinel 자체 비용 별도 (Log Analytics 기반 과금)"
  },
  "Word Copilot": {
    icon: "✨",
    desc: "Word에서 문서 초안 작성, 요약, 어조 변환, 문서 내 질의응답.",
    features: ["문서 초안 자동 생성", "문서 요약 (긴 문서 한눈에)", "어조 변환 (공식·캐주얼·간결)", "문서 내 질의응답 (채팅)", "재작성·개선 제안"],
    notes: "M365 Copilot 라이선스 필요"
  },
  "Excel Copilot": {
    icon: "✨",
    desc: "Excel에서 데이터 분석, 공식 생성, 인사이트 도출, 차트 자동 생성.",
    features: ["자연어로 공식 생성", "데이터 패턴·이상값 분석", "차트·피벗 자동 생성", "조건부 서식 자동 적용", "Python 분석 연동"],
    notes: "M365 Copilot 라이선스 필요"
  },
  "PowerPoint Copilot": {
    icon: "✨",
    desc: "Word 문서·주제로 슬라이드 자동 생성, 디자인 제안, 프레젠테이션 요약.",
    features: ["주제/문서 기반 슬라이드 자동 생성", "디자이너 연동 레이아웃 제안", "슬라이드 요약·노트 생성", "이미지·아이콘 자동 삽입"],
    notes: "M365 Copilot 라이선스 필요"
  },
  "Outlook Copilot": {
    icon: "✨",
    desc: "메일 초안·요약·회신 제안, 스레드 요약, 회의 준비.",
    features: ["메일 초안 자동 생성", "긴 스레드 요약", "회신 제안 (어조 선택)", "회의 준비 브리핑", "일정 최적화 제안"],
    notes: "M365 Copilot 라이선스 필요"
  },
  "Teams Copilot": {
    icon: "✨",
    desc: "회의 실시간 요약, 액션 아이템 도출, 채팅 요약.",
    features: ["회의 실시간 요약·자막", "액션 아이템 자동 도출", "채팅 대화 요약", "회의 후 Recap 자동 생성", "미팅 중 Q&A 지원"],
    notes: "M365 Copilot 라이선스 필요. Teams Premium과 일부 중복"
  },
  "Loop Copilot": {
    icon: "✨",
    desc: "Loop 페이지·컴포넌트에서 콘텐츠 생성·요약·번역.",
    features: ["Loop 페이지 콘텐츠 생성", "표·목록 자동 작성", "요약·번역", "다른 M365 앱과 실시간 연동"],
    notes: "M365 Copilot 라이선스 필요"
  },
  "Microsoft 365 Chat (BizChat)": {
    icon: "✨",
    desc: "조직 전체 데이터(메일·파일·회의·채팅)를 기반으로 자연어로 검색·답변·요약하는 AI 허브.",
    features: ["M365 전체 데이터 자연어 검색", "Graph 기반 개인화 응답", "파일 요약·비교", "회의 내용 검색", "웹 검색 결합 응답 (Enterprise 설정)"],
    notes: "M365 Copilot 필수. Microsoft 365.com 또는 Teams 사이드바에서 접근"
  },
  "M365 Chat 내 에이전트 실행": {
    icon: "🤖",
    desc: "Microsoft 365 Chat(BizChat)에서 Copilot Studio로 구축한 에이전트를 호출하여 자율 작업 실행.",
    features: ["에이전트 목록 탐색·호출", "자연어로 에이전트 작업 지시", "Graph API 기반 M365 데이터 액세스", "Power Automate 플로우 트리거"],
    notes: "M365 Copilot + Copilot Studio 필요"
  },
  "SharePoint Agent": {
    icon: "🤖",
    desc: "SharePoint 사이트에서 직접 동작하는 에이전트. 사이트 콘텐츠를 기반으로 Q&A·요약 수행.",
    features: ["SharePoint 사이트 콘텐츠 기반 Q&A", "문서 요약", "파일 탐색 자동화", "SharePoint 페이지 내 임베드"],
    notes: "M365 Copilot 필요"
  },
  "Teams 에이전트": {
    icon: "🤖",
    desc: "Teams 채널·채팅에 에이전트를 배포하여 직원이 자연어로 업무 자동화 요청.",
    features: ["Teams 채팅·채널 통합", "@멘션으로 에이전트 호출", "카드형 응답 (Adaptive Cards)", "승인 워크플로 통합"],
    notes: "Copilot Studio로 구축. M365 Copilot 필요"
  },
  "자율 워크플로 실행": {
    icon: "🤖",
    desc: "에이전트가 트리거·일정 기반으로 사람 개입 없이 독립 작업 실행.",
    features: ["일정 기반 자동 실행", "이벤트 트리거 (메일 수신·파일 업로드 등)", "멀티 스텝 자율 작업", "실행 로그·감사 추적"],
    notes: "Agent 365 + Power Automate 연동"
  },
  "Power Automate 연동": {
    icon: "🔄",
    desc: "에이전트 액션과 Power Automate 플로우를 연결하여 복잡한 비즈니스 로직 자동화.",
    features: ["에이전트 → 플로우 트리거", "조건 분기·반복 처리", "외부 시스템(SAP·Salesforce) 연동", "승인 워크플로"],
    notes: "Premium 커넥터 사용 시 Power Automate Premium 필요"
  },
  "Graph API 호출": {
    icon: "🔗",
    desc: "Microsoft Graph API를 통해 M365 데이터(사용자·메일·파일·Teams)에 프로그래매틱 접근.",
    features: ["사용자·그룹 데이터 읽기/쓰기", "메일·캘린더·연락처 관리", "파일·SharePoint 콘텐츠 접근", "Teams 메시지·회의 데이터"],
    notes: "적절한 API 권한(Permission Scope) 동의 필요"
  },
  "보안 경계 준수": {
    icon: "🔐",
    desc: "에이전트가 Entra ID 기반 인증·권한 범위 내에서만 동작하도록 보안 제어.",
    features: ["Entra ID OAuth 인증", "사용자 권한 범위 내 데이터만 접근", "DLP 정책 준수", "감사 로그 자동 기록"],
    notes: "Agent 365의 핵심 보안 원칙"
  },
  "Custom Copilot 빌드": {
    icon: "🔨",
    desc: "Copilot Studio Low-code 환경에서 사용자 정의 AI 에이전트(챗봇) 구축.",
    features: ["시각적 토픽 빌더 (No-code)", "생성형 AI 답변 (Generative Answers)", "엔티티·변수 관리", "인증 설정 (Entra ID·OAuth)", "테스트 채팅 내장"],
    notes: "Copilot Studio 라이선스 필요"
  },
  "Power Platform 연동": {
    icon: "⚡",
    desc: "Copilot Studio에서 Power Automate·Power Apps·Dataverse와 통합.",
    features: ["Power Automate 플로우 호출", "Dataverse 데이터 읽기/쓰기", "Power Apps 캔버스 앱 통합", "커스텀 커넥터 사용"],
    notes: "Premium 기능은 Power Platform 라이선스 별도"
  },
  "Teams 채널 배포": {
    icon: "💬",
    desc: "구축한 에이전트를 Teams 채널·채팅·앱으로 배포.",
    features: ["Teams 앱 카탈로그 게시", "채널 탭·채팅 봇", "관리자 승인 후 조직 배포", "사용량 분석"],
    notes: "Teams 관리 센터에서 앱 승인 필요"
  },
  "REST API 연동": {
    icon: "🔗",
    desc: "외부 REST API·HTTP 커넥터를 에이전트 액션에 연결.",
    features: ["HTTP 커넥터", "Swagger/OpenAPI 임포트", "인증 헤더 설정 (API Key·OAuth)", "JSON 응답 파싱"],
    notes: "커스텀 커넥터는 Power Platform Premium 필요"
  },
  "Knowledge Base 연결": {
    icon: "📚",
    desc: "SharePoint·웹사이트·업로드 파일을 에이전트의 지식 소스로 연결.",
    features: ["SharePoint 사이트 인덱싱", "공개 웹사이트 크롤링", "파일 업로드 (PDF·Word·Excel)", "Bing 검색 연동", "Azure AI Search 연동"],
    notes: "최신 파일은 자동 재인덱싱"
  },
  "Generative Answers": {
    icon: "💡",
    desc: "연결된 지식 소스를 기반으로 GPT가 자연어 답변을 생성하는 기능.",
    features: ["LLM 기반 자연어 답변", "출처 인용 포함 응답", "답변 신뢰도 조정", "불일치 시 폴백 처리"],
    notes: "Copilot Studio에서 기본 제공"
  },
  "인플레이스 아카이브 무제한": {
    icon: "📦",
    desc: "Exchange Online Plan 2 전용. 메일박스 아카이브를 무제한으로 확장.",
    features: ["자동 확장 아카이브", "MRM 보존 정책 연동", "Outlook에서 직접 접근", "eDiscovery 검색 대상 포함"],
    notes: "Plan 1은 아카이브 미지원"
  },
  "소송 보존 (Litigation Hold)": {
    icon: "⚖️",
    desc: "법적 소송 대응을 위해 사용자 메일·파일을 영구 보존(삭제 방지).",
    features: ["무기한 보존 (삭제·수정 방지)", "숨겨진 보존 폴더 활용", "Purview eDiscovery 연동", "보존 감사 로그"],
    notes: "Exchange Online Plan 2 전용"
  },
  "저널링": {
    icon: "📋",
    desc: "규정 준수를 위해 이메일 사본을 외부 보관 시스템으로 자동 전송.",
    features: ["메일 사본 외부 전송", "규정 준수 보관 시스템 연동", "발신/수신 메일 모두 대상"],
    notes: "Exchange Online Plan 2 전용"
  },
  "민감도 레이블 (수동 분류)": {
    icon: "🏷️",
    desc: "사용자가 문서·이메일에 직접 민감도 레이블(기밀·내부·공개 등)을 적용.",
    features: ["레이블 정책 배포", "Office 앱 내 레이블 버튼", "레이블 기반 암호화 (AIP)", "헤더·푸터·워터마크 표시", "외부 공유 제어"],
    notes: "자동 레이블링(ML 기반)은 E5/Purview Advanced 전용"
  },
  "기본 DLP 정책 (Exchange·SharePoint·Teams)": {
    icon: "🚫",
    desc: "Exchange·SharePoint·Teams 대상 기본 데이터 손실 방지 정책.",
    features: ["신용카드·주민번호 등 민감 정보 패턴 탐지", "정책 위반 시 차단·경고·알림", "사용자 재정의 허용 옵션", "DLP 보고서"],
    notes: "Endpoint DLP·Communication Compliance는 E5 전용"
  },
  "조건부 액세스 (위치·기기·앱 기반)": {
    icon: "🚦",
    desc: "사용자의 위치·기기 상태·앱 종류에 따라 액세스를 허용·차단·MFA 요구.",
    features: ["위치 기반 정책 (신뢰할 수 없는 국가 차단)", "기기 준수 상태 확인 (Intune 연동)", "앱 기반 제어", "세션 제어 연동", "Named Locations 설정"],
    notes: "Entra ID P1 필요"
  },
  "MFA (다단계 인증)": {
    icon: "📱",
    desc: "로그인 시 추가 인증 수단(앱·SMS·하드웨어 키) 요구.",
    features: ["Microsoft Authenticator 앱", "SMS·전화 인증", "FIDO2 하드웨어 키", "Windows Hello for Business", "MFA 등록 캠페인"],
    notes: "M365 전 플랜 기본 제공(Security Defaults). P1은 조건부 액세스 기반 정밀 제어"
  },
  "SSPR (셀프서비스 암호 재설정)": {
    icon: "🔑",
    desc: "사용자가 헬프데스크 없이 스스로 암호를 재설정·잠금 해제.",
    features: ["이메일·앱·전화 인증 후 재설정", "온-프레미스 AD 비밀번호 쓰기 저장 (writeback)", "재설정 감사 로그", "사용자 등록 캠페인"],
    notes: "Entra ID P1 필요 (온-프레미스 writeback 포함)"
  },
  "PIM (Just-In-Time 권한)": {
    icon: "⏱️",
    desc: "관리자 역할을 평상시 비활성화하고 필요 시 시간 제한부로 활성화(JIT).",
    features: ["역할 JIT 활성화", "MFA 재인증 요구", "승인 기반 활성화", "활성화 이유 기록", "역할 활성화 알림·감사"],
    notes: "Entra ID P2 전용"
  },
  "Identity Protection (위험 기반 로그인 차단)": {
    icon: "🔍",
    desc: "AI로 이상 로그인(유출 자격증명·불가능 여행·익명 IP)을 탐지하고 자동 차단.",
    features: ["위험 로그인 탐지 (실시간)", "유출 자격증명 탐지", "불가능 여행 감지", "위험 기반 조건부 액세스", "사용자 위험 수동 해제"],
    notes: "Entra ID P2 전용"
  },
  "Access Review (주기적 권한 검토)": {
    icon: "📋",
    desc: "그룹·앱·역할 멤버십을 주기적으로 검토하고 불필요한 권한 자동 회수.",
    features: ["주기적 검토 캠페인", "관리자·소유자·사용자 직접 검토", "자동 결과 적용 (미응답 시 제거)", "검토 기록 감사"],
    notes: "Entra ID P2 전용"
  },
  "Entitlement Management (접근 패키지)": {
    icon: "📦",
    desc: "앱·그룹·SharePoint 사이트 조합을 패키지로 구성하여 사용자 요청 기반 할당.",
    features: ["접근 패키지 정의", "사용자 자체 요청", "승인 워크플로", "만료·주기 검토", "외부 사용자(B2B) 접근 관리"],
    notes: "Entra ID P2 전용"
  },
  "Cloud Discovery (Shadow IT 탐지)": {
    icon: "🔍",
    desc: "직원이 사용 중인 미승인 클라우드 앱(Shadow IT)을 탐지·분류·위험도 평가.",
    features: ["네트워크 로그·MDE 연동으로 앱 탐지", "16,000+ 앱 카탈로그 매핑", "위험 점수 (1-10) 자동 평가", "앱 사용량·사용자 통계", "미승인 앱 차단 (MDE 연동)"],
    notes: "MDE와 연동 시 에이전트 없이 자동 탐지"
  },
  "조건부 액세스 앱 제어 (CAAC)": {
    icon: "🚦",
    desc: "MDCA 리버스 프록시로 SaaS 앱 세션을 실시간 제어.",
    features: ["다운로드 차단", "업로드 차단", "세션 워터마크", "붙여넣기 차단", "파일 스캔 (DLP 연동)"],
    notes: "Entra ID P1 조건부 액세스 + MDCA 필요"
  },
  "SSPM (SaaS 보안 태세 관리)": {
    icon: "🔒",
    desc: "Salesforce·ServiceNow 등 SaaS 앱의 보안 설정을 자동 점검·권장사항 제시.",
    features: ["보안 설정 자동 스캔", "CIS Benchmark 기준 평가", "취약 설정 우선순위 제시", "개선 조치 가이드"],
    notes: "MDCA 기능. E5 포함"
  },
  "eDiscovery Premium (케이스 관리·AI 분류)": {
    icon: "🔎",
    desc: "소송·규정 대응 디지털 증거 수집·검토·내보내기. AI 기반 관련성 분류.",
    features: ["케이스·커스터디언 관리", "Advanced Indexing (OCR 포함)", "AI 관련성 분류 (Predictive Coding)", "Review Set 태깅·메모", "네이티브 파일 내보내기"],
    notes: "E5 전용"
  },
  "Audit Premium (최대 10년 로그)": {
    icon: "📋",
    desc: "감사 로그 최대 10년 보존 + MailItemsAccessed 등 고급 이벤트 40+종.",
    features: ["감사 로그 최대 10년 보존", "MailItemsAccessed (메일 열람 추적)", "SearchQueryInitiated 이벤트", "고급 이벤트 40+종", "로그 API 내보내기"],
    notes: "E5 전용. Audit Standard는 90일~1년"
  },
  "Communication Compliance (규제 커뮤니케이션 감시)": {
    icon: "📡",
    desc: "Teams·Exchange 커뮤니케이션을 ML로 분석하여 내부 정책·규정 위반 탐지.",
    features: ["규제 위반 커뮤니케이션 탐지", "욕설·괴롭힘 탐지", "정책 기반 샘플링 검토", "검토자 워크플로", "감사 보고서"],
    notes: "E5 전용. 금융·의료·공공 규제 환경에 필수"
  },
  "Information Barriers (정보 장벽)": {
    icon: "🚧",
    desc: "내부 이해충돌 방지를 위해 특정 그룹 간 통신·파일 공유 차단.",
    features: ["그룹 간 Teams 채팅·통화 차단", "SharePoint 공동편집 제한", "Entra ID 그룹 기반 정책", "준수 감사 보고"],
    notes: "E5 전용. 금융(Front Office/Research 분리)에 주로 사용"
  }
};

// ── 가격 기준 안내 ───────────────────────────────────────────
// 아래 price_month 값은 2026년 7월 1일 기준 Microsoft 공식 USD 정가입니다.
// (2025년 12월 4일 발표, EA 볼륨 할인 별도)
// Business Premium / Office 365 E1은 가격 동결 유지
const PRICE_NOTE = "2026.07.01 기준 USD 정가 (연간 약정, 월별 청구 기준)";

const M365_LICENSES = [
  {
    id: "biz-basic",
    name: "Microsoft 365 Business Basic",
    line: "Business", tier: 1, price_month: 7.0, users: "최대 300명",
    tags: ["Business","Exchange","Teams","SharePoint","클라우드"],
    description: "웹 및 모바일 앱 중심의 필수 업무 솔루션. 데스크톱 Office 앱 미포함.",
    apps: ["Exchange Online (Plan 1)","Teams","SharePoint Online","OneDrive 1TB","Office Web Apps","Forms","Planner","Power Apps (기본)","Power Automate (기본)"],
    excludes: ["Office 데스크톱 앱","Intune","Entra ID P1","Copilot"], color: "#0078d4"
  },
  {
    id: "biz-standard",
    name: "Microsoft 365 Business Standard",
    line: "Business", tier: 2, price_month: 14.0, users: "최대 300명",
    tags: ["Business","Office","Teams","데스크톱앱"],
    description: "데스크톱 Office 앱 포함. 중소기업 핵심 생산성 솔루션.",
    apps: ["Office 365 앱 (데스크톱)","Exchange Online (Plan 1)","Teams","SharePoint Online","OneDrive 1TB","Bookings","MileIQ","Forms","Planner","Power Apps (기본)","Power Automate (기본)"],
    excludes: ["Intune","Entra ID P1","Defender for Business (별도)","Copilot"], color: "#0078d4"
  },
  {
    id: "biz-premium",
    name: "Microsoft 365 Business Premium",
    line: "Business", tier: 3, price_month: 22.0, users: "최대 300명",
    tags: ["Business","보안","Intune","Defender","Entra"],
    description: "보안·컴플라이언스가 강화된 중소기업 최고 티어 솔루션. 메일박스 50GB + 무제한 아카이브(Exchange Online Archiving 포함).",
    apps: ["Office 365 앱 (데스크톱)","Exchange Online (Plan 1)","Teams","SharePoint Online","OneDrive 1TB","Intune","Entra ID P1","Defender for Business","Purview 기본","Azure Information Protection P1","Forms","Planner"],
    excludes: ["Copilot (별도)","Entra ID P2","Purview Advanced"], color: "#0078d4"
  },
  {
    id: "e1",
    name: "Microsoft 365 E1",
    line: "Enterprise", tier: 1, price_month: 11.0, users: "무제한",
    tags: ["Enterprise","Exchange","Teams","SharePoint","클라우드"],
    description: "엔터프라이즈 기초. 웹/모바일 앱 전용, 데스크톱 앱 미포함.",
    apps: ["Exchange Online (Plan 1)","Teams","SharePoint Online (Plan 1)","OneDrive 1TB","Office Web Apps","Forms","Planner","Power Apps (기본)","Power Automate (기본)"],
    excludes: ["Office 데스크톱 앱","Exchange Online Plan 2","Intune","Entra ID P1","Copilot"], color: "#243a5e"
  },
  {
    id: "e3",
    name: "Microsoft 365 E3",
    line: "Enterprise", tier: 2, price_month: 39.0, users: "무제한",
    tags: ["Enterprise","Office","Intune","Entra P1","Purview","DLP"],
    description: "엔터프라이즈 핵심 보안+생산성 통합 플랜. 가장 많이 도입되는 기업 라이선스. 메일박스 100GB, OneDrive 1TB.",
    apps: ["Office 365 앱 (데스크톱)","Exchange Online (Plan 2)","Teams","SharePoint Online (Plan 2)","OneDrive 1TB (관리자 설정 시 최대 5TB)","Intune Plan 1","Entra ID P1","Purview 기본 (DLP, Sensitivity Labels)","Azure Information Protection P1","Windows 11 Enterprise E3","Defender for Office 365 P1","Forms","Planner","Power Apps (기본)","Power Automate (기본)"],
    excludes: ["Entra ID P2","Purview Advanced (eDiscovery, Audit Premium)","Copilot (별도)","Defender for Endpoint P2"], color: "#243a5e"
  },
  {
    id: "e5",
    name: "Microsoft 365 E5",
    line: "Enterprise", tier: 3, price_month: 60.0, users: "무제한",
    tags: ["Enterprise","보안","Defender","Entra P2","Purview Advanced","eDiscovery","Sentinel"],
    description: "최고 수준의 보안·컴플라이언스·분석 통합. 금융/공공/대기업 필수. 메일박스 100GB + 무제한 아카이브.",
    apps: ["Office 365 앱 (데스크톱)","Exchange Online (Plan 2)","Teams","SharePoint Online (Plan 2)","OneDrive 1TB (관리자 설정 시 최대 5TB)","Intune Plan 1","Entra ID P2","Purview Advanced (eDiscovery, Audit Premium)","Defender for Office 365 P2","Defender for Endpoint P2","Defender for Cloud Apps","Defender for Identity","Power BI Pro","Windows 11 Enterprise E3","Microsoft Sentinel 커넥터"],
    excludes: ["Copilot (별도)","Copilot Studio (별도)"], color: "#243a5e"
  },
  {
    id: "f1",
    name: "Microsoft 365 F1",
    line: "Frontline", tier: 1, price_month: 3.0, users: "무제한",
    tags: ["Frontline","현장직","Teams","모바일"],
    description: "현장 근로자(매장·물류·생산직) 대상 최저가 플랜. 메일박스 사용 권한 없음 (Teams 캘린더 전용으로 Exchange Kiosk 프로비저닝). 이메일이 필요하면 F3 사용.",
    apps: ["Teams","Exchange Online Kiosk (Teams 캘린더 전용, 메일 사용 불가)","SharePoint Online","OneDrive 2GB","Office Mobile Apps (읽기 전용, 10.9인치 이하)"],
    excludes: ["이메일 사용 권한 (메일박스 없음)","Office 데스크톱 앱","Intune","Entra ID P1"], color: "#107c41"
  },
  {
    id: "f3",
    name: "Microsoft 365 F3",
    line: "Frontline", tier: 2, price_month: 10.0, users: "무제한",
    tags: ["Frontline","현장직","Teams","Intune","보안"],
    description: "현장직 보안 강화 플랜. Intune·Entra P1 포함, 모바일 기기 관리 가능. 메일박스 2GB (Outlook on the web만 지원, 데스크톱 앱 불가).",
    apps: ["Teams","Exchange Online (2GB, Outlook on the web 전용)","SharePoint Online","OneDrive 2GB","Office Mobile Apps","Intune","Entra ID P1","Defender for Business"],
    excludes: ["Office 데스크톱 앱","Outlook 데스크톱 앱 (웹만 가능)","메일박스 50GB 이상 (2GB 제한)","Power BI","Entra ID P2"], color: "#107c41"
  },
  {
    id: "copilot-m365",
    name: "Microsoft 365 Copilot",
    line: "Add-on", tier: 99, price_month: 30.0, users: "무제한",
    tags: ["Copilot","AI","Add-on","LLM","생산성"],
    description: "Microsoft 365 앱 전체에 AI 어시스턴트를 추가하는 핵심 Add-on. Enterprise($30/월)는 E3/E5 기반, Business($21/월)는 Business 플랜 기반.",
    apps: ["Word Copilot","Excel Copilot","PowerPoint Copilot","Outlook Copilot","Teams Copilot","Loop Copilot","Microsoft 365 Chat (BizChat)"],
    prereq: ["Microsoft 365 E3, E5, Business Basic, Business Standard, Business Premium, F1, F3 중 하나 (Enterprise Copilot은 E3/E5 기반)"],
    excludes: ["Copilot Studio (별도)","Agent 365 (별도)"], color: "#5c2d91"
  },
  {
    id: "copilot-studio",
    name: "Copilot Studio",
    line: "Add-on", tier: 99, price_month: 200.0, users: "테넌트 단위",
    tags: ["Copilot Studio","Low-code","챗봇","Custom Agent","Power Platform"],
    description: "Low-code로 사용자 정의 AI 에이전트를 빌드·배포·관리하는 플랫폼. 내부용 에이전트 빌드는 M365 Copilot Enterprise($30)에 포함됨. 외부 배포(고객 대응)나 대용량은 Copilot Studio 단독 플랜 필요.",
    apps: ["Custom Copilot 빌드","Power Platform 연동","Teams 채널 배포","REST API 연동","Knowledge Base 연결","Generative Answers"],
    prereq: ["Power Platform 라이선스 또는 M365 E3+"],
    excludes: ["Agent 365 (별도 Add-on)"], color: "#5c2d91"
  },
  {
    id: "agent365",
    name: "Microsoft 365 Agents (Agent 365)",
    line: "Add-on", tier: 99, price_month: null, users: "무제한",
    tags: ["Agent 365","AI Agent","Autonomous","자율에이전트","Copilot Studio","M365 Chat"],
    description: "M365 생태계에서 자율적으로 동작하는 AI 에이전트. M365 Copilot Enterprise 라이선스에 포함. Copilot Studio로 빌드하고 Teams·M365 Chat에서 실행.",
    apps: ["M365 Chat 내 에이전트 실행","SharePoint Agent","Teams 에이전트","자율 워크플로 실행","Power Automate 연동","Graph API 호출","보안 경계 준수"],
    prereq: ["Microsoft 365 Copilot (필수)","Copilot Studio (에이전트 빌드 시)","M365 E3 이상"],
    excludes: [], color: "#5c2d91"
  },
  {
    id: "exchange-plan1",
    name: "Exchange Online Plan 1",
    line: "Exchange", tier: 1, price_month: 4.0, users: "무제한",
    tags: ["Exchange","메일","캘린더","50GB"],
    description: "메일박스 50GB, 기본 보안 포함. 메일 단독 도입 시 최소 옵션.",
    apps: ["Exchange Online (Plan 1)","Outlook Web Access (OWA)","공유 캘린더·연락처","기본 스팸·바이러스 필터"],
    excludes: ["인플레이스 아카이브","소송 보존(Litigation Hold)","Purview"], color: "#0078d4"
  },
  {
    id: "exchange-plan2",
    name: "Exchange Online Plan 2",
    line: "Exchange", tier: 2, price_month: 8.0, users: "무제한",
    tags: ["Exchange","메일","아카이브","무제한","Litigation Hold"],
    description: "100GB 메일박스 + 무제한 아카이브 + 소송 보존 (Litigation Hold). 컴플라이언스 필수 환경.",
    apps: ["Exchange Online (Plan 2)","인플레이스 아카이브 무제한","소송 보존 (Litigation Hold)","저널링","기본 DLP 정책 (Exchange·SharePoint·Teams)"],
    excludes: ["Purview Advanced","Copilot"], color: "#0078d4"
  },
  {
    id: "defender-biz",
    name: "Microsoft Defender for Business",
    line: "Security", tier: 1, price_month: 3.0, users: "최대 300명",
    tags: ["Defender","EDR","엔드포인트","보안","중소기업"],
    description: "중소기업용 엔드포인트 보안(EDR). Business Premium에 포함.",
    apps: ["Defender for Business"],
    prereq: ["Business Premium 포함 또는 단독"],
    excludes: ["Defender for Endpoint P2 (엔터프라이즈)"], color: "#dc3545"
  },
  {
    id: "defender-ep2",
    name: "Microsoft Defender for Endpoint P2",
    line: "Security", tier: 2, price_month: 5.2, users: "무제한",
    tags: ["Defender","EDR","엔드포인트","보안","Enterprise","위협헌팅"],
    description: "엔터프라이즈 EDR. 고급 위협 헌팅·분석·SIEM 연동. E5에 포함.",
    apps: ["Defender for Endpoint P2"],
    prereq: ["E5 포함 또는 단독"],
    excludes: [], color: "#dc3545"
  },
  {
    id: "entra-p1",
    name: "Microsoft Entra ID P1",
    line: "Identity", tier: 1, price_month: 8.0, users: "무제한",
    tags: ["Entra","ID","Conditional Access","MFA","SSO","SSPR"],
    description: "조건부 액세스, MFA, SSPR, 하이브리드 ID 관리. E3에 포함.",
    apps: ["조건부 액세스 (위치·기기·앱 기반)","MFA (다단계 인증)","SSPR (셀프서비스 암호 재설정)","Entra ID 조인 (AADJ)","Hybrid Azure AD Join","엔터프라이즈 앱 SSO"],
    prereq: ["E3 이상 또는 단독"],
    excludes: ["PIM (Just-In-Time 권한)","Identity Protection (위험 기반 로그인 차단)","Access Review (주기적 권한 검토)"], color: "#0078d4"
  },
  {
    id: "entra-p2",
    name: "Microsoft Entra ID P2",
    line: "Identity", tier: 2, price_month: 9.0, users: "무제한",
    tags: ["Entra","ID","PIM","Identity Protection","Access Review","제로트러스트"],
    description: "PIM(권한 있는 ID 관리), ID 보호, 액세스 검토 포함. E5에 포함.",
    apps: ["조건부 액세스 (위치·기기·앱 기반)","MFA (다단계 인증)","SSPR (셀프서비스 암호 재설정)","PIM (Just-In-Time 권한)","Identity Protection (위험 기반 로그인 차단)","Access Review (주기적 권한 검토)","Entitlement Management (접근 패키지)"],
    prereq: ["E5 포함 또는 단독"],
    excludes: [], color: "#0078d4"
  },
  {
    id: "purview-audit-premium",
    name: "Microsoft Purview Audit Premium",
    line: "Compliance", tier: 2, price_month: null, users: "E5 포함",
    tags: ["Purview","감사","Audit","로그","컴플라이언스","포렌식"],
    description: "감사 로그 최대 10년 보존, 고급 감사 이벤트. E5에 포함.",
    apps: ["Audit Premium (최대 10년 로그)"],
    prereq: ["M365 E5 또는 Purview Compliance Add-on"],
    excludes: [], color: "#6f42c1"
  },
  {
    id: "purview-ediscovery",
    name: "Microsoft Purview eDiscovery Premium",
    line: "Compliance", tier: 2, price_month: null, users: "E5 포함",
    tags: ["Purview","eDiscovery","소송","보존","컴플라이언스","법무"],
    description: "소송·규정 대응 디지털 증거 수집·검토·내보내기. E5 포함.",
    apps: ["eDiscovery Premium (케이스 관리·AI 분류)"],
    prereq: ["M365 E5 또는 단독"],
    excludes: [], color: "#6f42c1"
  },
  {
    id: "intune-plan1",
    name: "Microsoft Intune Plan 1",
    line: "Device", tier: 1, price_month: 8.0, users: "무제한",
    tags: ["Intune","MDM","MAM","기기관리","BYOD"],
    description: "MDM·MAM 기반 기기 및 앱 정책 관리. E3/Business Premium에 포함.",
    apps: ["Intune Plan 1"],
    prereq: ["E3 이상 또는 단독"],
    excludes: ["Intune Suite (원격지원·터널 등)"], color: "#107c41"
  },
  {
    id: "power-bi-pro",
    name: "Power BI Pro",
    line: "Analytics", tier: 1, price_month: 10.0, users: "무제한",
    tags: ["Power BI","BI","데이터분석","대시보드","보고서"],
    description: "데이터 시각화·대시보드 공유 플랜. E5에 포함.",
    apps: ["Power BI Pro"],
    prereq: ["E5 포함 또는 단독"],
    excludes: ["Power BI Premium (대용량 처리)"], color: "#f2c811"
  },
  {
    id: "mdca",
    name: "Microsoft Defender for Cloud Apps",
    line: "Security", tier: 2, price_month: null, users: "E5 포함",
    tags: ["MDCA","CASB","Cloud Discovery","Shadow IT","세션제어","E5"],
    description: "CASB 솔루션. 클라우드 앱 가시성·제어·보호. E5에 포함.",
    apps: ["Cloud Discovery (Shadow IT 탐지)","조건부 액세스 앱 제어 (CAAC)","SSPM (SaaS 보안 태세 관리)"],
    prereq: ["M365 E5 또는 EMS E5"],
    excludes: [], color: "#dc3545"
  },

  // ── Office 365 단독 라인 ────────────────────────────────────
  {
    id: "o365-e1",
    name: "Office 365 E1",
    line: "Office 365", tier: 1, price_month: 8.0, users: "무제한",
    tags: ["Office 365","Exchange","Teams","SharePoint","웹앱","엔터프라이즈"],
    description: "엔터프라이즈용 Office 365 기초 플랜. 웹·모바일 앱 전용, 메일박스 50GB. 보안 기능 미포함.",
    apps: ["Exchange Online (Plan 1)","Teams","SharePoint Online (Plan 1)","OneDrive 1TB","Office Web Apps","Forms","Planner"],
    excludes: ["Office 데스크톱 앱","Intune","Entra ID P1","Defender","Purview DLP"],
    color: "#d83b01"
  },
  {
    id: "o365-e3",
    name: "Office 365 E3",
    line: "Office 365", tier: 2, price_month: 26.0, users: "무제한",
    tags: ["Office 365","Exchange","Teams","SharePoint","데스크톱앱","엔터프라이즈"],
    description: "엔터프라이즈용 Office 365 풀 플랜. 데스크톱 Office 앱 + 메일박스 100GB + 무제한 아카이브 포함. Intune·Entra P1 미포함.",
    apps: ["Office 365 앱 (데스크톱)","Exchange Online (Plan 2)","Teams","SharePoint Online (Plan 2)","OneDrive 1TB (최대 5TB)","인플레이스 아카이브 무제한","소송 보존 (Litigation Hold)","Forms","Planner","Power Apps (기본)","Power Automate (기본)"],
    excludes: ["Intune","Entra ID P1","Defender for Office 365 P1","Purview DLP"],
    color: "#d83b01"
  },
  {
    id: "o365-e5",
    name: "Office 365 E5",
    line: "Office 365", tier: 3, price_month: 38.0, users: "무제한",
    tags: ["Office 365","Exchange","Teams","SharePoint","Defender","Purview","엔터프라이즈"],
    description: "Office 365 최고 티어. E3에 Defender for Office 365 P2, Purview Advanced, Power BI Pro 추가.",
    apps: ["Office 365 앱 (데스크톱)","Exchange Online (Plan 2)","Teams","SharePoint Online (Plan 2)","OneDrive 1TB (최대 5TB)","Defender for Office 365 P2","Purview Advanced (eDiscovery, Audit Premium)","Power BI Pro","통화 분석·음성 통화(옵션)"],
    excludes: ["Intune","Entra ID P1","Defender for Endpoint","Windows Enterprise"],
    color: "#d83b01"
  },
  {
    id: "m365-apps-biz",
    name: "Microsoft 365 Apps for Business",
    line: "Office 365", tier: 1, price_month: 8.25, users: "최대 300명",
    tags: ["Office 앱","데스크톱","Business","앱전용","OneDrive"],
    description: "Office 데스크톱 앱 전용 플랜. 메일·Teams 없이 Office 앱+OneDrive만 필요한 중소기업에 최적.",
    apps: ["Office 365 앱 (데스크톱)","OneDrive 1TB","Office Web Apps","Outlook (로컬 캐시 전용, Exchange 별도)"],
    excludes: ["Exchange Online","Teams","SharePoint","Intune","Entra ID P1"],
    color: "#d83b01"
  },
  {
    id: "m365-apps-ent",
    name: "Microsoft 365 Apps for Enterprise",
    line: "Office 365", tier: 2, price_month: 12.0, users: "무제한",
    tags: ["Office 앱","데스크톱","Enterprise","앱전용","OneDrive"],
    description: "엔터프라이즈용 Office 데스크톱 앱 전용 플랜. Microsoft 365 E3에서 메일·Teams를 제외한 앱만 필요할 때.",
    apps: ["Office 365 앱 (데스크톱)","OneDrive 1TB","Office Web Apps","Shared Computer Activation (원격 데스크톱 지원)"],
    excludes: ["Exchange Online","Teams","SharePoint","Intune","Entra ID P1"],
    color: "#d83b01"
  },

  // ── Exchange 추가 ────────────────────────────────────────────
  {
    id: "exchange-kiosk",
    name: "Exchange Online Kiosk",
    line: "Exchange", tier: 0, price_month: 2.0, users: "무제한",
    tags: ["Exchange","키오스크","현장직","Kiosk","2GB"],
    description: "현장직·파트타임용 최소 메일박스(2GB). 웹 메일 접근만 지원. F1에 포함.",
    apps: ["Exchange Online Kiosk"],
    excludes: ["Outlook 데스크톱 클라이언트","인플레이스 아카이브","Litigation Hold","공유 캘린더(제한적)"],
    color: "#0078d4"
  },
  {
    id: "eop",
    name: "Exchange Online Protection (EOP)",
    line: "Exchange", tier: 0, price_month: 1.0, users: "무제한",
    tags: ["EOP","스팸필터","메일보안","온프레미스","하이브리드"],
    description: "온-프레미스 Exchange 또는 타사 메일 서버의 스팸·악성메일 필터링 전용. Exchange Online 전 플랜에 기본 포함.",
    apps: ["스팸 필터링","악성메일(바이러스) 차단","연결 필터링","안티피싱(기본)","메일 흐름 규칙(Transport Rule)"],
    excludes: ["Safe Attachments (ATP 필요)","Safe Links (ATP 필요)","DKIM·DMARC 자동 구성(별도 설정)"],
    color: "#0078d4"
  },

  // ── Teams 단독 라인 ─────────────────────────────────────────
  {
    id: "teams-essentials",
    name: "Microsoft Teams Essentials",
    line: "Teams", tier: 1, price_month: 4.0, users: "무제한",
    tags: ["Teams","화상회의","채팅","외부협업","소기업"],
    description: "Microsoft Teams 단독 최소 플랜. M365 구독 없이 Teams 화상회의·채팅만 필요한 소기업에 적합.",
    apps: ["Teams 채팅·채널","화상회의 (최대 300명, 30시간)","OneDrive 10GB","실시간 캡션","화면 공유"],
    excludes: ["Exchange Online (메일)","SharePoint","Office 앱","Teams Phone"],
    color: "#5059c9"
  },
  {
    id: "teams-phone",
    name: "Microsoft Teams Phone Standard",
    line: "Teams", tier: 2, price_month: 8.0, users: "무제한",
    tags: ["Teams Phone","PSTN","클라우드PBX","전화","통화"],
    description: "Teams를 기업 전화(PBX) 시스템으로 사용하는 Add-on. 기존 M365 라이선스에 추가하여 PSTN 통화 활성화.",
    apps: ["클라우드 PBX 기능","통화 전환·보류·전달","자동 응답(Auto Attendant)","통화 대기열(Call Queue)","긴급 통화(E911)","Direct Routing 또는 통화 플랜 연동"],
    prereq: ["Microsoft 365 E1 이상 (Teams 포함 라이선스 필수)"],
    excludes: ["PSTN 통화 플랜 (별도 구매)","국제 통화 분 (별도)"],
    color: "#5059c9"
  },
  {
    id: "teams-rooms-basic",
    name: "Microsoft Teams Rooms Basic",
    line: "Teams", tier: 1, price_month: 0.0, users: "회의실 기기당",
    tags: ["Teams Rooms","회의실","화상회의","디바이스","무료"],
    description: "Teams 인증 회의실 기기(Surface Hub, Polycom 등)용 무료 기본 라이선스. 최대 25개 회의실까지 무료.",
    apps: ["회의실 참가·예약","기본 회의 기능","Teams 앱 업데이트"],
    excludes: ["Teams Rooms Pro 기능 (AI 노이즈 제거·지능형 카메라·관리 포털)"],
    color: "#5059c9"
  },
  {
    id: "teams-rooms-pro",
    name: "Microsoft Teams Rooms Pro",
    line: "Teams", tier: 2, price_month: 40.0, users: "회의실 기기당",
    tags: ["Teams Rooms","회의실","Pro","AI","지능형카메라","관리포털"],
    description: "Teams 인증 회의실 기기용 고급 라이선스. AI 기반 화상회의 최적화, 지능형 카메라, 중앙 관리 포털 포함.",
    apps: ["Teams Rooms Basic 전체","AI 노이즈 제거·에코 캔슬링","지능형 카메라(화자 추적)","Teams Rooms 관리 포털(TMR)","회의실 분석·인사이트","하이브리드 회의 최적화"],
    excludes: [],
    color: "#5059c9"
  },

  // ── Security 추가 ───────────────────────────────────────────
  {
    id: "defender-o365-p1",
    name: "Microsoft Defender for Office 365 Plan 1",
    line: "Security", tier: 1, price_month: 2.0, users: "무제한",
    tags: ["Defender","Office 365","ATP","Safe Links","Safe Attachments","피싱방어"],
    description: "Exchange·Teams·SharePoint 대상 고급 위협 방어(ATP). E3에 포함. 피싱·악성첨부파일·링크 실시간 차단.",
    apps: ["Safe Attachments (첨부 파일 샌드박스 검사)","Safe Links (URL 실시간 검사)","안티피싱 정책 (사칭 방지)","스푸핑 방지","SharePoint·Teams·OneDrive 악성파일 탐지"],
    prereq: ["Exchange Online Plan 1 이상 포함 라이선스"],
    excludes: ["자동 조사·응답 (P2)","위협 탐색기 (P2)","공격 시뮬레이션 훈련 (P2)"],
    color: "#dc3545"
  },
  {
    id: "defender-o365-p2",
    name: "Microsoft Defender for Office 365 Plan 2",
    line: "Security", tier: 2, price_month: 5.0, users: "무제한",
    tags: ["Defender","Office 365","ATP P2","위협탐색기","공격시뮬레이션","AIR"],
    description: "P1 전체 포함 + 자동 조사·응답(AIR), 위협 탐색기, 공격 시뮬레이션 훈련. E5에 포함.",
    apps: ["Defender for Office 365 P1 전체","자동 조사 및 응답 (AIR)","위협 탐색기 (실시간 위협 시각화)","공격 시뮬레이션 훈련","Campaign Views","Threat Trackers"],
    prereq: ["Exchange Online Plan 1 이상 포함 라이선스"],
    excludes: [],
    color: "#dc3545"
  },
  {
    id: "defender-identity",
    name: "Microsoft Defender for Identity",
    line: "Security", tier: 2, price_month: 5.5, users: "무제한",
    tags: ["Defender","Identity","AD","온프레미스","측면이동","내부자위협"],
    description: "온-프레미스 Active Directory 기반 내부자 위협·측면 이동·자격증명 공격 탐지. E5에 포함.",
    apps: ["AD 로그인 이상 탐지","측면 이동 경로 시각화","Pass-the-Hash·Pass-the-Ticket 공격 탐지","LDAP 정찰 탐지","Kerberos 이상 탐지","Microsoft Defender XDR 통합"],
    prereq: ["Active Directory Domain Services 환경 필수"],
    excludes: [],
    color: "#dc3545"
  },
  {
    id: "defender-xdr",
    name: "Microsoft Defender XDR",
    line: "Security", tier: 3, price_month: null, users: "E5 포함",
    tags: ["Defender XDR","XDR","통합보안","SIEM","SOAR","E5"],
    description: "Defender 제품군(Endpoint·Office 365·Identity·Cloud Apps)을 단일 포털에서 통합 관제하는 XDR 플랫폼. E5에 포함.",
    apps: ["통합 인시던트 뷰","자동 공격 중단 (Auto-disruption)","고급 헌팅 (KQL 통합)","Microsoft Secure Score","인시던트 상관 분석","Threat Intelligence 통합"],
    prereq: ["M365 E5 (Defender 제품군 포함 시 자동 활성화)"],
    excludes: [],
    color: "#dc3545"
  },
  {
    id: "sentinel",
    name: "Microsoft Sentinel",
    line: "Security", tier: 3, price_month: null, users: "Log Analytics 과금",
    tags: ["Sentinel","SIEM","SOAR","클라우드네이티브","로그분석","보안운영"],
    description: "클라우드 네이티브 SIEM·SOAR. M365·Azure·타사 로그를 통합 수집·분석·대응 자동화. Log Analytics 기반 GB당 과금.",
    apps: ["로그 수집 (M365·Azure·AWS·타사 커넥터 300+)","KQL 기반 탐지 룰","자동화 플레이북 (Logic Apps 연동)","인시던트 관리","위협 인텔리전스 (TAXII·STIX)","UEBA (사용자·엔티티 행동 분석)"],
    prereq: ["Azure 구독 필수", "Log Analytics Workspace"],
    excludes: [],
    color: "#dc3545"
  },
  {
    id: "defender-servers",
    name: "Microsoft Defender for Servers",
    line: "Security", tier: 2, price_month: 14.6, users: "서버당",
    tags: ["Defender","서버","EDR","클라우드","Azure","하이브리드"],
    description: "Azure·AWS·GCP·온-프레미스 서버 대상 EDR + 취약점 관리. Plan 1(EDR 기본)과 Plan 2(Defender for Endpoint P2 포함) 구분.",
    apps: ["서버 EDR (Defender for Endpoint 연동)","취약점 관리 (MDVM)","Just-in-Time VM 접근","파일 무결성 모니터링","적응형 애플리케이션 제어"],
    prereq: ["Microsoft Defender for Cloud (Azure 구독)"],
    excludes: [],
    color: "#dc3545"
  },

  // ── Entra 추가 ──────────────────────────────────────────────
  {
    id: "entra-governance",
    name: "Microsoft Entra ID Governance",
    line: "Identity", tier: 3, price_month: 7.0, users: "무제한",
    tags: ["Entra","Governance","수명주기","액세스패키지","자동프로비저닝","IGA"],
    description: "ID 거버넌스 전문 라이선스. Entra ID P2에 Lifecycle Workflows, 고급 Access Review, Privileged Access Groups 추가.",
    apps: ["Lifecycle Workflows (입퇴사 자동화)","고급 Access Review (다단계·AI 권장)","Entitlement Management (고급)","Privileged Access Groups","HR 연동 자동 프로비저닝"],
    prereq: ["Entra ID P2 포함 라이선스 권장"],
    excludes: [],
    color: "#0078d4"
  },
  {
    id: "entra-external-id",
    name: "Microsoft Entra External ID",
    line: "Identity", tier: 2, price_month: null, users: "MAU 기반 과금",
    tags: ["Entra","External ID","CIAM","B2C","외부사용자","고객ID"],
    description: "외부 사용자(고객·파트너)용 CIAM(고객 ID 관리) 솔루션. 월간 활성 사용자(MAU) 기반 과금. 소셜 로그인·커스텀 인증 지원.",
    apps: ["소셜 로그인 (Google·Facebook·Apple)","커스텀 인증 플로우","다단계 인증 (외부)","브랜드 커스텀 로그인 페이지","API 보안","B2B Direct Connect"],
    prereq: ["Azure 구독 필수"],
    excludes: [],
    color: "#0078d4"
  },
  {
    id: "entra-permissions",
    name: "Microsoft Entra Permissions Management",
    line: "Identity", tier: 3, price_month: null, users: "리소스당 과금",
    tags: ["Entra","권한관리","CIEM","멀티클라우드","AWS","GCP","최소권한"],
    description: "Azure·AWS·GCP 멀티클라우드 환경의 과도한 권한을 탐지·분석·최소화하는 CIEM(Cloud Infrastructure Entitlement Management).",
    apps: ["멀티클라우드 권한 인벤토리","사용되지 않는 권한 탐지 (PCI 점수)","최소 권한 정책 자동 제안","권한 이상 탐지","Permissions on Demand"],
    prereq: ["Azure·AWS·GCP 계정 연동"],
    excludes: [],
    color: "#0078d4"
  },

  // ── Purview 추가 ────────────────────────────────────────────
  {
    id: "purview-info-p1",
    name: "Microsoft Purview Information Protection P1",
    line: "Compliance", tier: 1, price_month: null, users: "E3 포함",
    tags: ["Purview","정보보호","민감도레이블","AIP P1","암호화","분류"],
    description: "민감도 레이블 기반 문서 분류·암호화. 수동 레이블링 + 권장 자동 레이블링 지원. E3에 포함(AIP P1).",
    apps: ["민감도 레이블 (수동·권장)","AES-256 문서 암호화","Office 앱·Outlook 레이블 버튼","헤더·푸터·워터마크","외부 공유 제어","MIP SDK (개발자용)"],
    prereq: ["M365 E3 이상"],
    excludes: ["자동 레이블링 (ML 기반, P2 전용)","정확한 데이터 일치 (EDM, P2 전용)"],
    color: "#6f42c1"
  },
  {
    id: "purview-info-p2",
    name: "Microsoft Purview Information Protection P2",
    line: "Compliance", tier: 2, price_month: null, users: "E5 포함",
    tags: ["Purview","정보보호","자동레이블링","AIP P2","ML분류","EDM"],
    description: "P1 전체 포함 + ML 기반 자동 레이블링, 정확한 데이터 일치(EDM), Trainable Classifier. E5에 포함.",
    apps: ["Purview Information Protection P1 전체","자동 레이블링 (ML·Trainable Classifier)","정확한 데이터 일치 (EDM)","민감 정보 유형 커스텀","레이블 분석 보고서"],
    prereq: ["M365 E5 이상"],
    excludes: [],
    color: "#6f42c1"
  },
  {
    id: "purview-insider-risk",
    name: "Microsoft Purview Insider Risk Management",
    line: "Compliance", tier: 3, price_month: null, users: "E5 포함",
    tags: ["Purview","내부자위협","IRM","행동분석","데이터유출","E5"],
    description: "ML 기반 내부자 위협(데이터 유출·지식재산 도용·보안 정책 위반) 탐지·조사. E5에 포함.",
    apps: ["위험 신호 탐지 (파일 다운로드·USB 복사·이메일 유출)","사용자 행동 분석 (UEBA)","케이스 조사 워크플로","HR 데이터 연동 (퇴사 예정자 모니터링)","규정 준수 관리자 연동"],
    prereq: ["M365 E5 또는 Purview Compliance Add-on"],
    excludes: [],
    color: "#6f42c1"
  },
  {
    id: "purview-comm-compliance",
    name: "Microsoft Purview Communication Compliance",
    line: "Compliance", tier: 3, price_month: null, users: "E5 포함",
    tags: ["Purview","커뮤니케이션컴플라이언스","감시","규제","금융","의료"],
    description: "Teams·Exchange·Viva Engage 커뮤니케이션을 ML로 분석하여 규정 위반·괴롭힘·내부자 위협 탐지. E5 포함.",
    apps: ["커뮤니케이션 정책 기반 샘플링","ML 기반 위반 분류 (욕설·괴롭힘·규정위반)","검토자 워크플로·에스컬레이션","Teams·Exchange·Viva Engage 적용","감사 보고서·증거 내보내기"],
    prereq: ["M365 E5 또는 Purview Compliance Add-on"],
    excludes: [],
    color: "#6f42c1"
  },
  {
    id: "purview-dlp",
    name: "Microsoft Purview Data Loss Prevention",
    line: "Compliance", tier: 1, price_month: null, users: "E3 포함",
    tags: ["Purview","DLP","데이터손실방지","정책","Exchange","SharePoint","Teams"],
    description: "민감 정보(신용카드·주민번호·의료정보 등) 외부 유출을 자동 탐지·차단. Exchange·SharePoint·Teams·Endpoint 적용. E3 포함.",
    apps: ["민감 정보 유형 200+ 기본 제공","Exchange·SharePoint·Teams·OneDrive DLP","Endpoint DLP (PC 로컬 파일·USB 제어, E5)","정책 팁 (사용자 실시간 알림)","DLP 보고서·알림"],
    prereq: ["M365 E3 이상"],
    excludes: ["Endpoint DLP (E5 전용)","Adaptive Protection (E5 전용)"],
    color: "#6f42c1"
  },
  {
    id: "purview-retention",
    name: "Microsoft Purview Records Management",
    line: "Compliance", tier: 2, price_month: null, users: "E5 포함",
    tags: ["Purview","레코드관리","보존정책","규정준수","법적보존","수명주기"],
    description: "규정 준수를 위한 콘텐츠 수명 주기 관리. 보존·삭제 정책, 레코드 선언, 처리 검토. E5에 포함.",
    apps: ["보존 정책 (자동 보존·삭제)","보존 레이블 (사용자 수동 적용)","레코드 선언 (불변 콘텐츠 잠금)","처리 검토 (Disposition Review)","파일 계획 가져오기·내보내기"],
    prereq: ["M365 E5 또는 Purview Compliance Add-on"],
    excludes: [],
    color: "#6f42c1"
  },

  // ── Intune 추가 ─────────────────────────────────────────────
  {
    id: "intune-plan2",
    name: "Microsoft Intune Plan 2 (Suite)",
    line: "Device", tier: 2, price_month: 16.0, users: "무제한",
    tags: ["Intune","Suite","원격지원","터널","고급분석","LAPS"],
    description: "Intune Plan 1 전체 포함 + Remote Help(원격 지원), Microsoft Tunnel(VPN), Endpoint Privilege Management, 고급 분석.",
    apps: ["Intune Plan 1 전체","Remote Help (헬프데스크 원격 지원)","Microsoft Tunnel (기업 VPN 게이트웨이)","Endpoint Privilege Management (EPM)","고급 Endpoint Analytics","Windows LAPS (로컬 관리자 암호 관리)"],
    prereq: ["Intune Plan 1 포함 라이선스"],
    excludes: [],
    color: "#107c41"
  },
  {
    id: "windows365-biz",
    name: "Windows 365 Business",
    line: "Device", tier: 2, price_month: 31.0, users: "최대 300명",
    tags: ["Windows 365","클라우드PC","Business","가상화","스트리밍"],
    description: "클라우드 기반 Windows PC(Cloud PC). 어떤 기기에서도 개인 Windows 환경 스트리밍. 최대 300명 중소기업용.",
    apps: ["Windows 11 Cloud PC (스트리밍)","Microsoft 365 앱 사전 설치 (라이선스 별도)","OneDrive 자동 동기화","Intune 관리 (선택)","브라우저·RDP·Windows App 접근"],
    prereq: ["Microsoft 365 또는 Windows 라이선스 권장 (앱 사용 시)"],
    excludes: ["Intune 자동 포함 아님 (별도 필요)"],
    color: "#107c41"
  },
  {
    id: "windows365-ent",
    name: "Windows 365 Enterprise",
    line: "Device", tier: 3, price_month: 41.0, users: "무제한",
    tags: ["Windows 365","클라우드PC","Enterprise","Intune","가상화","무제한"],
    description: "엔터프라이즈용 Cloud PC. Intune 통합 관리, 조건부 액세스, 고급 분석, 커스텀 이미지 지원. 무제한 사용자.",
    apps: ["Windows 11 Cloud PC (엔터프라이즈 스펙)","Intune 통합 관리 (필수)","조건부 액세스 연동","커스텀 이미지·Golden Image","고급 Cloud PC 분석","Microsoft Entra 조인"],
    prereq: ["Microsoft Intune Plan 1 이상 (필수)", "Entra ID P1 이상"],
    excludes: [],
    color: "#107c41"
  },

  // ── Power Platform 추가 ─────────────────────────────────────
  {
    id: "power-apps-premium",
    name: "Power Apps Premium",
    line: "Power Platform", tier: 2, price_month: 20.0, users: "무제한",
    tags: ["Power Apps","프리미엄","Dataverse","커스텀커넥터","로우코드"],
    description: "Premium 커넥터·Dataverse·커스텀 커넥터 사용 가능. M365 기본 Power Apps로는 불가능한 외부 시스템(SAP·Salesforce) 연동.",
    apps: ["캔버스 앱 (무제한 커넥터)","모델 기반 앱","Dataverse (관계형 DB)","커스텀 커넥터","SAP·Salesforce·Oracle 등 프리미엄 커넥터","Power Apps 모바일"],
    excludes: ["Power Automate Premium (별도)","AI Builder (크레딧 별도)"],
    color: "#742774"
  },
  {
    id: "power-automate-premium",
    name: "Power Automate Premium",
    line: "Power Platform", tier: 2, price_month: 15.0, users: "무제한",
    tags: ["Power Automate","프리미엄","RPA","AI Builder","자동화","로우코드"],
    description: "Premium 커넥터·RPA(Robotic Process Automation)·AI Builder 크레딧 포함. 복잡한 비즈니스 자동화.",
    apps: ["프리미엄 커넥터 무제한","RPA (클라우드·데스크톱 플로우)","AI Builder 크레딧 (5,000 크레딧/월)","프로세스 마이닝","Business Process Flow","Power Automate 데스크톱"],
    excludes: [],
    color: "#742774"
  },
  {
    id: "power-bi-premium-pu",
    name: "Power BI Premium Per User",
    line: "Analytics", tier: 2, price_month: 20.0, users: "무제한",
    tags: ["Power BI","Premium","대용량","AI분석","페이지보고서","XMLA"],
    description: "Power BI Pro 전체 포함 + 대용량 데이터셋, AI 인사이트, 페이지를 나눈 보고서(Paginated), XMLA 엔드포인트.",
    apps: ["Power BI Pro 전체","대용량 데이터셋 (최대 400GB)","Paginated Reports (SSRS 스타일)","AI 인사이트 (자동 ML·Cognitive Services)","XMLA 엔드포인트 (외부 툴 연동)","증분 새로 고침"],
    excludes: ["Power BI Embedded (개발자 API 삽입, 별도)"],
    color: "#f2c811"
  },

  // ── SharePoint / OneDrive 단독 ──────────────────────────────
  {
    id: "sharepoint-plan1",
    name: "SharePoint Online Plan 1",
    line: "SharePoint", tier: 1, price_month: 5.0, users: "무제한",
    tags: ["SharePoint","인트라넷","팀사이트","문서관리","Plan1"],
    description: "SharePoint 단독 플랜 기초. 팀 사이트·문서 라이브러리·외부 공유. E1에 포함.",
    apps: ["팀 사이트 (무제한)","문서 라이브러리·버전 관리","외부 공유 정책","기본 검색","SharePoint Mobile","Power Automate 연동"],
    excludes: ["무제한 저장소 (Plan 1은 1TB/사용자)","고급 규정 준수","eDiscovery 연동"],
    color: "#038387"
  },
  {
    id: "sharepoint-plan2",
    name: "SharePoint Online Plan 2",
    line: "SharePoint", tier: 2, price_month: 10.0, users: "무제한",
    tags: ["SharePoint","인트라넷","무제한저장소","Plan2","eDiscovery","고급검색"],
    description: "SharePoint 단독 플랜 고급. 무제한 저장소, eDiscovery 연동, 고급 규정 준수. E3에 포함.",
    apps: ["SharePoint Online Plan 1 전체","무제한 저장소","In-Place eDiscovery","고급 검색·Analytics","대용량 파일 지원","PowerApps·Power Automate 고급 연동"],
    excludes: [],
    color: "#038387"
  },
  {
    id: "onedrive-plan1",
    name: "OneDrive for Business Plan 1",
    line: "SharePoint", tier: 1, price_month: 5.0, users: "무제한",
    tags: ["OneDrive","클라우드저장소","동기화","1TB","Plan1"],
    description: "개인 클라우드 저장소 1TB + SharePoint Online Plan 1. 파일 동기화·공유·공동 편집.",
    apps: ["OneDrive 1TB","PC·Mac·iOS·Android 동기화","파일 공유·공동 편집","SharePoint Online Plan 1","버전 기록 (30일)"],
    excludes: ["무제한 저장소","고급 규정 준수"],
    color: "#038387"
  },
  {
    id: "onedrive-plan2",
    name: "OneDrive for Business Plan 2",
    line: "SharePoint", tier: 2, price_month: 10.0, users: "무제한",
    tags: ["OneDrive","무제한저장소","Plan2","규정준수","eDiscovery"],
    description: "무제한 저장소 + SharePoint Online Plan 2 + 고급 규정 준수. E3에 포함.",
    apps: ["OneDrive 1TB (최대 5TB)","PC·Mac·iOS·Android 동기화","SharePoint Online Plan 2","In-Place eDiscovery","규정 준수 기능"],
    excludes: [],
    color: "#038387"
  },

  // ── Microsoft Viva 라인 ─────────────────────────────────────
  {
    id: "viva-suite",
    name: "Microsoft Viva Suite",
    line: "Viva", tier: 3, price_month: 12.0, users: "무제한",
    tags: ["Viva","직원경험","EXP","번아웃","학습","목표","인사이트"],
    description: "Viva 전체 모듈(Insights·Learning·Goals·Connections·Engage·Amplify) 통합 번들. M365 기반 직원 경험 플랫폼.",
    apps: ["Viva Insights (번아웃·생산성 분석)","Viva Learning (통합 학습 플랫폼)","Viva Goals (OKR 목표 관리)","Viva Connections (인트라넷 Teams 통합)","Viva Engage (직원 소셜)","Viva Amplify (내부 커뮤니케이션)"],
    prereq: ["Microsoft 365 E3 이상"],
    excludes: [],
    color: "#0078d4"
  },
  {
    id: "viva-insights",
    name: "Microsoft Viva Insights",
    line: "Viva", tier: 1, price_month: 6.0, users: "무제한",
    tags: ["Viva","Insights","생산성","번아웃","집중시간","매니저"],
    description: "개인·팀·조직 단위 업무 패턴 분석. 번아웃 위험 탐지, 집중 시간 확보, 회의 효율화 제안.",
    apps: ["개인 인사이트 (집중 시간·번아웃 신호)","매니저 인사이트 (팀 근무 패턴)","리더십 인사이트 (조직 건강 지표)","Outlook·Teams 통합","개인정보 보호 익명 처리"],
    prereq: ["Microsoft 365 E1 이상"],
    excludes: [],
    color: "#0078d4"
  },
  {
    id: "viva-learning",
    name: "Microsoft Viva Learning",
    line: "Viva", tier: 1, price_month: 4.0, users: "무제한",
    tags: ["Viva","Learning","학습","LMS","LinkedIn Learning","Teams"],
    description: "Teams 내 통합 학습 플랫폼. LinkedIn Learning·사내 LMS·SharePoint 학습 콘텐츠를 Teams에서 통합.",
    apps: ["Teams 내 학습 탭","LinkedIn Learning 연동 (Premium 별도)","사내 콘텐츠 (SharePoint 기반)","학습 경로 생성","관리자 추천 학습","학습 완료 추적"],
    prereq: ["Microsoft 365 E3 이상"],
    excludes: ["LinkedIn Learning Premium (별도 계약)"],
    color: "#0078d4"
  },
  {
    id: "viva-goals",
    name: "Microsoft Viva Goals",
    line: "Viva", tier: 1, price_month: 6.0, users: "무제한",
    tags: ["Viva","Goals","OKR","목표관리","KPI","전략실행"],
    description: "조직·팀·개인 OKR(목표 및 핵심 결과) 관리. Jira·Salesforce·Azure DevOps 등과 연동하여 목표 진행률 자동 업데이트.",
    apps: ["OKR 목표 생성·추적","체크인·진행률 업데이트","Jira·Salesforce·Azure DevOps 연동","Teams·Outlook 통합","대시보드·OKR 보고서"],
    prereq: ["Microsoft 365 E3 이상"],
    excludes: [],
    color: "#0078d4"
  }
];

// ── 제품 상세 데이터 ─────────────────────────────────────────
const PRODUCT_DETAILS = {
  "agent365": {
    overview: "Microsoft 365 Agents(Agent 365)는 M365 생태계 내에서 사용자 대신 작업을 자율적으로 수행하는 AI 에이전트입니다. Copilot Studio로 구축하고, Microsoft 365 Copilot 라이선스를 통해 최종 사용자에게 배포됩니다.",
    minLicense: [
      { label: "최종 사용자(에이전트 사용)", license: "Microsoft 365 Copilot (필수)" },
      { label: "에이전트 빌드", license: "Copilot Studio (월 $200/테넌트 또는 메시지팩)" },
      { label: "기반 라이선스", license: "Microsoft 365 E3 이상 (또는 Business Premium)" }
    ],
    setup: [
      "M365 Copilot 라이선스 사용자 할당",
      "Copilot Studio에서 에이전트 신규 생성",
      "지식 베이스(SharePoint, Graph, 외부 API) 연결",
      "Power Automate 플로우 연동(자율 작업 설정)",
      "Teams / M365 Chat 채널로 게시",
      "에이전트 권한 및 인증 범위 설정(Graph API 동의)",
      "테스트 및 프로덕션 배포"
    ],
    features: [
      { name: "자율 실행", desc: "사용자 명령 없이 트리거·일정 기반으로 독립 작업 수행" },
      { name: "Graph API 연동", desc: "메일·캘린더·파일·Teams 메시지 등 M365 데이터 직접 읽기/쓰기" },
      { name: "다중 채널 배포", desc: "Teams, M365 Chat, SharePoint, Copilot Pages 등 멀티채널 지원" },
      { name: "Generative Answers", desc: "SharePoint·웹·업로드 문서 기반 자연어 답변 생성" },
      { name: "Power Automate 연동", desc: "복잡한 워크플로 자동화와 에이전트 액션 결합" },
      { name: "보안 경계 준수", desc: "Entra ID 기반 인증·권한 범위 내에서만 동작" }
    ],
    comparison: [
      { item: "구분", copilotStudio: "Copilot Studio Agent", agent365: "Agent 365 (M365 Agents)" },
      { item: "주요 대상", copilotStudio: "외부 고객·내부 직원 대상 챗봇", agent365: "M365 Copilot 사용자 대상 자율 에이전트" },
      { item: "배포 위치", copilotStudio: "Teams, 웹, 모바일, 외부 채널", agent365: "M365 Chat, Teams, SharePoint" },
      { item: "필요 라이선스", copilotStudio: "Copilot Studio (월 $200~)", agent365: "M365 Copilot + Copilot Studio" },
      { item: "자율성", copilotStudio: "사용자 요청 응답형", agent365: "트리거·일정 기반 자율 실행 가능" },
      { item: "M365 데이터 접근", copilotStudio: "커넥터 통한 제한적 접근", agent365: "Graph API 직접 접근 (권한 범위 내)" }
    ],
    labs: [
      { title: "Lab 01 - Copilot Studio 기초 에이전트 구축", file: "Lab01_CopilotStudio_Basic.html" },
      { title: "Lab 02 - SharePoint Knowledge Base 연결", file: "Lab02_SharePoint_KB.html" },
      { title: "Lab 03 - Power Automate 연동 자율 에이전트", file: "Lab03_PowerAutomate_Agent.html" },
      { title: "Lab 04 - Teams 채널 게시 및 권한 설정", file: "Lab04_Teams_Publish.html" }
    ]
  },
  "copilot-m365": {
    overview: "Microsoft 365 Copilot은 LLM(대규모 언어 모델)과 Microsoft Graph를 결합해 사용자의 데이터·컨텍스트 기반으로 동작하는 AI 어시스턴트입니다.",
    minLicense: [
      { label: "Add-on 라이선스", license: "Microsoft 365 Copilot ($30/월/사용자)" },
      { label: "기반 라이선스 (필수)", license: "M365 E3, E5, Business Standard, Business Premium 중 하나" },
      { label: "Entra ID", license: "Entra ID P1 이상 (E3 포함)" }
    ],
    setup: [
      "기반 M365 라이선스(E3 이상) 확인",
      "Microsoft 365 Copilot 라이선스 구매·할당",
      "Microsoft 365 관리 센터 → Copilot 설정 활성화",
      "Sensitivity Label·DLP 정책 검토 (데이터 거버넌스)",
      "파일럿 그룹 선정 및 Copilot 교육 진행",
      "Copilot 사용량 분석 (Microsoft Copilot Dashboard 확인)"
    ],
    features: [
      { name: "Word Copilot", desc: "초안 작성, 문서 요약, 어조 변환, 문서 내 질의응답" },
      { name: "Excel Copilot", desc: "데이터 분석·공식 생성·인사이트 도출·차트 자동 생성" },
      { name: "PowerPoint Copilot", desc: "슬라이드 자동 생성, 디자인 제안, 프레젠테이션 요약" },
      { name: "Outlook Copilot", desc: "메일 초안·요약·회신 제안, 스레드 요약" },
      { name: "Teams Copilot", desc: "회의 요약, 액션 아이템 도출, 실시간 자막·번역" },
      { name: "Microsoft 365 Chat", desc: "조직 전체 데이터(메일·파일·회의) 기반 자연어 검색·답변" }
    ],
    comparison: [],
    labs: [
      { title: "Lab 01 - Copilot for Word 기초 실습", file: "Lab01_Copilot_Word.html" },
      { title: "Lab 02 - Copilot for Excel 데이터 분석", file: "Lab02_Copilot_Excel.html" },
      { title: "Lab 03 - Copilot for Teams 회의 요약", file: "Lab03_Copilot_Teams.html" },
      { title: "Lab 04 - Microsoft 365 Chat 실습", file: "Lab04_M365Chat.html" }
    ]
  },
  "e3": {
    overview: "Microsoft 365 E3는 엔터프라이즈 환경에서 가장 많이 도입되는 핵심 라이선스입니다. 데스크톱 Office 앱, Exchange Online Plan 2, Intune, Entra ID P1, Purview 기본 DLP, Windows 11 Enterprise를 하나의 라이선스로 제공합니다.",
    minLicense: [
      { label: "라이선스", license: "Microsoft 365 E3 ($39/월/사용자, 2026.07.01 기준)" },
      { label: "최소 계약", license: "1개 사용자부터 가능 (기업 EA/NCE)" }
    ],
    setup: [
      "Microsoft 365 관리 센터 E3 라이선스 할당",
      "Entra ID P1 Conditional Access 정책 설계",
      "Intune 기기 등록 정책 구성 (Autopilot 포함)",
      "Exchange Online Plan 2 메일박스 마이그레이션",
      "SharePoint/OneDrive 외부 공유 정책 설정",
      "Purview DLP 정책 생성 (기본 민감도 레이블)",
      "Windows 11 Enterprise 업그레이드 (SA 포함)"
    ],
    features: [
      { name: "Office 데스크톱 앱", desc: "Word·Excel·PowerPoint·Outlook·OneNote 최신 버전" },
      { name: "Exchange Online Plan 2", desc: "100GB 메일박스, 무제한 아카이브(자동 확장), Litigation Hold" },
      { name: "Intune Plan 1", desc: "MDM·MAM 기반 기기 및 앱 정책 관리" },
      { name: "Entra ID P1", desc: "Conditional Access, MFA, SSPR, 하이브리드 ID" },
      { name: "Purview DLP", desc: "기본 데이터 손실 방지 정책, 민감도 레이블(AIP P1)" },
      { name: "Windows 11 Enterprise E3", desc: "SA 포함, 가상화 권한(VDA) 포함" }
    ],
    comparison: [
      { item: "구분", e1: "E1", e3: "E3", e5: "E5" },
      { item: "월 가격 (2026.07~)", e1: "$11", e3: "$39", e5: "$60" },
      { item: "Office 데스크톱", e1: "❌", e3: "✅", e5: "✅" },
      { item: "Exchange 플랜", e1: "Plan 1 (50GB)", e3: "Plan 2 (무제한)", e5: "Plan 2 (무제한)" },
      { item: "Intune", e1: "❌", e3: "Plan 1", e5: "Plan 1" },
      { item: "Entra ID", e1: "Free", e3: "P1", e5: "P2" },
      { item: "Purview", e1: "기본", e3: "DLP+레이블", e5: "Advanced(eDisc·Audit Premium)" },
      { item: "Defender", e1: "기본", e3: "Office P1", e5: "Office P2+Endpoint P2+MDCA" },
      { item: "Power BI", e1: "❌", e3: "❌", e5: "Pro 포함" },
      { item: "Copilot", e1: "별도($30)", e3: "별도($30)", e5: "별도($30)" }
    ],
    labs: [
      { title: "Lab 01 - E3 라이선스 할당 및 확인", file: "Lab01_E3_License.html" },
      { title: "Lab 02 - Conditional Access 정책 구성", file: "Lab02_ConditionalAccess.html" },
      { title: "Lab 03 - Intune Autopilot 설정", file: "Lab03_Intune_Autopilot.html" },
      { title: "Lab 04 - Purview DLP 정책 생성", file: "Lab04_Purview_DLP.html" }
    ]
  }
};

// ── 어드바이저 질문 (그대로 유지) ─────────────────────────────
const ADVISOR_QUESTIONS = [
  { id:"q1", text:"조직의 규모는 어떻게 되나요?", options:[{label:"1~50명 (소기업)",value:"small"},{label:"51~300명 (중기업)",value:"mid"},{label:"300명 초과 (대기업/엔터프라이즈)",value:"enterprise"}] },
  { id:"q2", text:"직원들이 PC에서 Office 앱(Word·Excel·PowerPoint)을 설치해서 사용해야 하나요?", options:[{label:"예, 데스크톱 설치가 필요합니다",value:"desktop"},{label:"아니오, 웹·모바일로 충분합니다",value:"web"}] },
  { id:"q3", text:"보안·컴플라이언스 요구사항이 있나요? (금융·공공·의료 등)", options:[{label:"예, 규제 컴플라이언스·감사 로그 필요",value:"compliance"},{label:"기본 수준의 보안으로 충분합니다",value:"basic_sec"}] },
  { id:"q4", text:"모바일 기기(스마트폰·태블릿) 관리(MDM)가 필요한가요?", options:[{label:"예, 기기 정책 관리가 필요합니다",value:"mdm"},{label:"아니오, 필요 없습니다",value:"no_mdm"}] },
  { id:"q5", text:"AI 어시스턴트(Copilot)를 도입하거나 자율 AI 에이전트를 구축할 계획이 있나요?", options:[{label:"예, AI Copilot·에이전트 도입 검토 중",value:"ai"},{label:"아니오, 현재 계획 없음",value:"no_ai"}] },
  { id:"q6", text:"현장 근로자(매장·물류·생산직) 전용 라이선스가 별도로 필요한가요?", options:[{label:"예, 현장직 직원이 있습니다",value:"frontline"},{label:"아니오, 일반 사무직만 있습니다",value:"no_fl"}] },
  { id:"q7", text:"고급 보안이 필요한가요? (Defender, PIM, Identity Protection, CASB 등)", options:[{label:"예, 제로 트러스트·고급 위협 대응 필요",value:"adv_sec"},{label:"아니오, 기본 MFA·조건부 액세스 수준이면 충분",value:"basic_mfa"}] }
];

function getRecommendation(answers) {
  const results = [];
  const size = answers.q1;
  const hasDesktop = answers.q2 === "desktop";
  const hasCompliance = answers.q3 === "compliance";
  const hasMDM = answers.q4 === "mdm";
  const hasAI = answers.q5 === "ai";
  const hasFrontline = answers.q6 === "frontline";
  const hasAdvSec = answers.q7 === "adv_sec";
  if (size === "enterprise") {
    if (hasAdvSec || hasCompliance) results.push({ id: "e5", reason: "고급 보안·컴플라이언스(E5 전용 기능) 요구사항 충족" });
    else results.push({ id: "e3", reason: "엔터프라이즈 핵심 생산성·보안 요구사항 충족" });
    if (hasAI) results.push({ id: "copilot-m365", reason: "AI Copilot 도입 계획" });
    if (hasFrontline) results.push({ id: "f3", reason: "현장 근로자 별도 라이선스 필요" });
  } else if (size === "mid") {
    if (hasAdvSec || hasCompliance || hasMDM) results.push({ id: "biz-premium", reason: "중기업 보안·MDM 요구사항 (Business Premium 최적)" });
    else if (hasDesktop) results.push({ id: "biz-standard", reason: "데스크톱 Office 앱 필요" });
    else results.push({ id: "biz-basic", reason: "웹·모바일 앱으로 충분한 기본 플랜" });
    if (hasAI) results.push({ id: "copilot-m365", reason: "AI Copilot 도입 계획 (E3 이상 기반 필요)" });
    if (hasFrontline) results.push({ id: "f1", reason: "현장 근로자 경량 라이선스" });
  } else {
    if (hasDesktop || hasCompliance || hasAdvSec) results.push({ id: "biz-premium", reason: "소기업이지만 보안·Office 데스크톱 필요" });
    else if (hasDesktop) results.push({ id: "biz-standard", reason: "소기업 Office 데스크톱 앱 필요" });
    else results.push({ id: "biz-basic", reason: "소기업 기본 플랜으로 충분" });
  }
  return results;
}

// ── 퀴즈 시나리오 100문제 ─────────────────────────────────────
const QUIZ_SCENARIOS = [
  // 1-10: 기본 라이선스 선택
  { id:1, scenario:"소규모 스타트업(20명). 웹에서 Office 앱, 이메일, Teams만 필요합니다. 비용을 최소화하고 싶습니다.", required:["biz-basic"], hint:"Business Basic은 웹 앱+Exchange+Teams 최소 구성입니다." },
  { id:2, scenario:"50명 중소기업. 직원들이 PC에 Word·Excel·PowerPoint를 설치해서 사용해야 하며, 기본 보안으로 충분합니다.", required:["biz-standard"], hint:"데스크톱 Office 앱이 필요하면 Business Standard입니다." },
  { id:3, scenario:"200명 중소기업. 데스크톱 Office, Intune MDM, Conditional Access가 모두 필요합니다.", required:["biz-premium"], hint:"Business Premium에 Intune·Entra P1이 포함됩니다." },
  { id:4, scenario:"1,000명 대기업. 웹 Office만으로 충분하며 데스크톱 앱은 불필요합니다. 엔터프라이즈 라이선스가 필요합니다.", required:["e1"], hint:"E1은 엔터프라이즈 웹 전용 최소 라이선스입니다." },
  { id:5, scenario:"500명 제조업. 데스크톱 Office, 무제한 메일박스, Intune, Conditional Access가 필요합니다.", required:["e3"], hint:"E3는 엔터프라이즈 핵심 생산성+보안 통합 라이선스입니다." },
  { id:6, scenario:"금융회사 800명. 고급 위협 방어(Defender E5), Purview eDiscovery Premium, Entra ID P2 PIM이 모두 필요합니다.", required:["e5"], hint:"E5는 보안·컴플라이언스 최고 티어입니다." },
  { id:7, scenario:"편의점 체인. 매장 직원 500명에게 Teams 모바일과 간단한 메일만 제공하면 됩니다. 최저 비용으로.", required:["f1"], hint:"F1은 현장 근로자용 키오스크 라이선스입니다." },
  { id:8, scenario:"물류회사 현장직 300명. Teams 모바일 외에도 Intune으로 기기 관리가 필요합니다.", required:["f3"], hint:"F3는 Intune·Entra P1이 포함된 현장직 라이선스입니다." },
  { id:9, scenario:"메일 서버를 Exchange Online으로 마이그레이션할 계획. 50GB 메일박스로 충분합니다.", required:["exchange-plan1"], hint:"Exchange Online Plan 1은 50GB 메일박스 단독 라이선스입니다." },
  { id:10, scenario:"법무팀 메일을 무기한 보존하고, 소송 대응을 위한 Litigation Hold가 필요합니다. 메일 전용 라이선스로.", required:["exchange-plan2"], hint:"Exchange Online Plan 2에 Litigation Hold가 포함됩니다." },

  // 11-20: 복합 라이선스 조합
  { id:11, scenario:"300명 사무직 + 200명 현장 배송직. 사무직은 Office 데스크톱+MDM, 현장직은 Teams 모바일만 필요.", required:["biz-premium","f1"], hint:"사무직→Business Premium, 현장직→F1 조합입니다." },
  { id:12, scenario:"500명 기업. E3 기반으로 AI Copilot을 전 직원에게 배포하고 싶습니다.", required:["e3","copilot-m365"], hint:"Copilot은 E3+ 기반에 $30 Add-on입니다." },
  { id:13, scenario:"E3 기업이 사내 IT 헬프데스크용 챗봇 에이전트를 Copilot Studio로 구축하려 합니다.", required:["e3","copilot-studio"], hint:"에이전트 빌드는 Copilot Studio 라이선스가 별도로 필요합니다." },
  { id:14, scenario:"E3 기업. Copilot 사용자가 AI 에이전트(Agent 365)를 실행하려 합니다.", required:["e3","copilot-m365","agent365"], hint:"Agent 365 실행에는 M365 Copilot 라이선스가 필수입니다." },
  { id:15, scenario:"보안팀이 Shadow IT를 탐지·차단하고 클라우드 앱 세션을 제어해야 합니다. 기반 라이선스는 E5입니다.", required:["e5","mdca"], hint:"MDCA(Defender for Cloud Apps)는 E5에 포함된 CASB입니다." },
  { id:16, scenario:"IT 관리자 계정을 JIT으로 관리하고, 이상 로그인을 자동 차단하려 합니다. 기반은 E5.", required:["e5","entra-p2"], hint:"PIM·Identity Protection은 Entra ID P2(E5 포함) 전용입니다." },
  { id:17, scenario:"소송 대응 이메일 무기한 보존, eDiscovery Premium, 감사 로그 10년. 기반 라이선스는 E5.", required:["e5","purview-ediscovery","purview-audit-premium"], hint:"eDiscovery·Audit Premium은 E5 전용입니다." },
  { id:18, scenario:"300명 중기업. Copilot Studio로 에이전트 구축 + Agent 365로 직원에게 배포. 기반은 Business Premium.", required:["biz-premium","copilot-m365","copilot-studio","agent365"], hint:"에이전트 빌드+실행에는 Studio+Copilot 모두 필요합니다." },
  { id:19, scenario:"대기업 E3 환경. IT 관리자 권한 JIT 관리가 필요합니다.", required:["e3","entra-p2"], hint:"PIM은 Entra ID P2 전용. E3에는 P1만 포함됩니다." },
  { id:20, scenario:"E5 환경에서 Power BI Pro로 M365 사용량 대시보드를 구축하려 합니다.", required:["e5","power-bi-pro"], hint:"Power BI Pro는 E5에 포함됩니다." },

  // 21-30: 보안 시나리오
  { id:21, scenario:"금융 규제로 직원 커뮤니케이션(Teams·Exchange)을 AI로 감시·분석해야 합니다.", required:["e5"], hint:"Communication Compliance는 E5(Purview Advanced) 전용입니다." },
  { id:22, scenario:"증권사 Front Office와 Research 팀 간 Teams 채팅·파일 공유를 완전 차단해야 합니다.", required:["e5"], hint:"Information Barriers(정보 장벽)는 E5 전용입니다." },
  { id:23, scenario:"중소기업 엔드포인트(PC·모바일)에 EDR을 적용하고 자동 위협 조사·복구가 필요합니다.", required:["defender-biz"], hint:"Defender for Business는 중소기업용 EDR입니다." },
  { id:24, scenario:"엔터프라이즈 환경. 고급 위협 헌팅(KQL)과 Live Response로 침해 대응이 필요합니다.", required:["defender-ep2"], hint:"Defender for Endpoint P2는 고급 위협 헌팅 전용입니다." },
  { id:25, scenario:"온-프레미스 AD 환경에서 측면 이동·Pass-the-Hash 공격을 탐지하려 합니다.", required:["e5"], hint:"Defender for Identity는 E5에 포함됩니다." },
  { id:26, scenario:"E3 환경. 사용자가 스스로 암호를 재설정할 수 있도록 SSPR을 구성하려 합니다.", required:["e3","entra-p1"], hint:"SSPR은 Entra ID P1(E3 포함) 기능입니다." },
  { id:27, scenario:"외부 협력업체에서 접속하는 경우 반드시 MFA를 요구하는 조건부 액세스가 필요합니다.", required:["entra-p1"], hint:"조건부 액세스는 Entra ID P1 기능입니다." },
  { id:28, scenario:"SaaS 앱(Salesforce·Box)의 보안 설정을 자동 점검하고 취약 설정을 개선하려 합니다.", required:["e5","mdca"], hint:"SSPM은 MDCA(E5 포함) 기능입니다." },
  { id:29, scenario:"문서에 민감도 레이블을 적용해 암호화하고, 외부 유출 시 열람을 차단하려 합니다.", required:["e3"], hint:"민감도 레이블+AIP P1은 E3에 포함됩니다." },
  { id:30, scenario:"Exchange·SharePoint·Teams의 신용카드 정보 외부 전송을 자동 차단하는 DLP가 필요합니다.", required:["e3"], hint:"Purview DLP는 E3에 포함됩니다." },

  // 31-40: Exchange / 메일 시나리오
  { id:31, scenario:"메일 전용 도입. 무제한 아카이브와 Litigation Hold가 필요합니다. 다른 M365 서비스는 불필요합니다.", required:["exchange-plan2"], hint:"Exchange Online Plan 2 단독으로 Litigation Hold가 가능합니다." },
  { id:32, scenario:"Exchange Online으로 마이그레이션. 메일박스 50GB면 충분하고 아카이브는 불필요합니다.", required:["exchange-plan1"], hint:"Plan 1은 50GB 기본 메일박스입니다." },
  { id:33, scenario:"E1 환경에서 법무팀 20명에게만 무제한 메일박스·아카이브를 추가하려 합니다.", required:["e1","exchange-plan2"], hint:"E1+Exchange Plan 2 추가로 법무팀 메일박스 업그레이드가 가능합니다." },
  { id:34, scenario:"600명 기업 전체 메일을 Exchange Online으로 이전. 규제상 감사 로그 10년 보존이 필요합니다.", required:["e5","purview-audit-premium"], hint:"감사 로그 10년은 Audit Premium(E5) 전용입니다." },
  { id:35, scenario:"메일 중계(SMTP Relay) 없이 Exchange Online Plan 1만으로 운영하려 합니다.", required:["exchange-plan1"], hint:"SMTP Relay는 Exchange Online 자체 기능으로 지원됩니다." },
  { id:36, scenario:"직원 이메일에 Safe Attachments·Safe Links를 적용해 첨부파일·링크를 실시간 검사하려 합니다.", required:["e3"], hint:"Defender for Office 365 P1(Safe Links/Attachments)이 E3에 포함됩니다." },
  { id:37, scenario:"이메일 수신 패턴 이상, 사칭 공격을 자동으로 탐지·차단하려 합니다.", required:["e3"], hint:"Anti-phishing 정책은 Defender for Office 365 P1(E3) 기능입니다." },
  { id:38, scenario:"이메일 외부 전달 규칙을 자동 감지·차단하는 공격 시뮬레이션 훈련을 진행하려 합니다.", required:["e5"], hint:"공격 시뮬레이션 훈련은 Defender for Office 365 P2(E5) 기능입니다." },
  { id:39, scenario:"규정 준수를 위해 모든 이메일 사본을 외부 보관 솔루션으로 자동 전송(저널링)하려 합니다.", required:["exchange-plan2"], hint:"저널링은 Exchange Online Plan 2 기능입니다." },
  { id:40, scenario:"Exchange Online 기반 환경에서 eDiscovery로 특정 기간 메일을 검색·수집·내보내기가 필요합니다.", required:["e5","purview-ediscovery"], hint:"eDiscovery Premium은 E5 전용입니다." },

  // 41-50: Intune / 기기 관리
  { id:41, scenario:"직원 개인 스마트폰(BYOD)에서 회사 앱·데이터를 분리 보호(MAM)하려 합니다.", required:["intune-plan1"], hint:"Intune MAM으로 BYOD 앱 보호 정책을 적용할 수 있습니다." },
  { id:42, scenario:"새 PC 구입 시 박스 개봉 즉시 회사 정책이 자동 적용되는 Autopilot 배포를 구현하려 합니다.", required:["intune-plan1"], hint:"Windows Autopilot은 Intune Plan 1 기능입니다." },
  { id:43, scenario:"직원이 퇴사 시 모바일 기기의 회사 데이터만 선택적으로 삭제(Selective Wipe)하려 합니다.", required:["intune-plan1"], hint:"Intune 원격 초기화·선택적 삭제 기능입니다." },
  { id:44, scenario:"기기 Compliance 정책을 미충족한 PC는 Exchange 메일에 접근할 수 없도록 차단하려 합니다.", required:["intune-plan1","entra-p1"], hint:"Intune Compliance + Conditional Access(Entra P1) 연동이 필요합니다." },
  { id:45, scenario:"직원 모바일에 회사 Wi-Fi·VPN·인증서 프로필을 자동 배포하려 합니다.", required:["intune-plan1"], hint:"Intune 구성 프로필로 Wi-Fi·VPN 자동 배포가 가능합니다." },
  { id:46, scenario:"현장 태블릿 100대를 키오스크 모드로 잠그고 특정 앱만 실행되도록 하려 합니다.", required:["intune-plan1"], hint:"Intune 키오스크 모드(Assigned Access)로 구성합니다." },
  { id:47, scenario:"macOS 기기도 Intune으로 통합 관리하려 합니다. 기반 라이선스는 E3.", required:["e3","intune-plan1"], hint:"Intune Plan 1은 macOS·iOS·Android·Windows 전 플랫폼 지원합니다." },
  { id:48, scenario:"MDM 없이 모바일 앱(Outlook·Teams)만 보호하는 가장 가벼운 구성이 필요합니다.", required:["intune-plan1"], hint:"Intune MAM Without Enrollment로 앱만 보호할 수 있습니다." },
  { id:49, scenario:"E3 환경. 기기 등록 없이 조건부 액세스로 미관리 기기의 다운로드를 차단하려 합니다.", required:["e3","mdca"], hint:"MDCA 세션 정책으로 미관리 기기 다운로드 차단이 가능합니다." },
  { id:50, scenario:"B2B 파트너의 기기가 Compliant인지 확인하고 Compliant 기기만 접근 허용하려 합니다.", required:["entra-p1","intune-plan1"], hint:"Conditional Access + Intune Compliance Policy 연동이 필요합니다." },

  // 51-60: AI / Copilot / Agent
  { id:51, scenario:"Word에서 AI가 자동으로 문서 초안을 작성해주는 기능이 필요합니다. 기반은 E3.", required:["e3","copilot-m365"], hint:"Word Copilot은 M365 Copilot Add-on이 필요합니다." },
  { id:52, scenario:"Excel에서 자연어로 데이터 분석과 차트를 자동 생성하려 합니다.", required:["e3","copilot-m365"], hint:"Excel Copilot은 M365 Copilot Add-on 기능입니다." },
  { id:53, scenario:"Teams 회의를 자동으로 요약하고 액션 아이템을 추출하려 합니다.", required:["e3","copilot-m365"], hint:"Teams Copilot은 M365 Copilot Add-on 기능입니다." },
  { id:54, scenario:"Outlook에서 긴 이메일 스레드를 한 줄로 요약하는 기능이 필요합니다.", required:["e3","copilot-m365"], hint:"Outlook Copilot은 M365 Copilot Add-on 기능입니다." },
  { id:55, scenario:"SharePoint 문서를 기반으로 직원 질문에 자동 답변하는 챗봇을 만들려 합니다.", required:["copilot-studio"], hint:"Copilot Studio의 Knowledge Base 연결 기능으로 구축합니다." },
  { id:56, scenario:"고객센터 응대 챗봇을 웹사이트·Teams에 동시 배포하려 합니다.", required:["copilot-studio"], hint:"Copilot Studio는 다중 채널 배포를 지원합니다." },
  { id:57, scenario:"매일 아침 전날 미처리 승인 요청을 자동으로 Teams에 알려주는 에이전트가 필요합니다.", required:["e3","copilot-m365","agent365","copilot-studio"], hint:"자율 실행 에이전트는 Agent 365 + Copilot Studio가 필요합니다." },
  { id:58, scenario:"직원이 M365 Chat에서 에이전트를 호출해 회사 HR 정책을 질의하게 하려 합니다.", required:["copilot-m365","agent365"], hint:"M365 Chat 에이전트 실행에는 M365 Copilot + Agent 365 필요합니다." },
  { id:59, scenario:"Power BI 대시보드를 만들어 M365 Copilot 사용 현황을 시각화하려 합니다. 기반 E5.", required:["e5","power-bi-pro"], hint:"Power BI Pro는 E5에 포함됩니다." },
  { id:60, scenario:"SAP 데이터를 Power Automate로 가져와 에이전트가 자동 처리하도록 구성하려 합니다.", required:["copilot-studio","e3"], hint:"외부 시스템 연동은 Copilot Studio + Power Automate 조합입니다." },

  // 61-70: Entra / Identity
  { id:61, scenario:"해외 국가(중국·러시아)에서의 로그인을 일괄 차단하려 합니다.", required:["entra-p1"], hint:"Named Locations 기반 조건부 액세스가 필요합니다." },
  { id:62, scenario:"특정 앱(SAP·Salesforce)은 Compliant 기기에서만 접근 가능하도록 제한하려 합니다.", required:["entra-p1","intune-plan1"], hint:"Conditional Access + Intune Compliance 연동이 필요합니다." },
  { id:63, scenario:"로그인 시 위험 점수가 높으면(유출 자격증명 감지) 자동으로 MFA를 요구하려 합니다.", required:["entra-p2"], hint:"Identity Protection의 위험 기반 조건부 액세스(P2 전용)입니다." },
  { id:64, scenario:"관리자 계정이 평소엔 일반 권한만 갖고, 필요 시 1시간 동안만 Global Admin을 활성화하려 합니다.", required:["entra-p2"], hint:"PIM(Privileged Identity Management)은 Entra ID P2 전용입니다." },
  { id:65, scenario:"분기마다 앱·그룹 멤버십을 검토하고 불필요한 권한을 자동 회수하려 합니다.", required:["entra-p2"], hint:"Access Review는 Entra ID P2 전용 기능입니다." },
  { id:66, scenario:"외부 파트너에게 SharePoint·Teams 등 특정 리소스 패키지를 요청 기반으로 제공하려 합니다.", required:["entra-p2"], hint:"Entitlement Management는 Entra ID P2 전용입니다." },
  { id:67, scenario:"사용자가 헬프데스크 없이 스스로 암호를 재설정하고 계정 잠금을 해제하도록 하려 합니다.", required:["entra-p1"], hint:"SSPR은 Entra ID P1 기능입니다." },
  { id:68, scenario:"하이브리드 AD 환경에서 SSPR로 재설정한 암호를 온-프레미스 AD에도 동기화하려 합니다.", required:["entra-p1"], hint:"SSPR Password Writeback은 Entra ID P1 + AD Connect 필요합니다." },
  { id:69, scenario:"불가능 여행(서울에서 로그인 5분 후 뉴욕에서 로그인)을 자동 탐지·차단하려 합니다.", required:["entra-p2"], hint:"Identity Protection의 Impossible Travel 감지는 Entra P2 전용입니다." },
  { id:70, scenario:"B2B 협업 시 게스트 계정 수명을 90일로 제한하고 만료 시 자동 삭제하려 합니다.", required:["entra-p2"], hint:"Entitlement Management + Access Review로 게스트 수명 주기 관리가 가능합니다." },

  // 71-80: Purview / Compliance
  { id:71, scenario:"Word·Excel 문서에 '기밀', '내부', '공개' 레이블을 붙여 외부 공유를 제어하려 합니다.", required:["e3"], hint:"민감도 레이블은 E3(AIP P1) 포함입니다." },
  { id:72, scenario:"SharePoint 문서가 레이블 없이 외부 공유되면 자동 차단하는 DLP가 필요합니다.", required:["e3"], hint:"Purview DLP + 민감도 레이블 연동은 E3 포함입니다." },
  { id:73, scenario:"PC에서 USB로 기밀 파일을 복사하면 자동 차단하는 Endpoint DLP가 필요합니다.", required:["e5"], hint:"Endpoint DLP는 Purview Advanced(E5) 전용입니다." },
  { id:74, scenario:"특정 팀의 Teams 메시지를 30일간 보존 후 자동 삭제하는 보존 정책이 필요합니다.", required:["e3"], hint:"Purview 보존 정책은 E3 포함 기능입니다." },
  { id:75, scenario:"임직원 이메일을 7년간 의무 보존해야 하는 금융 규제를 준수해야 합니다.", required:["e3","exchange-plan2"], hint:"Litigation Hold + 보존 정책으로 메일을 의무 기간 보존합니다." },
  { id:76, scenario:"소송 케이스 생성 후 관련자 메일·파일을 수집하고 법무팀이 AI로 관련성을 분류해야 합니다.", required:["e5","purview-ediscovery"], hint:"eDiscovery Premium의 Predictive Coding 기능입니다." },
  { id:77, scenario:"관리자 활동 감사 로그를 1년 이상 보존하고 외부 SIEM으로 내보내려 합니다.", required:["e5","purview-audit-premium"], hint:"Audit Premium은 최대 10년 보존+API 내보내기를 지원합니다." },
  { id:78, scenario:"직원이 Customer Key(고객 관리 암호화 키)로 M365 데이터를 직접 암호화하려 합니다.", required:["e5"], hint:"Customer Key는 E5 이상 전용 기능입니다." },
  { id:79, scenario:"E3 환경에 주민등록번호 패턴을 감지하는 DLP 정책을 만들려 합니다.", required:["e3"], hint:"Purview DLP 기본 민감 정보 유형에 한국 주민번호가 포함됩니다." },
  { id:80, scenario:"파트너사에 보낸 파일이 특정 날짜 이후 자동 만료되도록 암호화하려 합니다.", required:["e3"], hint:"AIP(Azure Information Protection)P1의 문서 만료 기능입니다." },

  // 81-90: SharePoint / Teams / 협업
  { id:81, scenario:"Teams에서 외부 게스트와 협업 채널을 생성하고 파일을 공동 편집하려 합니다.", required:["e3"], hint:"Teams 외부 공유는 E3 기본 지원입니다." },
  { id:82, scenario:"SharePoint 팀 사이트의 외부 공유를 특정 도메인만 허용하도록 제한하려 합니다.", required:["e3"], hint:"SharePoint 외부 공유 정책은 E3 기본 관리 기능입니다." },
  { id:83, scenario:"SharePoint 문서 라이브러리에 버전 관리를 활성화하고 90일 이전 버전을 자동 삭제하려 합니다.", required:["e3"], hint:"SharePoint 버전 관리 + 보존 정책은 E3 기능입니다." },
  { id:84, scenario:"Teams 회의를 녹화하고 녹화본을 SharePoint에 자동 저장하려 합니다.", required:["e3"], hint:"Teams 회의 녹화 + SharePoint 저장은 E3 포함 기능입니다." },
  { id:85, scenario:"직원 1,000명용 회사 인트라넷 사이트를 SharePoint로 구축하려 합니다.", required:["e3"], hint:"SharePoint Online (Plan 2)은 E3에 포함됩니다." },
  { id:86, scenario:"고객 온라인 예약 시스템을 Microsoft Bookings로 구축하려 합니다.", required:["biz-standard"], hint:"Bookings는 Business Standard 이상에 포함됩니다." },
  { id:87, scenario:"현장 직원들이 모바일로 교대근무 일정을 확인하고 Teams에서 소통하게 하려 합니다.", required:["f1"], hint:"F1에 Teams 모바일이 포함됩니다." },
  { id:88, scenario:"Teams에서 라이브 이벤트(10,000명 시청)를 진행하려 합니다.", required:["e3"], hint:"Teams 라이브 이벤트는 E3 이상에서 지원됩니다." },
  { id:89, scenario:"Power Automate로 SharePoint 문서 승인 워크플로를 자동화하려 합니다.", required:["e3"], hint:"Power Automate 기본은 E3에 포함됩니다. Premium 커넥터는 별도." },
  { id:90, scenario:"Forms로 직원 만족도 설문을 만들고 결과를 Excel로 자동 집계하려 합니다.", required:["e1"], hint:"Forms는 E1 이상 전 플랜에 포함됩니다." },

  // 91-100: 고급 복합 시나리오
  { id:91, scenario:"E5 기반 SIEM. Microsoft Sentinel에 M365 전체 보안 로그를 통합 전송하려 합니다.", required:["e5"], hint:"Microsoft Sentinel 커넥터는 E5에 포함됩니다. (Sentinel 자체는 별도 과금)" },
  { id:92, scenario:"500명 병원. 환자 데이터 보호를 위해 HIPAA DLP, 감사 로그 6년, eDiscovery가 모두 필요합니다.", required:["e5","purview-ediscovery","purview-audit-premium"], hint:"의료 규제 컴플라이언스는 E5 전용 기능이 필요합니다." },
  { id:93, scenario:"글로벌 기업. 본사는 E5, 해외 법인 사무직은 E3, 현장직은 F3으로 구성하려 합니다.", required:["e5","e3","f3"], hint:"사용자 역할별 라이선스 혼합(Mix) 전략입니다." },
  { id:94, scenario:"E3 환경에 Cloud App Security를 추가해 미승인 앱의 데이터 다운로드를 차단하려 합니다.", required:["e3","mdca"], hint:"MDCA는 E5 포함 또는 E3에 별도 추가 가능합니다." },
  { id:95, scenario:"E5 환경. 데이터 분류 자동화(ML 기반 자동 레이블링)를 Purview로 구현하려 합니다.", required:["e5"], hint:"자동 레이블링(Trainable Classifier)은 Purview Advanced(E5) 전용입니다." },
  { id:96, scenario:"Power Platform으로 사내 IT 요청 앱을 만들고 Copilot이 답변하게 하려 합니다. 기반 E3.", required:["e3","copilot-m365","copilot-studio"], hint:"Power Apps(기본)는 E3 포함, Copilot 응답은 Copilot Studio가 필요합니다." },
  { id:97, scenario:"E5 환경. Defender XDR로 Office·Endpoint·Identity·Cloud Apps를 통합 관제하려 합니다.", required:["e5"], hint:"Defender XDR은 E5에 포함된 통합 보안 포털입니다." },
  { id:98, scenario:"300명 기업. 사무직 200명은 E3, 현장직 100명은 F1, 임원 20명에게만 Copilot 추가.", required:["e3","f1","copilot-m365"], hint:"Copilot은 사용자별 선택적 Add-on 할당이 가능합니다." },
  { id:99, scenario:"신입직원 온보딩 시 그룹 멤버십에 따라 SharePoint·Teams·앱 접근 권한이 자동 부여되게 하려 합니다.", required:["entra-p2"], hint:"Entitlement Management(접근 패키지) + 동적 그룹은 Entra P2 전용입니다." },
  { id:100, scenario:"보안팀이 피싱 공격 시뮬레이션 훈련을 분기마다 실시하고, 취약 사용자를 집중 교육하려 합니다.", required:["e5"], hint:"공격 시뮬레이션 훈련(Attack Simulator)은 Defender for Office 365 P2(E5) 전용입니다." }
];

// ── 미포함 항목 상세 설명 DB ─────────────────────────────────
// 왜 이 라이선스에 없는지, 어떤 라이선스에서 사용 가능한지 설명
const EXCLUDE_DETAILS = {
  "Office 데스크톱 앱": {
    icon: "💻",
    why: "이 라이선스는 웹·모바일 앱(Office Online) 전용 플랜입니다. PC에 Word·Excel·PowerPoint를 직접 설치하는 기능은 포함되지 않습니다.",
    availableIn: ["Microsoft 365 Business Standard", "Microsoft 365 Business Premium", "Microsoft 365 E3", "Microsoft 365 E5"],
    impact: "데스크톱 앱이 필요한 업무(복잡한 Excel 매크로, 고급 Word 서식 등)는 웹 버전으로 대체되어 기능 제약이 있을 수 있습니다."
  },
  "Intune": {
    icon: "📱",
    why: "이 라이선스에는 기기 관리(MDM/MAM) 기능인 Intune이 포함되지 않습니다. 직원 PC·스마트폰을 중앙에서 정책 관리하거나 BYOD 앱 보호를 적용할 수 없습니다.",
    availableIn: ["Microsoft 365 Business Premium", "Microsoft 365 E3", "Microsoft 365 E5", "Microsoft 365 F3", "Microsoft Intune Plan 1 (단독)"],
    impact: "기기 등록·정책 배포·원격 초기화·Autopilot 배포가 불가능합니다. BYOD 환경에서 회사 데이터 보호에 취약점이 생길 수 있습니다."
  },
  "Entra ID P1": {
    icon: "🔐",
    why: "이 라이선스에는 Entra ID Free만 포함됩니다. 조건부 액세스, SSPR, 그룹 기반 라이선스 할당 등 P1 전용 기능을 사용할 수 없습니다.",
    availableIn: ["Microsoft 365 Business Premium", "Microsoft 365 E3", "Microsoft 365 E5", "Microsoft 365 F3", "Microsoft Entra ID P1 (단독)"],
    impact: "위치·기기 기반 조건부 액세스를 설정할 수 없어 보안 수준이 낮아집니다. 사용자 셀프 암호 재설정(SSPR)도 불가능합니다."
  },
  "Entra ID P2": {
    icon: "🔐",
    why: "이 라이선스에는 Entra ID P1만 포함됩니다. PIM(권한 있는 ID 관리), Identity Protection(위험 기반 로그인 차단), Access Review 등 P2 전용 제로 트러스트 기능은 별도입니다.",
    availableIn: ["Microsoft 365 E5", "Microsoft Entra ID P2 (단독)"],
    impact: "관리자 계정의 JIT 권한 관리가 불가능하고, 유출 자격증명·이상 로그인 자동 차단 기능이 없어 고급 위협에 취약합니다."
  },
  "Copilot": {
    icon: "✨",
    why: "Microsoft 365 Copilot은 기반 라이선스와 별개로 사용자당 $30/월을 추가 지불해야 하는 Add-on입니다. 어떤 라이선스에도 기본 포함되지 않습니다.",
    availableIn: ["Microsoft 365 Copilot Add-on ($30/월/사용자) — E3, E5, Business Standard, Business Premium 기반 필요"],
    impact: "Word·Excel·PowerPoint·Outlook·Teams에서 AI 초안 작성, 회의 요약, 데이터 분석 등 Copilot 기능을 사용할 수 없습니다."
  },
  "Copilot (별도)": {
    icon: "✨",
    why: "Microsoft 365 Copilot은 E3·E5 포함 여부와 관계없이 항상 별도 Add-on($30/월/사용자)으로 추가해야 합니다.",
    availableIn: ["Microsoft 365 Copilot Add-on ($30/월/사용자)"],
    impact: "AI 어시스턴트 기능 없이 M365 앱을 사용해야 합니다. Copilot Studio 에이전트 실행도 불가능합니다."
  },
  "Purview Advanced": {
    icon: "🔒",
    why: "이 라이선스에는 Purview 기본(DLP·민감도 레이블)만 포함됩니다. eDiscovery Premium, Audit Premium(10년 로그), Communication Compliance, Insider Risk Management 등 고급 컴플라이언스 기능은 E5 전용입니다.",
    availableIn: ["Microsoft 365 E5", "Microsoft Purview Compliance Add-on"],
    impact: "소송 대응 디지털 증거 수집, 10년 감사 로그 보존, 직원 커뮤니케이션 감시 등 규제 컴플라이언스 요구사항을 충족하기 어렵습니다."
  },
  "Purview Advanced (eDiscovery, Audit Premium)": {
    icon: "🔒",
    why: "E3에는 Purview 기본(DLP·레이블)만 포함됩니다. eDiscovery Premium(케이스 관리·AI 분류)과 Audit Premium(최대 10년 로그·고급 이벤트)은 E5 전용입니다.",
    availableIn: ["Microsoft 365 E5", "Microsoft Purview Compliance Add-on"],
    impact: "법적 소송 대응 시 디지털 증거를 체계적으로 수집·분류할 수 없고, 감사 로그 보존 기간이 최대 1년으로 제한됩니다."
  },
  "Defender for Endpoint P2": {
    icon: "🛡️",
    why: "E3에는 Defender for Office 365 P1(메일 보호)만 포함됩니다. 엔드포인트 EDR인 Defender for Endpoint P2(고급 위협 헌팅·Live Response)는 E5 전용입니다.",
    availableIn: ["Microsoft 365 E5", "Microsoft Defender for Endpoint P2 (단독, $5.2/월)"],
    impact: "PC·서버 대상 고급 위협 헌팅(KQL), 침해 조사용 Live Response, 취약점 관리(MDVM) 기능이 없어 엔터프라이즈 수준의 EDR 대응이 불가능합니다."
  },
  "Copilot Studio (별도)": {
    icon: "🔨",
    why: "Copilot Studio는 M365 Copilot과 별개로 테넌트 단위로 $200/월(또는 메시지팩)을 추가 구매해야 합니다. 어떤 M365 라이선스에도 포함되지 않습니다.",
    availableIn: ["Copilot Studio ($200/월/테넌트 또는 메시지팩 25,000건)"],
    impact: "사용자 정의 AI 에이전트(챗봇) 구축이 불가능합니다. Agent 365 에이전트를 직접 빌드하거나 수정하려면 반드시 필요합니다."
  },
  "Agent 365 (별도)": {
    icon: "🤖",
    why: "Agent 365(M365 Agents) 실행에는 Microsoft 365 Copilot 라이선스가 필수입니다. M365 Copilot 없이는 에이전트를 실행할 수 없습니다.",
    availableIn: ["M365 Copilot Add-on + Copilot Studio 조합으로 구성"],
    impact: "M365 Chat에서 AI 에이전트 호출, 자율 워크플로 실행, SharePoint/Teams 에이전트 사용이 불가능합니다."
  },
  "Agent 365 (별도 Add-on)": {
    icon: "🤖",
    why: "Agent 365 실행은 Microsoft 365 Copilot 라이선스 보유자에게만 제공됩니다. 에이전트 빌드는 Copilot Studio가 추가로 필요합니다.",
    availableIn: ["Microsoft 365 Copilot + Copilot Studio 조합"],
    impact: "자율 AI 에이전트를 직원에게 배포하거나 M365 Chat에서 에이전트를 실행할 수 없습니다."
  },
  "Exchange Online Plan 2": {
    icon: "📧",
    why: "이 라이선스에는 Exchange Online Plan 1(50GB)만 포함됩니다. 무제한 메일박스·인플레이스 아카이브·Litigation Hold는 Plan 2 전용입니다.",
    availableIn: ["Microsoft 365 E3", "Microsoft 365 E5", "Exchange Online Plan 2 (단독, $8/월)"],
    impact: "메일박스가 50GB를 초과하면 추가 조치가 필요합니다. 소송 보존(Litigation Hold)과 무제한 아카이브를 사용할 수 없습니다."
  },
  "인플레이스 아카이브": {
    icon: "📦",
    why: "Exchange Online Plan 1에는 인플레이스 아카이브가 포함되지 않습니다. 오래된 메일을 자동으로 아카이브 메일박스로 이동하는 기능은 Plan 2 전용입니다.",
    availableIn: ["Exchange Online Plan 2", "Microsoft 365 E3", "Microsoft 365 E5"],
    impact: "50GB 메일박스 한도 도달 시 오래된 메일을 수동으로 정리해야 합니다. 장기 메일 보존이 어렵습니다."
  },
  "소송 보존(Litigation Hold)": {
    icon: "⚖️",
    why: "소송 보존(Litigation Hold)은 Exchange Online Plan 2 전용 기능입니다. Plan 1에서는 사용자가 메일을 삭제하면 복구할 수 없어 법적 위험이 있습니다.",
    availableIn: ["Exchange Online Plan 2", "Microsoft 365 E3", "Microsoft 365 E5"],
    impact: "소송·감사 발생 시 관련 이메일 증거를 보존할 수 없어 법적·규제 리스크가 높아집니다."
  },
  "Purview": {
    icon: "🔒",
    why: "이 라이선스에는 Purview DLP·민감도 레이블이 포함되지 않습니다. 데이터 분류, 민감 정보 보호, 데이터 손실 방지 정책을 적용할 수 없습니다.",
    availableIn: ["Microsoft 365 Business Premium", "Microsoft 365 E3", "Microsoft 365 E5"],
    impact: "개인정보·기밀 문서가 외부로 유출될 때 자동 탐지·차단이 불가능합니다."
  },
  "PIM (Just-In-Time 권한)": {
    icon: "⏱️",
    why: "PIM(Privileged Identity Management)은 Entra ID P2 전용 기능입니다. Entra ID P1(E3 포함)으로는 JIT 권한 관리를 사용할 수 없습니다.",
    availableIn: ["Microsoft 365 E5", "Microsoft Entra ID P2 (단독)"],
    impact: "관리자 계정이 항상 높은 권한을 보유하게 되어 자격증명 탈취 시 피해가 커집니다. 제로 트러스트 원칙(최소 권한) 구현이 어렵습니다."
  },
  "Identity Protection (위험 기반 로그인 차단)": {
    icon: "🔍",
    why: "Identity Protection은 Entra ID P2 전용입니다. P1(E3)으로는 위험 기반 조건부 액세스(유출 자격증명·이상 로그인 자동 차단)를 구성할 수 없습니다.",
    availableIn: ["Microsoft 365 E5", "Microsoft Entra ID P2 (단독)"],
    impact: "유출된 계정 정보로 로그인 시도가 있어도 자동 탐지·차단이 되지 않습니다."
  },
  "Access Review (주기적 권한 검토)": {
    icon: "📋",
    why: "Access Review는 Entra ID P2 전용입니다. P1(E3)으로는 주기적 권한 검토 캠페인을 생성하거나 자동 권한 회수를 설정할 수 없습니다.",
    availableIn: ["Microsoft 365 E5", "Microsoft Entra ID P2 (단독)"],
    impact: "불필요한 권한을 가진 계정이 누적되어 내부 위협과 컴플라이언스 감사에서 지적 사항이 발생할 수 있습니다."
  },
  "Defender for Business (별도)": {
    icon: "🛡️",
    why: "Business Standard에는 엔드포인트 EDR이 포함되지 않습니다. PC·모바일 위협 탐지·자동 복구가 필요하면 Defender for Business를 별도 추가($3/월)하거나 Business Premium으로 업그레이드해야 합니다.",
    availableIn: ["Microsoft 365 Business Premium (포함)", "Microsoft Defender for Business (단독, $3/월)"],
    impact: "랜섬웨어·악성코드 감염 시 자동 탐지·복구가 되지 않아 피해 범위가 커질 수 있습니다."
  },
  "Defender for Endpoint P2 (엔터프라이즈)": {
    icon: "🛡️",
    why: "Defender for Business는 300명 이하 중소기업 전용이며, 고급 위협 헌팅(KQL)·Live Response 등 엔터프라이즈 기능은 없습니다.",
    availableIn: ["Microsoft 365 E5", "Microsoft Defender for Endpoint P2 (단독)"],
    impact: "대규모 침해 조사, 고급 위협 헌팅, SIEM 연동이 불가능합니다."
  },
  "Power BI": {
    icon: "📊",
    why: "F3(Frontline) 라이선스에는 Power BI Pro가 포함되지 않습니다. 현장직 라이선스는 생산성·협업 중심으로 구성되어 있습니다.",
    availableIn: ["Microsoft 365 E5 (Pro 포함)", "Power BI Pro (단독, $10/월)"],
    impact: "데이터 대시보드·보고서를 Power BI로 작성하거나 공유할 수 없습니다."
  },
  "Power BI Premium (대용량 처리)": {
    icon: "📊",
    why: "Power BI Pro는 E5에 포함되지만, 대용량 데이터 처리·페이지를 나눈 보고서 고급 기능·AI 분석은 Power BI Premium이 별도로 필요합니다.",
    availableIn: ["Power BI Premium Per User ($20/월)", "Power BI Premium Per Capacity (별도 용량 과금)"],
    impact: "1GB 초과 데이터셋 처리, 페이지를 나눈 보고서(SSRS 스타일), AI 인사이트 자동 생성 등이 불가능합니다."
  },
  "Office 데스크톱 앱 (모바일 전용)": {
    icon: "💻",
    why: "F3는 현장 근로자용 라이선스로 모바일 앱(iOS·Android)만 지원합니다. PC에 Office를 설치하는 데스크톱 라이선스는 포함되지 않습니다.",
    availableIn: ["Microsoft 365 E3", "Microsoft 365 Business Standard 이상"],
    impact: "현장직 직원이 사무용 PC에서 Word·Excel을 설치해서 사용하려면 별도 라이선스가 필요합니다."
  },
  "정식 Mailbox": {
    icon: "📧",
    why: "F1은 메일박스 사용 권한이 아예 없습니다. Exchange Online Kiosk가 프로비저닝되지만 Teams 캘린더 동기화 전용이며 이메일 송수신은 불가합니다. 이메일(2GB)이 필요하면 F3, 50GB가 필요하면 Exchange Online Plan 1 이상으로 업그레이드 필요합니다.",
    availableIn: ["Exchange Online Plan 1 (50GB)", "Microsoft 365 E1 이상"],
    impact: "메일 저장 용량이 2GB로 제한되어 일반적인 업무 메일 사용에 부족할 수 있습니다."
  },
  "Intune Suite (원격지원·터널 등)": {
    icon: "📱",
    why: "Intune Plan 1은 기본 MDM·MAM을 제공하지만, 원격 지원(Remote Help), Microsoft Tunnel(VPN), Advanced Analytics 등 Suite 전용 기능은 별도 라이선스가 필요합니다.",
    availableIn: ["Microsoft Intune Suite ($8/월/사용자 추가)"],
    impact: "헬프데스크 원격 지원, 기업 VPN(Microsoft Tunnel), 고급 기기 분석 기능을 사용할 수 없습니다."
  },
  "Copilot Studio (별도 Add-on)": {
    icon: "🔨",
    why: "Copilot Studio는 어떤 E 플랜에도 포함되지 않으며, 테넌트 단위로 별도 구매해야 합니다.",
    availableIn: ["Copilot Studio ($200/월/테넌트 또는 메시지팩)"],
    impact: "사용자 정의 AI 에이전트 구축·수정이 불가능합니다."
  }
};

if (typeof module !== 'undefined') module.exports = { M365_LICENSES, PRODUCT_DETAILS, SERVICE_DETAILS, EXCLUDE_DETAILS, ADVISOR_QUESTIONS, QUIZ_SCENARIOS, getRecommendation };
