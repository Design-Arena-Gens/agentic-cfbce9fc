const gradeSections = [
  {
    title: "Class 10 (Matric)",
    focus: "Board exam preparation, practice papers, smart revision plans.",
    syllabus: ["Punjabi", "English", "Mathematics", "Science", "Social Science"],
    linkLabel: "Download Class 10 roadmap",
  },
  {
    title: "Class 12 Science",
    focus:
      "Physics, Chemistry, Biology & Mathematics with targeted concept videos.",
    syllabus: [
      "Physics (Part I & II)",
      "Chemistry (Organic/Inorganic)",
      "Biology (Botany/Zoology)",
      "Mathematics (Core/Elective)",
    ],
    linkLabel: "Explore Science stream resources",
  },
  {
    title: "Class 12 Commerce",
    focus: "Accountancy modules, business studies notes, economics question bank.",
    syllabus: [
      "Accountancy (Partnership/Company)",
      "Business Studies",
      "Economics (Macro/Micro)",
      "Mathematics / Informatics Practices",
    ],
    linkLabel: "Open Commerce tracker",
  },
];

const examUpdates = [
  {
    title: "Pre-Board Mock Series",
    date: "Starts 10 January",
    detail:
      "Timed online mock tests for Matric and Senior Secondary students with automatic ranking.",
  },
  {
    title: "Practical Exam Checklist",
    date: "Released 20 December",
    detail:
      "Stream-wise lab manual formats, viva hints, and last-minute experiment revisions.",
  },
  {
    title: "Scholarship Alerts",
    date: "Apply by 31 March",
    detail:
      "Merit-based scholarships for high scorers and need-based aid for rural students.",
  },
];

const resources = [
  {
    label: "Smart Timetable Generator",
    note: "Plan weekly study slots aligned with PSEB syllabus pacing.",
  },
  {
    label: "High-Yield Notes Library",
    note: "Download concise chapter notes vetted by Punjab Board toppers.",
  },
  {
    label: "Solved Question Banks",
    note: "Last 5 years + model papers with step marking guidelines.",
  },
  {
    label: "Daily Doubt Clinics",
    note: "Live evening sessions covering Maths & Science problem solving.",
  },
];

