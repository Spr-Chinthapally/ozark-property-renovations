import { useRef, useState, useEffect } from "react";
import { GripVertical } from "lucide-react";

const pairs = [
  {
    label: "Living Room — 4-day turnover",
    before: "https://images.pexels.com/photos/8581027/pexels-photo-8581027.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    after: "https://images.unsplash.com/photo-1759238136859-b6fe007fe126?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGxpdmluZyUyMHJvb20lMjByZW5vdmF0ZWR8ZW58MHx8fHwxNzc3MDY1NDkwfDA&ixlib=rb-4.1.0&q=85&w=1400",
  },
  {
    label: "Kitchen — paint + flooring",
    before: "https://images.pexels.com/photos/6782477/pexels-photo-6782477.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    after: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
];

function BeforeAfter({ before, after, label, testId }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
      setPos((x / rect.width) * 100);
    };
    const onUp = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, [dragging]);

  return (
    <div data-testid={testId} className="group">
      <div
        ref={ref}
        className="ba-slider relative aspect-[4/3] border border-ozark-border"
        onMouseDown={() => setDragging(true)}
        onTouchStart={() => setDragging(true)}
      >
        <img src={after} alt="After renovation" className="absolute inset-0" />
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <img
            src={before}
            alt="Before renovation"
            className="absolute inset-0 h-full"
            style={{ width: ref.current ? `${ref.current.offsetWidth}px` : "100%", maxWidth: "none" }}
          />
        </div>
        <div className="ba-handle" style={{ left: `${pos}%` }}>
          <div className="ba-handle-icon">
            <GripVertical className="w-5 h-5" />
          </div>
        </div>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-semibold text-ozark-green">
          Before
        </div>
        <div className="absolute top-4 right-4 bg-ozark-green text-white px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-semibold">
          After
        </div>
      </div>
      <p className="mt-3 text-sm text-ozark-text-secondary">{label}</p>
    </div>
  );
}

export default function BeforeAfterGallery() {
  return (
    <section data-testid="before-after-gallery" className="bg-white border-t border-ozark-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid md:grid-cols-12 gap-8 items-end mb-14">
          <div className="md:col-span-7">
            <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">Before &amp; After</div>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ozark-text">
              Drag the slider. <span className="italic text-ozark-gold">See the difference.</span>
            </h2>
          </div>
          <div className="md:col-span-5 text-ozark-text-secondary text-base leading-relaxed">
            Real transformations. Real timelines. Every project is documented so you can see exactly what you're getting.
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {pairs.map((p, i) => (
            <BeforeAfter key={i} {...p} testId={`ba-slider-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
