import { useEffect, useState, useRef } from "react";
import { X } from "lucide-react";
import { PiStarFourFill } from "react-icons/pi";

function Thirukkural() {
  const [kural, setKural] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showMeaning, setShowMeaning] = useState(false);
  const popupRef = useRef(null);

  const [isHovering, setIsHovering] = useState(false);

  const [hoverPosition, setHoverPosition] = useState({
    x: 0,
    y: 0,
  });

  const [popupPosition, setPopupPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const fetchKural = async () => {
      try {
        const response = await fetch(
          "https://kural.codewithram.dev/api/random",
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch Thirukkural");
        }

        const data = await response.json();

        setKural(data);

      } catch (error) {
        console.error("Kural fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchKural();
  }, []);

  // Disable background scroll when popup opens
  useEffect(() => {
    if (!showMeaning) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showMeaning]);

  // Cursor Tooltip Position
  const handleMouseMove = (e) => {
    const tooltipWidth = 100;
    const tooltipHeight = 30;
    const gap = 12;

    const x = Math.min(
      e.clientX + gap,
      window.innerWidth - tooltipWidth - 10
    );

    const y = Math.min(
      e.clientY + gap,
      window.innerHeight - tooltipHeight - 10
    );

    setHoverPosition({ x, y });
  };

  // Open Meaning Popup Near Cursor
  const handleOpenMeaning = (e) => {
    setPopupPosition({
      x: e.clientX,
      y: e.clientY,
    });

    setIsHovering(false);
    setShowMeaning(true);
  };

  useEffect(() => {
    if (!showMeaning || !popupRef.current) return;

    const popup = popupRef.current;
    const rect = popup.getBoundingClientRect();

    const gap = 14;
    const padding = 16;

    let x = popupPosition.x + gap;
    let y = popupPosition.y + gap;

    // Right side boundary
    if (x + rect.width > window.innerWidth - padding) {
      x = popupPosition.x - rect.width - gap;
    }

    // Bottom boundary
    if (y + rect.height > window.innerHeight - padding) {
      y = popupPosition.y - rect.height - gap;
    }

    // Keep popup inside screen
    x = Math.max(
      padding,
      Math.min(x, window.innerWidth - rect.width - padding)
    );

    y = Math.max(
      padding,
      Math.min(y, window.innerHeight - rect.height - padding)
    );

    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
  }, [showMeaning, popupPosition, kural]);

  // Handle API Kural Lines
  const kuralLines = Array.isArray(kural?.kural)
    ? kural.kural
    : typeof kural?.kural === "string"
      ? kural.kural.split(/\r?\n/)
      : [];

  return (
    <>
      <div className='relative col-span-4 px-10'>
        <div className='absolute bottom-0 h-[500px] z-0 pointer-events-none select-none'>
          <img src="/Thiruvalluvar.png" alt="" className='h-full opacity-40' />
        </div>
        <div className='z-10 flex flex-col gap-4 h-full justify-end text-sm'>
          {loading ? (
            <p className="text-gray-400 z-10 text-sm select-none cursor-default">
              குறள் ஏற்றப்படுகிறது...
            </p>
          ) : !kural ? (
            <p className="text-red-400 z-10 text-sm select-none cursor-default">
              குறளை ஏற்ற முடியவில்லை.
            </p>
          ) : (
            <>
              <div className='flex justify-between cursor-default select-none'>
                <span className="text-4xl text-amber-400 font-bold leading-none">“</span>
                <span className='text-amber-400 border border-amber-400 rounded-lg p-2 text-shadow-sm text-xs'>குறள் {kural.number}</span>
              </div>
              <button
                type="button"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                onMouseMove={handleMouseMove}
                onClick={handleOpenMeaning}
                aria-label="திருக்குறளின் பொருளைப் பார்க்க"
                className="block text-left cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                <div className='text-sm text-white text-nowrap leading-6 tracking-wide'>
                  {kuralLines.length > 0 ? (
                    kuralLines.map((line, index) => (
                      <p
                        key={index}
                        className="whitespace-nowrap"
                      >
                        {line}
                      </p>
                    ))
                  ) : (
                    <p>குறள் கிடைக்கவில்லை.</p>
                  )}
                </div>
              </button>
              {/* Decorative Divider */}
              <div className='flex items-center gap-1'>
                <div className="h-px w-full bg-linear-to-r from-transparent via-amber-400/40 to-amber-400" />
                <span className="text-amber-400">
                  <PiStarFourFill />
                </span>
                <div className="h-px w-full bg-linear-to-l from-transparent via-amber-400/40 to-amber-400" />
              </div>
              <p className='ml-auto text-amber-400 text-xs cursor-default select-none'>- திருவள்ளுவர்</p>
            </>
          )}
        </div>
      </div>

      {/* Cursor Tooltip */}
      {isHovering && !showMeaning && (
        <div
          className="pointer-events-none fixed z-90 whitespace-nowrap rounded-lg bg-violet-400 px-2 py-1 text-xs font-semibold text-black shadow-lg"
          style={{
            left: hoverPosition.x,
            top: hoverPosition.y,
          }}
        >
          Click...!
        </div>
      )}

      {/* Meaning Popup */}
      {showMeaning && kural && (
        <>
          {/* Outside Click Overlay */}
          <div
            className="fixed inset-0 z-99"
            onClick={() => setShowMeaning(false)}
          />

          <div
            ref={popupRef}
            role="dialog"
            aria-modal="true"
            aria-label="திருக்குறள் பொருள்"
            className="fixed z-100 w-[min(420px,calc(100vw-32px))] max-h-[min(450px,calc(100vh-32px))] overflow-y-auto rounded-xl border border-amber-400/40 bg-[#080D22]/95 p-5 shadow-2xl backdrop-blur-xl"
            style={{
              left: popupPosition.x,
              top: popupPosition.y,
            }}
          >

            {/* Popup Header */}
            <div className="flex items-start justify-between gap-3 mb-4">

              <div className="space-y-1 min-w-0">

                <p className="text-amber-400 text-xs font-semibold">
                  {kural.section?.names?.ta || ""}
                </p>

                <h3 className="text-white font-bold text-base">
                  {kural.chapter?.names?.ta || ""}
                </h3>

                <p className="text-gray-400 text-xs">
                  குறள் {kural.number}
                </p>

              </div>

              <button
                type="button"
                onClick={() => setShowMeaning(false)}
                className="shrink-0 text-gray-400 md:hover:text-amber-400 duration-200"
                aria-label="Close meaning"
              >
                <X size={20} />
              </button>

            </div>

            <div className="h-px bg-amber-400/30 mb-4" />

            {/* Mu. Varadarajan Meaning - Name Not Displayed */}
            <div className="space-y-2">

              <h4 className="text-amber-400 text-sm font-bold">
                பொருள்
              </h4>

              <p className="text-gray-200 text-sm leading-7 whitespace-pre-line">
                {kural.meaning?.ta_mu_va ||
                  "இந்தக் குறளுக்கான பொருள் கிடைக்கவில்லை."}
              </p>

            </div>

          </div>
        </>
      )}
    </>
  );
}

export default Thirukkural;
