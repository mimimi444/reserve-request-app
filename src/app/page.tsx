import Link from "next/link";
import Form from "./components/Form";
import { ReserveState } from "./components/ReserveState";

export default function Home() {
  return (
    <>
    <h1>お店の予約をするアプリ</h1>
    <p>
      フォームから予約希望を入力<br />
      ・氏名<br />
      ・電話番号<br />
      ・メール<br />
      ・人数<br />
      ・時間<br />
      ・要望<br />
      CMSで席の在庫を調整<br />
      その時間帯で席数が足りない場合は上限を超える希望人数を入れられないようにする<br />
      予約が入った際の席のロック時間は二時間<br />
      予約ページをSNSで共有する際、空席状況がOGPに入るようにする<br />

      時間は30分刻みで入力<br />
      一度に入力できる人数は上限を決められる<br />
    </p>
    <Link href="/shop" >店舗情報へ</Link>
   <Form />
   <ReserveState />
    </>
  );
  
}
