type Props = {
  seatsLimit: number;
  guestsAmount: number;
};

export async function ReserveState({seatsLimit, guestsAmount}: Props) {

        return <>
        <div>予約状況：
            {
                guestsAmount < seatsLimit ? `空席あります ${guestsAmount}人が予約しました` : `満席です`
            }
        </div>
        </>
}