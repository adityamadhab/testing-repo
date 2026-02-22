import {
  Sparkles,
  Zap,
  Shield,
  Layers,
  ArrowRight,
  CheckCircle2,
  Star,
  Github,
  Twitter,
  Globe,
  ChevronRight,
  Code2,
  Rocket,
  Users,
  BarChart3,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";

/* ─── Navbar ─── */
function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Prevol
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">Features</a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">How it works</a>
          <a href="#testimonials" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">Testimonials</a>
          <a href="#pricing" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">Pricing</a>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
            Sign in
          </button>
          <button className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:shadow-xl hover:shadow-indigo-500/30">
            Get started
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-gradient absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 opacity-40 blur-3xl" />
        <div className="animate-float-delayed absolute -bottom-20 -left-40 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-blue-200 via-cyan-200 to-indigo-200 opacity-30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.05)_0%,transparent_65%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        {/* Badge */}
        <div className="animate-fade-in-up mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
          <Sparkles className="h-3.5 w-3.5" />
          Now in public beta — try it free
        </div>

        {/* Headline */}
        <h1 className="animate-fade-in-up animation-delay-200 mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-7xl">
          Build apps{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            10x faster
          </span>{" "}
          with modern tools
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up animation-delay-400 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">
          Prevol is the all-in-one platform that helps you ship beautiful,
          production-ready applications in record time. No boilerplate, no hassle.
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up animation-delay-600 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button className="animate-pulse-glow group flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-indigo-500/30 transition-all hover:scale-105 hover:shadow-indigo-500/40">
            Start building for free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="group flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-700 shadow-sm transition-all hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.607.069-.607 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
            View on GitHub
          </button>
        </div>

        {/* Social proof */}
        <div className="mt-16 flex flex-col items-center gap-4">
          <div className="flex -space-x-3">
            {[
              "bg-gradient-to-br from-rose-400 to-pink-500",
              "bg-gradient-to-br from-blue-400 to-indigo-500",
              "bg-gradient-to-br from-amber-400 to-orange-500",
              "bg-gradient-to-br from-emerald-400 to-green-500",
              "bg-gradient-to-br from-purple-400 to-violet-500",
            ].map((bg, i) => (
              <div key={i} className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${bg}`}>
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-sm text-slate-500">Loved by 2,000+ developers</span>
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative mt-20">
          <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-200/50">
            <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-rose-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-slate-400 font-mono">dashboard.tsx</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-100">
              {/* Sidebar */}
              <div className="bg-slate-50 p-6 space-y-4">
                {["Dashboard", "Analytics", "Projects", "Settings"].map((item, i) => (
                  <div key={item} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${i === 0 ? "bg-indigo-50 font-semibold text-indigo-700" : "text-slate-500 hover:bg-white"}`}>
                    {i === 0 && <BarChart3 className="h-4 w-4" />}
                    {i === 1 && <Layers className="h-4 w-4" />}
                    {i === 2 && <Code2 className="h-4 w-4" />}
                    {i === 3 && <Shield className="h-4 w-4" />}
                    {item}
                  </div>
                ))}
              </div>
              {/* Main content area */}
              <div className="md:col-span-2 bg-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900">Overview</h3>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">+24%</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Revenue", value: "$48.2k", trend: "+12%" },
                    { label: "Users", value: "2,847", trend: "+8%" },
                    { label: "Projects", value: "142", trend: "+23%" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                      <p className="text-xs text-slate-500">{stat.label}</p>
                      <p className="mt-1 text-xl font-bold text-slate-900">{stat.value}</p>
                      <p className="mt-1 text-xs font-medium text-emerald-600">{stat.trend}</p>
                    </div>
                  ))}
                </div>
                {/* Chart placeholder */}
                <div className="flex h-32 items-end gap-2 rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 95, 60, 75, 88].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500 to-purple-400 transition-all hover:from-indigo-400 hover:to-purple-300"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Features ─── */
const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Built on Next.js 15 with Turbopack for blazing fast development and production builds.",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description: "Enterprise-grade security with built-in authentication, authorization, and data encryption.",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    icon: Layers,
    title: "Component Library",
    description: "A beautiful, accessible component library with 50+ pre-built components ready to use.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: Rocket,
    title: "Ship Faster",
    description: "Go from idea to production in hours, not weeks. Zero config deployments with one click.",
    gradient: "from-rose-500 to-pink-600",
  },
  {
    icon: Code2,
    title: "Developer Experience",
    description: "TypeScript-first with full IntelliSense, hot reload, and beautifully structured code.",
    gradient: "from-purple-500 to-violet-600",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Real-time collaboration tools, shared workspaces, and granular access controls built in.",
    gradient: "from-cyan-500 to-teal-600",
  },
];

