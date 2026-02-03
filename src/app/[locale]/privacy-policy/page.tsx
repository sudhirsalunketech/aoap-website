"use client";

import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";

export default function PrivacyPolicyPage() {
  return (
    <main className="relative w-full min-h-screen bg-white overflow-hidden">
      {/* HERO HEADER (SAME AS FAQ / AOAP STYLE) */}
      <HeroHeaderV2
        bgImage="/images/privacy-policy-images/privacy-policy-bg.png"
        vectorText="Privacy Policy"
        heading="Your Privacy, Our Commitment"
        description="Have questions about how your data is handled? We're here to be transparent. This Privacy Policy explains how we collect, use, and protect your personal information across our website and mobile app, including your rights under applicable privacy laws like the CCPA."
      />

      <section className="relative z-20 flex justify-center px-4 sm:-mt-[10px] pb-20">
        <div className="w-full max-w-[920px] rounded-2xl bg-white px-9 sm:py-12 sm:px-10 lg:px-14">
          <h2 className="mb-6 text-center text-2xl md:text-3xl font-bold sm:text-[32px]">
            Your Privacy, Our Priority
          </h2>

          <p className="mb-2 mt-4 text-sm text-gray-500">
            Effective Date: <strong>March 5, 2025</strong>
          </p>

          <p className="mb-6 text-sm font-semibold text-gray-700">
            DISCLAIMER FOR CALIFORNIA USERS.
          </p>

          <div className="space-y-6 text-sm font-normal leading-[22px] tracking-normal text-[#2d2d2d] text-justify sm:text-left">
            <p>
              Your privacy and rights under the California Consumer Privacy Act
              (CCPA) and the California Online Privacy Protection Act (CalOPPA)
              are important to us. We offer this document as a resource to view
              how we collect, manage, store, and use your Personal Information
              in the day-to-day running of our website and mobile app.
            </p>

            <p>
              This Privacy Policy, intended for California residents, can be
              applied to all website and mobile app users to disclose how we
              collect, manage, store, and use your Personal Information as
              defined under CIV 1798.140(v) of the California Consumer Privacy
              Act (CCPA).
            </p>

            {/* THE BUSINESS */}
            <h3 className="pt-6 text-base font-bold">THE BUSINESS.</h3>
            <p>
              This Privacy Policy is between you and the following organization:
            </p>
            <p mt-0>
              SMS opt-in or phone numbers for the purpose of SMS are not being
              shared with any third party and affiliate company for marketing
              purposes.{" "}
            </p>
            <p className="leading-[30px]">
              <strong>Company Name:</strong> AOAP Operations LLC <br />
              <strong>Address:</strong> 42162 State Highway 127, Jay, Oklahoma,
              74346 <br />
              <strong>Phone:</strong> 8886604620 <br />
              <strong>E-Mail:</strong>{" "}
              <a
                href="mailto:info@aoapark.com"
                className="!text-blue-600 !underline underline-offset-2 font-normal cursor-pointer"
              >
                info@aoapark.com
              </a>
            </p>

            <p className="leading-[30px]">
              <strong>Website:</strong> <br />
              Website URL:{" "}
              <a
                href="https://aoapark.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline break-all"
              >
                https://aoapark.com
              </a>{" "}
              <br />
              Website Name: America&apos;s Outdoor Adventure Park
            </p>
            {/* 
            <p className="leading-[30px]">
              <strong>Mobile App.</strong> <br />
              Mobile App Name: Go High Level <br />
              Available on: Apple App Store (iOS) + Google Play Store (Android)
            </p> */}

            {/* PERSONAL INFORMATION */}
            <h3 className="pt-8 text-base text-left font-bold">
              PERSONAL INFORMATION COLLECTED.
            </h3>

            <p>
              <strong>Identifiers.</strong> A real name or alias, postal
              address, signature, home phone number or mobile phone number, bank
              account number, credit card number, debit card number or other
              financial information, physical characteristics or description,
              e-mail address; account name, Social Security Number (SSN),
              driver&apos;s license number or state identification card number,
              passport number, or other similar identifiers.
            </p>

            <p>
              <strong>Commercial Information.</strong> Records of personal
              property, products or services purchased, obtained, considered, or
              other purchasing or consuming histories or tendencies.
            </p>

            <p>
              <strong>Inferences Drawn From Other Personal Information.</strong>
              Profile reflecting a person&apos;s preference, characteristics,
              psychological trends, predispositions, behavior, attitudes,
              intelligence, abilities, and aptitudes.
            </p>

            <p>
              <strong>Internet or Other Similar Network Activity.</strong>{" "}
              Browsing history, search history, and information on a
              consumer&apos;s interaction with a website, application, or
              advertisement.
            </p>

            <p>
              <strong>Geolocation Data.</strong> Physical location or movements.
              For example, city, state, country, and ZIP code associated with
              your IP address or derived through Wi-Fi triangulation; and, with
              permission in your mobile device settings, precise geolocation
              information from GPS-based functionality on your mobile devices.
            </p>

            <p>
              <strong>Emergency Contact Information.</strong> Such as the name,
              phone number, address, and e-mail address of another person in the
              context of having an emergency contact on file.
            </p>

            <p>
              Hereinafter known as <strong>“Personal Information.”</strong>
            </p>

            {/* SOURCES */}
            <h3 className="pt-8 text-base font-bold">
              SOURCES OF INFORMATION WE COLLECT.
            </h3>

            <p>
              <strong>Using the website and mobile app.</strong> We collect
              certain information from your activity on our website and mobile
              app, starting when you first arrive and accessing it on an
              electronic device.
            </p>

            <p>
              <strong>Creating a User Profile or Account.</strong> We may
              collect information directly from you or an agent authorized to
              act on your behalf.
            </p>

            {/* COOKIES */}
            <h3 className="pt-8 text-base font-bold">COOKIES POLICY.</h3>

            <p>
              Currently, our website and mobile app use cookies to provide you
              with the best experience possible.
            </p>

            <p>
              <strong>a.) Cookies Defined.</strong> Cookies act as data that is
              communicated between a user&apos;s web browser and a website or
              application. They are stored on your device to help track their
              areas of interest and customize the content and services.
            </p>

            <p>
              <strong>b.) 1-Pixel Images.</strong> Clear GIFs, pixel tags, or
              web beacons are transparent tracking images used to recognize
              users, assess traffic patterns, and measure site or campaign
              engagement.
            </p>

            <p>
              <strong>c.) Flash Cookies.</strong> Local Shared Objects sometimes
              known as “flash cookies” may be stored on your device using a
              media player or other software.
            </p>

            <p>
              <strong>
                d.) First (1st) Party & Third (3rd) Party Cookies.
              </strong>{" "}
              First party cookies are stored by the domain you visit directly.
              Third party cookies are created by other domains for analytics,
              retargeting, and advertising.
            </p>

            <p>
              <strong>e.) Essential Cookies.</strong> Such cookies are
              technically necessary to provide website and mobile app
              functionality and cannot be disabled.
            </p>

            <p>
              <strong>f.) Performance and Function Cookies.</strong> Such
              cookies are used to enhance the performance and functionality of a
              website and mobile app but are not essential to its use.
            </p>

            <p>
              <strong>g.) Advertising Cookies.</strong> Such cookies are used to
              customize a user&apos;s ad experience and prevent repetitive ads.
            </p>

            <p className="pt-4">
              If you would like to know more about cookies and how they are
              used, please visit{" "}
              <a
                href="https://www.allaboutcookies.org"
                target="_blank"
                className="text-blue-600 underline"
              >
                www.allaboutcookies.org
              </a>
              . You can set your browser not to accept cookies. However, in a
              few cases, some of our website features may not function as a
              result.
            </p>
          </div>
        </div>
      </section>

      <ScenicFooterBlock />
    </main>
  );
}
