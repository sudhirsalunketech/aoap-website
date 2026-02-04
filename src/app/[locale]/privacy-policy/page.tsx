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

            {/* SMS TERMS & CONDITIONS */}
            <h3 className="pt-8 text-base font-bold">SMS TERMS & CONSENT.</h3>

            <p>
              <strong>1. SMS for Consent Communication.</strong>
              <br />
              The phone numbers obtained as part of the SMS consent process will
              not be shared with third parties for marketing purposes.
            </p>

            <p>
              <strong>2. Types of SMS Communications.</strong>
              <br />
              If you have consented to receive text messages from AOAP
              Operations LLC, you may receive text messages related to
              appointment reminders, meetings, and follow-ups.
            </p>

            <p>
              <em>
                Example: Hello! Thank you for contacting America&apos;s Outdoor
                Adventure Park. How can we help you? Reply STOP to opt-out at
                any time. Message and data rates may apply. For assistance,
                reply HELP or visit our Privacy Policy and Terms & Conditions
                pages.
              </em>
            </p>

            <p>
              <strong>3. Message Frequency.</strong>
              <br />
              Our SMS message frequency may range from 50 to 1000 messages daily
              across all users.
            </p>

            <p>
              <strong>4. Potential Fees for SMS Messaging.</strong>
              <br />
              Many carriers charge a fee for each message sent or received.
              These charges may vary depending on your carrier and whether
              messages are sent domestically or internationally.
            </p>

            <p>
              <strong>5. Opt-In Method.</strong>
              <br />
              Customers may opt in for SMS messaging from AOAP Operations LLC
              through intake forms available on our website at
              <a
                href="https://aoapark.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline ml-1"
              >
                https://aoapark.com
              </a>
              . SMS consent agreements are not shared with third parties for
              marketing purposes.
            </p>

            <p>
              <strong>6. Opt-Out.</strong>
              <br />
              Customers may opt out of SMS messaging at any time by replying
              STOP to any received message. Once opted out, no further SMS
              communication will be sent. Customers may opt back in at any time
              by replying START.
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
           

            {/* PERSONAL INFORMATION */}
            <h3 className="pt-8 text-base font-bold">
              PERSONAL INFORMATION COLLECTED.
            </h3>

            <p>
              <strong>Identifiers.</strong> A real name or alias, postal
              address, signature, home phone number or mobile phone number, bank
              account number, credit card number, debit card number or other
              financial information, physical characteristics or description,
              email address, account name, Social Security Number (SSN),
              driver’s license number or state identification card number,
              passport number, or other similar identifiers.
            </p>

            <p>
              <strong>Commercial Information.</strong> Records of personal
              property, products or services purchased, obtained, considered, or
              other purchasing or consuming histories or tendencies.
            </p>

            <p>
              <strong>Inferences Drawn From Other Personal Information.</strong>{" "}
              Profile reflecting a person’s preferences, characteristics,
              psychological trends, predispositions, behavior, attitudes,
              intelligence, abilities, and aptitudes.
            </p>

            <p>
              <strong>Internet or Other Similar Network Activity.</strong>{" "}
              Browsing history, search history, and information regarding a
              consumer’s interaction with a website, application, or
              advertisement.
            </p>

            <p>
              <strong>Geolocation Data.</strong> Physical location or movements,
              such as city, state, country, and ZIP code associated with your IP
              address or derived through Wi-Fi triangulation; and, with
              permission enabled in your mobile device settings, precise
              geolocation information from GPS-based functionality on mobile
              devices.
            </p>

            <p>
              <strong>Emergency Contact Information.</strong> Such as the name,
              phone number, address, and email address of another person
              provided as an emergency contact.
            </p>

            <p>
              <strong>Personal Information of Related Individuals.</strong>{" "}
              Information necessary to administer benefits or services for you
              and another person relating to you (for example, a spouse,
              domestic partner, or dependents), including name, Social Security
              Number, date of birth, telephone number, email address, and postal
              address.
            </p>

            <p>
              Hereinafter collectively referred to as{" "}
              <strong>“Personal Information.”</strong>
            </p>

            {/* SOURCES */}
            <h3 className="pt-8 text-base font-bold">
              SOURCES OF INFORMATION WE COLLECT.
            </h3>

            <p>
              <strong>Using the website and mobile app.</strong> We collect
              certain information from your activity on our website and mobile
              app, starting when you first arrive and access it on an electronic
              device. This may include IP address, device ID, advertising
              identifiers, browser type, operating system, internet service
              provider, page visits (including clicks and duration), and other
              related log information. For mobile phones, we may collect your
              device’s GPS signal or other location information derived from
              Wi-Fi access points and cell towers.
            </p>

            <p>
              <strong>Creating a User Profile or Account.</strong> We may
              collect information directly from you or from an agent authorized
              to act on your behalf. For example, if you or someone acting on
              your behalf provides your name and email address to create a
              profile or account. We may also collect information indirectly
              from you or your authorized agent through information you provide
              while requesting content, products, or services.
            </p>

            <h3 className="pt-8 text-base font-bold">COOKIES POLICY.</h3>

            <p>
              Currently, our website and mobile app use cookies to provide you
              with the best experience possible. We, in addition to our service
              providers, affiliates, agents, advertisers, or other parties in
              connection with the website and mobile app, may deploy cookies,
              web beacons, local shared objects, and other tracking technologies
              for various purposes. Such uses include business operations,
              marketing purposes, fraud prevention, and assisting in the
              day-to-day operations of the website and mobile app.
            </p>

            <p>
              <strong>a.) “Cookies” Defined.</strong> Cookies act as data that
              is communicated between a user’s web browser and a website or
              application. They are stored on your device to help track areas of
              interest, provide the best experience possible, and customize
              content, products, services, offerings, and advertisements served
              on the website and mobile app. Most web browsers allow you to
              adjust your settings to decline or delete cookies; however, doing
              so may degrade your experience with our online services.
            </p>

            <p>
              <strong>b.) 1-Pixel Images.</strong> Clear GIFs, pixel tags, or
              web beacons are generally 1-pixel transparent images located on a
              webpage, email, or other trackable source. These may be used on
              our website and mobile app in connection with advertisements or
              communications. This technology helps recognize users, assess
              traffic patterns, and measure site or campaign engagement.
            </p>

            <p>
              <strong>c.) Flash Cookies.</strong> Local Shared Objects,
              sometimes known as “flash cookies,” may be stored on your device
              using a media player or other software. Flash cookies operate
              similarly to standard cookies but may not be managed through
              standard browser settings.
            </p>

            <p>
              <strong>
                d.) First (1st) Party & Third (3rd) Party Cookies.
              </strong>{" "}
              First party cookies are stored by the domain you are visiting
              directly and allow us to collect analytics data, remember
              preferences such as language or currency, and perform related
              functions. Third party cookies are created by domains other than
              the one you are visiting and may be used for cross-tracking,
              retargeting, analytics, and ad-serving.
            </p>

            <p>
              <strong>e.) Essential Cookies.</strong> Essential cookies are
              technically necessary to provide website and mobile app
              functionality. They act as a basic form of memory and are required
              for features such as secure login and session management. These
              cookies cannot be disabled.
            </p>

            <p>
              <strong>f.) Performance and Function Cookies.</strong> These
              cookies are used to enhance performance and functionality but are
              not essential to basic use. Without these cookies, certain
              features such as videos or interactive elements may become
              unavailable.
            </p>

            <p>
              <strong>g.) Advertising Cookies.</strong> Advertising cookies are
              used to customize a user’s advertising experience and prevent
              repetitive ads. These cookies may be used to display services,
              products, or offerings that align with a user’s interests based on
              prior interactions.
            </p>

            <p className="pt-4">
              If you would like to learn more about cookies and how they are
              used, please visit{" "}
              <a
                href="https://www.allaboutcookies.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                www.allaboutcookies.org
              </a>
              . You may configure your browser settings to refuse or delete
              cookies; however, some features of our website or mobile app may
              not function properly as a result.
            </p>

            {/* ADVERTISEMENTS */}
            <div className="pt-8 space-y-3 text-sm font-normal leading-[22px] text-[#2d2d2d]">
              <h3 className="text-base font-bold">ADVERTISEMENTS.</h3>

              <p>
                Our website and mobile app has advertisements. You may see
                advertisements by use of our website and mobile app. These
                advertisements may be for either
              </p>

              <p>1) our own products, services, offerings, and content</p>

              <p>2) via 3rd party advertising networks (such as AdSense) or</p>

              <p>
                3) Affiliate programs such as the{" "}
                <a
                  href="https://www.amazon.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 border-b border-blue-600 hover:border-blue-700 hover:text-blue-700 cursor-pointer"
                >
                  Amazon.com
                </a>
                Associates Central or related services. The advertisements
                presented to you may use your personal information and may
                contact you through other channels outside of the website and
                mobile app, such as telephone, e-mail, and mailings. We do not
                disclose your personal information to 3rd party advertisers
                except as permitted by applicable laws and regulations, and we
                require that such 3rd party advertisers follow such applicable
                laws and regulations when they collect information from you to
                transfer such information to us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ScenicFooterBlock />
    </main>
  );
}
