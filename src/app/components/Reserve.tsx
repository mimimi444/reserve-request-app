import { getReserveState } from "../../lib/getReserveState";
import Form from "./Form";
import { ReserveState } from "./ReserveState";

export async function Reserve() {
    const reserveLists = await getReserveState();

  // 現在の予約人数を計算し、予約可能かどうかを調べる
  const seatsLimit = 30;
  const guestsArr = reserveLists.map((list)=>list.customersCount);
  const guestsAmount = guestsArr.reduce((sum, n) => sum + n, 0);
    return(
        <>
        <ReserveState
              seatsLimit={seatsLimit}
              guestsAmount={guestsAmount}
              />
           <Form
              seatsLimit={seatsLimit}
              guestsAmount={guestsAmount}
              />
              </>
    )
}