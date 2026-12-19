export type MicrocmsMenuItem = {
    id:string;
    menuTitle: string;
    menuPrice:number;
}

export type MicrocmsContent = {
    id: string;
    shopName: string;
    menu: MicrocmsMenuItem[];
};

export type MicrocmsResponse = {
    contents: MicrocmsContent[];
}

export type MicrocmsReserve = {
    id: string;
    customerName: string;
    customerTel: string;
    customerEmail: string;
    customersCount: number;
    reserveDate: string;
    reserveTime: string;
    reserveMessage: string;
}
export type MicrocmsReserveResponse = {
    contents: MicrocmsReserve[];
}