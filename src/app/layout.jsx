import "./globals.css";
import ClientProvider from "../Providers/ClientProvider";

export const metadata = {
  title: {
    default: "Feedback App",
    template: "%s | Feedback App",
  },
  description:
    "A modern feedback app to collect, manage, and prioritize user feedback effectively.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <ClientProvider>
        <body className={`antialiased`}>{children}</body>
      </ClientProvider>
    </html>
  );
}
