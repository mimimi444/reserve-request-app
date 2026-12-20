import axios from "axios";
import { cacheTag } from "next/cache";
import { MicrocmsReserveResponse } from "../../../domain/Shop";

export async function ReserveState() {
    'use cache';
    cacheTag("reserveState");
        const res = await axios.get<MicrocmsReserveResponse>(
            "https://restaurant-test.microcms.io/api/v1/reserve",
            {
                headers: {
                    "X-MICROCMS-API-KEY": `${process.env.MICROCMS_API_KEY}`
                }
            }
        );
        return <>
        <div>予約状況：
            {res.data.contents.length}
        </div>
        </>
}