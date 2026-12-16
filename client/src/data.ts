export type EvidenceLevel = "OFFICIAL_FACT" | "VERIFIED_EXTERNAL" | "ANALYSIS" | "INFERENCE" | "SEED" | "PARTIAL" | "UNKNOWN" | "NOT_FOUND" | "NOT_RUN" | "BLOCKED";

export type Product = { id: string; name: string; category: string; description: string; evidence: string; tfda: string; role: string; status: string; nextStep: string; evidenceLevel: EvidenceLevel; sourceIds: string[] };
export type Opportunity = { id: string; priority: string; target: string; targetType: string; opportunity: string; evidence: string; fit: string; firstAction: string; gate: string; risk: string; status: string; sourceIds: string[] };
export type StrategyItem = { type: string; title: string; detail: string; evidence: string; condition: string };
export type EngineeringItem = { area: string; status: string; finding: string; metric: string; next: string };
export type SourceItem = { id: string; label: string; kind: string; level: string; date: string; url: string };
export type MissingItem = { code: string; title: string; owner: string; impact: string; condition: string };

export const products: Product[] = [
  {
    "id": "W-UNKNOWN-001",
    "name": "莫痛炎眼藥水",
    "category": "Eye sterile",
    "description": "Not yet extracted",
    "evidence": "Official products entrance",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-002",
    "name": "溫好殺菌軟膏",
    "category": "Topical",
    "description": "Not yet extracted",
    "evidence": "Official products entrance",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-003",
    "name": "睛凝人工淚液",
    "category": "Eye sterile",
    "description": "Not yet extracted",
    "evidence": "Official products entrance",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-004",
    "name": "益美定眼藥水",
    "category": "Eye sterile",
    "description": "Not yet extracted",
    "evidence": "Official products entrance",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-005",
    "name": "善瞳眼藥水",
    "category": "Eye sterile",
    "description": "Not yet extracted",
    "evidence": "Official products entrance",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-006",
    "name": "樂舒敏點眼液",
    "category": "Eye sterile",
    "description": "Not yet extracted",
    "evidence": "Official products entrance",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-007",
    "name": "紅力素眼藥膏",
    "category": "Eye sterile",
    "description": "Not yet extracted",
    "evidence": "Official products page 5",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-008",
    "name": "日東拉坦素眼藥水",
    "category": "Eye sterile",
    "description": "Latanoprost 0.05 mg/mL",
    "evidence": "Official announcement and product page",
    "tfda": "衛部藥輸字第028173號",
    "role": "代理",
    "status": "VERIFIED_PARTIAL",
    "nextStep": "Check current license and package insert",
    "evidenceLevel": "VERIFIED_EXTERNAL",
    "sourceIds": [
      "SRC-WINSTON",
      "SRC-TFDA"
    ]
  },
  {
    "id": "W-UNKNOWN-009",
    "name": "溫士頓C口含錠",
    "category": "Oral",
    "description": "Not yet extracted",
    "evidence": "Official products page 5",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-010",
    "name": "溫舒眼潤眼油",
    "category": "Eye sterile",
    "description": "Two formulations observed; details pending",
    "evidence": "Official products page 5",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Confirm formulation",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-011",
    "name": "溫士頓極潤玻尿酸膜衣錠",
    "category": "Oral",
    "description": "Not yet extracted",
    "evidence": "Official products page 5",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and classify regulatory status",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-012",
    "name": "微笑口內膏",
    "category": "Topical oral",
    "description": "Not yet extracted",
    "evidence": "Official products page 12",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-013",
    "name": "袪炎口內膏",
    "category": "Topical oral",
    "description": "Not yet extracted",
    "evidence": "Official products page 12",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-014",
    "name": "無痕肌凝膠",
    "category": "Topical",
    "description": "Not yet extracted",
    "evidence": "Official products page 12",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-015",
    "name": "百喉寧口腔消炎噴液劑",
    "category": "Topical oral",
    "description": "Not yet extracted",
    "evidence": "Official products page 12",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-016",
    "name": "溫維噴鼻劑",
    "category": "Topical nasal",
    "description": "Not yet extracted",
    "evidence": "Official products page 12",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-017",
    "name": "溫敏噴鼻劑",
    "category": "Topical nasal",
    "description": "Not yet extracted",
    "evidence": "Official products page 12",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "SEED",
    "nextStep": "Download product page and match TFDA license",
    "evidenceLevel": "SEED",
    "sourceIds": [
      "SRC-WINSTON"
    ]
  },
  {
    "id": "W-UNKNOWN-018",
    "name": "GINPOL GEL 睛瑩眼用凝膠",
    "category": "Eye sterile",
    "description": "Thailand registration 2C 379/69",
    "evidence": "Official news and Thai FDA record",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "VERIFIED_PARTIAL",
    "nextStep": "Obtain Thai registration certificate and Taiwan license",
    "evidenceLevel": "VERIFIED_EXTERNAL",
    "sourceIds": [
      "SRC-WINSTON",
      "SRC-THAI"
    ]
  },
  {
    "id": "W-PENDING-019",
    "name": "待盤點產品 019",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-020",
    "name": "待盤點產品 020",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-021",
    "name": "待盤點產品 021",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-022",
    "name": "待盤點產品 022",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-023",
    "name": "待盤點產品 023",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-024",
    "name": "待盤點產品 024",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-025",
    "name": "待盤點產品 025",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-026",
    "name": "待盤點產品 026",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-027",
    "name": "待盤點產品 027",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-028",
    "name": "待盤點產品 028",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-029",
    "name": "待盤點產品 029",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-030",
    "name": "待盤點產品 030",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-031",
    "name": "待盤點產品 031",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-032",
    "name": "待盤點產品 032",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-033",
    "name": "待盤點產品 033",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-034",
    "name": "待盤點產品 034",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-035",
    "name": "待盤點產品 035",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-036",
    "name": "待盤點產品 036",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-037",
    "name": "待盤點產品 037",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-038",
    "name": "待盤點產品 038",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-039",
    "name": "待盤點產品 039",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-040",
    "name": "待盤點產品 040",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-041",
    "name": "待盤點產品 041",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-042",
    "name": "待盤點產品 042",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-043",
    "name": "待盤點產品 043",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-044",
    "name": "待盤點產品 044",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-045",
    "name": "待盤點產品 045",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-046",
    "name": "待盤點產品 046",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-047",
    "name": "待盤點產品 047",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-048",
    "name": "待盤點產品 048",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-049",
    "name": "待盤點產品 049",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-050",
    "name": "待盤點產品 050",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-051",
    "name": "待盤點產品 051",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-052",
    "name": "待盤點產品 052",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-053",
    "name": "待盤點產品 053",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-054",
    "name": "待盤點產品 054",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-055",
    "name": "待盤點產品 055",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-056",
    "name": "待盤點產品 056",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-057",
    "name": "待盤點產品 057",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-058",
    "name": "待盤點產品 058",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-059",
    "name": "待盤點產品 059",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-060",
    "name": "待盤點產品 060",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-061",
    "name": "待盤點產品 061",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-062",
    "name": "待盤點產品 062",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-063",
    "name": "待盤點產品 063",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-064",
    "name": "待盤點產品 064",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-065",
    "name": "待盤點產品 065",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-066",
    "name": "待盤點產品 066",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-067",
    "name": "待盤點產品 067",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-068",
    "name": "待盤點產品 068",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-069",
    "name": "待盤點產品 069",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-070",
    "name": "待盤點產品 070",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-071",
    "name": "待盤點產品 071",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-072",
    "name": "待盤點產品 072",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-073",
    "name": "待盤點產品 073",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-074",
    "name": "待盤點產品 074",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-075",
    "name": "待盤點產品 075",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-076",
    "name": "待盤點產品 076",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-077",
    "name": "待盤點產品 077",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-078",
    "name": "待盤點產品 078",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-079",
    "name": "待盤點產品 079",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-080",
    "name": "待盤點產品 080",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-081",
    "name": "待盤點產品 081",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-082",
    "name": "待盤點產品 082",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-083",
    "name": "待盤點產品 083",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-084",
    "name": "待盤點產品 084",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-085",
    "name": "待盤點產品 085",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-086",
    "name": "待盤點產品 086",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-087",
    "name": "待盤點產品 087",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-088",
    "name": "待盤點產品 088",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-089",
    "name": "待盤點產品 089",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-090",
    "name": "待盤點產品 090",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-091",
    "name": "待盤點產品 091",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-092",
    "name": "待盤點產品 092",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-093",
    "name": "待盤點產品 093",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-094",
    "name": "待盤點產品 094",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-095",
    "name": "待盤點產品 095",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-096",
    "name": "待盤點產品 096",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-097",
    "name": "待盤點產品 097",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-098",
    "name": "待盤點產品 098",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-099",
    "name": "待盤點產品 099",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-100",
    "name": "待盤點產品 100",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-101",
    "name": "待盤點產品 101",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-102",
    "name": "待盤點產品 102",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-103",
    "name": "待盤點產品 103",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-104",
    "name": "待盤點產品 104",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-105",
    "name": "待盤點產品 105",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-106",
    "name": "待盤點產品 106",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-107",
    "name": "待盤點產品 107",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-108",
    "name": "待盤點產品 108",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-109",
    "name": "待盤點產品 109",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-110",
    "name": "待盤點產品 110",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-111",
    "name": "待盤點產品 111",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-112",
    "name": "待盤點產品 112",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-113",
    "name": "待盤點產品 113",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-114",
    "name": "待盤點產品 114",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-115",
    "name": "待盤點產品 115",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-116",
    "name": "待盤點產品 116",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-117",
    "name": "待盤點產品 117",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-118",
    "name": "待盤點產品 118",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-119",
    "name": "待盤點產品 119",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  },
  {
    "id": "W-PENDING-120",
    "name": "待盤點產品 120",
    "category": "UNKNOWN",
    "description": "UNKNOWN",
    "evidence": "NOT_FOUND｜官網逐頁資料尚未完成",
    "tfda": "UNKNOWN",
    "role": "UNKNOWN",
    "status": "NOT_RUN",
    "nextStep": "完成官網產品分頁抓取、去重與 TFDA 藥證對應",
    "evidenceLevel": "UNKNOWN",
    "sourceIds": []
  }
];

