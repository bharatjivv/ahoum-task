import { useEffect } from "react";
import { useLocation } from "wouter";

export function Splash() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("/onboarding");
    }, 2000);
    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-primary">
      <div className="flex items-center gap-4">
        <svg width="48" height="48" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M43.7915 22.9995L44.8872 26.657H48.7297C50.2974 26.657 51.5647 27.9242 51.5647 29.492C51.5647 30.6872 50.8143 31.7371 49.6975 32.148L46.5939 33.2917L47.7788 36.9388C48.2612 38.4233 47.4523 40.0213 45.9678 40.5037C44.8363 40.8716 43.606 40.2924 43.1118 39.1837L41.7454 36.1189L38.6508 37.2603C37.1687 37.8055 35.5398 37.0315 34.9946 35.5494C34.5786 34.4188 35.1506 33.1818 36.2573 32.6806L39.3496 31.5392L38.1647 27.8921C37.6823 26.4076 38.4912 24.8096 39.9757 24.3272C41.1072 23.9593 42.3375 24.5385 42.8317 25.6472L43.7915 22.9995ZM15.548 10.3705C12.4418 10.3705 9.87877 12.8252 9.71183 15.9189L9.63853 17.5878L7.97125 17.7816C4.90807 18.1378 2.65651 20.8407 2.80946 23.9312C2.96102 26.9926 5.56598 29.3516 8.6366 29.3516H10.1583L11.8398 33.1557C13.0645 35.9264 16.3533 37.2289 19.124 36.0042C21.3653 35.0135 22.7533 32.7237 22.5694 30.3444L22.2539 26.2307L25.3403 23.4116C27.6083 21.3395 28.1636 17.9625 26.6346 15.2284C25.3853 12.9939 23.0182 11.6601 20.4578 11.7584L16.4862 11.9102L16.0357 10.7493C15.9248 10.4637 15.7461 10.3705 15.548 10.3705Z" fill="white"/>
        </svg>
        <div className="flex flex-col">
          <span className="text-white text-5xl font-bold tracking-tight">nectar</span>
          <span className="text-white/80 text-sm tracking-widest text-center mt-1">online grocer</span>
        </div>
      </div>
    </div>
  );
}
