"use client";

import HeroHeader from "@/components/common/HeroHeader";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";

export default function PrivacyPolicyPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#f4f4f4] overflow-hidden">
        
      <HeroHeader bgImage="/Images/privacy-policy-images/privacy-policy-bg.png">
  <div className="absolute bottom-[-28px] left-1/2 -translate-x-1/2 z-20">
    <div className="bg-[#1f3f2b] text-white px-10 py-3 rounded-full text-[18px] font-semibold shadow-lg">
      Privacy Policy
    </div>
  </div>
</HeroHeader>

      {/* ================= FLOATING CONTENT CARD ================= */}
      <section className="relative z-20 flex justify-center px-4 -mt-[120px] pb-32">
        <div className="w-full max-w-[1030px] bg-white rounded-xl shadow-xl px-6 sm:px-10 lg:px-14 py-12">
          {/* ===== Title ===== */}
          <h2 className="text-center text-[28px] sm:text-[32px] font-bold mb-2">
            Your Privacy, Our Priority
          </h2>

          <p className="text-center text-sm text-gray-500 mb-10">
            Effective Date: <strong>March 5, 2025</strong>
          </p>

          {/* ================= POLICY BODY ================= */}
          <div className="text-[14px] leading-[26px] text-[#2d2d2d] space-y-6">
            <p>
              <strong>DISCLAIMER FOR CALIFORNIA USERS.</strong> Your privacy and
              rights under the California Consumer Privacy Act (CCPA) and the
              California Online Privacy Protection Act (CalOPPA) are important
              to us. We offer this document as a resource to view how we collect,
              manage, store, and use your Personal Information in the day-to-day
              running of our website and mobile app.
            </p>

            <p>
              This Privacy Policy, intended for California residents, can be
              applied to all website and mobile app users to disclose how we
              collect, manage, store, and use your Personal Information as
              defined under CIV 1798.140(v) of the California Consumer Privacy
              Act (CCPA).
            </p>

            <h3 className="font-bold text-[15px] mt-6">THE BUSINESS.</h3>

            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Company Name:</strong> AOAP Operations LLC</li>
              <li><strong>Address:</strong> 42162 State Highway 127, Jay, Oklahoma, 74346</li>
              <li><strong>Phone:</strong> 8886604620</li>
              <li><strong>Email:</strong> info@aoapark.com</li>
              <li><strong>Website:</strong> https://aoapark.com</li>
              <li><strong>Website Name:</strong> America’s Outdoor Adventure Park</li>
              <li><strong>Mobile App Name:</strong> Go High Level</li>
              <li><strong>Available on:</strong> Apple App Store (iOS) & Google Play Store (Android)</li>
            </ul>

            <h3 className="font-bold text-[15px] mt-6">
              PERSONAL INFORMATION COLLECTED.
            </h3>

            <p>
              <strong>Identifiers.</strong> A real name or alias, postal address,
              signature, home phone or mobile phone number, financial
              information, physical characteristics, email address, account
              name, SSN, driver’s license number, passport number, or similar
              identifiers.
            </p>

            <p>
              <strong>Commercial Information.</strong> Records of personal
              property, products or services purchased, obtained, considered,
              or other purchasing histories.
            </p>

            <p>
  <strong>Inferences Drawn From Other Personal Information.</strong>
  Profile reflecting preferences, behavior, attitudes, and
  characteristics.
</p>

            <p>
              <strong>Internet or Other Network Activity.</strong> Browsing
              history, search history, and website/app interactions.
            </p>

            <p>
              <strong>Geolocation Data.</strong> City, state, country, ZIP code,
              IP-based or GPS-based data.
            </p>

            <p>
              <strong>Emergency Contact Information.</strong> Name, phone number,
              address, and email.
            </p>

            <p>
              Hereinafter known as <strong>“Personal Information.”</strong>
            </p>

            <h3 className="font-bold text-[15px] mt-6">
              SOURCES OF INFORMATION WE COLLECT.
            </h3>

            <p>
              <strong>Website & Mobile App Usage.</strong> IP addresses, device
              information, browser type, ISP, pages visited, and activity logs.
            </p>

            <p>
              <strong>Account Creation.</strong> Information collected directly
              from you or authorized agents when creating an account.
            </p>

            <h3 className="font-bold text-[15px] mt-6">COOKIES POLICY.</h3>

            <p>
              Our website and mobile app use cookies and similar technologies to
              improve user experience, prevent fraud, support marketing, and
              assist daily operations.
            </p>

            <p>
              <strong>a.) Cookies Defined.</strong> Data stored in your browser to
              enhance site personalization.
            </p>

            <p>
              <strong>b.) 1-Pixel Images.</strong> Used to track site traffic,
              advertising interaction, and engagement.
            </p>

            <p>
              <strong>c.) Flash Cookies.</strong> Stored using external media
              players.
            </p>

            <p>
              <strong>d.) First & Third Party Cookies.</strong> Used for analytics,
              advertising, and retargeting.
            </p>

            <p>
              <strong>e.) Essential Cookies.</strong> Required for site
              functionality.
            </p>

            <p>
              <strong>f.) Performance Cookies.</strong> Improve site performance
              and video services.
            </p>

            <p>
              <strong>g.) Advertising Cookies.</strong> Customize ad experience
              and avoid duplication.
            </p>

            <p>
              Learn more at{" "}
              <a
                href="https://www.allaboutcookies.org"
                target="_blank"
                className="text-blue-600 underline"
              >
                www.allaboutcookies.org
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <ScenicFooterBlock />
    </main>
  );
}
