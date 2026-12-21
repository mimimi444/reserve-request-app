import "./globals.css";

export const metadata = {
  title: "予約リクエストアプリ",
  description: "JISOU課題6 お店の席を予約するアプリ",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ja">
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="max-w-md m-auto pt-12 pb-12  bg-teal-50">{children}</body>
    </html>
  );
}
