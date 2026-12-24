import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import terraces from './assets/kerala-terraces.webp'

const paths = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  layers: 'm12 3 9 5-9 5-9-5 9-5Z M3 12l9 5 9-5 M3 16l9 5 9-5',
  market: 'M3 9l2-5h14l2 5 M3 9v2a2 2 0 0 0 4 0 2 2 0 0 0 5 0 2 2 0 0 0 5 0 2 2 0 0 0 4 0V9H3z M5 13v7h14v-7 M10 20v-5h4v5',
  bag: 'M8 3h8l-1 5 4 5 1 6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2l1-6 4-5-1-5Z M9 8h6 M12 17v-4 M10 14l2 2 2-2',
  calc: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z M8 7h8v3H8z M8 14h1 M15 14h1 M8 17h1 M15 17h1',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  down: 'm6 9 6 6 6-6', right: 'M4 12h15m-6-6 6 6-6 6', external: 'M13 5h6v6 M19 5l-9 9 M19 13v6H5V5h6',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M7 3v4 M17 3v4 M3 10h18',
  trend: 'm3 17 6-6 4 4 7-8 M14 7h6v6',
  sprout: 'M12 21v-9 M12 15C5 15 3 10 3 7c6 0 9 3 9 8Z M12 12c0-5 3-8 9-9 0 5-3 9-9 9Z',
  leaf: 'M20 4c1 6-1 14-8 15a6 6 0 0 1-7-6C5 7 11 5 20 4Z M4 21l10-10',
  drop: 'M12 3c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12Z M8 15a4 4 0 0 0 2 3',
  menu: 'M4 6h16M4 12h16M4 18h16', close: 'm6 6 12 12M18 6 6 18',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M12 11v5 M12 8h.01',
} as const
type IconName = keyof typeof paths
function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

const profiles = [
  ['Alappuzha', 'Coastal alluvium', '4.8–6.5', 'Sandy clay', 'Variable'],
  ['Ernakulam', 'Laterite & alluvium', '5.0–6.5', 'Sandy loam', 'Moderate'],
  ['Idukki', 'Forest loam', '5.0–6.2', 'Loam', 'High'],
  ['Kannur', 'Lateritic soil', '5.0–6.3', 'Gravelly loam', 'Moderate'],
  ['Kasaragod', 'Lateritic soil', '5.0–6.2', 'Gravelly loam', 'Moderate'],
  ['Kollam', 'Laterite & alluvium', '5.0–6.5', 'Sandy loam', 'Moderate'],
  ['Kottayam', 'Lateritic soil', '5.0–6.4', 'Clay loam', 'Moderate'],
  ['Kozhikode', 'Laterite & alluvium', '5.0–6.5', 'Sandy loam', 'Moderate'],
  ['Malappuram', 'Lateritic soil', '5.0–6.3', 'Gravelly loam', 'Moderate'],
  ['Palakkad', 'Lateritic soil', '5.5–6.5', 'Sandy loam', 'Moderate'],
  ['Pathanamthitta', 'Laterite & forest loam', '5.0–6.4', 'Clay loam', 'High'],
  ['Thiruvananthapuram', 'Red loam & laterite', '5.0–6.5', 'Sandy loam', 'Moderate'],
  ['Thrissur', 'Laterite & alluvium', '5.0–6.5', 'Clay loam', 'Variable'],
  ['Wayanad', 'Forest loam', '5.0–6.3', 'Clay loam', 'High'],
] as const

const produce = [
  { name: 'Tomato', type: 'Vegetables', price: 38, change: 4, tint: '#fbeee7', fill: '#e5674b', shape: 'tomato' },
  { name: 'Banana (Nendran)', type: 'Fruits', price: 52, change: 3, tint: '#fbf3db', fill: '#eab643', shape: 'banana' },
  { name: 'Brinjal', type: 'Vegetables', price: 34, change: -2, tint: '#f2eaf6', fill: '#90559c', shape: 'brinjal' },
  { name: 'Pineapple', type: 'Fruits', price: 45, change: 5, tint: '#faf3d9', fill: '#dfa940', shape: 'pineapple' },
  { name: 'Okra', type: 'Vegetables', price: 42, change: -1, tint: '#ebf3e6', fill: '#78a45f', shape: 'okra' },
  { name: 'Papaya', type: 'Fruits', price: 31, change: 2, tint: '#fbeee7', fill: '#ec9252', shape: 'papaya' },
] as const

