import ReactQueryProvider from "../providers/react-query-provider";
import DynamicFavicon from "@/src/components/common/DynamicFavicon";
import { Toaster } from "react-hot-toast";
import "./(public)/globals.css";

export const metadata = {
  title: "Charity Website",
  description: "Charity Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <ReactQueryProvider>
          <DynamicFavicon />

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                fontSize: "14px",
              },
            }}
          />

          {children}
        </ReactQueryProvider>
      </body>
    </html>
  );
}