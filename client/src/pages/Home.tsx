import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Boxes,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Factory,
  FileSearch,
  FlaskConical,
  Gauge,
  Menu,
  Search,
  ShieldAlert,
  Target,
  X,
} from "lucide-react";
import {
  engineeringItems,
  missingItems,
  opportunities,
  products,
  researchMeta,
  sourceItems,
  strategyItems,
} from "@/data";

type View = "overview" | "products" | "strategy" | "orders" | "engineering" | "sources";

const navItems: { id: View; label: string; icon: typeof BarChart3; note?: string }[] = [
  { id: "overview", label: "研究總覽", icon: BarChart3 },
  { id: "products", label: "產品主檔", icon: Boxes, note: "120" },
  { id: "strategy", label: "公司策略", icon: Target },
  { id: "orders", label: "訂單機會", icon: ArrowUpRight, note: "7" },
  { id: "engineering", label: "製造與設備", icon: Factory },
  { id: "sources", label: "來源與缺口", icon: FileSearch },
];

function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "green" | "amber" | "red" | "blue" }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function toneFor(value: string) {
  if (value.includes("UNKNOWN") || value.includes("NOT_")) return "red" as const;
  if (value.includes("PARTIAL") || value.includes("SEED") || value.includes("OPEN")) return "amber" as const;
  if (value.includes("OFFICIAL") || value.includes("VERIFIED")) return "green" as const;
  return "blue" as const;
}

const sourceById = new Map(sourceItems.map((source) => [source.id, source]));

function SourceLinks({ ids }: { ids: string[] }) {
  if (ids.length === 0) return <span className="muted-value">NOT_FOUND</span>;
  return <div className="source-links">{ids.map((id) => {
    const source = sourceById.get(id);
    return source ? <a href={source.url} target="_blank" rel="noreferrer" key={id}>{id}</a> : <span className="muted-value" key={id}>{id}</span>;
  })}</div>;
}

function ProgressBar({ value, color = "blue" }: { value: number; color?: "blue" | "amber" | "green" | "red" }) {
  return <div className="progress-track"><span className={`progress-fill progress-${color}`} style={{ width: `${value}%` }} /></div>;
}

function KpiCard({ label, value, helper, icon: Icon, accent = "blue" }: { label: string; value: string; helper: string; icon: typeof Activity; accent?: "blue" | "amber" | "green" | "red" }) {
  return (
    <article className="kpi-card">
      <div className={`kpi-icon kpi-${accent}`}><Icon size={19} strokeWidth={2.2} /></div>
      <div className="kpi-copy"><span>{label}</span><strong>{value}</strong><small>{helper}</small></div>
    </article>
  );
}

function SectionHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><p className="section-description">{description}</p></div>{action}</div>;
}