export const opportunities: Opportunity[] = [
  {
    "id": "LEAD-01",
    "priority": "A",
    "target": "Curative Biotechnology",
    "targetType": "US ophthalmic drug developer",
    "opportunity": "Metformin ophthalmic drops clinical batch, full product development, or second-source manufacturing",
    "evidence": "Official shareholder letter publicly seeks manufacturing and/or full product development sublicense; 2026 first-in-human target stated",
    "fit": "High but inference; Winston public sterile small-volume ophthalmic scope is a lead only",
    "firstAction": "Send non-confidential capability pack; ask current manufacturer, clinical stage, CMC split, and second-source policy",
    "gate": "Current GMP, aseptic area, APS/environmental monitoring, analytical/stability capability, latest supplier status",
    "risk": "2025 demand signal may be fulfilled; existing Sterling relationship requires verification",
    "status": "OPEN_RESEARCH",
    "sourceIds": [
      "SRC-CURATIVE"
    ]
  },
  {
    "id": "LEAD-02",
    "priority": "A-",
    "target": "Santen Pharmaceutical",
    "targetType": "Global ophthalmic company",
    "opportunity": "Regional registration, in-licensing, special dosage form or second-source discussion",
    "evidence": "Official BD and Partner with Us pages seek research collaborations, in-licensing and asset acquisitions",
    "fit": "Medium-high but no Winston-specific outsourcing request",
    "firstAction": "Submit non-confidential one-page proposal through official partner route",
    "gate": "Supplier qualification, regional team need, dosage/form and batch requirements, form confidentiality limits",
    "risk": "Submission creates no confidentiality or contract; Santen has global capabilities",
    "status": "OPEN_RESEARCH",
    "sourceIds": [
      "SRC-SANTEN"
    ]
  },
  {
    "id": "LEAD-03",
    "priority": "B",
    "target": "Formosa Pharmaceuticals and regional partners",
    "targetType": "Drug developer and commercialization partners",
    "opportunity": "Taiwan/ASEAN registration batch, backup source, packaging/stability or non-core support",
    "evidence": "Official partnering page and 2026-02-23 Arrotex announcement show multi-region ophthalmic commercialization",
    "fit": "Medium; existing IP and CMO arrangements may exclude new supplier",
    "firstAction": "Ask about in-house/CMO arrangement, substitution rules and Taiwan/ASEAN backup needs",
    "gate": "Manufacturing responsibility, licensing scope, dosage, packaging, batch and supplier qualification",
    "risk": "Existing authorization chain may make access difficult",
    "status": "OPEN_RESEARCH",
    "sourceIds": [
      "SRC-FORMOSA"
    ]
  },
  {
    "id": "LEAD-04",
    "priority": "B-",
    "target": "Samil Pharm",
    "targetType": "Korea/Vietnam CDMO competitor or partner",
    "opportunity": "Cross-border capacity complement, registration support or peak/backup manufacturing",
    "evidence": "Official CDMO/R&D positioning; Formosa describes ophthalmic CMO/CDMO expansion",
    "fit": "Medium-low; more likely competitor than buyer",
    "firstAction": "High-level non-confidential contact on complementary dosage forms",
    "gate": "Competition separation, quality responsibility, cross-border tech transfer and GMP recognition",
    "risk": "Samil may directly compete",
    "status": "MONITOR_AND_TEST",
    "sourceIds": [
      "SRC-SAMIL"
    ]
  },
  {
    "id": "LEAD-05",
    "priority": "C",
    "target": "Taiwan Shionogi",
    "targetType": "Historical customer/restart target",
    "opportunity": "Ophthalmic ointment extension, packaging change, backup or new dosage form",
    "evidence": "Winston official 2016 announcement of EYE RINDERON-A OINTMENT contract manufacturing",
    "fit": "Medium only if relationship/product remains active",
    "firstAction": "Verify license, supply status, contract confidentiality and current procurement window",
    "gate": "Current product and supplier status, procurement contact, new demand",
    "risk": "Historical cooperation may have ended",
    "status": "RESTART_CHECK",
    "sourceIds": [
      "SRC-SHIONOGI"
    ]
  },
  {
    "id": "LEAD-06",
    "priority": "B",
    "target": "Thailand ophthalmic distributors/importers",
    "targetType": "Commercialization partners",
    "opportunity": "GINPOL GEL Thailand follow-on commercialization, distribution or regional registration",
    "evidence": "Winston official announcement and Thai FDA record link for registration 2C 379/69",
    "fit": "Medium; registration does not prove launch, distributor or volume",
    "firstAction": "Obtain registration certificate/label and verify holder, manufacturer, agent and supply responsibility",
    "gate": "Thai FDA document, current status, agent, export and supply conditions",
    "risk": "Registration may not mean launch or purchase volume",
    "status": "OPEN_RESEARCH",
    "sourceIds": [
      "SRC-WINSTON",
      "SRC-THAI"
    ]
  },
  {
    "id": "LEAD-07",
    "priority": "B",
    "target": "Small and mid-sized drug companies",
    "targetType": "Potential CMO/CDMO buyers",
    "opportunity": "Ophthalmic/topical small-batch technical transfer, analytical, stability and filing support",
    "evidence": "TFDA dosage scope, external topical equivalence guidance, Winston ODM disclosure",
    "fit": "Medium but internal capacity unverified",
    "firstAction": "Create dosage/regulatory/analytical/stability capability matrix and interview target companies",
    "gate": "Equipment, batch size, methods, stability, quality KPIs, schedule",
    "risk": "No public budget, volume or timing",
    "status": "MARKET_DISCOVERY",
    "sourceIds": [
      "SRC-TFDA",
      "SRC-WINSTON"
    ]
  }
];

