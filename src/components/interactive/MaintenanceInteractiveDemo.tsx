import React, { useState } from 'react';
import { Wrench, ShieldAlert, CheckCircle, Clock, Pause, AlertCircle, ArrowUpRight, Camera, Filter, RotateCcw } from 'lucide-react';

type MaintenanceCategory = 'General' | 'Technical';
type MaintenancePriority = 'Low' | 'Medium' | 'High' | 'Critical';
type MaintenanceStatus = 'Pending' | 'Assigned' | 'In Progress' | 'Paused' | 'Escalated' | 'Resolved';

interface MaintenanceTask {
  id: string;
  ticketNumber: string;
  category: MaintenanceCategory;
  issueType: string;
  location: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  reportedAt: string;
  notes?: string;
  pauseReason?: string;
  escalationNote?: string;
}

const INITIAL_TASKS: MaintenanceTask[] = [
  {
    id: 't-1',
    ticketNumber: 'MNT-2026-081',
    category: 'Technical',
    issueType: 'Projector HDMI Signal Loss',
    location: 'Tech Bldg - Room 304',
    priority: 'High',
    status: 'In Progress',
    reportedAt: '10:20 AM',
    notes: 'Image flashes pink and disconnects every few minutes.'
  },
  {
    id: 't-2',
    ticketNumber: 'MNT-2026-082',
    category: 'General',
    issueType: 'Door Hinge Jammed',
    location: 'Library 2nd Floor',
    priority: 'Medium',
    status: 'Pending',
    reportedAt: '11:05 AM',
    notes: 'Students cannot fully close emergency door.'
  },
  {
    id: 't-3',
    ticketNumber: 'MNT-2026-079',
    category: 'Technical',
    issueType: 'Split-Type AC Compressor Noise',
    location: 'Admin Office Rm 102',
    priority: 'Critical',
    status: 'Paused',
    reportedAt: '08:45 AM',
    notes: 'Unit producing sharp grinding sound and minimal cooling.',
    pauseReason: 'Awaiting OEM replacement fan belt from authorized distributor.'
  }
];

