import React, { useState } from 'react';
import { Calendar, UserCheck, Briefcase, Users, AlertOctagon, CheckCircle, Clock, ShieldCheck, ChevronRight, Search, PlusCircle, RotateCcw } from 'lucide-react';

type ServiceModule = 'counseling' | 'events' | 'ojt' | 'clubs';

interface CounselingRequest {
  id: string;
  studentName: string;
  studentId: string;
  preferredDate: string;
  preferredTime: string;
  sessionType: 'Academic Counseling' | 'Personal Well-being' | 'Career Guidance';
  status: 'Pending' | 'Approved' | 'Scheduled' | 'Rescheduled' | 'Cancelled';
  assignedCounselor?: string;
}

interface CampusEventItem {
  id: string;
  title: string;
  organizer: string;
  date: string;
  venue: string;
  category: 'Academic' | 'Institutional' | 'Community' | 'Recreation';
  status: 'Published' | 'Under Review' | 'Conflict Blocked';
}

interface OjtListingItem {
  id: string;
  company: string;
  position: string;
  workSetup: 'On-site' | 'Hybrid' | 'Remote';
  stipend: string;
  hoursPerWeek: number;
  duration: string;
  applicantsCount: number;
}

const INITIAL_COUNSELING: CounselingRequest[] = [
  {
    id: 'req-1',
    studentName: 'Julian Santos',
    studentId: '2022-10492',
    preferredDate: 'Oct 14, 2026',
    preferredTime: '10:00 AM',
    sessionType: 'Career Guidance',
    status: 'Scheduled',
    assignedCounselor: 'Dr. E. Gomez'
  },
  {
    id: 'req-2',
    studentName: 'Maria Theresa Cruz',
    studentId: '2023-04812',
    preferredDate: 'Oct 16, 2026',
    preferredTime: '02:30 PM',
    sessionType: 'Personal Well-being',
    status: 'Pending'
  },
  {
    id: 'req-3',
    studentName: 'Kyle Bautista',
    studentId: '2021-99214',
    preferredDate: 'Oct 17, 2026',
    preferredTime: '01:00 PM',
    sessionType: 'Academic Counseling',
    status: 'Approved',
    assignedCounselor: 'Prof. L. Ramos'
  }
];

const INITIAL_EVENTS: CampusEventItem[] = [
  {
    id: 'ev-1',
    title: 'University Tech Fair & Code Exhibit',
    organizer: 'College of Computer Studies',
    date: 'Oct 20, 2026',
    venue: 'University Gymnasium',
    category: 'Academic',
    status: 'Published'
  },
  {
    id: 'ev-2',
    title: 'Annual Student Org Leadership Summit',
    organizer: 'Supreme Student Council (SSC)',
    date: 'Oct 24, 2026',
    venue: 'Auditorium Hall B',
    category: 'Institutional',
    status: 'Published'
  }
];

const INITIAL_OJT: OjtListingItem[] = [
  {
    id: 'ojt-1',
    company: 'Accenture Philippines',
    position: 'Junior QA & Automation Trainee',
    workSetup: 'Hybrid',
    stipend: '₱12,000 / mo',
    hoursPerWeek: 32,
    duration: '400 Hours',
    applicantsCount: 18
  },
  {
    id: 'ojt-2',
    company: 'GCash (Mynt)',
    position: 'Product Operations & UI Support',
    workSetup: 'Hybrid',
    stipend: '₱14,000 / mo',
    hoursPerWeek: 40,
    duration: '500 Hours',
    applicantsCount: 29
  },
  {
    id: 'ojt-3',
    company: 'Quezon City IT Department',
    position: 'Frontend Systems Intern',
    workSetup: 'On-site',
    stipend: '₱8,500 / mo',
    hoursPerWeek: 30,
    duration: '350 Hours',
    applicantsCount: 12
  }
];

