import { Outlet } from "react-router";
import { MobileFrame } from "./components/MobileFrame";

export function Root() {
  return (
    <MobileFrame>
      <Outlet />
    </MobileFrame>
  );
}