function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
            <Layers className="h-3.5 w-3.5" />
            Features
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              build & scale
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Powerful features that help you go from prototype to production
            without switching tools.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50"
            >
              <div className={`mb-5 inline-flex rounded-xl bg-gradient-to-br ${feature.gradient} p-3 text-white shadow-lg`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{feature.description}</p>
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ─── */
const steps = [
  {
    step: "01",
    title: "Create your project",
    description: "Start with a template or build from scratch. Our CLI gets you up and running in seconds.",
  },
  {
    step: "02",
    title: "Build with components",
    description: "Drag and drop pre-built components, customize styles, and add your business logic.",
  },
  {
    step: "03",
    title: "Deploy instantly",
    description: "Push to production with one click. Automatic scaling, SSL, and CDN included.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700">
            <Rocket className="h-3.5 w-3.5" />
            How it works
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Three steps to{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
              launch
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Getting started is as easy as 1-2-3. No complex configuration needed.
          </p>
        </div>

        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          {/* Connecting line */}
          <div className="pointer-events-none absolute top-16 left-[16.67%] right-[16.67%] hidden h-0.5 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 md:block" />

          {steps.map((item) => (
            <div key={item.step} className="relative text-center">
              <div className="relative z-10 mx-auto flex h-32 w-32 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-lg shadow-slate-200/50">
                <span className="bg-gradient-to-br from-indigo-500 to-purple-600 bg-clip-text text-5xl font-black text-transparent">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
const testimonials = [
  {
    quote: "Prevol cut our development time by 70%. We shipped our SaaS in two weeks instead of two months.",
    author: "Sarah Chen",
    role: "CTO at Flowbase",
    avatar: "SC",
    gradient: "from-rose-400 to-pink-500",
  },
  {
    quote: "The best developer experience I've ever had. The component library alone is worth it.",
    author: "Marcus Rivera",
    role: "Lead Dev at Pixel Labs",
    avatar: "MR",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    quote: "We migrated from our custom stack to Prevol and haven't looked back. Incredible tooling.",
    author: "Aiko Tanaka",
    role: "Founder of Nimbus",
    avatar: "AT",
    gradient: "from-emerald-400 to-green-500",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-indigo-50/50 to-white" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-1.5 text-sm font-medium text-purple-700">
            <Star className="h-3.5 w-3.5" />
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Loved by{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              developers
            </span>
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-slate-600 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.gradient} text-sm font-bold text-white`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.author}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing ─── */
const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for side projects and experiments.",
    features: ["Up to 3 projects", "Basic components", "Community support", "1 GB storage"],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    description: "For serious builders and growing teams.",
    features: ["Unlimited projects", "All components", "Priority support", "100 GB storage", "Custom domains", "Analytics dashboard"],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale deployments and organizations.",
    features: ["Everything in Pro", "SSO & SAML", "99.99% SLA", "Dedicated support", "Custom integrations", "Audit logs"],
    cta: "Contact sales",
    highlighted: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-1.5 text-sm font-medium text-amber-700">
            <Zap className="h-3.5 w-3.5" />
            Pricing
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Simple,{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              transparent
            </span>{" "}
            pricing
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Start for free. Upgrade when you need more power.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.highlighted
                  ? "border-indigo-200 bg-gradient-to-b from-indigo-50 to-white shadow-xl shadow-indigo-100/50"
                  : "border-slate-100 bg-white shadow-sm hover:shadow-xl hover:shadow-slate-200/50"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-1 text-xs font-semibold text-white">
                  Most popular
                </div>
              )}
              <h3 className="text-xl font-semibold text-slate-900">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                {plan.period && <span className="text-slate-500">{plan.period}</span>}
              </div>
              <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ─── */
function CtaBanner() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-8 py-16 text-center shadow-2xl md:px-16 md:py-24">
          {/* Background shapes */}
          <div className="animate-float pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-white/10 blur-2xl" />
          <div className="animate-float-delayed pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/10 blur-2xl" />

          <h2 className="relative text-3xl font-bold text-white md:text-5xl">
            Ready to build something amazing?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-indigo-100">
            Join thousands of developers shipping faster with Prevol.
            Start for free — no credit card required.
          </p>
          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="group flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-indigo-600 shadow-xl transition-all hover:scale-105">
              Get started for free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="glass flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/20">
              Schedule a demo
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">Prevol</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              The modern platform for building and shipping web applications faster than ever.
            </p>
            <div className="mt-6 flex gap-4">
              {[Github, Twitter, Globe].map((Icon, i) => (
                <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Product", links: ["Features", "Pricing", "Changelog", "Docs"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            { title: "Legal", links: ["Privacy", "Terms", "Security", "Status"] },
          ].map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-slate-900">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-500 transition hover:text-indigo-600">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Prevol. All rights reserved.
          </p>
          <p className="text-sm text-slate-400">
            Built with Next.js, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── Page ─── */
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CtaBanner />
      <Footer />
    </main>
  );
}