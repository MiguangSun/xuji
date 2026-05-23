import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, ShieldCheck, HeartPulse, PiggyBank, Users, FileText, User, Bell,
  ChevronRight, CheckCircle2, Plus, CalendarDays, LockKeyhole, Sparkles,
  MessageCircle, Phone, Search, Menu, Star, Wand2, Cloud, Archive, Gem,
  Camera, WalletCards, Gift, BookOpen, Settings, KeyRound
} from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "安全守护", desc: "异常提醒 / 紧急联系人", route: "guard" },
  { icon: HeartPulse, title: "日常关怀", desc: "生日纪念 / 健康陪伴", route: "care" },
  { icon: PiggyBank, title: "资产整理", desc: "账户清单 / 凭证归档", route: "assets" },
  { icon: FileText, title: "重要文件", desc: "证件合同 / 加密保存", route: "files" },
];

const tasks = ["上传身份证明", "添加紧急联系人", "记录重要账户", "设置纪念日提醒"];
const contacts = ["妈妈", "爸爸", "好友小林", "律师顾问"];
const assets = [
  { name: "银行卡", value: "¥ 128,300", p: 42, icon: WalletCards },
  { name: "基金账户", value: "¥ 62,800", p: 25, icon: Gem },
  { name: "数字资产", value: "¥ 18,600", p: 9, icon: Cloud },
  { name: "其他凭证", value: "¥ 94,600", p: 24, icon: Archive },
];

const TEST_CASES = [
  { name: "features route coverage", pass: () => features.every((item) => item.title && item.route && item.icon) },
  { name: "task progress base", pass: () => tasks.length === 4 },
  { name: "asset percentages total", pass: () => assets.reduce((sum, item) => sum + item.p, 0) === 100 },
  { name: "contacts are available", pass: () => contacts.length >= 4 },
];

function runPrototypeTests() {
  return TEST_CASES.map((test) => ({ name: test.name, passed: Boolean(test.pass()) }));
}

function Orb({ className = "" }) {
  return <div className={`pointer-events-none absolute rounded-full blur-3xl opacity-70 ${className}`} />;
}

function Card({ children, className = "" }) {
  return <div className={`rounded-[30px] bg-white/80 backdrop-blur-xl shadow-[0_18px_60px_rgba(111,86,255,.14)] border border-white/80 p-5 ${className}`}>{children}</div>;
}

function Mascot() {
  return <motion.div animate={{ y: [0, -8, 0], rotate: [0, 2, -1, 0] }} transition={{ duration: 4, repeat: Infinity }} className="relative w-20 h-20">
    <div className="absolute inset-0 rounded-[34px] bg-gradient-to-br from-white to-violet-100 shadow-2xl shadow-violet-200" />
    <div className="absolute left-5 top-7 w-2 h-2 rounded-full bg-slate-800" />
    <div className="absolute right-5 top-7 w-2 h-2 rounded-full bg-slate-800" />
    <div className="absolute left-8 top-11 w-5 h-2 rounded-b-full border-b-2 border-slate-800" />
    <Sparkles className="absolute -right-2 -top-2 text-violet-500" size={20} />
  </motion.div>;
}

function PhoneFrame({ children }) {
  return <div className="mx-auto w-full max-w-[390px] md:w-[390px] rounded-[46px] md:border-[10px] md:border-slate-950 bg-slate-950 md:shadow-[0_40px_120px_rgba(70,50,180,.35)]">
    <div className="relative h-[760px] max-h-[calc(100vh-40px)] overflow-hidden rounded-[36px] bg-[#f8f6ff]">
      <div className="absolute left-1/2 top-2 z-20 hidden h-6 w-28 -translate-x-1/2 rounded-full bg-slate-950 md:block" />
      {children}
    </div>
  </div>;
}

function Top({ title, onBack }) {
  return <div className="sticky top-0 z-10 flex items-center justify-between px-5 pt-6 pb-3 bg-white/55 backdrop-blur-2xl border-b border-white/60">
    <button onClick={onBack} className="w-9 h-9 rounded-2xl bg-white/70 text-slate-500 shadow-sm">{onBack ? "‹" : ""}</button>
    <div className="font-black text-slate-800 tracking-wide">{title}</div>
    <button className="w-9 h-9 rounded-2xl bg-violet-50 grid place-items-center"><Bell size={18} className="text-violet-500" /></button>
  </div>;
}

