import { useRouter } from "next/router";
import { useState, useEffect } from "react";

export default function NextLinkGuard({ href, children }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleStart = (url) => {
      if (url !== router.asPath) setLoading(true);
    };
    const handleComplete = () => setLoading(false);

    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleComplete);
    router.events.on("routeChangeError", handleComplete);

    return () => {
      router.events.off("routeChangeStart", handleStart);
      router.events.off("routeChangeComplete", handleComplete);
      router.events.off("routeChangeError", handleComplete);
    };
  }, [router]);

  const handleClick = (e) => {
    if (loading) {
      e.preventDefault(); // 🚫 جلوگیری از کلیک دوباره
    }
  };

  return (
    <a href={href} onClick={handleClick} className={loading ? "pointer-events-none opacity-50" : ""}>
      {children}
    </a>
  );
}
