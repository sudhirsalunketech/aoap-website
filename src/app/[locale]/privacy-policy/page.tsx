"use client";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";

const sectionBadge =
  "bg-[var(--light-orange-100)] rounded-lg py-3 px-4 text-center text-[var(--brand-orange-200)] text-2xl leading-none !font-poppins font-bold mb-8";
const contentText =
  "flex flex-col gap-6 sm:gap-8 text-sm mt-4 sm:mt-5 sm:text-body-15 leading-7 tracking-tight-005 text-neutral-333 text-justify";
const labelBox =
  "bg-[var(--light-orange-100)] rounded-lg px-4 py-2 font-medium leading-6 text-black text-base sm:text-lg";
const subheadingClass =
  "font-poppins font-bold text-black text-base sm:text-lg";
const sectionItemClass = "font-poppins space-y-2";
const textBodyClass = "font-poppins mt-2 text-sm leading-7 text-neutral-333";
const textBodyBreakWordsClass =
  "font-poppins mt-2 text-sm leading-7 break-words text-neutral-333";
const linkClass = "text-blue-600 underline";
const boldLinkClass = "text-blue-600 underline font-bold";

const companyInfo = {
  companyName: "AOAP Operations LLC",
  // companyLogoHref: "/images/AOA-icon-blk-text-transparent.png",
  websiteHref: "https://aoapark.com",
  websiteLabel: "aoapark.com",
  location: " 42162 State Highway 127, Jay, Oklahoma, 74346",
  locationHref:
    "https://www.google.com/maps/search/?api=1&query=42162+State+Highway+127%2C+Jay%2C+Oklahoma%2C+74346",
  email: "info@aoapark.com",
  emailHref: "mailto:info@aoapark.com",
  phone: "+1 (888) 660-4620 – Monday to Saturday (8:00 am to 7:00 pm)",
  phoneHref: "tel:+18886604620",
};

