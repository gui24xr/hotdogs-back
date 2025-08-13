import { NextRequest, NextResponse } from "next/server";
import DataService from "@/lib/services/DataService";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        console.log('Recibiendo orden en endpoint: ',body);
        const createdOrder = await DataService.createOrder(body);
        return NextResponse.json({ message: "Order received", createdOrder });
    } catch (error) {
        return NextResponse.json({ message: "Error" }, { status: 500 });
    }
    
}

export async function GET(request: NextRequest) {
    try {
        const orders = await DataService.getOrders();
        return NextResponse.json(orders);
    } catch (error) {
        return NextResponse.json({ message: "Error" }, { status: 500 });
    }
}