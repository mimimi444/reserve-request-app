"use cache"

import axios from "axios";
import Link from "next/link";
import { MicrocmsResponse } from "../../../domain/Shop";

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
            <p className="mb-6">{microcmsShopItems.map((item)=>(
                <>
                    <h3 key={item.shopName}>{item.shopName}</h3>
                    <p>{item.menu.map((menu)=><li key={menu.id}>{menu.menuTitle} {menu.menuPrice}円</li>)}</p>
                </>
            )
            )}</p>
            <Link className="text-white bg-blue-400 transition duration-300 hover:bg-blue-500 pt-3 pb-3 pl-6 pr-6 rounded-full cursor-pointer" href="/">トップへ戻る</Link>
        </>
    )
}