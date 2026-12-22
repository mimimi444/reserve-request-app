import "../globals.css"

type Props = {
  seatsLimit: number;
  guestsAmount: number;
};

export async function ReserveState({seatsLimit, guestsAmount}: Props) {

        if(guestsAmount < seatsLimit){
            return(
                <div className="w-full bg-sky-500 text-white font-bold p-4 border-l-4 border-l-sky-700 mt-6">
                    予約状況：空席あります {guestsAmount}人が予約しました
                </div>
            );
        }else{
            return(
                <div className="w-full bg-red-400 text-white font-bold p-4 border-l-4 border-l-orange-700 mt-6">
                    予約状況：満席です
                </div>
            )
        }
}