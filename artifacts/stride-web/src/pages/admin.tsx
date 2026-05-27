import { useState } from "react";
import { useContent, defaultContent, type SiteContent, type ServiceItem, type StepItem, type EngagementItem, type ContactPoint } from "@/context/ContentContext";
import { Link } from "wouter";
import { Plus, Trash2, Save, RotateCcw, LogOut, Eye, ChevronDown, ChevronUp } from "lucide-react";

const ADMIN_PASSWORD = "fletcher2024";
const SESSION_KEY = "fs_admin_auth";

function TextField({
  label, value, onChange, multiline = false, rows = 2
}: {
  label: string; value: string; onChange: (v: string) => void; multiline?: boolean; rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#52796F]">{label}</label>
      {multiline ? (
        <textarea
          value={value}
          rows={rows}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2.5 text-[14px] text-[#1A1A1A] border border-[#D1D5DB] rounded-[6px] focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 resize-y bg-white"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2.5 text-[14px] text-[#1A1A1A] border border-[#D1D5DB] rounded-[6px] focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 bg-white"
        />
      )}
    </div>
  );
}

function SectionCard({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-[#E5E7EB] rounded-[8px] overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 bg-[#F5F5F3] hover:bg-[#EEEEE9] transition-colors text-left"
      >
        <span className="font-heading font-bold text-[16px] text-[#1A1A1A]">{title}</span>
        {open ? <ChevronUp className="w-5 h-5 text-[#6B7280]" /> : <ChevronDown className="w-5 h-5 text-[#6B7280]" />}
      </button>
      {open && <div className="p-6 space-y-4">{children}</div>}
    </div>
  );
}

function StringListEditor({ label, items, onChange }: { label: string; items: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#52796F]">{label}</label>
      {items.map((item, i) => (
        <div key={i} className="flex gap-2">
          <input
            type="text"
            value={item}
            onChange={(e) => {
              const next = [...items];
              next[i] = e.target.value;
              onChange(next);
            }}
            className="flex-1 px-3 py-2 text-[14px] border border-[#D1D5DB] rounded-[6px] focus:outline-none focus:border-[#1B4332] bg-white"
          />
          <button
            onClick={() => onChange(items.filter((_, j) => j !== i))}
            className="p-2 text-[#E8612D] hover:bg-[#FFF0EB] rounded-[4px] transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
      <button
        onClick={() => onChange([...items, ""])}
        className="flex items-center gap-1.5 text-[13px] font-medium text-[#1B4332] hover:text-[#163828] mt-1"
      >
        <Plus className="w-4 h-4" /> Add item
      </button>
    </div>
  );
}

export default function Admin() {
  const { content, updateContent, resetContent } = useContent();
  const [draft, setDraft] = useState<SiteContent>(JSON.parse(JSON.stringify(content)));
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");
  const [password, setPassword] = useState("");
  const [pwError, setPwError] = useState(false);
  const [saved, setSaved] = useState(false);

  const setDraftPath = (updater: (d: SiteContent) => void) => {
    setDraft((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      updater(next);
      return next;
    });
  };

  const handleSave = () => {
    updateContent(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    if (confirm("Reset all content to defaults? This cannot be undone.")) {
      resetContent();
      setDraft(JSON.parse(JSON.stringify(defaultContent)));
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true);
    } else {
      setPwError(true);
      setTimeout(() => setPwError(false), 2000);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#F5F5F3] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white rounded-[12px] border border-[#E5E7EB] p-8 shadow-sm">
          <img src="/logo.png" alt="Fletcher Sellwell" className="h-9 mb-8" />
          <h1 className="text-[22px] font-heading font-bold text-[#1A1A1A] mb-2">Admin Panel</h1>
          <p className="text-[14px] text-[#6B7280] mb-6">Enter your password to continue.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 text-[14px] border rounded-[6px] focus:outline-none focus:border-[#1B4332] transition-colors ${
                pwError ? "border-red-400 bg-red-50" : "border-[#D1D5DB]"
              }`}
              autoFocus
            />
            {pwError && <p className="text-[13px] text-red-500">Incorrect password</p>}
            <button
              type="submit"
              className="w-full py-3 bg-[#1B4332] text-white font-bold text-[13px] uppercase tracking-[0.08em] rounded-[6px] hover:bg-[#163828] transition-colors"
            >
              Sign In
            </button>
          </form>
          <p className="text-[12px] text-[#9CA3AF] mt-6 text-center">
            <Link href="/" className="text-[#1B4332] hover:underline">← Back to site</Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F3]">
      {/* Top bar */}
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="Fletcher Sellwell" className="h-8" />
            <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#6B7280] border-l border-[#E5E7EB] pl-4">Content Manager</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-[13px] font-medium text-[#1B4332] hover:underline"
            >
              <Eye className="w-4 h-4" /> View site
            </Link>
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold text-[#6B7280] border border-[#D1D5DB] rounded-[6px] hover:border-[#E8612D] hover:text-[#E8612D] transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reset defaults
            </button>
            <button
              onClick={handleSave}
              className={`flex items-center gap-1.5 px-5 py-2 text-[13px] font-bold text-white rounded-[6px] transition-all ${
                saved ? "bg-green-600" : "bg-[#1B4332] hover:bg-[#163828]"
              }`}
            >
              <Save className="w-4 h-4" /> {saved ? "Saved!" : "Save changes"}
            </button>
            <button onClick={handleLogout} className="p-2 text-[#9CA3AF] hover:text-[#E8612D] transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-4">

        {/* Navbar */}
        <SectionCard title="Navigation Bar" defaultOpen>
          <TextField
            label="CTA Button Label"
            value={draft.navbar.ctaLabel}
            onChange={(v) => setDraftPath((d) => { d.navbar.ctaLabel = v; })}
          />
          <div className="flex flex-col gap-2">
            <label className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#52796F]">Nav Links</label>
            {draft.navbar.links.map((link, i) => (
              <div key={i} className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Label"
                  value={link.name}
                  onChange={(e) => setDraftPath((d) => { d.navbar.links[i].name = e.target.value; })}
                  className="px-3 py-2 text-[14px] border border-[#D1D5DB] rounded-[6px] focus:outline-none focus:border-[#1B4332] bg-white"
                />
                <input
                  type="text"
                  placeholder="Anchor (e.g. #services)"
                  value={link.href}
                  onChange={(e) => setDraftPath((d) => { d.navbar.links[i].href = e.target.value; })}
                  className="px-3 py-2 text-[14px] border border-[#D1D5DB] rounded-[6px] focus:outline-none focus:border-[#1B4332] bg-white"
                />
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Hero */}
        <SectionCard title="Hero Section">
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Tag 1" value={draft.hero.tag1} onChange={(v) => setDraftPath((d) => { d.hero.tag1 = v; })} />
            <TextField label="Tag 2" value={draft.hero.tag2} onChange={(v) => setDraftPath((d) => { d.hero.tag2 = v; })} />
          </div>
          <TextField label="Headline" value={draft.hero.headline} onChange={(v) => setDraftPath((d) => { d.hero.headline = v; })} multiline rows={2} />
          <TextField label="Description" value={draft.hero.description} onChange={(v) => setDraftPath((d) => { d.hero.description = v; })} multiline rows={3} />
          <div className="grid grid-cols-2 gap-4">
            <TextField label='"Built for" label' value={draft.hero.builtForLabel} onChange={(v) => setDraftPath((d) => { d.hero.builtForLabel = v; })} />
            <TextField label='"Built for" description' value={draft.hero.builtForDesc} onChange={(v) => setDraftPath((d) => { d.hero.builtForDesc = v; })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Primary CTA" value={draft.hero.ctaPrimary} onChange={(v) => setDraftPath((d) => { d.hero.ctaPrimary = v; })} />
            <TextField label="Secondary CTA" value={draft.hero.ctaSecondary} onChange={(v) => setDraftPath((d) => { d.hero.ctaSecondary = v; })} />
          </div>
        </SectionCard>

        {/* Services */}
        <SectionCard title="Services / Offerings Section">
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Eyebrow" value={draft.services.eyebrow} onChange={(v) => setDraftPath((d) => { d.services.eyebrow = v; })} />
          </div>
          <TextField label="Headline" value={draft.services.headline} onChange={(v) => setDraftPath((d) => { d.services.headline = v; })} multiline rows={2} />
          <TextField label="Description" value={draft.services.description} onChange={(v) => setDraftPath((d) => { d.services.description = v; })} multiline rows={2} />
          <TextField label="Bottom note" value={draft.services.bottomNote} onChange={(v) => setDraftPath((d) => { d.services.bottomNote = v; })} multiline rows={2} />
          <TextField label="Bottom CTA label" value={draft.services.bottomCta} onChange={(v) => setDraftPath((d) => { d.services.bottomCta = v; })} />

          <div className="space-y-6 mt-4">
            {draft.services.items.map((item: ServiceItem, i: number) => (
              <div key={i} className="border border-[#E5E7EB] rounded-[8px] p-5 bg-[#FAFAFA] space-y-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[13px] font-bold text-[#1B4332] uppercase tracking-wider">{item.track || `Service ${i + 1}`}</span>
                  <button
                    onClick={() => setDraftPath((d) => { d.services.items.splice(i, 1); })}
                    className="p-1.5 text-[#E8612D] hover:bg-[#FFF0EB] rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <TextField label="Track label" value={item.track} onChange={(v) => setDraftPath((d) => { d.services.items[i].track = v; })} />
                  <TextField label="Title" value={item.title} onChange={(v) => setDraftPath((d) => { d.services.items[i].title = v; })} />
                  <TextField label="For (audience)" value={item.for} onChange={(v) => setDraftPath((d) => { d.services.items[i].for = v; })} />
                </div>
                <TextField label="Description" value={item.description} onChange={(v) => setDraftPath((d) => { d.services.items[i].description = v; })} multiline rows={3} />
                <StringListEditor
                  label="Bullet points"
                  items={item.bullets}
                  onChange={(v) => setDraftPath((d) => { d.services.items[i].bullets = v; })}
                />
              </div>
            ))}
            <button
              onClick={() => setDraftPath((d) => {
                d.services.items.push({ track: `Track 0${d.services.items.length + 1}`, title: "", for: "", description: "", bullets: [] });
              })}
              className="flex items-center gap-2 text-[13px] font-bold text-[#1B4332] border border-dashed border-[#1B4332] rounded-[6px] px-4 py-2.5 hover:bg-[#F0F7F4] transition-colors"
            >
              <Plus className="w-4 h-4" /> Add service track
            </button>
          </div>
        </SectionCard>

        {/* How We Work */}
        <SectionCard title="How We Work Section">
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Eyebrow" value={draft.howWeWork.eyebrow} onChange={(v) => setDraftPath((d) => { d.howWeWork.eyebrow = v; })} />
            <TextField label="Headline" value={draft.howWeWork.headline} onChange={(v) => setDraftPath((d) => { d.howWeWork.headline = v; })} />
          </div>
          <TextField label="Description" value={draft.howWeWork.description} onChange={(v) => setDraftPath((d) => { d.howWeWork.description = v; })} multiline rows={2} />

          <div className="border-t border-[#E5E7EB] pt-4 mt-2">
            <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#9CA3AF] mb-3">Info Panel (right card)</p>
            <div className="grid grid-cols-2 gap-4">
              <TextField label="Panel eyebrow" value={draft.howWeWork.panelEyebrow} onChange={(v) => setDraftPath((d) => { d.howWeWork.panelEyebrow = v; })} />
              <TextField label="Panel headline" value={draft.howWeWork.panelHeadline} onChange={(v) => setDraftPath((d) => { d.howWeWork.panelHeadline = v; })} />
            </div>
            <TextField label="Panel description" value={draft.howWeWork.panelDescription} onChange={(v) => setDraftPath((d) => { d.howWeWork.panelDescription = v; })} />
            <StringListEditor
              label="Panel list items"
              items={draft.howWeWork.panelItems}
              onChange={(v) => setDraftPath((d) => { d.howWeWork.panelItems = v; })}
            />
            <TextField label="Panel footnote" value={draft.howWeWork.panelNote} onChange={(v) => setDraftPath((d) => { d.howWeWork.panelNote = v; })} multiline rows={2} />
          </div>

          <div className="border-t border-[#E5E7EB] pt-4 mt-2">
            <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#9CA3AF] mb-3">Process Steps</p>
            <div className="space-y-4">
              {draft.howWeWork.steps.map((step: StepItem, i: number) => (
                <div key={i} className="border border-[#E5E7EB] rounded-[8px] p-4 bg-[#FAFAFA] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-[#E8612D]">{step.step}</span>
                    <button
                      onClick={() => setDraftPath((d) => { d.howWeWork.steps.splice(i, 1); })}
                      className="p-1.5 text-[#E8612D] hover:bg-[#FFF0EB] rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <TextField label="Step number" value={step.step} onChange={(v) => setDraftPath((d) => { d.howWeWork.steps[i].step = v; })} />
                    <TextField label="Title" value={step.title} onChange={(v) => setDraftPath((d) => { d.howWeWork.steps[i].title = v; })} />
                  </div>
                  <TextField label="Description" value={step.desc} onChange={(v) => setDraftPath((d) => { d.howWeWork.steps[i].desc = v; })} multiline rows={2} />
                </div>
              ))}
              <button
                onClick={() => setDraftPath((d) => {
                  const n = d.howWeWork.steps.length + 1;
                  d.howWeWork.steps.push({ step: String(n).padStart(2, "0"), title: "", desc: "" });
                })}
                className="flex items-center gap-2 text-[13px] font-bold text-[#1B4332] border border-dashed border-[#1B4332] rounded-[6px] px-4 py-2.5 hover:bg-[#F0F7F4] transition-colors"
              >
                <Plus className="w-4 h-4" /> Add step
              </button>
            </div>
          </div>
        </SectionCard>

        {/* Engagements */}
        <SectionCard title="Engagements Section">
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Eyebrow" value={draft.engagements.eyebrow} onChange={(v) => setDraftPath((d) => { d.engagements.eyebrow = v; })} />
            <TextField label="Headline" value={draft.engagements.headline} onChange={(v) => setDraftPath((d) => { d.engagements.headline = v; })} />
          </div>
          <TextField label="Description" value={draft.engagements.description} onChange={(v) => setDraftPath((d) => { d.engagements.description = v; })} multiline rows={2} />

          <div className="space-y-5 mt-2">
            {draft.engagements.items.map((item: EngagementItem, i: number) => (
              <div key={i} className="border border-[#E5E7EB] rounded-[8px] p-5 bg-[#FAFAFA] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-[#1B4332]">{item.title || `Engagement ${i + 1}`}</span>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 text-[13px] text-[#6B7280] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.highlight}
                        onChange={(e) => setDraftPath((d) => { d.engagements.items[i].highlight = e.target.checked; })}
                        className="accent-[#1B4332]"
                      />
                      Highlight (featured card)
                    </label>
                    <button
                      onClick={() => setDraftPath((d) => { d.engagements.items.splice(i, 1); })}
                      className="p-1.5 text-[#E8612D] hover:bg-[#FFF0EB] rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <TextField label="Label (badge)" value={item.label} onChange={(v) => setDraftPath((d) => { d.engagements.items[i].label = v; })} />
                  <TextField label="Title" value={item.title} onChange={(v) => setDraftPath((d) => { d.engagements.items[i].title = v; })} />
                  <TextField label="Duration" value={item.duration} onChange={(v) => setDraftPath((d) => { d.engagements.items[i].duration = v; })} />
                </div>
                <TextField label="Ideal for" value={item.ideal} onChange={(v) => setDraftPath((d) => { d.engagements.items[i].ideal = v; })} multiline rows={2} />
                <StringListEditor
                  label="What's included"
                  items={item.includes}
                  onChange={(v) => setDraftPath((d) => { d.engagements.items[i].includes = v; })}
                />
              </div>
            ))}
            <button
              onClick={() => setDraftPath((d) => {
                d.engagements.items.push({ label: "", title: "", duration: "", ideal: "", includes: [], highlight: false });
              })}
              className="flex items-center gap-2 text-[13px] font-bold text-[#1B4332] border border-dashed border-[#1B4332] rounded-[6px] px-4 py-2.5 hover:bg-[#F0F7F4] transition-colors"
            >
              <Plus className="w-4 h-4" /> Add engagement type
            </button>
          </div>
        </SectionCard>

        {/* Contact */}
        <SectionCard title="Contact Section">
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Eyebrow" value={draft.contact.eyebrow} onChange={(v) => setDraftPath((d) => { d.contact.eyebrow = v; })} />
            <TextField label="CTA Button label" value={draft.contact.ctaLabel} onChange={(v) => setDraftPath((d) => { d.contact.ctaLabel = v; })} />
          </div>
          <TextField label="Headline" value={draft.contact.headline} onChange={(v) => setDraftPath((d) => { d.contact.headline = v; })} multiline rows={2} />
          <TextField label="Description" value={draft.contact.description} onChange={(v) => setDraftPath((d) => { d.contact.description = v; })} multiline rows={3} />

          <div className="border-t border-[#E5E7EB] pt-4 mt-2">
            <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#9CA3AF] mb-3">Value Points (right column)</p>
            <div className="space-y-3">
              {draft.contact.points.map((point: ContactPoint, i: number) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Label"
                    value={point.label}
                    onChange={(e) => setDraftPath((d) => { d.contact.points[i].label = e.target.value; })}
                    className="flex-1 px-3 py-2 text-[14px] border border-[#D1D5DB] rounded-[6px] focus:outline-none focus:border-[#1B4332] bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Description"
                    value={point.desc}
                    onChange={(e) => setDraftPath((d) => { d.contact.points[i].desc = e.target.value; })}
                    className="flex-[2] px-3 py-2 text-[14px] border border-[#D1D5DB] rounded-[6px] focus:outline-none focus:border-[#1B4332] bg-white"
                  />
                  <button
                    onClick={() => setDraftPath((d) => { d.contact.points.splice(i, 1); })}
                    className="p-2 text-[#E8612D] hover:bg-[#FFF0EB] rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={() => setDraftPath((d) => { d.contact.points.push({ label: "", desc: "" }); })}
                className="flex items-center gap-1.5 text-[13px] font-medium text-[#1B4332] hover:text-[#163828]"
              >
                <Plus className="w-4 h-4" /> Add point
              </button>
            </div>
          </div>
        </SectionCard>

        {/* Footer */}
        <SectionCard title="Footer">
          <TextField
            label="Copyright text"
            value={draft.footer.copyright}
            onChange={(v) => setDraftPath((d) => { d.footer.copyright = v; })}
          />
        </SectionCard>

        {/* Save bar */}
        <div className="sticky bottom-6 flex justify-end pt-2">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-8 py-3.5 text-[14px] font-bold text-white rounded-[8px] shadow-lg transition-all ${
              saved ? "bg-green-600 scale-95" : "bg-[#1B4332] hover:bg-[#163828]"
            }`}
          >
            <Save className="w-5 h-5" /> {saved ? "Changes saved!" : "Save all changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
