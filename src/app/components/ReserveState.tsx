import "../globals.css"

type Props = {
  seatsLimit: number;
  guestsAmount: number;
};

export async function ReserveState({seatsLimit, guestsAmount}: Props) {

        return <>
        <div className="w-full bg-red-400 text-white font-bold p-4 border-l-4 border-l-orange-700 mt-6">予約状況：
            {
                guestsAmount < seatsLimit ? `空席あります ${guestsAmount}人が予約しました` : `満席です`
            }
        </div>
        </>
}