import Link from "next/link";
import Form from "./components/Form";
import { ReserveState } from "./components/ReserveState";
import { getReserveState } from "../lib/getReserveState";
import "./globals.css";

export default async function Home() {
  const reserveLists = await getReserveState();

  // 現在の予約人数を計算し、予約可能かどうかを調べる
  const seatsLimit = 30;
  const guestsArr = reserveLists.map((list)=>list.customersCount);
  const guestsAmount = guestsArr.reduce((sum, n) => sum + n, 0);
  return (
    <>
    <h1 className="text-slate-700 text-3xl font-bold mb-3">お店の予約をするアプリ</h1>
    <p className="bg-yellow-50 p-6 rounded-md mb-6">
      予約内容をフォームに入力。<br />
      CMSで席の在庫を調整<br />
      その時間帯で席数が足りない場合は上限を超える希望人数を入れられないようにする<br />
      予約が入った際の席のロック時間は二時間<br />
      予約ページをSNSで共有する際、空席状況がOGPに入るようにする<br />

      時間は30分刻みで入力<br />
      一度に入力できる人数は上限を決められる<br />
    </p>

    <Link className="text-white bg-blue-400 transition duration-300 hover:bg-blue-500 pt-3 pb-3 pl-6 pr-6 rounded-full cursor-pointer" href="/shop" >店舗情報へ</Link>
    <ReserveState
      seatsLimit={seatsLimit}
      guestsAmount={guestsAmount}
      />
   <Form 
      seatsLimit={seatsLimit}
      guestsAmount={guestsAmount}
      />
   
    </>
  );
  
}