function MiniNav({ page, setPage }) {
  const items = [["home", Home, "首页"], ["guard", ShieldCheck, "守护"], ["assets", PiggyBank, "资产"], ["contacts", Users, "亲友"], ["profile", User, "我的"]];
  return <div className="absolute bottom-3 left-4 right-4 grid grid-cols-5 rounded-[28px] bg-white/90 backdrop-blur-xl border border-white shadow-[0_18px_45px_rgba(110,86,255,.18)] px-2 py-2">
    {items.map(([id, Icon, label]) => <button key={id} onClick={() => setPage(id)} className={`flex flex-col items-center gap-1 py-2 rounded-2xl text-[11px] transition ${page===id ? "text-white bg-gradient-to-br from-violet-500 to-indigo-500 shadow-lg shadow-violet-200" : "text-slate-400"}`}><Icon size={18}/>{label}</button>)}
  </div>;
}

function HomeScreen({ setPage }) {
  return <div className="relative h-full pb-28 overflow-auto">
    <Orb className="-top-20 -right-20 w-56 h-56 bg-violet-300" />
    <Orb className="top-28 -left-24 w-52 h-52 bg-blue-200" />
    <div className="relative px-5 pt-8 pb-6 bg-gradient-to-br from-[#efeaff] via-[#fbfaff] to-[#eaf5ff]">
      <div className="flex justify-between items-start">
        <div><p className="text-sm text-violet-500 font-bold">Hi，晚上好</p><h1 className="mt-1 text-[28px] leading-tight font-black text-slate-950">把重要的爱<br/>提前安放好</h1></div>
        <Mascot />
      </div>
      <Card className="mt-5 relative overflow-hidden bg-gradient-to-br from-violet-600 via-indigo-500 to-blue-500 text-white">
        <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/15" />
        <div className="absolute right-10 bottom-5 w-16 h-16 rounded-full bg-white/10" />
        <p className="text-sm opacity-80">安心计划完整度</p>
        <div className="relative mt-2 flex items-end gap-2"><span className="text-5xl font-black">62%</span><span className="mb-2 text-sm opacity-90">已完成 5/8 项</span></div>
        <div className="mt-5 h-2 rounded-full bg-white/25"><div className="h-full w-[62%] rounded-full bg-white" /></div>
        <button onClick={() => setPage("plan")} className="mt-5 w-full rounded-2xl bg-white text-violet-600 py-3.5 font-black shadow-lg">开始规划</button>
      </Card>
    </div>
    <div className="relative p-5 space-y-5">
      <div className="grid grid-cols-2 gap-3">{features.map((f)=>{ const Icon = f.icon; return <button key={f.title} onClick={() => setPage(f.route)} className="rounded-[26px] bg-white/85 p-4 shadow-lg shadow-violet-100/50 border border-white text-left active:scale-[.98] transition"><div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 grid place-items-center"><Icon className="text-violet-600" size={22}/></div><p className="mt-3 text-sm font-black text-slate-800">{f.title}</p><p className="mt-1 text-[11px] text-slate-400">{f.desc}</p></button>})}</div>
      <Card><div className="flex justify-between items-center"><div><b>今日待办</b><p className="text-xs text-slate-400 mt-1">轻轻点亮你的安心清单</p></div><span className="text-xs text-violet-500 bg-violet-50 px-3 py-1 rounded-full">4项</span></div><div className="mt-4 space-y-3">{tasks.slice(0,3).map((t,i)=><button key={t} onClick={()=>setPage("plan")} className="w-full flex items-center justify-between rounded-2xl bg-gradient-to-r from-violet-50 to-white p-3.5 text-sm"><span className="flex items-center gap-2"><span className="w-6 h-6 rounded-full bg-white grid place-items-center text-violet-500 text-xs">{i+1}</span>{t}</span><ChevronRight size={16}/></button>)}</div></Card>
    </div>
  </div>;
}

function PlanScreen({ setPage }) {
  const [done, setDone] = useState([true,false,false,false]);
  const percent = done.filter(Boolean).length / 4 * 100;
  return <div className="h-full overflow-auto pb-8 bg-gradient-to-b from-violet-50 to-white"><Top title="生前规划" onBack={()=>setPage("home")}/><div className="p-5 space-y-4"><Card className="bg-white"><div className="flex items-center justify-between"><div><p className="text-sm text-slate-500">规划进度</p><h2 className="text-3xl font-black mt-1">{Math.round(percent)}%</h2></div><Wand2 className="text-violet-500" size={34}/></div><div className="mt-4 h-3 rounded-full bg-slate-100"><motion.div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-400" animate={{width:`${percent}%`}} /></div></Card>{tasks.map((t,i)=><button key={t} onClick={()=>setDone(d=>d.map((x,j)=>j===i?!x:x))} className="w-full rounded-[28px] bg-white p-4 shadow-lg shadow-violet-100/50 flex items-center gap-3 active:scale-[.98]"><CheckCircle2 className={done[i]?"text-violet-600":"text-slate-300"}/><div className="text-left"><b>{t}</b><p className="text-xs text-slate-400">点击切换完成状态</p></div></button>)}<button className="w-full rounded-[26px] py-4 bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-black shadow-xl shadow-violet-200">保存规划</button></div></div>;
}

function GuardScreen() { return <div className="h-full overflow-auto pb-28 bg-gradient-to-b from-violet-50 to-white"><Top title="安全守护"/><div className="p-5 space-y-4"><Card className="relative overflow-hidden bg-gradient-to-br from-violet-600 to-indigo-500 text-white"><div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-white/15"/><LockKeyhole/><h2 className="mt-3 text-2xl font-black">安心守护已开启</h2><p className="text-sm opacity-80 mt-1">异常登录、长期未响应、紧急联络自动提醒</p></Card>{[["紧急呼叫",Phone],["健康打卡",HeartPulse],["重要日期",CalendarDays],["风险提醒",Bell]].map(([x,Icon])=><Card key={x} className="flex items-center justify-between"><div className="flex gap-3"><div className="w-12 h-12 rounded-2xl bg-violet-50 grid place-items-center"><Icon className="text-violet-500"/></div><div><b>{x}</b><p className="text-xs text-slate-400">点开可查看详情</p></div></div><ChevronRight/></Card>)}</div></div> }

function AssetsScreen() { const total = assets.reduce((s,a)=>s+parseInt(a.value.replace(/[^0-9]/g,"")),0); return <div className="h-full overflow-auto pb-28 bg-gradient-to-b from-violet-50 to-white"><Top title="资产整理"/><div className="p-5 space-y-4"><Card><p className="text-slate-500 text-sm">资产估算</p><h2 className="text-4xl font-black mt-2">¥ {total.toLocaleString()}</h2><div className="mt-5 flex gap-2">{assets.map(a=><div key={a.name} className="h-3 rounded-full bg-gradient-to-r from-violet-500 to-blue-400" style={{width:a.p+"%"}} />)}</div></Card>{assets.map(a=>{ const AssetIcon = a.icon; return <Card key={a.name} className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-12 h-12 rounded-2xl bg-violet-50 grid place-items-center"><AssetIcon className="text-violet-500"/></div><div><b>{a.name}</b><p className="text-xs text-slate-400">占比 {a.p}%</p></div></div><span className="font-black text-violet-600">{a.value}</span></Card>; })}<button className="w-full rounded-[26px] py-4 bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-black"><Plus className="inline mr-1"/>添加资产</button></div></div> }

function ContactsScreen(){return <div className="h-full overflow-auto pb-28 bg-gradient-to-b from-violet-50 to-white"><Top title="亲友人脉"/><div className="p-5 space-y-4"><div className="rounded-[24px] bg-white/90 px-4 py-3 flex gap-2 shadow-lg shadow-violet-100/50"><Search size={18} className="text-slate-400"/><input className="outline-none bg-transparent text-sm flex-1" placeholder="搜索亲友"/></div>{contacts.map((c,i)=><Card key={c} className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-13 h-13 min-w-13 rounded-[22px] bg-gradient-to-br from-violet-200 to-blue-100 grid place-items-center font-black text-violet-700 text-lg">{c[0]}</div><div><b>{c}</b><p className="text-xs text-slate-400">{i<2?"核心联系人":"普通联系人"}</p></div></div><MessageCircle className="text-violet-500"/></Card>)}<button className="w-full rounded-[26px] py-4 bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-black">添加联系人</button></div></div>}

function SimpleScreen({ title, icon: Icon, text }) { return <div className="h-full overflow-auto pb-28 bg-gradient-to-b from-violet-50 to-white"><Top title={title}/><div className="p-5"><Card className="text-center py-12"><div className="mx-auto w-20 h-20 rounded-[30px] bg-gradient-to-br from-violet-100 to-blue-100 grid place-items-center"><Icon className="text-violet-600" size={34}/></div><h2 className="mt-5 text-2xl font-black">{title}</h2><p className="mt-2 text-sm text-slate-500">{text}</p><button className="mt-8 rounded-2xl bg-violet-600 text-white px-8 py-3 font-bold">创建第一项</button></Card></div></div> }

function ProfileScreen(){return <div className="h-full overflow-auto pb-28 bg-gradient-to-b from-violet-50 to-white"><Top title="我的"/><div className="p-5 space-y-4"><Card className="flex items-center gap-4"><div className="w-16 h-16 rounded-[26px] bg-gradient-to-br from-white to-violet-100 grid place-items-center text-3xl shadow-inner">☺</div><div><h2 className="font-black text-xl">虚极用户</h2><p className="text-sm text-slate-400">从容安排身后事</p></div></Card>{[["我的文件",BookOpen],["消息通知",Bell],["隐私与安全",KeyRound],["偏好设置",Settings]].map(([x,Icon])=><Card key={x} className="flex justify-between items-center"><span className="flex items-center gap-3"><Icon className="text-violet-500" size={20}/>{x}</span><ChevronRight/></Card>)}</div></div>}

function AppScreen(){ const [page,setPage]=useState("home"); const screens = {home:<HomeScreen setPage={setPage}/>,plan:<PlanScreen setPage={setPage}/>,guard:<GuardScreen/>,care:<SimpleScreen title="日常关怀" icon={Gift} text="管理生日、纪念日与每日关怀提醒。"/>,assets:<AssetsScreen/>,files:<SimpleScreen title="重要文件" icon={Camera} text="上传证件、合同、照片与重要资料。"/>,contacts:<ContactsScreen/>,profile:<ProfileScreen/>}; return <PhoneFrame><div className="relative h-full"><AnimatePresence mode="wait"><motion.div key={page} initial={{opacity:0,x:20,scale:.99}} animate={{opacity:1,x:0,scale:1}} exit={{opacity:0,x:-18,scale:.99}} transition={{duration:.22}} className="h-full">{screens[page] || screens.home}</motion.div></AnimatePresence>{page!=="plan"&&<MiniNav page={page} setPage={setPage}/>}</div></PhoneFrame> }

function WebLanding(){
  useEffect(() => {
    const results = runPrototypeTests();
    const failed = results.filter((item) => !item.passed);
    if (failed.length) console.warn("Prototype self-tests failed:", failed);
  }, []);

  return <div className="relative min-h-screen bg-[radial-gradient(circle_at_top_left,#ded7ff,transparent_32%),radial-gradient(circle_at_80%_10%,#d7f0ff,transparent_28%),linear-gradient(135deg,#fbfaff,#eef4ff)] overflow-hidden"><Orb className="top-20 left-10 w-72 h-72 bg-violet-300"/><Orb className="bottom-0 right-0 w-96 h-96 bg-blue-200"/><nav className="relative z-10 max-w-7xl mx-auto flex items-center justify-between p-6"><div className="flex items-center gap-3"><div className="text-4xl font-black text-slate-950">虚极</div><span className="rounded-full bg-white/70 border border-white text-violet-700 px-3 py-1 text-sm shadow-sm">从容安排身后事</span></div><div className="hidden md:flex gap-8 text-sm text-slate-600 bg-white/50 backdrop-blur-xl rounded-full px-6 py-3 border border-white"><a>功能</a><a>安全</a><a>小程序</a><a>联系我们</a></div><Menu className="md:hidden"/></nav><main className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-center"><section className="py-10 md:py-16"><motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur-xl px-4 py-2 text-sm text-violet-700 border border-white shadow-sm"><Star size={16}/> 温柔、克制、可信赖的生命规划助手</motion.div><motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.05}} className="mt-6 text-5xl md:text-7xl font-black tracking-tight text-slate-950 leading-[1.05]">提前规划，<br/><span className="bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">让爱延续</span></motion.h1><p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">根据参考图升级为紫蓝渐变、玻璃拟态卡片、柔和吉祥物和移动端小程序结构。现在既可以作为官网首屏，也可以直接预览 App/小程序交互。</p><div className="mt-8 flex flex-wrap gap-4"><button onClick={()=>window.scrollTo({top:260,behavior:'smooth'})} className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 text-white px-7 py-4 font-black shadow-xl shadow-violet-200">体验小程序 UI</button><button className="rounded-2xl bg-white/80 border border-white px-7 py-4 font-black shadow-lg">查看设计说明</button></div><div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-2xl">{features.map(f=>{ const Icon = f.icon; return <Card key={f.title} className="hover:-translate-y-1 transition duration-300"><div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 grid place-items-center"><Icon className="text-violet-600"/></div><h3 className="mt-4 font-black">{f.title}</h3><p className="text-sm text-slate-500 mt-1">{f.desc}</p></Card>})}</div></section><section className="py-4 md:py-8"><AppScreen/></section></main></div>}

export default function Prototype(){return <WebLanding/>}