const fertilizers = [
  { name: 'Urea', type: 'Nitrogen · 45 kg bag', price: 267, change: 0 },
  { name: 'DAP', type: 'Phosphorus & nitrogen · 50 kg bag', price: 1350, change: 0 },
  { name: 'Muriate of Potash', type: 'Potassium · 50 kg bag', price: 1650, change: 25 },
  { name: 'NPK 10:26:26', type: 'Compound fertilizer · 50 kg bag', price: 1470, change: -15 },
  { name: 'Neem cake', type: 'Organic amendment · 50 kg bag', price: 1150, change: 30 },
]

const growing = [
  { name: 'Banana (Nendran)', yield: 3500, cost: 92000, crop: 1 },
  { name: 'Tomato', yield: 3100, cost: 65000, crop: 0 },
  { name: 'Brinjal', yield: 2800, cost: 50000, crop: 2 },
  { name: 'Pineapple', yield: 3100, cost: 79000, crop: 3 },
  { name: 'Okra', yield: 2350, cost: 51000, crop: 4 },
  { name: 'Papaya', yield: 3600, cost: 68000, crop: 5 },
]

const navigation = [
  ['Overview', 'grid'], ['Soil Explorer', 'layers'], ['Market Prices', 'market'], ['Fertilizer Prices', 'bag'], ['Crop Calculator', 'calc'],
] as const
type View = typeof navigation[number][0]
const format = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n)
const money = (n: number) => `${n < 0 ? '−' : ''}₹${format(Math.abs(n))}`
const panel = 'min-w-0 rounded-[20px] border border-[#e5e8de] bg-white shadow-[0_2px_5px_#24382604]'
const muted = 'text-[#54645a]'
const greenButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#286647] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#174b33]'
const field = 'min-h-11 w-full rounded-xl border border-[#d8e2d7] bg-[#fafbf8] px-3 text-sm text-[#192e22]'

function Brand() {
  return <div className="flex items-center gap-3"><div className="grid size-11 shrink-0 place-items-center rounded-[13px] bg-[#205b3e] text-[#e6f2c7]"><Icon name="sprout" size={24} /></div><div><div className="font-display text-[23px] leading-none font-bold tracking-[-.075em] text-[#18382a]">Mannu Kerala</div><div className="mt-1.5 text-[12px] font-bold tracking-[.14em] text-[#526756] uppercase">Farm intelligence</div></div></div>
}