function CompanyContactBlock() {
  return (
    <section>
      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        <div>
          <div className={`flex items-center gap-2 ${labelBox}`}>
            Company Name
          </div>
          <p className={textBodyClass}>{companyInfo.companyName}</p>
        </div>
        <div>
          <div className={`flex items-center gap-2 ${labelBox}`}>
            Call Our Crew
          </div>
          <p className={textBodyBreakWordsClass}>
            <a href={companyInfo.phoneHref} className={linkClass}>
              {companyInfo.phone}
            </a>
          </p>
        </div>

        <div>
          <div className={`flex items-center gap-2 ${labelBox}`}>Location</div>
          <p className={textBodyBreakWordsClass}>
            <a
              href={companyInfo.locationHref}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {companyInfo.location}
            </a>
          </p>
        </div>

        <div>
          <div className={`flex items-center gap-2 ${labelBox}`}>Email Us</div>
          <p className="mt-2 text-sm leading-7 break-all text-neutral-333">
            <a href={companyInfo.emailHref} className={linkClass}>
              {companyInfo.email}
            </a>
          </p>
        </div>
        <div>
          <div className={`flex items-center gap-2 ${labelBox}`}>Website</div>
          <p className={textBodyBreakWordsClass}>
            <a
              href={companyInfo.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className={boldLinkClass}
            >
              {companyInfo.websiteLabel}
            </a>
            <br />
            Website Name: America&apos;s Outdoor Adventure Park
          </p>
        </div>
      </div>
    </section>
  );
}

function PersonalInfoBlock() {
  return (
    <section>
      <div className={sectionBadge}>PERSONAL INFORMATION COLLECTED</div>
      <div className={contentText}>
        <div className={sectionItemClass}>
          <div className={subheadingClass}>Identifiers.</div>
          <p>
            A real name or alias, postal address, signature, home phone number
            or mobile phone number, bank account number, credit card number,
            debit card number or other financial information, physical
            characteristics or description, email address, account name, Social
            Security Number (SSN), driver’s license number or state
            identification card number, passport number, or other similar
            identifiers.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>Commercial Information.</div>
          <p>
            Records of personal property, products or services purchased,
            obtained, considered, or other purchasing or consuming histories or
            tendencies.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>
            Inferences Drawn From Other Personal Information.
          </div>
          <p>
            Profile reflecting a person’s preferences, characteristics,
            psychological trends, predispositions, behavior, attitudes,
            intelligence, abilities, and aptitudes.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>
            Internet or Other Similar Network Activity.
          </div>
          <p>
            Browsing history, search history, and information regarding a
            consumer’s interaction with a website, application, or
            advertisement.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>Geolocation Data.</div>
          <p>
            Physical location or movements, such as city, state, country, and
            ZIP code associated with your IP address or derived through Wi-Fi
            triangulation; and, with permission enabled in your mobile device
            settings, precise geolocation information from GPS-based
            functionality on mobile devices.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>Emergency Contact Information.</div>
          <p>
            Such as the name, phone number, address, and email address of
            another person provided as an emergency contact.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>
            Personal Information of Related Individuals.
          </div>
          <p>
            Information necessary to administer benefits or services for you and
            another person relating to you (for example, a spouse, domestic
            partner, or dependents), including name, Social Security Number,
            date of birth, telephone number, email address, and postal address.
          </p>
        </div>

        <p className="italic">
          Hereinafter collectively referred to as “Personal Information.”
        </p>
      </div>
    </section>
  );
}

function SourcesBlock() {
  return (
    <section>
      <div className={sectionBadge}>SOURCES OF INFORMATION WE COLLECT</div>
      <div className={contentText}>
        <div className={sectionItemClass}>
          <div className={subheadingClass}>Using the website.</div>
          <p>
            We collect certain information from your activity on our website,
            starting when you first arrive and access it on an electronic
            device. This may include IP address, device ID, advertising
            identifiers, browser type, operating system, internet service
            provider, page visits (including clicks and duration), and other
            related log information.
          </p>
          <p className="mt-2">
            For mobile phones, we may collect your device’s GPS signal or other
            location information derived from Wi-Fi access points and cell
            towers.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>
            Creating a User Profile or Account.
          </div>
          <p>
            We may collect information directly from you or from an agent
            authorized to act on your behalf. For example, if you or someone
            acting on your behalf provides your name and email address to create
            a profile or account.
          </p>
          <p className="mt-2">
            We may also collect information indirectly from you or your
            authorized agent through information you provide while requesting
            content, products, or services.
          </p>
        </div>
      </div>
    </section>
  );
}

function CookiesBlock() {
  return (
    <section>
      <div className={sectionBadge}>COOKIES POLICY</div>
      <div className={contentText}>
        <p>
          Currently, our website use cookies to provide you with the best
          experience possible. We, in addition to our service providers,
          affiliates, agents, advertisers, or other parties in connection with
          the website, may deploy cookies, web beacons, local shared objects,
          and other tracking technologies for various purposes. Such uses
          include business operations, marketing purposes, fraud prevention, and
          assisting in the day-to-day operations of the website.
        </p>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>a.) “Cookies” Defined.</div>
          <p>
            Cookies act as data that is communicated between a user’s web
            browser and a website or application. They are stored on your device
            to help track areas of interest, provide the best experience
            possible, and customize content, products, services, offerings, and
            advertisements served on the website.
          </p>
          <p className="mt-2">
            Most web browsers allow you to adjust your settings to decline or
            delete cookies; however, doing so may degrade your experience with
            our online services.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>b.) 1-Pixel Images.</div>
          <p>
            Clear GIFs, pixel tags, or web beacons are generally 1-pixel
            transparent images located on a webpage, email, or other trackable
            source. These may be used on our website in connection with
            advertisements or communications.
          </p>
          <p className="mt-2">
            This technology helps recognize users, assess traffic patterns, and
            measure site or campaign engagement.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>c.) Flash Cookies.</div>
          <p>
            Local Shared Objects, sometimes known as “flash cookies,” may be
            stored on your device using a media player or other software. Flash
            cookies operate similarly to standard cookies but may not be managed
            through standard browser settings.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>
            d.) First (1st) Party & Third (3rd) Party Cookies.
          </div>
          <p>
            First party cookies are stored by the domain you are visiting
            directly and allow us to collect analytics data, remember
            preferences such as language or currency, and perform related
            functions.
          </p>
          <p className="mt-2">
            Third party cookies are created by domains other than the one you
            are visiting and may be used for cross-tracking, retargeting,
            analytics, and ad-serving.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>e.) Essential Cookies.</div>
          <p>
            Essential cookies are technically necessary to provide website and
            functionality. They act as a basic form of memory and are required
            for features such as secure login and session management. These
            cookies cannot be disabled.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>
            f.) Performance and Function Cookies.
          </div>
          <p>
            These cookies are used to enhance performance and functionality but
            are not essential to basic use. Without these cookies, certain
            features such as videos or interactive elements may become
            unavailable.
          </p>
        </div>

        <div className={sectionItemClass}>
          <div className={subheadingClass}>g.) Advertising Cookies.</div>
          <p>
            Advertising cookies are used to customize a user’s advertising
            experience and prevent repetitive ads. These cookies may be used to
            display services, products, or offerings that align with a user’s
            interests based on prior interactions.
          </p>
        </div>

        <p>
          If you would like to learn more about cookies and how they are used,
          please visit{" "}
          <a
            href="https://www.allaboutcookies.org"
            target="_blank"
            rel="noopener noreferrer"
            className={boldLinkClass}
          >
            www.allaboutcookies.org.
          </a>{" "}
          You may configure your browser settings to refuse or delete cookies;
          however, some features of our website may not function properly as a
          result.
        </p>
      </div>
    </section>
  );
}

