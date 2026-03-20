import type { Metadata } from "next";

import "./globals.css";
import ReduxProvider from "@/components/common/reduxprovider";


export const metadata: Metadata = {
  title: "e-shop",
  description: "This web page use the fake data from fakeapistore",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
           {children}
           </ReduxProvider>
      </body>
    </html>
  );
}
