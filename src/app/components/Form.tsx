'use client';

import { useActionState } from "react";

type FormValues = {
    [key: string]: string;
};

type ActionState = {
    success: boolean;
    message: string;
    data?: FormValues;
};

async function submitFormAction(
    prevState: ActionState,
    formData: FormData
): Promise<ActionState> {
    const data = Object.fromEntries(formData) as FormValues;
    return {
        success: true,
        message: "送信完了",
        data
    }
}


export default function Form (){
    const [state, formAction, isPending] = useActionState(submitFormAction,{success: false, message: '',});
    
return (
    <>
    <section id="form">
      <h2>予約フォーム</h2>

      <form action={formAction}>
      <div>
        <label>氏名</label>
        <input type="text" name="name" placeholder="山田 太郎"  />
      </div>
      <div>
        <label>電話番号</label>
        <input type="tel" name="tel" placeholder="0300000000" />
      </div>
      <div>
        <label>メール</label>
        <input type="email" name="email" placeholder="address@example.com" />
      </div>
      <div>
        <label>人数</label>
        <input type="number" name="guests" min={0} max={30} />名
      </div>
      <div>
        <label>日時</label>
        <input type="date" name="date" min={0} max={30} />
        <input type="time" name="time" step={1800} />
      </div>
      <div>
        <label>レストランへの要望</label>
        <textarea rows={5} cols={33} name="desc" />
      </div>
      <div>
        <button type="submit" disabled={isPending}>{isPending ? "送信中..." : "予約リクエストを送信する"}</button>
         <button type="reset">入力内容をリセット</button>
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