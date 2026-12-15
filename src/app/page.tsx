import Image from "next/image";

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


    <section id="form">
      <h2>予約フォーム</h2>

      <form action="/submit" method="post">
      <div>
        <label>氏名</label>
        <input type="text" placeholder="山田 太郎"  />
      </div>
      <div>
        <label>電話番号</label>
        <input type="tel" placeholder="0300000000" />
      </div>
      <div>
        <label>メール</label>
        <input type="email" placeholder="address@example.com" />
      </div>
      <div>
        <label>人数</label>
        <input type="number" min={0} max={30} />名
      </div>
      <div>
        <label>日時</label>
        <input type="date" min={0} max={30} />
        <input type="time" step={1800} />
      </div>
      <div>
        <label>レストランへの要望</label>
        <textarea rows={5} cols={33} />
      </div>
      </form>
    </section>
    </>
  );
}
