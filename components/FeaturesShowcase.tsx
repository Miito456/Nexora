"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { sound } from "@/lib/audio";
import { USERS, INITIAL_DEALS, INITIAL_PERMISSIONS, type User } from "@/lib/data";
import { SearchIcon, BellIcon } from "@/components/Icons";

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

  // Subtle perspective tilt tracking
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotateY(x * 2.5);
    setRotateX(-y * 2.5);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const tabLabels = [
    "01 / Directory & Roles",
    "02 / Activity Log",
    "03 / Deals Pipeline",
    "04 / Permission Matrix",
  ];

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
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#d97736", "#eb9e68", "#f4f1ea", "#b8b1a6"],
      });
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
    <section id="workspace" className="relative border-b border-line py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,100%-32px)] sm:w-[min(1240px,100%-48px)]">
        {/* Section Head (No eyebrow pill, product-accurate title) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end mb-10">
          <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] font-normal tracking-tight text-ink leading-[1.04]">
            Inspect the workspace before your team moves in.
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary max-w-md md:justify-self-end leading-relaxed">
            Search the roster, drag deals between stages, toggle role permissions, and check off
            tasks directly in this live sandbox.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="relative flex overflow-x-auto border-b border-line pb-px">
          {tabLabels.map((tab, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  sound.play("click");
                  setActiveTab(idx);
                }}
                className={`relative shrink-0 px-5 py-3 font-mono text-xs sm:text-[13px] transition-colors ${
                  isActive ? "text-ink font-medium" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab}
                {isActive && (
                  <motion.div
                    layoutId="workspace-tab-rule"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-copper"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Console Container over Alpine Lake Backdrop */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative mt-8 overflow-hidden rounded-[4px] border border-line py-6 sm:py-12 px-3 sm:px-8 transition-transform duration-500 ease-out"
          style={{
            transform: `perspective(1600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          }}
        >
          {/* Background Photo */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/lake.jpg"
              alt="Mountain lake surrounded by evergreens"
              fill
              className="object-cover brightness-40"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-canvas/65" />
          </div>

          {/* Solid Opaque Workspace Frame (No backdrop-blur glassmorphism) */}
          <div className="relative z-10 mx-auto grid h-[580px] w-full max-w-[1080px] grid-cols-1 md:grid-cols-[64px_1fr] lg:grid-cols-[64px_1fr_300px] overflow-hidden rounded-[4px] border border-line-bright bg-surface shadow-2xl">
            {/* Sidebar Navigation (Monogram codes, no Lucide icon tiles) */}
            <aside className="hidden md:flex flex-col items-center gap-2 border-r border-line bg-canvas-subtle py-4">
              <div className="mb-4 font-display text-xl text-ink border-b border-line pb-3 w-full text-center">
                N
              </div>
              {[
                { code: "01", label: "Directory", tab: 0 },
                { code: "02", label: "Activity", tab: 1 },
                { code: "03", label: "Deals", tab: 2 },
                { code: "04", label: "Access", tab: 3 },
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    sound.play("click");
                    setActiveTab(item.tab);
                  }}
                  className={`flex h-9 w-10 items-center justify-center rounded-[2px] font-mono text-xs transition-colors ${
                    activeTab === item.tab
                      ? "bg-copper text-paper-ink font-medium"
                      : "text-ink-muted hover:bg-surface-raised hover:text-ink"
                  }`}
                  title={item.label}
                  aria-label={item.label}
                >
                  {item.code}
                </button>
              ))}
            </aside>

            {/* Main View */}
            <div className="flex flex-col min-w-0 bg-surface">
              {/* Topbar */}
              <div className="flex items-center justify-between border-b border-line bg-canvas-subtle px-5 py-3.5">
                <h3 className="text-sm sm:text-base font-medium text-ink">
                  {activeTab === 0 && "Member Directory"}
                  {activeTab === 1 && "Activity Log"}
                  {activeTab === 2 && "Deals Pipeline"}
                  {activeTab === 3 && "Permission Matrix"}
                </h3>

                <div className="flex items-center gap-2.5">
                  {activeTab === 0 && (
                    <div className="flex items-center gap-2 rounded-[3px] border border-line-bright bg-canvas px-2.5 py-1.5 text-xs text-ink">
                      <SearchIcon className="h-3.5 w-3.5 text-ink-muted" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search users..."
                        className="w-24 sm:w-40 bg-transparent outline-none placeholder:text-ink-muted"
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => sound.play("pop")}
                    aria-label="Notifications"
                    className="relative grid h-8 w-8 place-items-center rounded-[3px] border border-line-bright bg-canvas text-ink-secondary hover:text-ink"
                  >
                    <BellIcon className="h-4 w-4" />
                    {/* Static status dot (no animate-ping) */}
                    <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-copper" />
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
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      {/* Filter Buttons */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {["All", "Admin", "Editor", "Viewer"].map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => {
                              sound.play("click");
                              setRoleFilter(r);
                            }}
                            className={`rounded-[3px] px-3 py-1 font-mono text-xs transition-colors ${
                              roleFilter === r
                                ? "bg-paper text-paper-ink font-medium"
                                : "border border-line-bright bg-canvas-subtle text-ink-secondary hover:text-ink"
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

                      <p className="text-xs text-ink-muted mb-3">
                        Showing <strong className="text-ink">{filteredUsers.length}</strong> members.
                        Select a row to inspect details.
                      </p>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs min-w-[440px]">
                          <thead>
                            <tr className="border-b border-line text-ink-muted font-mono">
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
                                  className={`border-b border-line cursor-pointer transition-colors ${
                                    isSelected ? "bg-surface-raised" : "hover:bg-canvas-subtle"
                                  }`}
                                >
                                  <td className="py-2.5 flex items-center gap-2.5">
                                    <span
                                      className="grid h-6 w-6 place-items-center rounded-[2px] border border-line-bright font-mono text-[9px] font-medium text-ink"
                                      style={{ backgroundColor: u.tone }}
                                    >
                                      {u.name.slice(0, 2).toUpperCase()}
                                    </span>
                                    <span className="font-medium text-ink">{u.name}</span>
                                  </td>
                                  <td className="py-2.5 text-ink-secondary">{u.email}</td>
                                  <td className="py-2.5">
                                    <span
                                      className={`rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                                        u.role === "Admin"
                                          ? "bg-copper text-paper-ink"
                                          : "border border-line-bright bg-canvas-subtle text-ink"
                                      }`}
                                    >
                                      {u.role}
                                    </span>
                                  </td>
                                  <td className="py-2.5 text-ink-muted font-mono text-[11px]">{u.last}</td>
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
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-[3px] border border-line bg-canvas-subtle p-3">
                          <span className="text-xs text-ink-muted">Active today</span>
                          <strong className="block text-xl font-mono font-medium text-ink mt-0.5">
                            128
                          </strong>
                          <span className="text-[11px] font-mono text-moss">+12% vs last week</span>
                        </div>
                        <div className="rounded-[3px] border border-line bg-canvas-subtle p-3">
                          <span className="text-xs text-ink-muted">Sessions</span>
                          <strong className="block text-xl font-mono font-medium text-ink mt-0.5">
                            3,420
                          </strong>
                          <span className="text-[11px] font-mono text-moss">+8% growth</span>
                        </div>
                        <div className="rounded-[3px] border border-line bg-canvas-subtle p-3">
                          <span className="text-xs text-ink-muted">Avg. session</span>
                          <strong className="block text-xl font-mono font-medium text-ink mt-0.5">
                            42m
                          </strong>
                          <span className="text-[11px] font-mono text-moss">+4% steady</span>
                        </div>
                      </div>

                      <div className="relative rounded-[3px] border border-line bg-canvas-subtle p-4">
                        <div className="flex items-center justify-between text-xs text-ink-secondary mb-3">
                          <span className="font-medium text-ink">Team engagement</span>
                          <span className="font-mono">Last 12 weeks</span>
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
                          <svg
                            className="h-full w-full"
                            viewBox={`0 0 ${chartW} ${chartH}`}
                            preserveAspectRatio="none"
                          >
                            <defs>
                              <linearGradient id="copperArea" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#d97736" stopOpacity="0.28" />
                                <stop offset="100%" stopColor="#d97736" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <path
                              d={`${chartD} L${chartW},${chartH} L0,${chartH} Z`}
                              fill="url(#copperArea)"
                            />
                            <path d={chartD} fill="none" stroke="#eb9e68" strokeWidth="2" />
                          </svg>

                          {chartHover && (
                            <>
                              <div
                                className="absolute top-0 bottom-0 w-[1px] bg-copper-soft pointer-events-none"
                                style={{ left: `${chartHover.x}px` }}
                              />
                              <div
                                className="absolute -top-7 -translate-x-1/2 rounded-[2px] bg-canvas border border-line-bright px-2 py-1 font-mono text-[11px] text-ink shadow-xl pointer-events-none whitespace-nowrap"
                                style={{ left: `${chartHover.x}px` }}
                              >
                                W{chartHover.week}: {chartHover.val}k sessions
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
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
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
                              className="rounded-[3px] border border-line bg-canvas-subtle p-3 flex flex-col gap-2"
                            >
                              <div className="flex items-center justify-between text-xs pb-2 border-b border-line">
                                <span className="font-medium text-ink">{column}</span>
                                <span className="font-mono text-copper-soft">${total}k</span>
                              </div>

                              <div className="flex flex-col gap-2 flex-1">
                                {items.map((deal) => (
                                  <div
                                    key={deal.id}
                                    draggable
                                    onDragStart={() => handleDragStart(column, deal.id)}
                                    className="cursor-grab active:cursor-grabbing rounded-[3px] border border-line-bright bg-surface-raised p-2.5 text-xs text-ink transition-colors hover:border-copper"
                                  >
                                    <strong className="block font-medium">{deal.title}</strong>
                                    <span className="text-[11px] text-ink-secondary">
                                      {deal.client} · ${deal.value.toLocaleString()}
                                    </span>
                                    <div className="mt-2 h-1 w-full bg-canvas overflow-hidden">
                                      <div
                                        className="h-full bg-copper transition-all duration-300"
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
                      <p className="mt-3 text-xs text-ink-muted">
                        Drag cards between columns to recalculate stage totals.
                      </p>
                    </motion.div>
                  )}

                  {/* TAB 3: Access Control Matrix */}
                  {activeTab === 3 && (
                    <motion.div
                      key="tab3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      <table className="w-full text-xs text-left">
                        <thead>
                          <tr className="border-b border-line text-ink-muted font-mono">
                            <th className="pb-2 font-normal">Capability</th>
                            <th className="pb-2 font-normal text-center">Admin</th>
                            <th className="pb-2 font-normal text-center">Editor</th>
                            <th className="pb-2 font-normal text-center">Viewer</th>
                          </tr>
                        </thead>
                        <tbody>
                          {permissions.map((p, idx) => (
                            <tr key={idx} className="border-b border-line">
                              <td className="py-2.5 font-medium text-ink">{p.name}</td>
                              {(["a", "e", "v"] as const).map((roleKey) => {
                                const isOn = p[roleKey];
                                return (
                                  <td key={roleKey} className="py-2.5 text-center">
                                    <button
                                      type="button"
                                      role="switch"
                                      aria-checked={isOn}
                                      aria-label={`${p.name} (${roleKey})`}
                                      onClick={() => {
                                        sound.play("pop");
                                        setPermissions((prev) => {
                                          const next = [...prev];
                                          next[idx] = { ...next[idx], [roleKey]: !isOn };
                                          return next;
                                        });
                                      }}
                                      className={`relative inline-flex h-4 w-7 shrink-0 cursor-pointer rounded-[2px] border transition-colors ${
                                        isOn
                                          ? "border-copper bg-copper"
                                          : "border-line-bright bg-canvas"
                                      }`}
                                    >
                                      <span
                                        className={`pointer-events-none inline-block h-3 w-3 transform rounded-[1px] transition-transform ${
                                          isOn
                                            ? "translate-x-3 bg-paper-ink"
                                            : "translate-x-0 bg-ink-secondary"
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

            {/* Right Detail Panel */}
            <aside className="hidden lg:flex flex-col border-l border-line bg-canvas-subtle p-5 min-w-0">
              <div className="flex items-center justify-between pb-3 border-b border-line text-xs font-medium text-ink">
                <span>Member Details</span>
                <span className="font-mono text-[11px] text-ink-muted">Synced</span>
              </div>

              {/* Profile Header */}
              <div className="mt-4 flex items-center gap-3">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-[3px] border border-line-bright font-mono text-sm font-medium text-ink"
                  style={{ backgroundColor: selectedUser.tone }}
                >
                  {selectedUser.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <strong className="block text-sm font-medium text-ink leading-tight truncate">
                    {selectedUser.name}
                  </strong>
                  <span className="text-xs text-ink-muted block truncate">{selectedUser.email}</span>
                  <div className="mt-1.5 flex gap-1.5 font-mono text-[10px]">
                    <span className="rounded-[2px] border border-line-bright bg-surface px-1.5 py-0.5 text-ink">
                      {selectedUser.role}
                    </span>
                    <span className="rounded-[2px] bg-surface px-1.5 py-0.5 text-moss">
                      {selectedUser.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Typographic Metrics (No icon tiles) */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-[3px] border border-line bg-surface p-2.5">
                  <span className="block text-[11px] text-ink-muted">Owned deals</span>
                  <strong className="font-mono text-lg font-medium text-ink">
                    {selectedUser.deals}
                  </strong>
                </div>
                <div className="rounded-[3px] border border-line bg-surface p-2.5">
                  <span className="block text-[11px] text-ink-muted">Active projects</span>
                  <strong className="font-mono text-lg font-medium text-ink">
                    {selectedUser.projects}
                  </strong>
                </div>
              </div>

              {/* Todo List */}
              <div className="mt-5 flex-1 flex flex-col justify-between min-h-0">
                <div className="min-h-0 flex flex-col">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-medium text-ink">Tasks</span>
                    <span className="font-mono text-ink-muted">
                      {todos.filter((t) => t.done).length}/{todos.length} done
                    </span>
                  </div>

                  <div className="space-y-1.5 max-h-[155px] overflow-auto">
                    {todos.map((todo) => (
                      <button
                        key={todo.id}
                        type="button"
                        onClick={() => {
                          sound.play("pop");
                          setTodos(
                            todos.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t))
                          );
                        }}
                        className="w-full text-left flex items-start gap-2 rounded-[2px] border border-line bg-surface p-2 text-xs transition-colors hover:border-line-bright"
                      >
                        <span
                          className={`mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[2px] border font-mono text-[10px] leading-none ${
                            todo.done
                              ? "bg-copper border-copper text-paper-ink"
                              : "border-line-bright text-transparent"
                          }`}
                        >
                          ✓
                        </span>
                        <span
                          className={`text-xs leading-snug ${
                            todo.done ? "line-through text-ink-muted" : "text-ink"
                          }`}
                        >
                          {todo.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add Todo Form */}
                <form onSubmit={handleAddTodo} className="mt-3 flex gap-1.5">
                  <input
                    type="text"
                    value={newTodoText}
                    onChange={(e) => setNewTodoText(e.target.value)}
                    placeholder="Add a task..."
                    className="flex-1 rounded-[3px] border border-line-bright bg-canvas px-2.5 py-1.5 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-copper"
                  />
                  <button
                    type="submit"
                    aria-label="Add task"
                    className="grid h-8 w-8 place-items-center rounded-[3px] bg-paper text-sm font-semibold text-paper-ink hover:bg-copper-soft transition-colors"
                  >
                    +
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
