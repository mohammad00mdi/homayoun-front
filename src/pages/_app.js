// pages/_app.js
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/router";
import { useMemo, useState, useEffect } from "react";
import NoiseOverlay from "./components/NoiseOverlay.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import Menu from "./components/Menu/Menu.jsx";
import "@/styles/globals.css";

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isNavigating, setIsNavigating] = useState(false);

  // Match menu timing precisely
  const DURATION = 1.6; // seconds — match menu

  // Faster start, softer end (Material-like)
  const COMMON_EASE = [0.4, 0, 0.2, 1];
  const transitionEnter = {
    duration: DURATION,
    ease: COMMON_EASE,
  };
  const transitionExit = {
    duration: DURATION,
    ease: COMMON_EASE,
  };

  // Always: new page enters from right, old leaves to left
  const initialX = "100%";
  const exitX = "-100%";

  // Handle initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoad(false);
    }, 2000); // Show loading screen for 2 seconds

    return () => clearTimeout(timer);
  }, []);

  // Handle navigation
  useEffect(() => {
    const handleStart = () => setIsNavigating(true);
    const handleComplete = () => setIsNavigating(false);

    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleComplete);
    router.events.on("routeChangeError", handleComplete);

    return () => {
      router.events.off("routeChangeStart", handleStart);
      router.events.off("routeChangeComplete", handleComplete);
      router.events.off("routeChangeError", handleComplete);
    };
  }, [router.events]);

  return (
    <>
      <LoadingScreen />
      
      {!isInitialLoad && (
        <>
          <NavBar />
          <Menu />

          <div className="relative min-h-screen overflow-hidden">
            {/* Use router.asPath as key so React keeps the previous page tree
                for exit while rendering the new page for enter.
                This naturally waits for the next page to be ready before animating. */}
            <AnimatePresence initial={false}>
              <motion.div
                key={router.asPath}
                initial={{ x: initialX, opacity: 1 }}
                animate={{ x: 0, opacity: 1, transition: transitionEnter }}
                exit={{ x: exitX, opacity: 1, transition: transitionExit }}
                className="absolute inset-0 z-0"
                style={{ willChange: "transform, opacity" }}
              >
                <Component {...pageProps} />
              </motion.div>
            </AnimatePresence>
          </div>

          <Footer />
        </>
      )}
    </>
  );
}