function AdsBlock() {
  return (
    <section>
      <div className={sectionBadge}>ADVERTISEMENTS</div>
      <div className={contentText}>
        <p>
          Our website has advertisements. You may see advertisements by use of
          our website. These advertisements may be for either:
        </p>

        <div className="pl-4 space-y-3">
          <p>1)our own products, services, offerings, and content</p>
          <p>2)via 3rd party advertising networks (such as AdSense) or</p>
          <p>
            3) Affiliate programs such as the{" "}
            <span className="font-bold underline">Amazon.com</span> Associates
            Central or related services.
          </p>
        </div>

        <p>
          The advertisements presented to you may use your personal information
          and may contact you through other channels outside of the website,
          such as telephone, e-mail, and mailings.
        </p>

        <p>
          We do not disclose your personal information to 3rd party advertisers
          except as permitted by applicable laws and regulations, and we require
          that such 3rd party advertisers follow such applicable laws and
          regulations when they collect information from you to transfer such
          information to us.
        </p>
      </div>
    </section>
  );
}

const PrivacyPrioritySection = () => {
  return (
    <div className="w-full bg-white">
      <HeroHeaderV2
        bgImage="/images/privacy-policy-images/privacy-policy-bg.png"
        vectorText="Privacy Policy"
      />
      <section className="mb-20 px-3 sm:px-4 [&_p]:text-sm">
        <h2 className="font-syne text-3xl leading-tight tracking-tight-005 text-center sm:text-4xl font-semibold text-brand-black mb-6">
          Your Privacy, Our Priority
        </h2>

        <section className="max-w-[900px] mx-auto bg-white py-6 px-4">
          <div className={sectionBadge}>DISCLAIMER FOR CALIFORNIA USERS</div>
          <div className="flex flex-col gap-6 text-sm leading-7 text-neutral-333 text-justify">
            <p className="text-center text-black mt-4 sm:mt-5 text-base sm:text-lg underline decoration-1 underline-offset-4">
              Effective Date: March 5, 2025
            </p>

            <p className="text-sm leading-7 whitespace-pre-line">
              Your privacy and rights under the California Consumer Privacy Act
              (CCPA) and the California Online Privacy Protection Act (CalOPPA)
              are important to us. We offer this document as a resource to view
              how we collect, manage, store, and use your Personal Information
              in the day-to-day running of our website.
            </p>
            <p className="text-sm leading-7 whitespace-pre-line">
              This Privacy Policy, intended for California residents, can be
              applied to all website users to disclose how we collect, manage,
              store, and use your Personal Information as defined under CIV
              1798.140(v) of the California Consumer Privacy Act (CCPA).
            </p>
          </div>
        </section>

        <section className="max-w-[900px] mx-auto bg-white px-4 py-3">
          <div className={sectionBadge}>SMS TERMS & CONSENT</div>
          <div className={contentText}>
            <div className={sectionItemClass}>
              <div className={subheadingClass}>
                1. SMS for Consent Communication.
              </div>
              <p>
                The phone numbers obtained as part of the SMS consent process
                will not be shared with third parties for marketing purposes.
              </p>
            </div>

            <div className={sectionItemClass}>
              <div className={subheadingClass}>
                2. Types of SMS Communications.
              </div>
              <p>
                If you have consented to receive text messages from AOAP
                Operations LLC, you may receive text messages related to
                appointment reminders, meetings, and follow-ups.
              </p>
              <p className="mt-2 italic">
                Example: Hello! Thank you for contacting America&apos;s Outdoor
                Adventure Park. How can we help you? Reply STOP to opt-out at
                any time. Message and data rates may apply. For assistance,
                reply HELP or visit our Privacy Policy and Terms & Conditions
                pages.
              </p>
            </div>

            <div className={sectionItemClass}>
              <div className={subheadingClass}>3. Message Frequency.</div>
              <p>
                Our SMS message frequency may range from 50 to 1000 messages
                daily across all users.
              </p>
            </div>

            <div className={sectionItemClass}>
              <div className={subheadingClass}>
                4. Potential Fees for SMS Messaging.
              </div>
              <p>
                Many carriers charge a fee for each message sent or received.
                These charges may vary depending on your carrier and whether
                messages are sent domestically or internationally.
              </p>
            </div>

            <div className={sectionItemClass}>
              <div className={subheadingClass}>5. Opt-In Method.</div>
              <p>
                Customers may opt in for SMS messaging from AOAP Operations LLC
                through intake forms available on our website a Customers may
                opt in for SMS messaging from AOAP Operations LLC through intake
                forms available on our website at{" "}
                <a
                  href="https://aoapark.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={boldLinkClass}
                >
                  https://aoapark.com
                </a>
                . SMS consent agreements are not shared with third parties for
                marketing purposes.
              </p>
            </div>

            <div className={sectionItemClass}>
              <div className={subheadingClass}>6. Opt-Out.</div>
              <p>
                Customers may opt out of SMS messaging at any time by replying
                STOP to any received message. Once opted out, no further SMS
                communication will be sent. Customers may opt back in at any
                time by replying START.
              </p>
            </div>

            <div className="pt-2 space-y-10 lg:space-y-16">
              <CompanyContactBlock />
              <PersonalInfoBlock />
              <SourcesBlock />
              <CookiesBlock />
              <AdsBlock />
            </div>
          </div>
        </section>
      </section>
      <ScenicFooterBlock />
    </div>
  );
};

export default PrivacyPrioritySection;
