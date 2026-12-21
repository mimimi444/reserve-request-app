'use client';

import { useActionState } from "react";
import { submitFormAction } from "../actions/reserve";
import "../globals.css"

type Props = {
  seatsLimit: number;
  guestsAmount: number;
};

export default function Form ({seatsLimit, guestsAmount}: Props){
    const [state, formAction, isPending] = useActionState(submitFormAction,{success: false, message: '',});

    const isFull = guestsAmount >= seatsLimit;
    const isFormDisabled = isPending || isFull;
    
return (
    <>
    <section id="form" className="mt-6">
      <h2 className="text-xl text-slate-700 font-bold mb-3">予約フォーム</h2>

      <form action={formAction} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <div className="flex flex-col mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">氏名</label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" type="text" name="name" placeholder="山田 太郎"  />
      </div>
      <div className="flex flex-col mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">電話番号</label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" type="tel" name="tel" placeholder="0300000000" />
      </div>
      <div className="flex flex-col mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">メール</label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" type="email" name="email" placeholder="address@example.com" />
      </div>
      <div className="flex flex-row items-center mb-6">
        <label className="block text-gray-700 text-sm font-bold">人数</label>
        <input className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" type="number" name="guests" min={0} max={30} />
        名
      </div>
      <div className="flex flex-col mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">日時</label>
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-3" type="date" name="date" min={0} max={30} />
        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" type="time" name="time" step={1800} />
      </div>
      <div className="flex flex-col mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">レストランへの要望</label>
        <textarea className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" rows={5} cols={33} name="desc" />
      </div>
      <div>
        <button
        className="block text-white bg-blue-400 transition duration-300 hover:bg-blue-500 pt-3 pb-3 pl-6 pr-6 rounded-full cursor-pointer"
        type="submit" disabled={isFormDisabled}>{isPending ? "送信中..." : "予約リクエストを送信する"}</button>
         <button
         className="block underline pt-3 pb-3 text-gray-500"
          type="reset">入力内容をリセット</button>
      </div>
      </form>

      <div>
        {state.message && (
            <>
                <p>{state.message}</p>
                <div>
                    <p>送信内容</p>
                    {state.data.name}
                </div>
            </>
        )}
      </div>
    </section>
    </>
  );
}