import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Al navegar a otra página interna, arranca desde arriba de todo.
// Con "atrás"/"adelante" del navegador (POP) se respeta la posición del navegador,
// y si el link apunta a un ancla (#seccion) se deja que el navegador baje hasta ella.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (hash || navigationType === "POP") return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, navigationType]);

  return null;
};

export default ScrollToTop;
