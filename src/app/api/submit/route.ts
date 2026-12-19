import axios, { isAxiosError } from "axios";
import { NextResponse } from "next/server";

export async function POST (request: Request) {
    const data = await request.json();

    try {
        const response = await axios.post(
        "https://restaurant-test.microcms.io/api/v1/reserve",
            {
                customerName: data.name,
                customerTel: data.tel,
                customerEmail: data.email,
                customersCount: Number(data.guests),
                reserveDate: data.date,
                reserveTime: data.time,
                reserveMessage: data.desc,
            },
            {
                headers: {
                        "X-MICROCMS-API-KEY": `${process.env.MICROCMS_API_KEY}`,
                        "Content-Type": "application/json",
                    },
            },
        );
        console.log(response);
        return NextResponse.json(
            {ok: true},
            {status: 201}
        )
    } catch (error) {
        if(axios.isAxiosError(error)){
            return NextResponse.json(
                {ok:false, message: "登録失敗"},
                {status: error.response?.status ?? 500}
            );
        }
    }
  };