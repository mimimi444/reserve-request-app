import axios from "axios";
import { cacheTag } from "next/cache";
import { MicrocmsReserveResponse } from "../../domain/Shop";

export async function getReserveState (){
    // 'use cache';
    // cacheTag("reserveState");

        const res = await axios.get<MicrocmsReserveResponse>(
            "https://restaurant-test.microcms.io/api/v1/reserve",
            {
                headers: {
                    "X-MICROCMS-API-KEY": `${process.env.MICROCMS_API_KEY}`
                }
            }
        );
        const reserveLists = res.data.contents;
    return reserveLists;

}