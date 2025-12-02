export interface BookingItem {
    id: number;
    title: string;
    dates: string;
    nights: string;
    guests: string;
    price: string;
    imageSrc: string; // Placeholder for image path
}

export interface PriceDetail {
    label: string;
    amount: string;
    isDiscount?: boolean;
}

export interface BookingSummaryData {
    items: BookingItem[];
    priceBreakdown: PriceDetail[];
    totalAmount: string;
}

export const bookingSummaryData: BookingSummaryData = {
    items: [
        {
            id: 1,
            title: "Modern Cabin - Oak Ridge",
            dates: "Fri, May 1 - Sat, May 9",
            nights: "8 nights",
            guests: "2 Guests",
            price: "$5,096.00",
            imageSrc: "/images/cabin1.jpg",
        },
        {
            id: 2,
            title: "Modern Cabin - Oak Ridge",
            dates: "Fri, May 1 - Sat, May 9",
            nights: "8 nights",
            guests: "2 Guests",
            price: "$5,096.00",
            imageSrc: "/images/cabin2.jpg",
        },
    ],
    priceBreakdown: [
        { label: "Subtotal (USD)", amount: "9,000.00" },
        { label: "VAT", amount: "550.00" },
        { label: "Other Taxes", amount: "900.00" },
        { label: "Promotional Discount", amount: "-360.00", isDiscount: true },
    ],
    totalAmount: "9,090.00",
};