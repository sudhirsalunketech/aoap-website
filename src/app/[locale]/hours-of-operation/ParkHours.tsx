import CTAButton from "@/components/ui/CTAButton";
import { Clock } from "lucide-react"; // Optional: for the clock icons
import styles from "../../../styles/scss/parkHours.module.scss";

export default function ParkHours() {
  return (
    <div className={`${styles.container} max-w-7xl mx-auto p-8 text-[#4a453e]`}>
      {/* LEFT COLUMN */}
      <div className={styles.leftColumn}>
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-[#f5a63f]">»</span> Park Hours
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl">
            Our core operating hours vary seasonally to ensure the best
            experience for our guests. If you&apos;re planning a visit,
            here&apos;s when gates open and the adventure begins.
          </p>

          <div className="space-y-4">
            <div
              className={`${styles.labelBg} inline-flex items-center gap-2 font-bold w-full max-w-xs`}
            >
              <Clock size={18} /> General Park Hours
            </div>
            <ul className="list-disc list-inside space-y-1 pl-4 text-sm font-medium">
              <li>Monday&hyphen;Thursday: 9 AM &hyphen; 6 PM</li>
              <li>Friday&hyphen;Sunday: 8 AM &hyphen; 8 PM</li>
            </ul>
          </div>
        </section>

        <hr className="border-t-2 border-[#f2e3d5] my-10" />

        <section>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-[#f5a63f]">»</span> Amenity Hours
          </h2>
          <p className="text-gray-600 mb-8">
            Different experiences have different hours — here&apos;s a quick
            look at when your favorite amenities are open.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {/* Amenity Item */}
            <div>
              <div
                className={`${styles.labelBg} flex items-center gap-2 font-bold mb-4`}
              >
                <Clock size={18} /> Pool Complex
              </div>
              <ul className="list-disc list-inside text-sm space-y-1 pl-2">
                <li>8 AM &hyphen; 10 PM (Daily)</li>
                <li>Lifeguards on duty during posted active swim hours.</li>
              </ul>
            </div>

            <div>
              <div
                className={`${styles.labelBg} flex items-center gap-2 font-bold mb-4`}
              >
                <Clock size={18} /> Restaurant
              </div>
              <ul className="list-disc list-inside text-sm space-y-1 pl-2">
                <li>Breakfast: 7 AM &hyphen; 10 AM</li>
                <li>Lunch: 12 PM &hyphen; 3 PM</li>
                <li>Dinner: 5 PM &hyphen; 9 PM</li>
              </ul>
            </div>

            <div>
              <div
                className={`${styles.labelBg} flex items-center gap-2 font-bold mb-4`}
              >
                <Clock size={18} /> RC Rentals
              </div>
              <ul className="list-disc list-inside text-sm pl-2">
                <li>10 AM &hyphen; 6 PM</li>
              </ul>
            </div>

            <div>
              <div
                className={`${styles.labelBg} flex items-center gap-2 font-bold mb-4`}
              >
                <Clock size={18} /> Private Cabanas
              </div>
              <ul className="list-disc list-inside text-sm pl-2">
                <li>Available 9 AM &hyphen; 7 PM</li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* RIGHT COLUMN */}
      <div className={styles.rightColumn}>
        <h2 className="text-xl font-bold mb-4">Know Before You Go</h2>
        <p className="text-sm text-gray-600 mb-4">
          A few helpful reminders to make your visit seamless:
        </p>
        <ul className="list-disc list-outside pl-5 text-sm space-y-3 mb-12">
          <li>
            Hours may vary due to weather, maintenance, or private events.
          </li>
          <li>
            Guided experiences have limited capacity — book early when possible.
          </li>
          <li>Amenities may operate on reduced schedules during off-season.</li>
          <li>For last-minute updates, feel free to contact guest services.</li>
        </ul>

        <h2 className="text-xl font-bold mb-4">Ready to Plan Your Visit?</h2>
        <p className="text-sm text-gray-600 mb-6">
          Your adventure begins the moment you arrive. Explore packages, book
          your stay, or dive deeper into the experiences waiting for you at
          AOAP.
        </p>
        {/* <button className="bg-[#f5a63f] hover:bg-[#e09534] text-white px-6 py-3 rounded-full font-bold flex items-center gap-3 transition-colors">
          Book My Experience 🚜
        </button> */}
        <div>
          <CTAButton text="Book my experience" isMobile={false} />
        </div>
      </div>
    </div>
  );
}