export const strategyItems: StrategyItem[] = [
  {
    "type": "成長機會",
    "title": "眼用無菌與特殊劑型 CDMO",
    "detail": "以眼用無菌、小容量與特殊眼用劑型為核心，延伸至臨床批、第二來源、區域註冊批與技術移轉。",
    "evidence": "OFFICIAL_FACT + ANALYSIS",
    "condition": "先取得 GMP、無菌區、APS、環境監測、分析與安定性能力包。"
  },
  {
    "type": "成長機會",
    "title": "東南亞註冊與供應鏈支援",
    "detail": "GINPOL GEL 泰國註冊與公司年報的東協布局，可轉成區域註冊批、包材／安定性或備援供應討論。",
    "evidence": "OFFICIAL_FACT + INFERENCE",
    "condition": "核對泰國註冊證、持證人、製造商、代理商與上市狀態。"
  },
  {
    "type": "競爭壓力",
    "title": "既有 CMO／CDMO 與自製安排",
    "detail": "Curative、Santen、Formosa 等對象可能已有製造商或授權安排，公開需求訊號不等於可取得訂單。",
    "evidence": "ANALYSIS",
    "condition": "逐案詢問現行製造商、CMC 分工、替代來源政策與採購窗口。"
  },
  {
    "type": "營運風險",
    "title": "產品與藥證主檔尚未完成",
    "detail": "官網入口與分頁顯示數量不一致，120 項逐項去重與 TFDA 角色尚未完成。",
    "evidence": "OFFICIAL_FACT + PARTIAL",
    "condition": "完成 20 頁抓取、唯一 Product ID、藥證與持證／製造角色對應。"
  },
  {
    "type": "營運風險",
    "title": "內部產能與品質證據未知",
    "detail": "設備數量、產能、交期、OEE、APS、環境監測與品質 KPI 尚未取得。",
    "evidence": "UNKNOWN",
    "condition": "由公司內部提供設備／廠務清冊、驗證、批放行、偏差／OOS／CAPA 與 KPI。"
  }
];

