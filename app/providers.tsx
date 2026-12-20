"use client";

import { useEffect, type ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import store from "@/redux/store";
import { persistCart } from "@/redux/persistCart";

// Session, Redux and toasts use React context and effects, so they need a
// client component. The pages passed in as children can still be server ones.
export default function Providers({ children }: { children: ReactNode }) {
  useEffect(() => persistCart(store), []);

  return (
    <SessionProvider>
      <Provider store={store}>
        <ToastContainer />
        {children}
      </Provider>
    </SessionProvider>
  );
}