export const StudentServicesInteractiveDemo: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ServiceModule>('counseling');
  const [counselingList, setCounselingList] = useState<CounselingRequest[]>(INITIAL_COUNSELING);
  const [eventsList, setEventsList] = useState<CampusEventItem[]>(INITIAL_EVENTS);
  const [ojtList] = useState<OjtListingItem[]>(INITIAL_OJT);

  // Counseling form state
  const [studentName, setStudentName] = useState('Danica Romero');
  const [sessionType, setSessionType] = useState<'Academic Counseling' | 'Personal Well-being' | 'Career Guidance'>('Career Guidance');
  const [prefDate, setPrefDate] = useState('Oct 19, 2026');

  // Event booking clash simulation state
  const [eventDate, setEventDate] = useState('Oct 20, 2026');
  const [eventVenue, setEventVenue] = useState('University Gymnasium');
  const [eventTitle, setEventTitle] = useState('Freshmen Esports Championship');
  const [clashWarning, setClashWarning] = useState<string | null>(null);

  const handleBookCounseling = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: CounselingRequest = {
      id: `req-${Date.now()}`,
      studentName,
      studentId: `2024-${Math.floor(10000 + Math.random() * 90000)}`,
      preferredDate: prefDate,
      preferredTime: '11:00 AM',
      sessionType,
      status: 'Pending'
    };
    setCounselingList([newReq, ...counselingList]);
  };

  const updateCounselingStatus = (id: string, status: CounselingRequest['status']) => {
    setCounselingList(prev =>
      prev.map(item => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleFileEvent = (e: React.FormEvent) => {
    e.preventDefault();
    // Check if another published event already occupies venue on same date
    const hasConflict = eventsList.some(
      ev => ev.venue === eventVenue && ev.date === eventDate && ev.status === 'Published'
    );

    if (hasConflict) {
      setClashWarning(
        `Automated Schedule Conflict: "${eventVenue}" is already booked on ${eventDate}. System blocked publication to avoid double-booking.`
      );
      const blockedEvent: CampusEventItem = {
        id: `ev-${Date.now()}`,
        title: eventTitle,
        organizer: 'Esports Guild',
        date: eventDate,
        venue: eventVenue,
        category: 'Recreation',
        status: 'Conflict Blocked'
      };
      setEventsList([blockedEvent, ...eventsList]);
    } else {
      setClashWarning(null);
      const newEv: CampusEventItem = {
        id: `ev-${Date.now()}`,
        title: eventTitle,
        organizer: 'Esports Guild',
        date: eventDate,
        venue: eventVenue,
        category: 'Recreation',
        status: 'Published'
      };
      setEventsList([newEv, ...eventsList]);
    }
  };

  const resetDemo = () => {
    setCounselingList(INITIAL_COUNSELING);
    setEventsList(INITIAL_EVENTS);
    setClashWarning(null);
  };

  return (
    <div className="w-full bg-[#111111] border border-[#262626] rounded-xl overflow-hidden font-sans shadow-2xl">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[#222222] bg-[#161616] gap-3">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-4 h-4 text-neutral-300" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">Interactive UX Prototype</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#262626] text-neutral-300 font-mono">Unified Platform</span>
            </div>
            <p className="text-sm font-medium text-white">QCU Student Services Hub (4 Independent Offices)</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Navigation between the 3 primary interactive modules */}
          <div className="flex bg-[#0d0d0d] p-0.5 rounded-lg border border-[#282828] overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveModule('counseling')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                activeModule === 'counseling'
                  ? 'bg-neutral-200 text-neutral-900 font-semibold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Counseling Tracker</span>
            </button>
            <button
              onClick={() => setActiveModule('events')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                activeModule === 'events'
                  ? 'bg-neutral-200 text-neutral-900 font-semibold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Events & Conflict Blocking</span>
            </button>
            <button
              onClick={() => setActiveModule('ojt')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                activeModule === 'ojt'
                  ? 'bg-neutral-200 text-neutral-900 font-semibold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>OJT Directory</span>
            </button>
          </div>

          <button
            onClick={resetDemo}
            title="Reset simulation data"
            className="p-1.5 rounded-lg border border-[#282828] text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors text-xs shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Module 1: Counseling Tracker & Booking (Demonstrates "Visible Counseling Status") */}
      {activeModule === 'counseling' && (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Booking Form (5 cols) */}
          <div className="lg:col-span-5 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-[#222222] bg-[#141414]">
            <h4 className="text-sm font-semibold text-white mb-1">Book Counseling Appointment</h4>
            <p className="text-xs text-neutral-400 mb-4">
              Replaces walk-ins and informal social media scheduling with verified student queueing.
            </p>

            <form onSubmit={handleBookCounseling} className="space-y-3">
              <div>
                <label className="text-[11px] font-mono text-neutral-400 block mb-1">Student Full Name</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={e => setStudentName(e.target.value)}
                  required
                  className="w-full bg-[#181818] border border-[#282828] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-neutral-400"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-neutral-400 block mb-1">Counseling Service Type</label>
                <select
                  value={sessionType}
                  onChange={e => setSessionType(e.target.value as any)}
                  className="w-full bg-[#181818] border border-[#282828] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-neutral-400"
                >
                  <option value="Career Guidance">Career Guidance</option>
                  <option value="Academic Counseling">Academic Counseling</option>
                  <option value="Personal Well-being">Personal Well-being</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-mono text-neutral-400 block mb-1">Preferred Date</label>
                <input
                  type="text"
                  value={prefDate}
                  onChange={e => setPrefDate(e.target.value)}
                  className="w-full bg-[#181818] border border-[#282828] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-neutral-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 mt-2 rounded-lg bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
              >
                Submit Counseling Request
              </button>
            </form>
          </div>

          {/* Status Tracker & Administrative Progression (7 cols) */}
          <div className="lg:col-span-7 p-4 sm:p-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#222222] mb-3">
              <div>
                <h4 className="text-sm font-semibold text-white">Visible Counseling Status Tracker</h4>
                <p className="text-[11px] text-neutral-400">
                  Students aren't left guessing if staff saw their request.
                </p>
              </div>
              <span className="text-xs font-mono text-neutral-400">{counselingList.length} requests</span>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {counselingList.map(item => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-lg border border-[#262626] bg-[#161616] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-white">{item.studentName}</span>
                      <span className="text-[10px] font-mono text-neutral-500">ID: {item.studentId}</span>
                    </div>
                    <div className="text-[11px] text-neutral-400 flex items-center gap-2">
                      <span className="text-neutral-300">{item.sessionType}</span>
                      <span>•</span>
                      <span>{item.preferredDate}</span>
                      {item.assignedCounselor && (
                        <>
                          <span>•</span>
                          <span className="text-neutral-300 font-mono">Assigned: {item.assignedCounselor}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[11px] font-mono px-2 py-1 rounded ${
                        item.status === 'Scheduled'
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/60'
                          : item.status === 'Approved'
                          ? 'bg-sky-950/80 text-sky-300 border border-sky-800/60'
                          : item.status === 'Cancelled'
                          ? 'bg-rose-950/80 text-rose-300 border border-rose-800/60'
                          : 'bg-amber-950/80 text-amber-300 border border-amber-800/60'
                      }`}
                    >
                      {item.status}
                    </span>

                    {/* Quick status change toggles for staff */}
                    <div className="flex items-center gap-1 border-l border-[#282828] pl-2">
                      {item.status === 'Pending' && (
                        <button
                          onClick={() => updateCounselingStatus(item.id, 'Approved')}
                          className="px-2 py-1 rounded bg-[#242424] hover:bg-[#333] text-[10px] font-mono text-neutral-300"
                        >
                          Approve
                        </button>
                      )}
                      {item.status === 'Approved' && (
                        <button
                          onClick={() => updateCounselingStatus(item.id, 'Scheduled')}
                          className="px-2 py-1 rounded bg-[#242424] hover:bg-[#333] text-[10px] font-mono text-emerald-300"
                        >
                          Schedule
                        </button>
                      )}
                      {item.status !== 'Cancelled' && (
                        <button
                          onClick={() => updateCounselingStatus(item.id, 'Cancelled')}
                          className="px-2 py-1 rounded bg-[#242424] hover:bg-[#333] text-[10px] font-mono text-rose-400"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Module 2: Event Calendar & Conflict Blocking (Demonstrates "Event Approval with Schedule Blocking") */}
      {activeModule === 'events' && (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: File Event with Conflict Blocking Simulator (5 cols) */}
          <div className="lg:col-span-5 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-[#222222] bg-[#141414]">
            <h4 className="text-sm font-semibold text-white mb-1">File Campus Org Event</h4>
            <p className="text-xs text-neutral-400 mb-3">
              System reviews venue availability and blocks publication if overlapping bookings exist.
            </p>

            <form onSubmit={handleFileEvent} className="space-y-3">
              <div>
                <label className="text-[11px] font-mono text-neutral-400 block mb-1">Event Title</label>
                <input
                  type="text"
                  value={eventTitle}
                  onChange={e => setEventTitle(e.target.value)}
                  className="w-full bg-[#181818] border border-[#282828] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-neutral-400"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-neutral-400 block mb-1">Venue Selection</label>
                <select
                  value={eventVenue}
                  onChange={e => setEventVenue(e.target.value)}
                  className="w-full bg-[#181818] border border-[#282828] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-neutral-400"
                >
                  <option value="University Gymnasium">University Gymnasium (Booked on Oct 20)</option>
                  <option value="Auditorium Hall B">Auditorium Hall B (Booked on Oct 24)</option>
                  <option value="Main Quadrangle">Main Quadrangle (Available)</option>
                  <option value="AVR Room 2">AVR Room 2 (Available)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-mono text-neutral-400 block mb-1">Scheduled Date</label>
                <input
                  type="text"
                  value={eventDate}
                  onChange={e => setEventDate(e.target.value)}
                  className="w-full bg-[#181818] border border-[#282828] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-neutral-400"
                />
              </div>

              <div className="p-2.5 rounded bg-[#1c1c1c] border border-[#262626] text-[11px] text-neutral-400">
                <span className="font-mono text-neutral-300">UX Rule Tested: </span>
                Attempting to book <em>University Gymnasium</em> on <em>Oct 20</em> triggers automated conflict blocking!
              </div>

              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
              >
                Submit Event for SSC Review
              </button>
            </form>
          </div>

          {/* Right: Master Events Calendar & Review Queue (7 cols) */}
          <div className="lg:col-span-7 p-4 sm:p-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#222222] mb-3">
              <div>
                <h4 className="text-sm font-semibold text-white">Centralized Campus Event Registry</h4>
                <p className="text-[11px] text-neutral-400">
                  SSC Admin Queue with automated conflict-prevention safeguards.
                </p>
              </div>
            </div>

            {clashWarning && (
              <div className="p-3 mb-3 rounded-lg bg-rose-950/60 border border-rose-800/80 text-rose-200 text-xs flex items-start gap-2">
                <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                <div>
                  <p className="font-semibold">Booking Blocked by Rule Engine</p>
                  <p className="text-[11px] text-rose-300/90 mt-0.5">{clashWarning}</p>
                </div>
              </div>
            )}

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {eventsList.map(ev => (
                <div
                  key={ev.id}
                  className={`p-3.5 rounded-lg border ${
                    ev.status === 'Conflict Blocked'
                      ? 'bg-rose-950/20 border-rose-900/60'
                      : 'bg-[#161616] border-[#262626]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#222] text-neutral-300">
                          {ev.category}
                        </span>
                        <span className="text-xs font-mono text-neutral-400">{ev.date}</span>
                      </div>
                      <h4 className="text-xs font-semibold text-white">{ev.title}</h4>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        Venue: <span className="text-neutral-200">{ev.venue}</span> • Organizer: {ev.organizer}
                      </p>
                    </div>

                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase ${
                        ev.status === 'Published'
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/60'
                          : 'bg-rose-950/80 text-rose-300 border border-rose-800/60'
                      }`}
                    >
                      {ev.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Module 3: OJT Discovery Directory (Demonstrates "OJT as Discovery, Not Application") */}
      {activeModule === 'ojt' && (
        <div className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#222222] mb-4 gap-2">
            <div>
              <h4 className="text-sm font-semibold text-white">OJT & Internship Discovery Catalog</h4>
              <p className="text-xs text-neutral-400">
                Shows company details and verified requirements so students apply directly with partner firms.
              </p>
            </div>
            <div className="text-[11px] font-mono text-neutral-400 bg-[#161616] px-3 py-1.5 rounded border border-[#262626]">
              3 Industry Partner Listings Active
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {ojtList.map(job => (
              <div key={job.id} className="p-4 rounded-lg bg-[#161616] border border-[#262626] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-1.5">
                    <span>{job.workSetup}</span>
                    <span className="text-emerald-400 font-semibold">{job.stipend}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white">{job.position}</h4>
                  <p className="text-xs text-neutral-300 mt-0.5">{job.company}</p>

                  <div className="mt-4 pt-3 border-t border-[#242424] space-y-1 text-[11px] font-mono text-neutral-400">
                    <div className="flex justify-between">
                      <span>Requirement:</span>
                      <span className="text-neutral-200">{job.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Work Schedule:</span>
                      <span className="text-neutral-200">{job.hoursPerWeek} hrs/week</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Inquiries Filed:</span>
                      <span className="text-neutral-200">{job.applicantsCount} students</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#242424]">
                  <div className="text-[10px] text-neutral-400 italic mb-2">
                    *Students apply directly through employer credentials.
                  </div>
                  <button className="w-full py-1.5 rounded bg-[#242424] hover:bg-[#303030] text-neutral-200 text-xs font-medium transition-colors">
                    View Partner Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
