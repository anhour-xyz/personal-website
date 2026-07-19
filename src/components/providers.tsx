import SocketContextProvider from "@/contexts/socketio";
import Preloader from "./preloader";
import { Toaster } from "./ui/toaster";

import { TooltipProvider } from "./ui/tooltip";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <Preloader>
      <SocketContextProvider>
        <TooltipProvider>
          {children}
        </TooltipProvider>
        <Toaster />
      </SocketContextProvider>
    </Preloader>
  );
};
