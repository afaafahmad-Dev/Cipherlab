import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="button"], input[type="submit"], input[type="reset"], select, summary, label[for], .cursor-pointer';

const CURSOR_SIZE = 30;

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const cursorRef = useRef(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    function onMouseMove(e) {
      const { clientX, clientY } = e;

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }

      const target = e.target instanceof Element ? e.target : null;
      setIsPointer(Boolean(target && target.closest(INTERACTIVE_SELECTOR)));
    }

    function onMouseLeave() {
      visibleRef.current = false;
      setVisible(false);
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  // Align the visual tip of each sprite (left = arrow tip, right = finger tip) with (x, y)
  const hotspotX = isPointer ? -10 : -3;
  const hotspotY = isPointer ? -2 : -3;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 transition-opacity duration-150"
      style={{ opacity: visible ? 1 : 0, zIndex: 2147483647 }}
    >
      <div
        style={{
          width: `${CURSOR_SIZE}px`,
          height: `${CURSOR_SIZE}px`,
          marginLeft: `${hotspotX}px`,
          marginTop: `${hotspotY}px`,
          backgroundImage: `url(${import.meta.env.BASE_URL}images/cursor.png)`,
          backgroundSize: "200% 100%",
          backgroundPosition: isPointer ? "100% 0%" : "0% 0%",
          backgroundRepeat: "no-repeat",
        }}
      />
    </div>
  );
}