function Commodity({ item }: { item: typeof produce[number] }) {
  return <span className="grid size-10 shrink-0 place-items-center rounded-xl" style={{ background: item.tint }}><svg aria-hidden="true" viewBox="0 0 32 32" width="28" height="28">
    {item.shape === 'tomato' && <><path fill={item.fill} d="M16 10c-6-3-11 1-11 7 0 7 5 10 11 10s11-3 11-10c0-6-5-10-11-7Z"/><path fill="#527746" d="m15 11-5-3 5 1 2-4 1 4h5l-5 3 1 3-4-2-4 2Z"/><path d="M9 17c0-2 1-3 3-4" fill="none" stroke="#f9ad8e" strokeWidth="2" strokeLinecap="round"/></>}
    {item.shape === 'banana' && <><path fill={item.fill} d="M24 5c2 0 3 2 2 4-2 13-9 19-20 16-2-1-2-3 0-3 8 0 14-6 16-14Z"/><path fill="#ffdc69" d="M22 8 23 6l1 3C22 21 13 25 6 24l1-2c8-1 12-5 15-14Z"/><path d="m23 7 2-3m-19 19-2 1" stroke="#78673d" strokeWidth="2" strokeLinecap="round"/></>}
    {item.shape === 'brinjal' && <><path fill={item.fill} d="M23 10c-4-3-8-1-10 3-2 3-7 4-8 8-2 7 8 8 14 3 5-4 9-10 4-14Z"/><path d="M9 21c2-3 5-3 7-6" stroke="#bd8ac3" strokeWidth="2" fill="none" strokeLinecap="round"/><path fill="#557947" d="m20 9 3-4 2 1-1 3 4 2-4 2-2 3-1-4-4-1Z"/></>}
    {item.shape === 'pineapple' && <><path fill="#5d874f" d="m13 12-4-6 6 3 1-6 3 6 5-3-4 7Z"/><rect x="9" y="11" width="14" height="17" rx="7" fill={item.fill}/><path d="m11 16 10 8m-9-11 10 8m-11 3 10-8m-8 11 9-8" stroke="#a87033" strokeWidth="1" fill="none"/></>}
    {item.shape === 'okra' && <><path fill={item.fill} d="M25 5c-4 0-8 2-10 5L6 26l17-11c4-3 4-8 2-10Z"/><path d="m8 23 15-15m-11 15 12-13" stroke="#466f3c" strokeWidth="1.2" fill="none"/><path d="m24 6 3-2" stroke="#466f3c" strokeWidth="2" strokeLinecap="round"/></>}
    {item.shape === 'papaya' && <><ellipse cx="16" cy="16" rx="8" ry="13" transform="rotate(34 16 16)" fill="#7d9b50"/><ellipse cx="16" cy="16" rx="6" ry="11" transform="rotate(34 16 16)" fill={item.fill}/><path d="m13 20 1-2 2 1 1-3-2-1 2-2 2 1 1-3" stroke="#694738" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="1 2"/></>}
  </svg></span>
}

function KeralaMap() {
  return <svg aria-hidden="true" className="h-[66px] w-[112px]" viewBox="0 0 112 70" fill="none">
    <path d="M32 3 41 5 43 11 49 11 51 17 58 20 56 26 66 25 73 32 71 37 80 38 81 45 87 49 83 55 86 62 81 67 74 62 68 52 60 48 53 39 47 36 43 28 37 24 32 17 24 9 26 5Z" fill="#c3ddac" stroke="#8aae7b" strokeWidth="1.2" />
    <path d="m30 15 13-4m-7 12 15-6m-9 10 14-1m-9 9 23-7m-15 13 16-4m-10 11 20-3m-12 8 14 2m-8 6 10 1" stroke="#8aae7b" strokeWidth="1" />
    <circle cx="65" cy="34" r="6" fill="#fff" opacity=".8"/><circle cx="65" cy="34" r="3.5" fill="#2a6747"/>
  </svg>
}

function Metric({ icon, title, value, detail, tone, onClick }: { icon: IconName; title: string; value: string; detail: string; tone: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} className={`${panel} group relative flex min-h-[129px] flex-col items-start px-4 py-4 text-left transition-colors hover:border-[#83aa8a] sm:px-5`}>
    <div className="flex w-full items-center gap-2.5"><span className={`grid size-9 shrink-0 place-items-center rounded-[10px] ${tone}`}><Icon name={icon} size={18} /></span><span className={`text-sm font-semibold ${muted}`}>{title}</span><Icon name="right" size={16} className="ml-auto -rotate-45 text-[#5f7565] transition-transform group-hover:rotate-0" /></div>
    <strong className="mt-3 font-display text-[23px] leading-tight tracking-[-.045em]">{value}</strong>
    <span className={`mt-1 text-sm ${muted}`}>{detail}</span>
  </button>
}

function SectionTitle({ title, detail, icon, action }: { title: string; detail: string; icon: IconName; action?: ReactNode }) {
  return <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 px-5 pt-5 sm:px-6"><div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf3e8] text-[#316447]"><Icon name={icon} size={20} /></span><div><h2 className="font-display text-[21px] leading-tight font-bold tracking-[-.045em]">{title}</h2><p className={`mt-1 text-sm ${muted}`}>{detail}</p></div></div>{action}</div>
}

