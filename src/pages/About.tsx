import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SectionTitle from "../components/SectionTitle";
export default function Profile() {
  return <><Navbar/><main className="min-h-screen bg-[#0d0b1c] px-5 pb-20 pt-28"><div className="mx-auto max-w-5xl">
    <SectionTitle eyebrow="Profile" title="Profile Myself" description="Frontend engineer who enjoys creating useful digital products."/>
    <div className="rounded-2xl border border-white/7 bg-[#16142a] p-7 text-sm leading-7 text-slate-400">
      My work centers on React, TypeScript, responsive layouts and API integration. I enjoy transforming designs into clean, responsive and maintainable applications.
    </div>
  </div></main><Footer/></>;
}
