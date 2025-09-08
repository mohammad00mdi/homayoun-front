"use client";
import Link from "next/link";
import styles from "@/styles/MenuList.module.css";

const menuItemStyle = {
  fontSize: "18px",
  textTransform: "none",
};

export default function MenuList({ items, close, firstLinkRef, pathname, isRTL = false }) {
  const clean = (p) => (p || "").replace(/\/$/, "");
  const homeIndex = items.findIndex(
    (it) => it.href === "/" || (it.label || "").trim().toLowerCase() === "home"
  );
  const homeItem = homeIndex >= 0 ? items[homeIndex] : null;
  const navItems = items.filter((_, i) => i !== homeIndex);

  return (
    <nav
      aria-label="Main"
      className={`relative w-full max-w-5xl px-10 md:px-14 pt-8 ${styles.menuRoot}`}
    >
      {homeItem && (
        <div className="absolute -top-14 left-23.5 md:right-14 text-left">
          <Link
            href={homeItem.href}
            onClick={close}
            className={`tracking-[0.35em] leading-6 opacity-70 hover:opacity-100 focus:outline-none 
              ${isRTL ? "font-wray-bold text-[14px]" : "font-din-bold text-[14px] uppercase"}`}
          >
            {isRTL ? homeItem.label : homeItem.labelEn || homeItem.label}
          </Link>
        </div>
      )}

      <ul className="flex flex-col gap-8 md:gap-10 text-right">
        {navItems.map((item, idx) => {
          const isActive = clean(pathname) === clean(item.href);
          const showNumber = item.no && item.badge !== false;

          return (
            <li
              key={item.href}
              className={`relative flex items-center justify-end ${
                showNumber ? "pl-10" : "pl-0"
              }`}
            >
              {showNumber && (
                <span
                  className={`absolute left-0 top-1/2 -translate-y-1/2 text-xs tabular-nums select-none flex items-center justify-center ${
                    isActive ? styles.activeNumber : "opacity-60"
                  }`}
                >
                  {item.no}
                </span>
              )}

              {/* خط سمت راست */}
              <span
                aria-hidden="true"
                className={`${styles.line} ${isActive ? styles.activeLine : ""}`}
              />

              <Link
                href={item.href}
                onClick={close}
                ref={idx === 0 ? firstLinkRef : null}
                aria-current={isActive ? "page" : undefined}
                className={`menu-link inline-block outline-none hover:opacity-80 focus:outline-none text-[23px] 
                  ${isRTL ? "font-wray-bold" : "font-cormorant-semibold"} 
                  ${isActive ? styles.activeLink : ""}`}
                style={menuItemStyle}
              >
                {isRTL ? item.label : item.labelEn || item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