function PricePanel({ isFertilizer = false, compact = false, district, offset, open }: { isFertilizer?: boolean; compact?: boolean; district: string; offset: number; open?: () => void }) {
  const [filter, setFilter] = useState('All produce')
  const rows = isFertilizer ? fertilizers : produce.filter(item => filter === 'All produce' || item.type === filter)
  return <section className={panel}>
    <SectionTitle icon={isFertilizer ? 'bag' : 'market'} title={isFertilizer ? 'Fertilizer Prices' : 'Market Prices'} detail={isFertilizer ? 'Sample prices per bag' : `Illustrative market rates · ${district}`} action={open && <button type="button" onClick={open} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-bold text-[#286647] hover:underline">View market <Icon name="right" size={15} /></button>} />
    {!isFertilizer && <div className="flex flex-wrap gap-2 px-5 pt-4 pb-4 sm:px-6" aria-label="Filter market prices">{['All produce', 'Vegetables', 'Fruits'].map(tab => <button type="button" key={tab} aria-pressed={filter === tab} onClick={() => setFilter(tab)} className={`min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors ${filter === tab ? 'bg-[#e7f0e4] text-[#24573d]' : 'text-[#526257] hover:bg-[#f4f6f1]'}`}>{tab}</button>)}</div>}
    <div className={isFertilizer ? 'mt-5' : ''}>
      <table className="w-full table-fixed text-left text-sm">
        <thead className="bg-[#f6f8f3] text-[#526257]"><tr><th scope="col" className="w-[53%] py-3 pl-5 font-semibold sm:pl-6">{isFertilizer ? 'Fertilizer' : 'Commodity'}</th><th scope="col" className="py-3 text-right font-semibold">{isFertilizer ? 'Price/bag' : 'Price/kg'}</th><th scope="col" className="w-[24%] py-3 pr-5 text-right font-semibold sm:pr-6">Change</th></tr></thead>
        <tbody>{rows.slice(0, compact ? 4 : undefined).map(item => <tr key={item.name} className="border-b border-[#edf0e9] last:border-0"><th scope="row" className="py-2.5 pr-1 pl-5 text-left sm:pl-6"><div className="flex items-center gap-2.5">{'shape' in item ? <Commodity item={item} /> : <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eef3e8] text-[#46684b]"><Icon name="bag" size={19} /></span>}<div><div className="font-bold">{item.name}</div><div className={`mt-0.5 font-normal ${muted}`}>{item.type}</div></div></div></th><td className="py-3 text-right font-bold whitespace-nowrap">{money(item.price + (isFertilizer ? 0 : offset))}</td><td className="py-3 pr-5 text-right sm:pr-6"><span className={`inline-block rounded-md px-1.5 py-1 text-sm font-bold whitespace-nowrap ${item.change > 0 ? 'bg-[#eaf3e8] text-[#286045]' : item.change < 0 ? 'bg-[#fff0eb] text-[#943b29]' : 'bg-[#f1f3ef] text-[#4b5c51]'}`}>{item.change > 0 ? '+' : ''}{money(item.change)}</span></td></tr>)}</tbody>
      </table>
    </div>
    {!compact && <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-[#edf0e9] px-5 py-2 sm:px-6"><p className={`py-2 text-sm ${muted}`}>Sample figures and changes, not a live price feed.</p>{isFertilizer ? <a href="https://www.fert.gov.in/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#286647] hover:underline">Department of Fertilizers <Icon name="external" size={15} /></a> : <a href="https://agmarknet.gov.in/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#286647] hover:underline">Check prices on AGMARKNET <Icon name="external" size={15} /></a>}</div>}
  </section>
}

function SoilPanel({ profile, open }: { profile: typeof profiles[number]; open?: () => void }) {
  return <section className={panel}>
    <SectionTitle title="Regional Soil" detail="Indicative district profile" icon="layers" />
    <div className="px-5 pt-4 pb-4 sm:px-6">
      <div className="relative isolate flex min-h-[76px] items-center overflow-hidden rounded-xl bg-[#eaf2e2] px-3.5 py-3">
        <div className="relative z-10 max-w-[70%]"><span className="flex items-center gap-1.5 text-sm font-bold text-[#30593d]"><Icon name="pin" size={15} />{profile[0]}</span><strong className="mt-1 block font-display text-[19px] leading-tight tracking-[-.04em]">{profile[1]}</strong></div>
        <div className="absolute right-0 opacity-85"><KeralaMap /></div>
      </div>
      <dl className="mt-2.5 divide-y divide-[#edf0e9] text-sm">{([['Soil pH', profile[2], 'drop'], ['Texture', profile[3], 'layers'], ['Organic matter', profile[4], 'leaf']] as const).map(([label, value, icon]) => <div key={label} className="flex items-center justify-between gap-2 py-2.5"><dt className={`flex items-center gap-2 ${muted}`}><Icon name={icon} size={16} />{label}</dt><dd className="text-right font-bold">{value}</dd></div>)}</dl>
      {open ? <button type="button" onClick={open} className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#dce8d9] text-sm font-bold text-[#286647] transition-colors hover:bg-[#edf4e9]">Explore district soil <Icon name="right" size={16} /></button> : <p className={`mt-3 rounded-xl bg-[#f4f7ef] p-3 text-sm ${muted}`}>Soil varies within each district. Confirm pH, texture, and nutrients with a field soil test before choosing a crop or applying fertilizer.</p>}
    </div>
  </section>
}

function App() {
  const [view, setView] = useState<View>('Overview')
  const [districtIndex, setDistrict] = useState(9)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [imageReady, setImageReady] = useState(true)
  const [acres, setAcres] = useState('1')
  const [costBuffer, setCostBuffer] = useState('0')
  const [customPrices, setCustomPrices] = useState<Record<number, string>>({})
  const heading = useRef<HTMLHeadingElement>(null)
  const mobileHeading = useRef<HTMLHeadingElement>(null)
  const profile = profiles[districtIndex]
  const offset = (districtIndex * 3 + 1) % 7
  const area = acres === '' ? 0 : Math.min(10000, Math.max(0, Number(acres)))
  const buffer = Math.min(100, Math.max(0, Number(costBuffer) || 0))
  const results = growing.map(crop => {
    const entered = customPrices[crop.crop]
    const price = entered == null || entered === '' ? produce[crop.crop].price + offset : Math.min(100000, Math.max(0, Number(entered)))
    const revenue = crop.yield * price * area
    const cost = crop.cost * (1 + buffer / 100) * area
    return { ...crop, price, revenue, cost, profit: revenue - cost }
  }).sort((a, b) => b.profit - a.profit)
  const best = results[0]
  const date = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date())
  function navigate(next: View) {
    setView(next)
    setMobileOpen(false)
    if (next !== view || mobileOpen) requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      const target = heading.current?.getClientRects().length ? heading.current : mobileHeading.current
      target?.focus({ preventScroll: true })
    })
  }
  const descriptions: Record<View, string> = {
    Overview: 'Your field guide to smarter farming in Kerala.',
    'Soil Explorer': 'Understand the ground you grow on.',
    'Market Prices': 'Compare sample prices for fruits and vegetables.',
    'Fertilizer Prices': 'Compare sample input costs before you buy.',
    'Crop Calculator': 'Compare estimated net returns and see which crop ranks highest.',
  }
  const districtSelector = <label className="relative flex min-h-11 min-w-0 items-center gap-2 rounded-[10px] border border-[#e0e7de] bg-white px-3 text-[#305a41]"><Icon name="pin" size={17} /><span className="sr-only">Select Kerala district</span><select value={districtIndex} onChange={e => { setDistrict(Number(e.target.value)); setCustomPrices({}) }} className="min-h-11 min-w-0 max-w-[clamp(105px,27vw,184px)] cursor-pointer appearance-none bg-transparent pr-5 text-sm font-bold text-[#203a2b]">{profiles.map((item, index) => <option value={index} key={item[0]}>{item[0]}</option>)}</select><Icon name="down" size={14} className="pointer-events-none absolute right-3" /></label>
  return <div className="min-h-screen lg:grid lg:grid-cols-[234px_minmax(0,1fr)]">
    <aside className="sticky top-0 hidden h-screen flex-col border-r border-[#e5e9df] bg-[#fcfdf9] px-4 pt-7 pb-5 lg:flex">
      <div className="px-2"><Brand /></div>
      <nav aria-label="Main navigation" className="mt-11"><p className="mb-3 px-3 text-[12px] font-bold tracking-[.16em] text-[#56695d] uppercase">Workspace</p><div className="space-y-1.5">{navigation.map(([label, icon]) => <button type="button" key={label} aria-current={view === label ? 'page' : undefined} onClick={() => navigate(label)} className={`flex min-h-11 w-full items-center gap-3 rounded-[10px] px-3.5 text-left text-sm font-semibold transition-colors ${view === label ? 'bg-[#e5efe1] text-[#1e5639]' : 'text-[#4e6155] hover:bg-[#eff3eb]'}`}><Icon name={icon} size={18} />{label}{view === label && <span className="ml-auto size-1.5 rounded-full bg-[#377252]" />}</button>)}</div></nav>
      <div className="mt-auto pt-5"><div className="relative overflow-hidden rounded-[16px] border border-[#e6eae0] bg-[#f0f4e9] p-3.5"><Icon name="sprout" size={82} className="absolute -right-2 -bottom-6 -rotate-12 text-[#dce8d3]" /><div className="relative"><span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2d5e41]"><Icon name="leaf" size={15} />Rooted in Kerala</span><p className="mt-1.5 text-sm leading-snug text-[#4d6253]">Built for the hands that grow our land.</p></div></div><p className="mt-4 px-2 text-sm text-[#56695d]">CEO <span className="font-bold text-[#243c2d]">AADINATH AP</span></p></div>
    </aside>
    <div className="min-w-0">
      <header className="relative z-20 border-b border-[#e5e9df] bg-[#fcfdf9]">
        <div className="mx-auto flex min-h-[77px] max-w-[1500px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-7 xl:px-8">
          <div className="hidden min-w-0 sm:block"><h1 ref={heading} tabIndex={-1} className="font-display text-[25px] leading-tight font-bold tracking-[-.06em] focus:outline-none">{view === 'Overview' ? 'Farm Dashboard' : view}</h1><p className={`mt-0.5 text-sm ${muted}`}>{descriptions[view]}</p></div>
          <div className="sm:hidden"><Brand /></div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3"><div className="hidden min-h-11 items-center gap-2 rounded-[10px] border border-[#e0e7de] bg-white px-3 text-sm font-semibold text-[#455c4c] md:flex"><Icon name="calendar" size={16} />{date}</div>{districtSelector}<button type="button" className="grid size-11 place-items-center rounded-[10px] border border-[#e0e7de] bg-white text-[#305a41] lg:hidden" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(!mobileOpen)}><Icon name={mobileOpen ? 'close' : 'menu'} /></button></div>
        </div>
        {mobileOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="grid gap-1 border-t border-[#e5e9df] px-4 py-3 lg:hidden">{navigation.map(([label, icon]) => <button key={label} type="button" onClick={() => navigate(label)} aria-current={view === label ? 'page' : undefined} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold ${view === label ? 'bg-[#e5efe1] text-[#1e5639]' : 'text-[#4e6155] hover:bg-[#eff3eb]'}`}><Icon name={icon} size={18} />{label}</button>)}</nav>}
      </header>
      <main className="mx-auto max-w-[1500px] px-4 pt-5 pb-8 sm:px-7 sm:pt-6 xl:px-8">
        <h1 ref={mobileHeading} tabIndex={-1} className="mb-4 font-display text-[25px] font-bold tracking-[-.06em] sm:hidden">{view === 'Overview' ? 'Farm Dashboard' : view}</h1>
        {view === 'Overview' && <>
          <section className="relative isolate flex min-h-[282px] items-center overflow-hidden rounded-[21px] bg-[#183b28] text-white sm:min-h-[298px]">
            {imageReady && <img src={terraces} onError={() => setImageReady(false)} alt="" className="absolute inset-0 -z-20 size-full object-cover object-[center_54%]" />}
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#102b20f5_0%,#102b20dd_28%,#102b207d_57%,#102b200e_100%)]" />
            <div className="w-full px-5 py-7 sm:px-9 sm:py-8 lg:px-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#cbe4ab69] bg-[#284d35] px-3 py-1.5 text-[12px] font-bold tracking-[.13em] text-[#e4f2c9] uppercase"><Icon name="sprout" size={14} /> Kerala farm intelligence</div>
              <h2 className="mt-3 font-display text-[clamp(38px,5vw,59px)] leading-[.98] font-bold tracking-[-.075em]">Grow smarter.<br /><span className="text-[#d8edb2]">Harvest better.</span></h2>
              <p className="mt-3.5 max-w-[390px] text-sm leading-relaxed font-medium text-[#f0f5e9] sm:text-[15px]">Know your soil, follow market prices, and choose the right crop for a more profitable season.</p>
              <button type="button" onClick={() => navigate('Crop Calculator')} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-[#e0efbf] px-4 text-sm font-bold text-[#1f3e29] transition-colors hover:bg-white">Find my best crop <Icon name="right" size={17} /></button>
            </div>
            <div className="absolute right-5 bottom-5 hidden items-center gap-1.5 rounded-full bg-[#183525ef] px-3 py-1.5 text-[12px] font-semibold text-white sm:flex"><Icon name="pin" size={14} /> Kerala, India</div>
          </section>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
            <Metric icon="layers" title="Soil Profile" value={profile[1]} detail={`Indicative soil in ${profile[0]}`} tone="bg-[#e8f1e2] text-[#326647]" onClick={() => navigate('Soil Explorer')} />
            <Metric icon="trend" title="Market Watch" value={`${produce.length} commodities`} detail="Sample fruit & vegetable prices" tone="bg-[#faefda] text-[#845718]" onClick={() => navigate('Market Prices')} />
            <Metric icon="bag" title="Fertilizer Prices" value={`${fertilizers.length} fertilizers`} detail="Sample input prices" tone="bg-[#e9eff5] text-[#365d76]" onClick={() => navigate('Fertilizer Prices')} />
            <Metric icon="sprout" title="Top Crop Estimate" value={area > 0 ? best.name : 'Add your acreage'} detail={area > 0 ? `${money(best.profit / area)} est. net / acre` : 'Compare crop returns'} tone="bg-[#eaf1df] text-[#406231]" onClick={() => navigate('Crop Calculator')} />
          </div>
          <div className="mt-5 grid items-start gap-4 min-[1050px]:grid-cols-[1.76fr_1fr]">
            <PricePanel compact district={profile[0]} offset={offset} open={() => navigate('Market Prices')} /><SoilPanel profile={profile} open={() => navigate('Soil Explorer')} />
          </div>
        </>}
        {view === 'Market Prices' && <PricePanel district={profile[0]} offset={offset} />}
        {view === 'Fertilizer Prices' && <PricePanel isFertilizer district={profile[0]} offset={offset} />}
        {view === 'Soil Explorer' && <div className="grid items-start gap-4 xl:grid-cols-[1fr_1.45fr]"><SoilPanel profile={profile} /><section className={panel}><SectionTitle icon="pin" title="Explore Kerala" detail="Compare indicative profiles across all 14 districts." /><div className="grid gap-2 p-5 sm:grid-cols-2 sm:px-6">{profiles.map((row, index) => <button key={row[0]} type="button" aria-pressed={index === districtIndex} onClick={() => { setDistrict(index); setCustomPrices({}) }} className={`flex min-h-11 flex-wrap items-center justify-between gap-x-2 rounded-xl border px-3 py-2 text-sm ${index === districtIndex ? 'border-[#96b89a] bg-[#e8f1e4] text-[#214f37]' : 'border-[#e5e8de] hover:bg-[#f5f7f1]'}`}><span className="font-bold">{row[0]}</span><span className={muted}>{row[2]} pH</span></button>)}</div></section></div>}
        {view === 'Crop Calculator' && <div className="grid items-start gap-4 xl:grid-cols-[1fr_1.55fr]">
          <section className={panel}><SectionTitle icon="calc" title="Your growing plan" detail={`Planning for ${profile[0]}`} /><div className="grid gap-4 p-5 sm:p-6">
            <label className="grid gap-2 text-sm font-bold">Land area (acres)<input type="number" min="0.01" max="10000" step="0.01" value={acres} onChange={e => setAcres(e.target.value)} className={field} /></label>
            <label className="grid gap-2 text-sm font-bold">Extra cost allowance (%)<input type="number" min="0" max="100" step="1" value={costBuffer} onChange={e => setCostBuffer(e.target.value)} className={field} /></label>
            <fieldset className="grid gap-2"><legend className="mb-2 text-sm font-bold">Your selling prices (₹/kg, optional)</legend>{growing.map(crop => <label key={crop.name} className="grid grid-cols-[1fr_92px] items-center gap-2 text-sm">{crop.name}<input type="number" min="0" max="100000" step="0.1" className={field} placeholder={String(produce[crop.crop].price + offset)} value={customPrices[crop.crop] ?? ''} onChange={e => setCustomPrices({ ...customPrices, [crop.crop]: e.target.value })} /></label>)}</fieldset>
            <button type="button" className={`${greenButton} justify-self-start`} onClick={() => { setAcres('1'); setCostBuffer('0'); setCustomPrices({}) }}>Reset estimates</button>
          </div></section>
          <section className={panel}><SectionTitle icon="sprout" title="Estimated crop returns" detail="Ranked by net profit for one growing cycle" /><div className="p-5 sm:p-6">
            <div className="rounded-2xl bg-[#eaf3e2] p-4" aria-live="polite">{area > 0 ? <><p className="text-sm font-bold text-[#386247]">Highest estimated net return</p><h3 className="mt-1 font-display text-2xl font-bold tracking-[-.05em]">{best.name}</h3><p className="mt-1 text-lg font-bold text-[#2c6245]">{money(best.profit)} <span className="text-sm font-medium">for {formatArea(area)} {area === 1 ? 'acre' : 'acres'}</span></p>{best.profit <= 0 && <p className="mt-1 text-sm text-[#495b4e]">None of these crops shows a profit with your inputs.</p>}</> : <p className="text-sm font-bold text-[#386247]">Enter an acreage greater than zero to see your estimates.</p>}</div>
            {area > 0 && <ol className="mt-4 divide-y divide-[#e8ede4]">{results.map((crop, i) => <li key={crop.name} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 text-sm"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f0f4eb] font-bold text-[#3b6349]">{i + 1}</span><div><p className="font-bold">{crop.name}</p><p className={muted}>{money(crop.revenue)} revenue − {money(crop.cost)} cost</p></div><strong className="ml-auto">{money(crop.profit)}</strong></li>)}</ol>}
            <p className={`mt-4 text-sm leading-relaxed ${muted}`}>Estimates use sample yields and production costs per acre. Revenue equals yield × acreage × selling price. The ranking compares profit, not soil suitability or crop duration. Confirm local yields, costs, and growing conditions before planting.</p>
          </div></section>
        </div>}
        <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#e1e8dd] pt-4 text-sm text-[#54645a]"><span className="flex items-center gap-2"><Icon name="info" size={16} /> Sample market data and indicative soil profiles.</span><span>Mannu Kerala · CEO <strong className="text-[#2c4837]">AADINATH AP</strong></span></footer>
      </main>
    </div>
  </div>
}

function formatArea(area: number) {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 3 }).format(area)
}

export default App