export const engineeringItems: EngineeringItem[] = [
  {
    "area": "製造",
    "status": "PARTIAL",
    "finding": "公開 TFDA 核定範圍涵蓋無菌眼／耳／鼻小容量液體、無菌半固體及多項非無菌劑型。",
    "metric": "實際產能、批量、換線時間、交期：UNKNOWN",
    "next": "建立劑型 × 產線 × 批量 × 交期能力矩陣。"
  },
  {
    "area": "廠務",
    "status": "UNKNOWN",
    "finding": "無菌區、HVAC、純水、壓縮氣體、環境監測與 CCS 細節未公開。",
    "metric": "環境監測趨勢、壓差、能源與公用系統容量：NOT_FOUND",
    "next": "取得廠務清冊、驗證狀態與近期趨勢資料。"
  },
  {
    "area": "自動化",
    "status": "UNKNOWN",
    "finding": "尚未取得設備控制、批記錄、序列化、資料完整性或電子化放行資訊。",
    "metric": "自動化覆蓋率、停機時間、人工工時：NOT_RUN",
    "next": "盤點 PLC／SCADA／MES／電子批記錄與資料完整性控制。"
  },
  {
    "area": "可靠度",
    "status": "UNKNOWN",
    "finding": "尚未取得關鍵設備故障、預防保養、備品與校正資料。",
    "metric": "MTBF、MTTR、計畫保養達成率：UNKNOWN",
    "next": "建立關鍵設備分級與可靠度 KPI 基線。"
  },
  {
    "area": "成本",
    "status": "UNKNOWN",
    "finding": "未取得單批成本、換線損失、能源、人力、報廢與品質成本。",
    "metric": "COGS、OEE loss、COPQ：UNKNOWN",
    "next": "用標準批次建立成本樹與報價底線，不先對外承諾價格。"
  }
];

