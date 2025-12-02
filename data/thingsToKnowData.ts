export interface IncludedItem {
    text: string;
    iconKey: 'UtensilsIcon' | 'WifiIcon' | 'CheckInIcon' | 'BellIcon' | 'ClockIcon';
}

export interface AddressData {
    addressLine1: string;
    cityStateZip: string;
    phone: string;
    email: string;
    disclaimer: string;
}

export interface ThingsToKnowData {
    includedItems: IncludedItem[];
    address: AddressData;
}

export const thingsToKnowData: ThingsToKnowData = {
    includedItems: [
        { text: "Complimentary Breakfast: Cereal, Milk, Coffee", iconKey: 'UtensilsIcon' },
        { text: "Free guided tour & Hike", iconKey: 'WifiIcon' }, // Icon is stylized map/tour in image, using wifi as placeholder
        { text: "Health Cabins", iconKey: 'CheckInIcon' },
        { text: "Full Cottage Access", iconKey: 'BellIcon' },
        { text: "Housekeeping & Laundry (extra charge)", iconKey: 'BellIcon' },
        { text: "Baggage Storage (from 9:00 - 20:00)", iconKey: 'ClockIcon' },
        { text: "Free Holy Service on your holy day", iconKey: 'UtensilsIcon' },
        { text: "Full catering service for your entire day", iconKey: 'ClockIcon' },
    ],
    address: {
        addressLine1: "503 S 884-099, Lake Ave",
        cityStateZip: "California, United States, Zip Code: 90000",
        phone: "00-000-0000",
        email: "support@awa.com",
        disclaimer: "Disclaimer: Google Maps is provided for general information only. AWA makes no guarantees...",
    },
};