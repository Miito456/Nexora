"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  BarChart2,
  FolderKanban,
  ShieldCheck,
  Search,
  Bell,
  Check,
  Plus,
  Mail,
  Lock,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import confetti from "canvas-confetti";
import { sound } from "@/lib/audio";
import { USERS, INITIAL_DEALS, INITIAL_PERMISSIONS, type User } from "@/lib/data";

export function FeaturesShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedUser, setSelectedUser] = useState<User>(USERS[0]);
  const [roleFilter, setRoleFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [deals, setDeals] = useState(INITIAL_DEALS);
  const [permissions, setPermissions] = useState(INITIAL_PERMISSIONS);
  const [draggedDeal, setDraggedDeal] = useState<{ col: string; id: string } | null>(null);

  // Hover tooltip state for activity chart
  const [chartHover, setChartHover] = useState<{ x: number; val: number; week: number } | null>(null);

  // Todo list inside detail panel
  const [todos, setTodos] = useState([
    { id: 1, text: "Review quarterly sales reports", tag: "Finance", date: "Mar 14, 2026", done: true },
    { id: 2, text: "Prepare client presentation", tag: "Clients", date: "Mar 16, 2026", done: false },
    { id: 3, text: "Update team on pipeline changes", tag: "Team", date: "Mar 18, 2026", done: false },
    { id: 4, text: "Schedule follow-up calls", tag: "Sales", date: "Mar 20, 2026", done: false },
  ]);
  const [newTodoText, setNewTodoText] = useState("");

  // 3D tilt tracking
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotateY(x * 3.5);
    setRotateX(-y * 3.5);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const tabLabels = [
    "01 – User & Role Management",
    "02 – Activity Monitoring",
    "03 – Projects & Deal Tracking",
    "04 – Access & Account Control",
  ];

  // Filtered users
  const filteredUsers = USERS.filter((u) => {
    const matchesRole = roleFilter === "All" || u.role === roleFilter;
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const chartPoints = [30, 45, 38, 62, 55, 78, 66, 88, 74, 96, 84, 102];
  const chartW = 600;
  const chartH = 120;
  const chartMax = 110;
  const coords = chartPoints.map((v, i) => [
    (i / (chartPoints.length - 1)) * chartW,
    chartH - (v / chartMax) * chartH,
  ]);
  const chartD = coords
    .map((c, i) => {
      if (!i) return `M${c[0]},${c[1]}`;
      const p = coords[i - 1];
      const cx = (p[0] + c[0]) / 2;
      return `C${cx},${p[1]} ${cx},${c[1]} ${c[0]},${c[1]}`;
    })
    .join(" ");

  const handleDragStart = (col: string, id: string) => {
    setDraggedDeal({ col, id });
  };

  const handleDrop = (targetCol: string) => {
    if (!draggedDeal || draggedDeal.col === targetCol) return;
    const sourceCol = draggedDeal.col;
    const dealItem = deals[sourceCol]?.find((d) => d.id === draggedDeal.id);
    if (!dealItem) return;

    const updatedItem = {
      ...dealItem,
      progress: targetCol === "Won" ? 100 : targetCol === "In progress" ? 65 : 25,
    };

    setDeals((prev) => ({
      ...prev,
      [sourceCol]: prev[sourceCol].filter((d) => d.id !== draggedDeal.id),
      [targetCol]: [updatedItem, ...(prev[targetCol] || [])],
    }));

    if (targetCol === "Won") {
      sound.play("chime");
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    } else {
      sound.play("pop");
    }
    setDraggedDeal(null);
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    sound.play("pop");
    setTodos([
      { id: Date.now(), text: newTodoText.trim(), tag: "New", date: "Today", done: false },
      ...todos,
    ]);
    setNewTodoText("");
  };

  return (
    <section id="product" className="relative py-20 sm:py-32">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        {/* Section Head */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end mb-12">
          <div>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-black">
              Features
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-tight">
              Everything you need to turn emails into leads
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md md:justify-self-end">
            Build targeted campaigns, reach the right prospects, and track every interaction from one
            powerful workspace.
          </p>
        </div>

        {/* Tab Selector with Smooth Pill Indicator */}
        <div className="relative flex overflow-x-auto border-b border-white/10 pb-px scrollbar-none">
          {tabLabels.map((tab, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => {
                  sound.play("click");
                  setActiveTab(idx);
                }}
                className={`relative shrink-0 px-5 py-3 text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {tab}
                {isActive && (
                  <motion.div
                    layoutId="features-tab-pill"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-white"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 3D Showcase Container with Background Lake */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative mt-8 sm:mt-12 overflow-hidden rounded-3xl py-8 sm:py-16 px-3 sm:px-8 transition-transform duration-500 ease-out"
          style={{
            transform: `perspective(1600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          }}
        >
          {/* Background Atmospheric Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/lake.jpg"
              alt="Moody mountain lake"
              fill
              className="object-cover brightness-40"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0b]/90 via-[#0c0b0b]/40 to-[#0c0b0b]/90" />
          </div>

          {/* SaaS Dashboard App Mockup Frame */}
          <div className="relative z-10 mx-auto grid h-[580px] w-full max-w-[1060px] grid-cols-1 md:grid-cols-[60px_1fr] lg:grid-cols-[60px_1fr_300px] overflow-hidden rounded-2xl border border-white/15 bg-[#161515]/85 backdrop-blur-2xl shadow-2xl">
            {/* App Sidebar Icons */}
            <aside className="hidden md:flex flex-col items-center gap-2 border-r border-white/10 py-5">
              <div className="mb-4 grid h-8 w-8 place-items-center rounded-lg bg-white text-black font-bold text-xs">
                N
              </div>
              {[
                { icon: Users, label: "Users", tab: 0 },
                { icon: BarChart2, label: "Analytics", tab: 1 },
                { icon: FolderKanban, label: "Projects", tab: 2 },
                { icon: ShieldCheck, label: "Security", tab: 3 },
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    sound.play("click");
                    setActiveTab(item.tab);
                  }}
                  className={`grid h-9 w-9 place-items-center rounded-xl transition-all ${
                    activeTab === item.tab
                      ? "bg-white/15 text-white"
                      : "text-muted hover:bg-white/5 hover:text-white"
                  }`}
                  title={item.label}
                >
                  <item.icon className="h-4 w-4" />
                </button>
              ))}
            </aside>

            {/* App Main Body */}
            <div className="flex flex-col min-w-0">
              {/* App Topbar */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  {activeTab === 0 && "Manage Users"}
                  {activeTab === 1 && "Activity Monitoring"}
                  {activeTab === 2 && "Projects & Deals"}
                  {activeTab === 3 && "Access & Account Control"}
                </h3>

                <div className="flex items-center gap-2.5">
                  {activeTab === 0 && (
                    <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white">
                      <Search className="h-3.5 w-3.5 text-muted" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search users..."
                        className="w-24 sm:w-36 bg-transparent outline-none placeholder:text-muted"
                      />
                    </div>
                  )}

                  <button
                    onClick={() => sound.play("pop")}
                    className="relative grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-muted hover:text-white"
                  >
                    <Bell className="h-4 w-4" />
                    <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
                  </button>
                </div>
              </div>

              {/* View Content Area */}
              <div className="flex-1 overflow-auto p-4 sm:p-5">
                <AnimatePresence mode="wait">
                  {/* TAB 0: Users Table */}
                  {activeTab === 0 && (
                    <motion.div
                      key="tab0"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      {/* Filter Chips */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {["All", "Admin", "Editor", "Viewer"].map((r) => (
                          <button
                            key={r}
                            onClick={() => {
                              sound.play("click");
                              setRoleFilter(r);
                            }}
                            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                              roleFilter === r
                                ? "bg-white text-black"
                                : "border border-white/10 text-muted hover:text-white"
                            }`}
                          >
                            {r} (
                            {r === "All"
                              ? USERS.length
                              : USERS.filter((u) => u.role === r).length}
                            )
                          </button>
                        ))}
                      </div>

                      <p className="text-[11px] text-muted mb-2">
                        Showing <strong>{filteredUsers.length}</strong> members · click a row to view
                        details
                      </p>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs min-w-[440px]">
                          <thead>
                            <tr className="border-b border-white/10 text-muted">
                              <th className="pb-2 font-normal">User</th>
                              <th className="pb-2 font-normal">Email</th>
                              <th className="pb-2 font-normal">Role</th>
                              <th className="pb-2 font-normal">Last login</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredUsers.map((u) => {
                              const isSelected = selectedUser.id === u.id;
                              return (
                                <tr
                                  key={u.id}
                                  onClick={() => {
                                    sound.play("click");
                                    setSelectedUser(u);
                                  }}
                                  className={`border-b border-white/5 cursor-pointer transition-colors ${
                                    isSelected ? "bg-white/10" : "hover:bg-white/5"
                                  }`}
                                >
                                  <td className="py-2.5 flex items-center gap-2">
                                    <span
                                      className="grid h-6 w-6 place-items-center rounded-full text-[9px] font-bold text-white"
                                      style={{
                                        background: `linear-gradient(135deg, hsl(${u.hue} 65% 58%), hsl(${u.hue + 40} 55% 32%))`,
                                      }}
                                    >
                                      {u.name.slice(0, 2).toUpperCase()}
                                    </span>
                                    <span className="font-medium text-white">{u.name}</span>
                                  </td>
                                  <td className="py-2.5 text-muted">{u.email}</td>
                                  <td className="py-2.5">
                                    <span
                                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                                        u.role === "Admin"
                                          ? "bg-white text-black font-semibold"
                                          : "bg-white/10 text-white"
                                      }`}
                                    >
                                      {u.role}
                                    </span>
                                  </td>
                                  <td className="py-2.5 text-muted">{u.last}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 1: Activity Chart */}
                  {activeTab === 1 && (
                    <motion.div
                      key="tab1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {/* KPIs */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                          <span className="text-[11px] text-muted">Active today</span>
                          <strong className="block text-xl font-semibold text-white">128</strong>
                          <span className="text-[10px] text-emerald">▲ 12% vs last week</span>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                          <span className="text-[11px] text-muted">Sessions</span>
                          <strong className="block text-xl font-semibold text-white">3,420</strong>
                          <span className="text-[10px] text-emerald">▲ 8% growth</span>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                          <span className="text-[11px] text-muted">Avg. time</span>
                          <strong className="block text-xl font-semibold text-white">42m</strong>
                          <span className="text-[10px] text-emerald">▲ 4% efficiency</span>
                        </div>
                      </div>

                      {/* Interactive SVG Curve with Tooltip */}
                      <div className="relative rounded-xl border border-white/10 bg-white/5 p-4">
                        <div className="flex items-center justify-between text-xs text-muted mb-2">
                          <span className="font-semibold text-white">Team engagement</span>
                          <span>Last 12 weeks</span>
                        </div>

                        <div
                          className="relative h-28 cursor-crosshair"
                          onMouseMove={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
                            const pct = x / rect.width;
                            const idx = Math.min(
                              Math.floor(pct * chartPoints.length),
                              chartPoints.length - 1
                            );
                            setChartHover({ x, val: chartPoints[idx], week: idx + 1 });
                          }}
                          onMouseLeave={() => setChartHover(null)}
                        >
                          <svg className="h-full w-full" viewBox={`0 0 ${chartW} ${chartH}`} preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="gradSvg" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
                                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <path d={`${chartD} L${chartW},${chartH} L0,${chartH} Z`} fill="url(#gradSvg)" />
                            <path d={chartD} fill="none" stroke="#ffffff" strokeWidth="2" />
                          </svg>

                          {/* Hover Guide and Tooltip */}
                          {chartHover && (
                            <>
                              <div
                                className="absolute top-0 bottom-0 w-[1px] bg-white/40 pointer-events-none"
                                style={{ left: `${chartHover.x}px` }}
                              />
                              <div
                                className="absolute -top-7 -translate-x-1/2 rounded-md bg-black/90 border border-white/20 px-2 py-1 text-[10px] font-medium text-white shadow-xl pointer-events-none whitespace-nowrap"
                                style={{ left: `${chartHover.x}px` }}
                              >
                                Week {chartHover.week}: {chartHover.val}k sessions
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 2: Kanban Board */}
                  {activeTab === 2 && (
                    <motion.div
                      key="tab2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 min-h-[340px]">
                        {Object.entries(deals).map(([column, items]) => {
                          const total = (
                            items.reduce((acc, d) => acc + d.value, 0) / 1000
                          ).toFixed(1);
                          return (
                            <div
                              key={column}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={() => handleDrop(column)}
                              className="rounded-xl border border-white/10 bg-white/5 p-3 flex flex-col gap-2 transition-colors"
                            >
                              <div className="flex items-center justify-between text-xs text-muted pb-1 border-b border-white/5">
                                <span className="font-semibold text-white">{column}</span>
                                <span>${total}k</span>
                              </div>

                              <div className="flex flex-col gap-2 flex-1">
                                {items.map((deal) => (
                                  <div
                                    key={deal.id}
                                    draggable
                                    onDragStart={() => handleDragStart(column, deal.id)}
                                    className="cursor-grab active:cursor-grabbing rounded-lg border border-white/10 bg-[#242323] p-2.5 text-xs text-white transition-all hover:scale-[1.02] shadow-sm"
                                  >
                                    <strong className="block font-medium">{deal.title}</strong>
                                    <span className="text-[11px] text-muted">
                                      {deal.client} · ${deal.value.toLocaleString()}
                                    </span>
                                    <div className="mt-2 h-1 w-full rounded-full bg-white/10 overflow-hidden">
                                      <div
                                        className="h-full bg-white transition-all duration-500"
                                        style={{ width: `${deal.progress}%` }}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <p className="mt-2 text-[11px] text-muted">
                        Tip: Drag and drop cards between columns to update stage and progress.
                      </p>
                    </motion.div>
                  )}

                  {/* TAB 3: Access Control Matrix */}
                  {activeTab === 3 && (
                    <motion.div
                      key="tab3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <table className="w-full text-xs text-left">
                        <thead>
                          <tr className="border-b border-white/10 text-muted">
                            <th className="pb-2 font-normal">Permission</th>
                            <th className="pb-2 font-normal text-center">Admin</th>
                            <th className="pb-2 font-normal text-center">Editor</th>
                            <th className="pb-2 font-normal text-center">Viewer</th>
                          </tr>
                        </thead>
                        <tbody>
                          {permissions.map((p, idx) => (
                            <tr key={idx} className="border-b border-white/5">
                              <td className="py-2.5 font-medium text-white">{p.name}</td>
                              {(["a", "e", "v"] as const).map((roleKey) => {
                                const isOn = p[roleKey];
                                return (
                                  <td key={roleKey} className="py-2.5 text-center">
                                    <button
                                      onClick={() => {
                                        sound.play("pop");
                                        setPermissions((prev) => {
                                          const next = [...prev];
                                          next[idx] = { ...next[idx], [roleKey]: !isOn };
                                          return next;
                                        });
                                      }}
                                      className={`relative inline-flex h-4 w-7 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                                        isOn ? "bg-white" : "bg-white/20"
                                      }`}
                                    >
                                      <span
                                        className={`pointer-events-none inline-block h-3 w-3 transform rounded-full shadow transition duration-200 ${
                                          isOn ? "translate-x-3 bg-black" : "translate-x-0 bg-white"
                                        }`}
                                      />
                                    </button>
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* App Right Detail Panel (Active User + Todos) */}
            <aside className="hidden lg:flex flex-col border-l border-white/10 bg-white/[0.02] p-5 min-w-0">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-semibold text-white">
                <span>User Details</span>
                <span className="text-[10px] text-muted">Live sync</span>
              </div>

              {/* Profile Card */}
              <div className="mt-4 flex items-center gap-3">
                <span
                  className="grid h-12 w-12 place-items-center rounded-full text-sm font-bold text-white shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, hsl(${selectedUser.hue} 65% 58%), hsl(${selectedUser.hue + 40} 55% 32%))`,
                  }}
                >
                  {selectedUser.name.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <strong className="block text-sm font-medium text-white leading-tight">
                    {selectedUser.name}
                  </strong>
                  <span className="text-[11px] text-muted">{selectedUser.email}</span>
                  <div className="mt-1 flex gap-1">
                    <span className="rounded bg-white/15 px-1.5 py-0.2 text-[9px] text-white">
                      {selectedUser.role}
                    </span>
                    <span className="rounded bg-emerald/20 px-1.5 py-0.2 text-[9px] text-emerald">
                      {selectedUser.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-white">
                  <div className="flex items-center gap-2">
                    <BarChart2 className="h-4 w-4 text-muted" />
                    <div>
                      <p className="font-medium">Owned Deals</p>
                      <span className="text-[10px] text-muted">{selectedUser.deals} active deals</span>
                    </div>
                  </div>
                  <span className="text-[10px] underline text-muted cursor-pointer hover:text-white">
                    View
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-white">
                  <div className="flex items-center gap-2">
                    <FolderKanban className="h-4 w-4 text-muted" />
                    <div>
                      <p className="font-medium">Active Projects</p>
                      <span className="text-[10px] text-muted">{selectedUser.projects} projects</span>
                    </div>
                  </div>
                  <span className="text-[10px] underline text-muted cursor-pointer hover:text-white">
                    View
                  </span>
                </div>
              </div>

              {/* Todo List Component */}
              <div className="mt-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-muted mb-2">
                    <span className="font-medium text-white">To-Do Lists</span>
                    <span>
                      {todos.filter((t) => t.done).length}/{todos.length} done
                    </span>
                  </div>

                  <div className="space-y-1.5 max-h-[140px] overflow-auto">
                    {todos.map((todo) => (
                      <button
                        key={todo.id}
                        onClick={() => {
                          sound.play("pop");
                          setTodos(
                            todos.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t))
                          );
                        }}
                        className="w-full text-left flex items-start gap-2 rounded-lg border border-white/5 bg-white/5 p-2 text-xs transition-colors hover:bg-white/10"
                      >
                        <span
                          className={`mt-0.5 grid h-3.5 w-3.5 place-items-center rounded-full border transition-all ${
                            todo.done ? "bg-white border-white text-black" : "border-white/40"
                          }`}
                        >
                          {todo.done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                        </span>
                        <span className={`text-[11px] leading-tight ${todo.done ? "line-through text-muted" : "text-white"}`}>
                          {todo.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add Todo Form */}
                <form onSubmit={handleAddTodo} className="mt-3 flex gap-1">
                  <input
                    type="text"
                    value={newTodoText}
                    onChange={(e) => setNewTodoText(e.target.value)}
                    placeholder="Add a task..."
                    className="flex-1 rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-xs text-white outline-none placeholder:text-muted"
                  />
                  <button
                    type="submit"
                    className="grid h-7 w-7 place-items-center rounded-lg bg-white text-black hover:bg-white/90"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