const milestones = [
  { month: "October", task: "Finish Term-2 syllabus and flag weak chapters." },
  { month: "December", task: "Solve 3 full-length board-style papers per subject." },
  { month: "January", task: "Attempt school pre-boards, revise from error log." },
  { month: "February", task: "Focus on practical files, formula wall charts." },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-16 sm:px-8 lg:px-12">
      <section className="relative overflow-hidden rounded-3xl bg-white/80 p-10 shadow-soft ring-1 ring-orange-100 sm:p-14">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 rounded-l-full bg-gradient-to-l from-orange-200 via-orange-100 to-transparent lg:block" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr,380px]">
          <div className="space-y-6">
            <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-orange-700">
              Punjab Board Study Hub
            </span>
            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Confidently prepare for PSEB exams with curated notes, planners, and
              support.
            </h1>
            <p className="text-lg text-slate-600 sm:text-xl">
              Daily updated resources for Classes 6-12, crafted with Punjab Board
              syllabus mapping, bilingual notes, and mock assessments that mirror the
              latest exam pattern.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                className="rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:brightness-105"
                href="#streams"
              >
                Browse stream guides
              </a>
              <a
                className="rounded-full border border-orange-200 px-6 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
                href="#planner"
              >
                Generate study plan
              </a>
            </div>
          </div>
          <div className="space-y-6 rounded-2xl border border-orange-100 bg-white/90 p-6 shadow-soft backdrop-blur">
            <h2 className="text-lg font-semibold text-slate-800">
              Board Countdown (2024-25)
            </h2>
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div className="rounded-xl bg-orange-50 p-4">
                <p className="text-3xl font-bold text-orange-600">82</p>
                <p className="mt-1 text-slate-500">Days to Boards</p>
              </div>
              <div className="rounded-xl bg-orange-50 p-4">
                <p className="text-3xl font-bold text-orange-600">24</p>
                <p className="mt-1 text-slate-500">Mock Tests</p>
              </div>
              <div className="rounded-xl bg-orange-50 p-4">
                <p className="text-3xl font-bold text-orange-600">18</p>
                <p className="mt-1 text-slate-500">Live Classes</p>
              </div>
            </div>
            <p className="text-sm text-slate-500">
              Receive SMS reminders for upcoming tests and revision check-ins every
              Sunday evening.
            </p>
            <form className="flex flex-col gap-3 sm:flex-row">
              <input
                type="tel"
                placeholder="Enter phone number"
                className="h-11 flex-1 rounded-full border border-orange-200 bg-white px-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
              />
              <button
                type="submit"
                className="h-11 rounded-full bg-orange-500 px-6 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Notify me
              </button>
            </form>
          </div>
        </div>
      </section>

      <section id="streams" className="grid gap-6 lg:grid-cols-3">
        {gradeSections.map((stream) => (
          <article
            key={stream.title}
            className="flex flex-col gap-4 rounded-2xl border border-orange-100 bg-white/90 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lg"
          >
            <header className="space-y-2">
              <h3 className="text-xl font-semibold text-slate-800">
                {stream.title}
              </h3>
              <p className="text-sm text-slate-500">{stream.focus}</p>
            </header>
            <ul className="space-y-2 text-sm text-slate-600">
              {stream.syllabus.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-orange-50 bg-orange-50/60 px-3 py-2"
                >
                  <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="#planner"
              className="text-sm font-semibold text-orange-600 underline-offset-4 hover:underline"
            >
              {stream.linkLabel}
            </a>
          </article>
        ))}
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.2fr,1fr]">
        <div className="rounded-3xl border border-orange-100 bg-white/90 p-8 shadow-soft">
          <h2 className="text-2xl font-bold text-slate-900">Latest Updates</h2>
          <p className="mt-2 text-sm text-slate-500">
            Stay aligned with PSEB circulars, school announcements, and scholarship
            dates.
          </p>
          <div className="mt-6 space-y-4">
            {examUpdates.map((update) => (
              <div
                key={update.title}
                className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-orange-500">
                  {update.date}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-800">
                  {update.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{update.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-orange-100 bg-white/90 p-8 shadow-soft">
          <h2 className="text-2xl font-bold text-slate-900">Your Board Journey</h2>
          <p className="mt-2 text-sm text-slate-500">
            Hit these checkpoints to stay ahead of the PSEB academic calendar.
          </p>
          <ol className="mt-6 space-y-4 text-sm text-slate-600">
            {milestones.map((item) => (
              <li
                key={item.month}
                className="relative rounded-2xl border border-orange-100 bg-orange-50/60 p-5"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-orange-500">
                  {item.month}
                </span>
                <p className="mt-2 text-slate-700">{item.task}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rounded-3xl border border-orange-100 bg-white/90 p-8 shadow-soft">
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-slate-900">
              Premium Learning Tools
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Tailored for Punjab Board students preparing in English and Punjabi
              medium schools.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {resources.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-orange-100 bg-orange-50/70 p-5"
                >
                  <h3 className="text-base font-semibold text-slate-800">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
          <div
            id="planner"
            className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-500 via-orange-400 to-orange-500 p-6 text-white shadow-soft"
          >
            <h3 className="text-xl font-semibold">Weekly Study Planner</h3>
            <p className="text-sm text-orange-50">
              Enter subjects and available hours to generate a balanced timetable
              mailed to your inbox within minutes.
            </p>
            <form className="flex flex-col gap-3 text-sm">
              <label className="flex flex-col gap-1">
                Subject mix
                <input
                  type="text"
                  placeholder="e.g. Physics, Chemistry, Punjabi"
                  className="h-10 rounded-xl border-none bg-white/20 px-3 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/70"
                />
              </label>
              <label className="flex flex-col gap-1">
                Hours per day
                <input
                  type="number"
                  min={1}
                  max={10}
                  placeholder="4"
                  className="h-10 rounded-xl border-none bg-white/20 px-3 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/70"
                />
              </label>
              <label className="flex flex-col gap-1">
                Email address
                <input
                  type="email"
                  placeholder="student@example.com"
                  className="h-10 rounded-xl border-none bg-white/20 px-3 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/70"
                />
              </label>
              <button
                type="submit"
                className="mt-2 h-11 rounded-full bg-white text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
              >
                Send my timetable
              </button>
            </form>
            <p className="text-xs text-orange-50/80">
              No spam. You will receive planner PDF and chapter-wise priority list.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-orange-100 bg-white/90 p-8 text-center shadow-soft">
        <h2 className="text-2xl font-bold text-slate-900">
          Join 45,000+ Punjab Board learners
        </h2>
        <p className="mt-3 text-sm text-slate-500">
          Sunday newsletters with chapter trackers, mini tests, and topper
          strategies. Perfect for parents, tutors, and self-study students.
        </p>
        <form className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <input
            type="email"
            placeholder="Enter email to subscribe"
            className="h-12 w-full max-w-md rounded-full border border-orange-200 bg-white px-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
          />
          <button
            type="submit"
            className="h-12 rounded-full bg-orange-500 px-6 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Subscribe
          </button>
        </form>
        <p className="mt-3 text-xs text-slate-400">
          You can unsubscribe anytime. Curated by Punjab Board subject mentors.
        </p>
      </section>
    </main>
  );
}