export const sourceItems: SourceItem[] = [
  {
    "id": "SRC-WINSTON",
    "label": "溫士頓官方首頁與產品入口",
    "kind": "官方公司",
    "level": "OFFICIAL_FACT",
    "date": "2026-12-10",
    "url": "https://www.winston.com.tw/?action=products"
  },
  {
    "id": "SRC-TFDA",
    "label": "TFDA 國內藥廠資料",
    "kind": "政府資料",
    "level": "OFFICIAL_FACT",
    "date": "2026-12-10",
    "url": "https://www.fda.gov.tw/TC/siteListContent.aspx?sid=2067%26id=3686"
  },
  {
    "id": "SRC-ANNUAL",
    "label": "溫士頓 2026 年年報",
    "kind": "公司年報",
    "level": "OFFICIAL_FACT",
    "date": "2026-12-10",
    "url": "https://www.winston.com.tw/filedown.php?file=upload%2F2026%2F08%2F20260803083729025GVVCEUQAZX.pdf%26site=dXBsb2FkLzIwMjYvMDgvMjAyNjA4MDMwODM3MjkwMjVHVlZDRVVRQVpYLnBkZg=="
  },
  {
    "id": "SRC-PATENT",
    "label": "WO2024159768A1 滴眼油組合物",
    "kind": "專利",
    "level": "VERIFIED_EXTERNAL",
    "date": "2026-12-10",
    "url": "https://patents.google.com/patent/WO2024159768A1/en"
  },
  {
    "id": "SRC-CURATIVE",
    "label": "Curative Biotechnology 股東信",
    "kind": "公開需求訊號",
    "level": "VERIFIED_EXTERNAL",
    "date": "2026-12-10",
    "url": "https://curativebiotech.com/curative-biotechnology-inc-announces-letter-to-shareholders"
  },
  {
    "id": "SRC-SANTEN",
    "label": "Santen Partner with Us",
    "kind": "合作入口",
    "level": "VERIFIED_EXTERNAL",
    "date": "2026-12-10",
    "url": "https://www.santen.com/content/santen/us/en/business/partner-with-us.html"
  },
  {
    "id": "SRC-FORMOSA",
    "label": "Formosa Pharmaceuticals 合作公告",
    "kind": "合作與商業化",
    "level": "VERIFIED_EXTERNAL",
    "date": "2026-12-10",
    "url": "https://www.formosapharma.com/formosa-pharmaceuticals-announces-licensing-agreement-with-arrotex-for-commercialization-of-clobetasol-propionate-ophthalmic-suspension-for-the-treatment-of-inflammation-and-pain-following-ocular-sur/"
  },
  {
    "id": "SRC-SAMIL",
    "label": "Samil Pharm 官方網站",
    "kind": "CDMO／競合",
    "level": "VERIFIED_EXTERNAL",
    "date": "2026-12-10",
    "url": "https://www.samil-pharm.com/main/EN"
  },
  {
    "id": "SRC-SHIONOGI",
    "label": "溫士頓歷史委託製造公告",
    "kind": "歷史合作",
    "level": "OFFICIAL_FACT",
    "date": "2026-12-10",
    "url": "https://www.winston.com.tw/?action=news_detail%26id=7444250522"
  },
  {
    "id": "SRC-THAI",
    "label": "泰國 FDA GINPOL GEL",
    "kind": "海外註冊",
    "level": "PARTIAL",
    "date": "2026-12-10",
    "url": "https://pertento.fda.moph.go.th/FDA_INFORMATION_DRUG/Home/Public_Information_Drug?Newcode=U1DR2C1022690037911C"
  }
];