function ProductTable({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("全部狀態");
  const [category, setCategory] = useState("全部分類");
  const [tfdaStatus, setTfdaStatus] = useState("全部 TFDA");
  const [evidenceLevel, setEvidenceLevel] = useState("全部證據");
  const categories = Array.from(new Set(products.map((product) => product.category))).sort();
  const statuses = Array.from(new Set(products.map((product) => product.status))).sort();
  const evidenceLevels = Array.from(new Set(products.map((product) => product.evidenceLevel))).sort();
  const filtered = useMemo(() => products.filter((product) => {
    const matchesQuery = `${product.id} ${product.name} ${product.description}`.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = status === "全部狀態" || product.status === status;
    const matchesCategory = category === "全部分類" || product.category === category;
    const matchesTfda = tfdaStatus === "全部 TFDA" || (tfdaStatus === "已對應" ? product.tfda !== "UNKNOWN" : product.tfda === "UNKNOWN");
    const matchesEvidence = evidenceLevel === "全部證據" || product.evidenceLevel === evidenceLevel;
    return matchesQuery && matchesStatus && matchesCategory && matchesTfda && matchesEvidence;
  }), [query, status, category, tfdaStatus, evidenceLevel]);
  const rows = compact ? filtered.slice(0, 7) : filtered;
  return <div className="table-shell">
    <div className="table-tools">
      <label className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜尋 Product ID、產品名稱或描述" /></label>
      {!compact && <><select value={status} onChange={(event) => setStatus(event.target.value)}><option>全部狀態</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select><select value={category} onChange={(event) => setCategory(event.target.value)}><option>全部分類</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><select value={tfdaStatus} onChange={(event) => setTfdaStatus(event.target.value)}><option>全部 TFDA</option><option>已對應</option><option>UNKNOWN</option></select><select value={evidenceLevel} onChange={(event) => setEvidenceLevel(event.target.value)}><option>全部證據</option>{evidenceLevels.map((item) => <option key={item}>{item}</option>)}</select></>}
      <span className="result-count">{filtered.length} / 120 項</span>
    </div>
    <div className="table-scroll"><table><thead><tr><th>產品</th><th>分類</th><th>研究狀態</th><th>證據層級</th><th>TFDA 對應</th><th>來源</th><th>下一步</th></tr></thead><tbody>{rows.map((product) => <tr key={product.id}><td><div className="product-cell"><span className="product-mark">{product.id.split("-").at(-1)}</span><div><strong>{product.name}</strong><small>{product.id}</small></div></div></td><td>{product.category}</td><td><Badge tone={toneFor(product.status)}>{product.status}</Badge></td><td><Badge tone={toneFor(product.evidenceLevel)}>{product.evidenceLevel}</Badge></td><td>{product.tfda === "UNKNOWN" ? <span className="muted-value">UNKNOWN</span> : product.tfda}</td><td><SourceLinks ids={product.sourceIds} /></td><td className="next-cell">{product.nextStep}</td></tr>)}</tbody></table></div>
    {!compact && <div className="table-footer"><span>顯示目前資料集中的 {rows.length} 筆。待盤點項目明確標示為 UNKNOWN／NOT_RUN。</span><span>來源：PRODUCT_MASTER.csv｜讀取日 {researchMeta.date}</span></div>}
  </div>;
}

function Overview({ onNavigate }: { onNavigate: (view: View) => void }) {
  const sampleProgress = Math.round((researchMeta.productSourceRows / researchMeta.productTarget) * 100);
  return <div className="view-stack">
    <SectionHeading eyebrow="RESEARCH CONTROL ROOM" title="研究總覽" description="把產品、策略、工程與商務線索放在同一個可追溯工作面，讓下一個可驗證動作清楚可見。" action={<Badge tone="amber">{researchMeta.status}</Badge>} />
    <div className="hero-panel"><div><p className="hero-kicker">WINSTON MEDICAL · 研究基準日 {researchMeta.date}</p><h2>從公開證據，走到可驗證的接單條件。</h2><p>第一輪研究已建立六條證據線。現在最重要的不是再增加摘要，而是把 120 項產品、內部能力與客戶需求逐項補齊。</p><button className="button button-light" onClick={() => onNavigate("products")}>查看產品主檔 <ChevronRight size={16} /></button></div><div className="hero-orbit"><div className="orbit-center"><strong>{sampleProgress}%</strong><span>產品資料<br />已讀入</span></div><div className="orbit-dot dot-a" /><div className="orbit-dot dot-b" /><div className="orbit-dot dot-c" /></div></div>
    <div className="kpi-grid"><KpiCard label="產品盤點目標" value="120 項" helper="逐項 Product ID 已建模" icon={Boxes} accent="blue" /><KpiCard label="已讀入樣本" value="18 項" helper="第一輪資料，仍需補證" icon={CheckCircle2} accent="green" /><KpiCard label="公開機會線索" value="7 筆" helper="OPEN_RESEARCH，不是訂單" icon={Target} accent="amber" /><KpiCard label="研究缺口" value="4 類" helper="產品、能力、註冊、需求" icon={AlertTriangle} accent="red" /></div>
    <div className="content-grid two-one"><section className="panel"><SectionHeading eyebrow="READINESS" title="研究完成度" description="完成度以可追溯資料計算，不用推測填補未知欄位。" /><div className="readiness-list"><div><div className="metric-line"><span>產品逐項盤點</span><strong>18 / 120</strong></div><ProgressBar value={15} color="blue" /><small>15% 已有初始資料；其餘 102 項為待盤點項目。</small></div><div><div className="metric-line"><span>訂單機會驗證</span><strong>0 / 7</strong></div><ProgressBar value={0} color="amber" /><small>目前 7 筆均為公開線索，未有成交或正式 RFQ 證據。</small></div><div><div className="metric-line"><span>內部工程能力</span><strong>待取得</strong></div><ProgressBar value={8} color="red" /><small>公開核定範圍已讀取，設備、產能與 KPI 尚未取得。</small></div></div></section><section className="panel alert-panel"><div className="panel-title-row"><div><p className="eyebrow">NEXT GATE</p><h3>下一個最小執行單位</h3></div><CircleAlert size={20} className="alert-icon" /></div><p>完成官網 20 頁產品分頁抓取與唯一 Product ID 對應，再向公司索取七道能力驗證文件。</p><div className="gate-list"><div><span>01</span><strong>產品與藥證主檔</strong></div><div><span>02</span><strong>GMP／設備能力包</strong></div><div><span>03</span><strong>客戶現行需求</strong></div></div><button className="text-button" onClick={() => onNavigate("sources")}>檢視研究缺口 <ArrowUpRight size={15} /></button></section></div>
    <section className="panel"><SectionHeading eyebrow="PRODUCT REGISTER" title="產品主檔快照" description="保留原始研究狀態，讓樣本與待盤點項目一眼分開。" action={<button className="text-button" onClick={() => onNavigate("products")}>開啟完整主檔 <ArrowUpRight size={15} /></button>} /><ProductTable compact /></section>
    <div className="content-grid two-one"><section className="panel"><SectionHeading eyebrow="COMMERCIAL SIGNALS" title="優先商務線索" description="排序代表研究優先級，不代表客戶已提出採購。" action={<button className="text-button" onClick={() => onNavigate("orders")}>全部線索 <ArrowUpRight size={15} /></button>} /><div className="opportunity-list">{opportunities.slice(0, 3).map((item) => <div className="opportunity-row" key={item.id}><div className="priority-dot">{item.priority}</div><div><strong>{item.target}</strong><p>{item.opportunity}</p></div><Badge tone="amber">{item.status}</Badge></div>)}</div></section><section className="panel"><SectionHeading eyebrow="EVIDENCE MIX" title="證據層級" description="每一層都保留自己的用途與限制。" /><div className="evidence-stack"><div><span className="legend-dot official" /><span>官方／政府事實</span><strong>已讀取</strong></div><div><span className="legend-dot verified" /><span>外部驗證來源</span><strong>已讀取</strong></div><div><span className="legend-dot analysis" /><span>分析／推論</span><strong>需驗證</strong></div><div><span className="legend-dot unknown" /><span>未知／未執行</span><strong>不可補造</strong></div></div></section></div>
  </div>;
}

function ProductsView() { return <div className="view-stack"><SectionHeading eyebrow="PRODUCT REGISTER / 120 ITEMS" title="產品逐項主檔" description="每一項都有唯一 ID。資料不足時顯示狀態，不用空白或推測補齊。" action={<div className="view-meta"><Badge tone="blue">18 已讀入</Badge><Badge tone="red">102 待盤點</Badge></div>} /><div className="panel"><ProductTable /></div></div>; }

function StrategyView() { return <div className="view-stack"><SectionHeading eyebrow="STRATEGY LENS" title="公司策略分析" description="把成長機會與競爭壓力放在同一張圖，不只呈現正向敘事。" /><div className="strategy-grid">{strategyItems.map((item) => <article className={`strategy-card ${item.type === "成長機會" ? "strategy-growth" : item.type === "競爭壓力" ? "strategy-pressure" : "strategy-risk"}`} key={item.title}><div className="card-topline"><Badge tone={item.type === "成長機會" ? "green" : item.type === "競爭壓力" ? "amber" : "red"}>{item.type}</Badge><span>{item.evidence}</span></div><h3>{item.title}</h3><p>{item.detail}</p><div className="condition"><span>驗證條件</span><strong>{item.condition}</strong></div></article>)}</div><div className="panel dark-panel"><div className="panel-title-row"><div><p className="eyebrow">DECISION FRAME</p><h3>策略判斷基線</h3></div><ShieldAlert size={20} /></div><p>優先路徑是把眼用無菌與特殊劑型的公開能力，轉成能被客戶審查的非機密能力包。每一筆線索要先完成現行製造商、CMC 分工、替代來源政策與資格文件核對，才進入技術評估或 RFQ。</p></div></div>; }

function OrdersView() { return <div className="view-stack"><SectionHeading eyebrow="COMMERCIAL PIPELINE / 7 LEADS" title="新訂單機會" description="公開需求訊號與接單證據分開顯示。狀態 OPEN_RESEARCH 不等於已成交。" action={<Badge tone="amber">{researchMeta.orderStatus}</Badge>} /><div className="opportunity-cards">{opportunities.map((item) => <article className="opportunity-card" key={item.id}><div className="opportunity-header"><div><span className="opportunity-id">{item.id} · Priority {item.priority}</span><h3>{item.target}</h3><span className="opportunity-type">{item.targetType}</span></div><Badge tone={item.priority.startsWith("A") ? "green" : "amber"}>{item.status}</Badge></div><p className="opportunity-main">{item.opportunity}</p><div className="opportunity-details"><div><span>公開證據</span><p>{item.evidence}</p></div><div><span>適配判斷</span><p>{item.fit}</p></div><div><span>首次行動</span><p>{item.firstAction}</p></div><div><span>驗證閘門</span><p>{item.gate}</p></div></div><div className="source-chip-row"><span>逐筆來源</span><SourceLinks ids={item.sourceIds} /></div><div className="risk-line"><AlertTriangle size={15} /><span>風險：{item.risk}</span></div></article>)}</div></div>; }

function EngineeringView() { return <div className="view-stack"><SectionHeading eyebrow="ENGINEERING READINESS" title="製造與設備工程" description="研究不只看藥品，也追蹤製造、廠務、自動化、可靠度與成本。" action={<Badge tone="red">內部 KPI 尚未取得</Badge>} /><div className="engineering-grid">{engineeringItems.map((item) => <article className="engineering-card" key={item.area}><div className="engineering-icon"><Factory size={19} /></div><div className="engineering-heading"><h3>{item.area}</h3><Badge tone={toneFor(item.status)}>{item.status}</Badge></div><p>{item.finding}</p><div className="engineering-metric"><span>關鍵指標</span><strong>{item.metric}</strong></div><div className="engineering-next"><span>下一步</span><p>{item.next}</p></div></article>)}</div><div className="panel engineering-note"><div className="panel-title-row"><div><p className="eyebrow">ORDER READINESS</p><h3>報價前必須補齊的工程證據</h3></div><Gauge size={20} /></div><div className="check-grid"><span><CheckCircle2 size={15} />設備與廠務清冊</span><span><CheckCircle2 size={15} />批量／換線／交期</span><span><CheckCircle2 size={15} />APS／環境監測</span><span><CheckCircle2 size={15} />偏差／OOS／CAPA</span><span><CheckCircle2 size={15} />放行與安定性</span><span><CheckCircle2 size={15} />成本與品質 KPI</span></div></div></div>; }

function SourcesView() { return <div className="view-stack"><SectionHeading eyebrow="TRACEABILITY" title="來源與研究缺口" description="主張旁邊保留來源、日期、證據層級與解除條件，方便下一輪更新。" /><div className="content-grid two-one"><section className="panel"><div className="panel-title-row"><div><p className="eyebrow">SOURCE REGISTER</p><h3>第一輪來源</h3></div><BookOpen size={20} /></div><div className="source-list">{sourceItems.map((source) => <a href={source.url} target="_blank" rel="noreferrer" className="source-row" key={source.label}><div><strong>{source.label}</strong><span>{source.kind} · {source.date}</span></div><Badge tone={toneFor(source.level)}>{source.level}</Badge><ArrowUpRight size={15} /></a>)}</div></section><section className="panel"><div className="panel-title-row"><div><p className="eyebrow">RESEARCH GAPS</p><h3>需要補證的項目</h3></div><AlertTriangle size={20} className="alert-icon" /></div><div className="gap-list">{missingItems.map((item) => <div className="gap-card" key={item.title}><div className="gap-top"><Badge tone={toneFor(item.code)}>{item.code}</Badge><strong>{item.title}</strong></div><p>{item.impact}</p><small>負責方：{item.owner}</small><div className="gap-condition">解除條件：{item.condition}</div></div>)}</div></section></div><div className="panel provenance-note"><FileSearch size={19} /><p><strong>資料來源聲明</strong>　本版資料來自研究專案的 PRODUCT_MASTER.csv、ORDER_OPPORTUNITIES.csv、D01 報告、SOURCE_REGISTER.md 與 DAILY_PROGRESS.md。資料日為 {researchMeta.date}；第一輪研究狀態為 {researchMeta.status}。</p></div></div>; }

export default function Home() {
  const [view, setView] = useState<View>("overview");
  const [mobileNav, setMobileNav] = useState(false);
  const content = view === "overview" ? <Overview onNavigate={setView} /> : view === "products" ? <ProductsView /> : view === "strategy" ? <StrategyView /> : view === "orders" ? <OrdersView /> : view === "engineering" ? <EngineeringView /> : <SourcesView />;
  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}><div className="brand"><div className="brand-mark"><FlaskConical size={21} /></div><div><strong>WINSTON</strong><span>RESEARCH OS</span></div><button className="mobile-close" onClick={() => setMobileNav(false)}><X size={18} /></button></div><div className="sidebar-context"><span>研究控制室</span><strong>2026 · D01 基準研究</strong><small>資料狀態：{researchMeta.status}</small></div><nav>{navItems.map((item) => { const Icon = item.icon; return <button className={`nav-item ${view === item.id ? "nav-active" : ""}`} key={item.id} onClick={() => { setView(item.id); setMobileNav(false); }}><Icon size={18} /><span>{item.label}</span>{item.note && <em>{item.note}</em>}</button>; })}</nav><div className="sidebar-footer"><div className="source-status"><span className="status-pulse" /> <span>證據索引已接入</span></div><small>第一輪資料 · {researchMeta.date}</small></div></aside>
    {mobileNav && <button className="mobile-overlay" onClick={() => setMobileNav(false)} aria-label="關閉導覽" />}
    <main className="main-area"><header className="topbar"><button className="mobile-menu" onClick={() => setMobileNav(true)}><Menu size={20} /></button><div className="breadcrumb"><span>WINSTON MEDICAL</span><ChevronRight size={14} /><strong>{navItems.find((item) => item.id === view)?.label}</strong></div><div className="topbar-right"><span className="topbar-dot" />資料已同步至研究基準日 <strong>{researchMeta.date}</strong></div></header><div className="page-content"><section className="panel alert-panel" aria-label="公開資料限制"><div className="panel-title-row"><div><p className="eyebrow">PUBLIC DATA NOTICE</p><h3>FIXTURE／研究展示資料</h3></div><AlertTriangle size={20} className="alert-icon" /></div><p>本網站用於研究流程與儀表板展示，不是即時平台評論、正式客戶 RFQ 或成交訂單系統。<strong> UNKNOWN、NOT_RUN、OPEN_RESEARCH</strong> 等狀態必須保留，不代表已完成或已成交。</p></section>{content}</div></main>
  </div>;
}
