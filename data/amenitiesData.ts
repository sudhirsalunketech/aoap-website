
export interface AmenityItem {
    name: string;
    iconKey?: 'FanIcon' | 'PlugIcon' | 'ShowerIcon' | 'TVIcon' | 'WifiIcon';
    included: boolean;
}

export interface AmenityCategory {
    categoryName: string;
    amenities: AmenityItem[];
}

export interface AmenitiesData {
    cabinName: string;
    categories: AmenityCategory[];
}

export const amenitiesData: AmenitiesData[] = [
    {
        cabinName: "Blue Duplex Cabin",
        categories: [
            {
                categoryName: "Exteriors",
                amenities: [
                    { name: "All Cabin Fishing", included: true },
                    { name: "Campfire", included: true },
                ],
            },
            {
                categoryName: "Essentials",
                amenities: [
                    { name: "Ceiling Fan", iconKey: 'FanIcon', included: true },
                    { name: "Electricity", iconKey: 'PlugIcon', included: true },
                    { name: "A/C", included: true },
                    { name: "Parking slot", included: true },
                ],
            },
            {
                categoryName: "Spectrals",
                amenities: [
                    { name: "Private Bathroom", iconKey: 'ShowerIcon', included: true },
                    { name: "Mini Fridge", iconKey: 'PlugIcon', included: true },
                    { name: "Private Deck", included: false },
                    { name: "TV", iconKey: 'TVIcon', included: true },
                    { name: "Wifi", iconKey: 'WifiIcon', included: true },
                ],
            },
        ]
    },
    {
        cabinName: "Trackside Bunk House Cabin",
        categories: [
            // ... data for the second cabin
        ]
    },
];