export const missingItems: MissingItem[] = [
  {
    "code": "PARTIAL",
    "title": "產品逐項清冊與 TFDA 對應",
    "owner": "研究／法規",
    "impact": "影響 120 項產品完成度與對外能力包",
    "condition": "完成 20 頁產品抓取、去重、藥證與角色核對。"
  },
  {
    "code": "NOT_FOUND",
    "title": "GINPOL GEL 泰國註冊細節",
    "owner": "法規／海外商務",
    "impact": "影響東南亞商務路線與供應責任判斷",
    "condition": "取得註冊證、持證人、製造商、代理商與上市狀態。"
  },
  {
    "code": "BLOCKED",
    "title": "內部設備、產能與品質 KPI",
    "owner": "公司內部製造／設備／QA",
    "impact": "外部研究工作區沒有權限取得內部證明文件，影響接單資格、報價與交期可信度。",
    "condition": "由公司內部資料負責方提供可對外使用的設備／廠務清冊、產能、OEE、APS、環境監測與批放行資料。"
  },
  {
    "code": "NOT_RUN",
    "title": "自動化與資料完整性盤點",
    "owner": "製造／設備／IT",
    "impact": "尚未執行 PLC／SCADA／MES／電子批記錄與資料完整性盤點。",
    "condition": "安排現場或文件盤點並留下版本、責任方與驗收紀錄。"
  },
  {
    "code": "UNKNOWN",
    "title": "候選客戶現行需求與訂單狀態",
    "owner": "商務／業務",
    "impact": "影響線索排序與接觸時機。",
    "condition": "取得現行製造商、第二來源政策、回覆或正式 RFQ。"
  }
];

export const researchMeta = {
  date: "2026-12-10",
  status: "完成但有疑慮（PARTIAL）",
  productTarget: 120,
  productSourceRows: 18,
  orderStatus: "OPEN_RESEARCH｜線索，不是成交訂單",
  governance: "候選儀表台；治理正本已唯讀核對，未宣稱正式採用或 Runtime 生效",
};
