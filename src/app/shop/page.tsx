"use cache"

import axios from "axios";
import Link from "next/link";
import { MicrocmsResponse } from "../../../domain/Shop";
import { cache } from "react";

export default async function Shop () {
    const getMicrocmsShopItems = async ()=>{
        const response = await axios.get<MicrocmsResponse>(
            "https://restaurant-test.microcms.io/api/v1/shop",
            {
                headers: {
                    "X-MICROCMS-API-KEY": `${process.env.MICROCMS_API_KEY}`
                }
            }
        );
        return response.data.contents;
    };

    const microcmsShopItems = await getMicrocmsShopItems();

    return (
        <>
            <h2>店舗ページ</h2>
            <p>{microcmsShopItems.map((item)=>(
                <>
                    <h3>{item.shopName}</h3>
                    <p>{item.menu.map((menu)=><li key={menu.id}>{menu.menuTitle} {menu.menuPrice}円</li>)}</p>
                </>
            )
            )}</p>

            <Link href="/">トップへ戻る</Link>
        </>
    )
}