import { renderToString } from "react-dom/server";
import { MotionConfig } from "framer-motion";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export const render = (path) =>
  renderToString(
    <MotionConfig reducedMotion="user">
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </MotionConfig>
  );
