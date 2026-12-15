import "./globals.css";

export const metadata = {
  title: "予約リクエストアプリ",
  description: "JISOU課題6 お店の席を予約するアプリ",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ja">
      <body>{children}</body>
    </html>
  );
}
