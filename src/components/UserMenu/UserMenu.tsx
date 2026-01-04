import { useEffect, useRef, useState } from "react";

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div className="userMenu" ref={ref}>
      <button className="userButton" onClick={() => setOpen((v) => !v)} aria-label="User menu">
        <span className="avatar">A</span>
        <span className="arrow">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <ul className="menuList" role="menu">
          <li className="menuItem" role="menuitem">
            Profile
          </li>
          <li className="menuItem" role="menuitem">
            Log Out
          </li>
        </ul>
      )}
    </div>
  );
}