export const MaintenanceInteractiveDemo: React.FC = () => {
  const [tasks, setTasks] = useState<MaintenanceTask[]>(INITIAL_TASKS);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(INITIAL_TASKS[0].id);
  const [activeTab, setActiveTab] = useState<'tracker' | 'report'>('tracker');

  // New report form states
  const [newCategory, setNewCategory] = useState<MaintenanceCategory>('General');
  const [newIssueType, setNewIssueType] = useState('Restroom Leaking Faucet');
  const [newLocation, setNewLocation] = useState('Student Center 1F');
  const [newPriority, setNewPriority] = useState<MaintenancePriority>('Medium');
  const [newDescription, setNewDescription] = useState('Faucet does not shut off completely, wasting water.');
  const [simulatedPhotoAttached, setSimulatedPhotoAttached] = useState(true);

  // Quick Action Modal states for Staff (Pause / Escalate)
  const [actionModal, setActionModal] = useState<'pause' | 'escalate' | null>(null);
  const [reasonInput, setReasonInput] = useState('');

  const selectedTask = tasks.find(t => t.id === selectedTaskId) || tasks[0];

  const generalIssues = [
    'Restroom Leaking Faucet',
    'Broken Chair / Desk',
    'Door Lock Malfunction',
    'Ceiling Tile Displaced',
    'Window Latch Jammed'
  ];

  const technicalIssues = [
    'Projector HDMI Signal Loss',
    'Split-Type AC Error',
    'Wall Socket / Outlet Spark',
    'Ethernet Port Loose',
    'Auditorium Sound System Glitch'
  ];

  const handleCategoryChange = (cat: MaintenanceCategory) => {
    setNewCategory(cat);
    setNewIssueType(cat === 'General' ? generalIssues[0] : technicalIssues[0]);
  };

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: MaintenanceTask = {
      id: `t-${Date.now()}`,
      ticketNumber: `MNT-2026-${Math.floor(100 + Math.random() * 900)}`,
      category: newCategory,
      issueType: newIssueType,
      location: newLocation,
      priority: newPriority,
      status: 'Pending',
      reportedAt: 'Just now',
      notes: newDescription
    };

    setTasks([newTask, ...tasks]);
    setSelectedTaskId(newTask.id);
    setActiveTab('tracker');
  };

  const updateStatus = (newStatus: MaintenanceStatus) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === selectedTaskId
          ? {
              ...t,
              status: newStatus,
              pauseReason: newStatus !== 'Paused' ? undefined : t.pauseReason,
              escalationNote: newStatus !== 'Escalated' ? undefined : t.escalationNote
            }
          : t
      )
    );
  };

  const confirmSpecialAction = () => {
    if (!reasonInput.trim()) return;

    if (actionModal === 'pause') {
      setTasks(prev =>
        prev.map(t =>
          t.id === selectedTaskId
            ? { ...t, status: 'Paused', pauseReason: reasonInput }
            : t
        )
      );
    } else if (actionModal === 'escalate') {
      setTasks(prev =>
        prev.map(t =>
          t.id === selectedTaskId
            ? { ...t, status: 'Escalated', escalationNote: reasonInput, priority: 'Critical' }
            : t
        )
      );
    }
    setActionModal(null);
    setReasonInput('');
  };

  const resetDemo = () => {
    setTasks(INITIAL_TASKS);
    setSelectedTaskId(INITIAL_TASKS[0].id);
  };

  return (
    <div className="w-full bg-[#111111] border border-[#262626] rounded-xl overflow-hidden font-sans shadow-2xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[#222222] bg-[#161616] gap-3">
        <div className="flex items-center gap-3">
          <Wrench className="w-4 h-4 text-neutral-300" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">Interactive UX Prototype</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#262626] text-neutral-300 font-mono">Mobile & Staff Flow</span>
            </div>
            <p className="text-sm font-medium text-white">QCU Maintenance Reporting & Staff Triage</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-[#0d0d0d] p-0.5 rounded-lg border border-[#282828]">
            <button
              onClick={() => setActiveTab('tracker')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'tracker'
                  ? 'bg-neutral-200 text-neutral-900 font-semibold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Task Dashboard
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'report'
                  ? 'bg-neutral-200 text-neutral-900 font-semibold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              + File Report
            </button>
          </div>

          <button
            onClick={resetDemo}
            title="Reset simulation data"
            className="p-1.5 rounded-lg border border-[#282828] text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {activeTab === 'tracker' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Task Queue List (5 cols) */}
          <div className="lg:col-span-5 p-4 border-b lg:border-b-0 lg:border-r border-[#222222] bg-[#141414]">
            <div className="flex items-center justify-between pb-3 border-b border-[#242424] mb-3">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Active Queue</span>
              <span className="text-xs font-mono text-neutral-400">{tasks.length} tickets</span>
            </div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {tasks.map(task => {
                const isSelected = task.id === selectedTaskId;
                return (
                  <button
                    key={task.id}
                    onClick={() => setSelectedTaskId(task.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      isSelected
                        ? 'bg-[#1e1e1e] border-neutral-400 text-white shadow-md'
                        : 'bg-[#171717] border-[#262626] text-neutral-300 hover:border-[#383838]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-1">
                      <span>{task.ticketNumber}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-medium ${
                          task.priority === 'Critical'
                            ? 'bg-rose-950/80 text-rose-300 border border-rose-800/60'
                            : task.priority === 'High'
                            ? 'bg-amber-950/80 text-amber-300 border border-amber-800/60'
                            : 'bg-[#222] text-neutral-300'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-white line-clamp-1">{task.issueType}</p>
                    <p className="text-[11px] text-neutral-400 mt-0.5 truncate">{task.location}</p>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#252525] text-[10px] font-mono">
                      <span className="text-neutral-400">{task.category}</span>
                      <span
                        className={`font-medium ${
                          task.status === 'Resolved'
                            ? 'text-emerald-400'
                            : task.status === 'In Progress'
                            ? 'text-sky-400'
                            : task.status === 'Paused'
                            ? 'text-amber-400'
                            : task.status === 'Escalated'
                            ? 'text-rose-400'
                            : 'text-neutral-400'
                        }`}
                      >
                        ● {task.status}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Task Details & Staff Controls (7 cols) */}
          <div className="lg:col-span-7 p-4 sm:p-6 bg-[#111111] flex flex-col justify-between">
            <div>
              {/* Ticket header */}
              <div className="flex items-start justify-between pb-4 border-b border-[#222222]">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-neutral-400">{selectedTask.ticketNumber}</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#1c1c1c] border border-[#2a2a2a] text-neutral-300">
                      {selectedTask.category} Maintenance
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white">{selectedTask.issueType}</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">{selectedTask.location}</p>
                </div>

                <div className="text-right">
                  <span className="text-[11px] font-mono text-neutral-400 block">Reported</span>
                  <span className="text-xs font-mono text-white">{selectedTask.reportedAt}</span>
                </div>
              </div>

              {/* Progress Pipeline Visualization - Demonstrating Eve's "Visible status tracking" */}
              <div className="py-5 border-b border-[#222222]">
                <p className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
                  Status Progression Pipeline
                </p>
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  {(['Pending', 'Assigned', 'In Progress', 'Resolved'] as MaintenanceStatus[]).map((stage, idx) => {
                    const stages: MaintenanceStatus[] = ['Pending', 'Assigned', 'In Progress', 'Resolved'];
                    const currentIdx = stages.indexOf(selectedTask.status as MaintenanceStatus);
                    const isPassed = currentIdx >= idx;
                    const isCurrent = selectedTask.status === stage;

                    return (
                      <div
                        key={stage}
                        className={`p-2 rounded border text-xs font-mono transition-all ${
                          isCurrent
                            ? 'bg-neutral-100 text-neutral-900 border-white font-semibold'
                            : isPassed
                            ? 'bg-[#181818] text-neutral-300 border-[#282828]'
                            : 'bg-[#121212] text-neutral-600 border-[#1f1f1f]'
                        }`}
                      >
                        <div className="text-[10px] text-neutral-500 mb-0.5">0{idx + 1}</div>
                        <div>{stage}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Special Status Notifications (Paused or Escalated) */}
                {selectedTask.status === 'Paused' && (
                  <div className="mt-3 p-3 rounded-lg bg-amber-950/40 border border-amber-800/60 text-amber-300 text-xs flex items-start gap-2">
                    <Pause className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Task Paused: </span>
                      <span>{selectedTask.pauseReason || 'Pending parts or scheduled clearance.'}</span>
                    </div>
                  </div>
                )}

                {selectedTask.status === 'Escalated' && (
                  <div className="mt-3 p-3 rounded-lg bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Escalated to Admin: </span>
                      <span>{selectedTask.escalationNote || 'High severity or requires budget approval.'}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Reported details */}
              <div className="py-4 space-y-2 text-xs text-neutral-300 border-b border-[#222222]">
                <span className="font-mono text-neutral-400 block text-[11px]">User Description & Evidence</span>
                <p className="bg-[#161616] p-3 rounded-lg border border-[#242424] text-neutral-300">
                  {selectedTask.notes || 'No description provided.'}
                </p>
              </div>
            </div>

            {/* Staff Resolution & Exception Handling Controls - Demonstrating "Pause and Escalate" */}
            <div className="pt-4 space-y-2.5">
              <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
                Staff Task Management Actions
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => updateStatus('Assigned')}
                  className="px-2.5 py-1.5 rounded-lg border border-[#2a2a2a] bg-[#161616] hover:bg-[#202020] text-xs font-medium text-white transition-colors"
                >
                  Assign Staff
                </button>
                <button
                  onClick={() => updateStatus('In Progress')}
                  className="px-2.5 py-1.5 rounded-lg border border-[#2a2a2a] bg-[#161616] hover:bg-[#202020] text-xs font-medium text-sky-300 transition-colors"
                >
                  Start Work
                </button>
                <button
                  onClick={() => {
                    setActionModal('pause');
                    setReasonInput('');
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-[#2a2a2a] bg-[#161616] hover:bg-[#202020] text-xs font-medium text-amber-300 transition-colors"
                >
                  Pause Task...
                </button>
                <button
                  onClick={() => {
                    setActionModal('escalate');
                    setReasonInput('');
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-[#2a2a2a] bg-[#161616] hover:bg-[#202020] text-xs font-medium text-rose-300 transition-colors"
                >
                  Escalate...
                </button>
              </div>

              <button
                onClick={() => updateStatus('Resolved')}
                className="w-full py-2 rounded-lg bg-white hover:bg-neutral-200 text-black font-semibold text-xs tracking-wide uppercase transition-colors flex items-center justify-center gap-1.5"
              >
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Mark Ticket as Resolved</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* New Report Tab - Demonstrates Eve's "Category-first routing" */
        <form onSubmit={handleCreateReport} className="p-4 sm:p-6 max-w-xl mx-auto space-y-4">
          <div className="border-b border-[#242424] pb-3">
            <h3 className="text-sm font-semibold text-white">Category-First Issue Filing</h3>
            <p className="text-xs text-neutral-400">
              Users choose General or Technical Maintenance upfront, routing directly to the right campus crew.
            </p>
          </div>

          {/* Category Selector */}
          <div>
            <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1.5">
              1. Primary Category
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['General', 'Technical'] as MaintenanceCategory[]).map(cat => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    newCategory === cat
                      ? 'bg-white text-neutral-900 border-white font-semibold shadow-md'
                      : 'bg-[#161616] text-neutral-300 border-[#262626] hover:border-neutral-500'
                  }`}
                >
                  <p className="text-xs font-medium">{cat} Maintenance</p>
                  <p className="text-[10px] opacity-70 mt-0.5">
                    {cat === 'General' ? 'Carpentry, plumbing, fixtures' : 'Electronics, AC, network ports'}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Issue Type */}
          <div>
            <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1.5">
              2. Specific Issue Type
            </label>
            <select
              value={newIssueType}
              onChange={e => setNewIssueType(e.target.value)}
              className="w-full bg-[#161616] border border-[#262626] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-neutral-400"
            >
              {(newCategory === 'General' ? generalIssues : technicalIssues).map(issue => (
                <option key={issue} value={issue}>
                  {issue}
                </option>
              ))}
            </select>
          </div>

          {/* Location & Priority */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1.5">
                3. Campus Location
              </label>
              <input
                type="text"
                value={newLocation}
                onChange={e => setNewLocation(e.target.value)}
                placeholder="e.g. Science Hall 401"
                required
                className="w-full bg-[#161616] border border-[#262626] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-neutral-400"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1.5">
                4. Priority
              </label>
              <select
                value={newPriority}
                onChange={e => setNewPriority(e.target.value as MaintenancePriority)}
                className="w-full bg-[#161616] border border-[#262626] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-neutral-400"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          {/* Description & Photo-based reporting */}
          <div>
            <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1.5">
              5. Description & Photo Evidence
            </label>
            <textarea
              rows={2}
              value={newDescription}
              onChange={e => setNewDescription(e.target.value)}
              className="w-full bg-[#161616] border border-[#262626] rounded-lg p-3 text-xs text-white focus:outline-none focus:border-neutral-400"
            />
            <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-400 bg-[#161616] p-2.5 rounded-lg border border-[#262626]">
              <span className="flex items-center gap-1.5 text-neutral-300">
                <Camera className="w-3.5 h-3.5" />
                <span>Single Photo Attachment: campus_fixture_evidence.jpg</span>
              </span>
              <span className="text-emerald-400 text-[10px] font-mono">Attached (1.2 MB)</span>
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('tracker')}
              className="px-4 py-2 rounded-lg border border-[#282828] text-xs text-neutral-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
            >
              Submit Ticket to {newCategory} Team
            </button>
          </div>
        </form>
      )}

      {/* Action Modal for Pause or Escalate */}
      {actionModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#161616] border border-[#333] rounded-xl p-5 max-w-md w-full font-sans shadow-2xl">
            <h4 className="text-sm font-semibold text-white mb-1">
              {actionModal === 'pause' ? 'Pause Maintenance Task' : 'Escalate to University Admin'}
            </h4>
            <p className="text-xs text-neutral-400 mb-3">
              {actionModal === 'pause'
                ? 'Provide operational reason for stalling work (e.g., spare parts order, safety delay).'
                : 'State why admin intervention or supplemental resources are required.'}
            </p>

            <textarea
              rows={3}
              value={reasonInput}
              onChange={e => setReasonInput(e.target.value)}
              placeholder="Enter mandatory reason or escalation context..."
              className="w-full bg-[#111] border border-[#2a2a2a] rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-neutral-400 mb-4"
            />

            <div className="flex justify-end gap-2 text-xs">
              <button
                onClick={() => setActionModal(null)}
                className="px-3 py-1.5 rounded-lg border border-[#2a2a2a] text-neutral-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={confirmSpecialAction}
                disabled={!reasonInput.trim()}
                className="px-4 py-1.5 rounded-lg bg-white text-black font-semibold hover:bg-neutral-200 transition-colors disabled:opacity-40"
              >
                Confirm {actionModal === 'pause' ? 'Pause' : 'Escalate'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
