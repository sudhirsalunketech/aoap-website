export interface PolicySection {
    title: string;
    content: string;
}

export interface PolicyNote {
    type: 'cancellation' | 'property';
    text: string;
}

export interface TimePolicy {
    label: string;
    time: string;
}

export interface PoliciesData {
    checkInOut: TimePolicy[];
    propertyPolicies: PolicyNote[];
    cancellationNotes: PolicyNote[];
}

export const policiesData: PoliciesData = {
    checkInOut: [
        { label: "Check-in", time: "02:00 PM" },
        { label: "Check-out", time: "12:00 PM" },
    ],
    propertyPolicies: [
        {
            type: 'property',
            text: "Property Policy: The total cost of the reservation will be charged to your credit card at the time of booking. Ensure the card is valid.",
        },
    ],
    cancellationNotes: [
        {
            type: 'cancellation',
            text: "Flexible Rate: Free cancellation up to 48 hours before check-in.",
        },
        {
            type: 'cancellation',
            text: "Non-Refundable Rate: Booking is non-refundable, but can be rescheduled once with 7 days notice.",
        },
        {
            type: 'cancellation',
            text: "Note for any refund request, we will subtract 10% processing fee.",
        },
    ],
};