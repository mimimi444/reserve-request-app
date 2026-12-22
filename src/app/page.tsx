import Link from "next/link";
import "./globals.css";
import { Reserve } from "./components/Reserve";
import { Suspense } from "react";

export default async function Home() {
  
  return (
    <>
    <h1 className="text-slate-700 text-3xl font-bold mb-3">お店の予約をするアプリ</h1>
    <p className="bg-yellow-50 p-6 rounded-md mb-6">
      予約内容をフォームに入力。<br />
      CMSで席の在庫を調整<br />
      {/* その時間帯で席数が足りない場合は上限を超える希望人数を入れられないようにする<br />
      予約が入った際の席のロック時間は二時間<br />
      予約ページをSNSで共有する際、空席状況がOGPに入るようにする<br /> */}

      時間は30分刻みで入力<br />
      一度に入力できる人数は上限を決められる<br />
    </p>

    <Link className="text-white bg-blue-400 transition duration-300 hover:bg-blue-500 pt-3 pb-3 pl-6 pr-6 rounded-full cursor-pointer" href="/shop" >店舗情報へ</Link>
    <Suspense fallback={"読み込み中"}>
    <Reserve />
   </Suspense>
    </>
  );
  
}
