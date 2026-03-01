import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const platforms = [
  { name: "Twitter", followers: "42.3K", change: "+4.1%", accent: "text-sky-300" },
  { name: "Instagram", followers: "88.9K", change: "+6.8%", accent: "text-rose-300" },
  { name: "YouTube", followers: "120K", change: "+3.2%", accent: "text-red-300" },
  { name: "TikTok", followers: "64.7K", change: "+8.5%", accent: "text-fuchsia-300" },
];

const engagementData = [
  { day: "Mon", engagement: 320 },
  { day: "Tue", engagement: 410 },
  { day: "Wed", engagement: 380 },
  { day: "Thu", engagement: 460 },
  { day: "Fri", engagement: 510 },
  { day: "Sat", engagement: 570 },
  { day: "Sun", engagement: 490 },
];

const recentPosts = [
  {
    title: "Behind the scenes: product launch prep",
    platform: "Instagram",
    time: "2h ago",
  },
  {
    title: "New tutorial is live: growth loops",
    platform: "YouTube",
    time: "6h ago",
  },
  {
    title: "Ask me anything recap thread",
    platform: "Twitter",
    time: "1d ago",
  },
  {
    title: "Trend report: short-form video",
    platform: "TikTok",
    time: "2d ago",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-slate-100">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-rose-400">
              Social Media Dashboard
            </p>
            <h1 className="text-3xl font-semibold text-slate-100 md:text-4xl">
              Audience Growth Overview
            </h1>
            <p className="mt-2 text-sm text-slate-400">Built by Clawb Agency</p>
          </div>
          <div className="flex gap-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-5 py-3">
              <p className="text-xs uppercase text-slate-500">Total Followers</p>
              <p className="mt-1 text-2xl font-semibold text-rose-200">316K</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-5 py-3">
              <p className="text-xs uppercase text-slate-500">Engagement Rate</p>
              <p className="mt-1 text-2xl font-semibold text-rose-200">5.9%</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-5 py-3">
              <p className="text-xs uppercase text-slate-500">Posts This Week</p>
              <p className="mt-1 text-2xl font-semibold text-rose-200">28</p>
            </div>
          </div>
        </header>

        <section className="mt-10 grid gap-6 lg:grid-cols-[2fr_3fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-glow">
            <h2 className="text-lg font-semibold text-slate-100">Platforms</h2>
            <div className="mt-4 grid gap-4">
              {platforms.map((platform) => (
                <div
                  key={platform.name}
                  className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/60 px-4 py-4"
                >
                  <div>
                    <p className="text-sm text-slate-400">{platform.name}</p>
                    <p className={`text-2xl font-semibold ${platform.accent}`}>
                      {platform.followers}
                    </p>
                  </div>
                  <span className="rounded-full border border-rose-500/40 bg-rose-500/10 px-3 py-1 text-xs text-rose-200">
                    {platform.change}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">Engagement (7 days)</h2>
              <span className="text-xs uppercase tracking-widest text-rose-400">Updated hourly</span>
            </div>
            <div className="mt-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      background: "#0f172a",
                      border: "1px solid #334155",
                      borderRadius: "12px",
                      color: "#e2e8f0",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="engagement"
                    stroke="#fb7185"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#fb7185" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-100">Recent Posts</h2>
            <span className="text-xs uppercase tracking-widest text-rose-400">Live feed</span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {recentPosts.map((post) => (
              <div
                key={post.title}
                className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/60 px-4 py-4"
              >
                <div>
                  <p className="text-sm text-slate-200">{post.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{post.platform}</p>
                </div>
                <span className="text-xs text-slate-400">{post.time}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
