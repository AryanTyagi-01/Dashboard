import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Footer() {
  const location = useLocation();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(false);

    const timer = setTimeout(() => {
      setAnimate(true);
    }, 50);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <footer className={`footer ${animate ? "slide-up" : ""}`}>
      <p className="shake">Design by Aryan Tyagi</p>
    </footer>
  );
}

export default Footer;
