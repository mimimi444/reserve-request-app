'use server'

import axios from "axios";
import { MicrocmsReserveResponse } from "../../../domain/Shop";
import { updateTag } from "next/cache";

type FormValues = {
    [key: string]: string;
};

type ActionState = {
    success: boolean;
    message: string;
    data?: FormValues;
    
};

export async function submitFormAction(
    prevState: ActionState,
    formData: FormData
): Promise<ActionState> {
    const data = Object.fromEntries(formData) as FormValues;
    console.log(data)
    try {
        const response = await axios.post<MicrocmsReserveResponse>(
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
        console.log("送信成功" + response.data?.contents); 
        updateTag("reserveState");

    } catch (error) {
        console.log("送信失敗" + error.message);
    } finally {
        console.log(`APIリクエストを送信しました`);
    }
    return {
        success: true,
        message: "送信完了",
        data: data,
    }
}