"use client";

import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import Link from "next/link";
import styles from "./termsFaq.module.scss";

const TERMS_SECTIONS = [
  {
    title: "User Feedback",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the
sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP
OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP
OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback
(including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any
purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },
  {
    title: "Trademarks",
    content: `Our sites may contain or reference trademarks, patents, copyrighted materials, trade secrets, technologies, products, processes or other proprietary
rights of AOAPark and/or other parties. No license to or right in any such trademarks, patents, copyrighted materials, trade secrets, technologies,
products, processes and other proprietary rights of AOAP OPERATIONS LLC and/or other parties is granted to or conferred upon you.`,
  },
  {
    title: "Monitoring",
    content: `You agree that you will not use any device, software, or other instrumentality to interfere or attempt to interfere with the proper working of our Sites, or take any action that imposes an unreasonable or disproportionately large load on our infrastructure.

You further agree that you will not use any robot, spider, scraper, or other automatic device, or any manual process, to monitor, scrape, or copy our Sites or any AOAP OPERATIONS LLC information contained therein, or any aspect of the Sites, without the prior express consent of an authorized AOAP OPERATIONS LLC representative. Such consent is deemed given only for standard search engine technologies used to direct users to our Sites.

You agree not to use our Sites for any illegal, unlawful, or prohibited purpose under these Terms and Conditions. You shall not interrupt, disrupt, alter, destroy, impair, restrict, tamper with, or otherwise affect the proper operation of the Sites in any manner, including through the use of malicious or unauthorized code, viruses, worms, Trojan horses, malware, or similar programs.

You acknowledge that AOAP OPERATIONS LLC has no obligation to monitor information transmitted through the Sites; however, AOAP OPERATIONS LLC reserves the right to monitor, review, censor, edit, remove, or prohibit any transmission or receipt of information that it deems inappropriate or in violation of these Terms and Conditions. AOAP OPERATIONS LLC may also monitor and review stored information without restriction, and you hereby acknowledge and consent to such monitoring and review.

You may not use the Sites in any threatening, libelous, slanderous, defamatory, obscene, inflammatory, pornographic, discriminatory, or otherwise offensive manner. AOAP OPERATIONS LLC reserves the right, in its sole discretion, to revoke or deny access to the Sites if you violate any provision of these Terms and Conditions.

You agree to make only legitimate reservations in good faith for use by yourself and your invited guests, and not for any other purpose, including but not limited to resale, impermissible assignment, posting on third-party websites, or making speculative, false, or fraudulent reservations, or reservations made in anticipation of demand.`,
  },

  {
    title: "Privacy",
    content: (
      <>
        Your submission of information on the site is subject to the AOAPARK
        Privacy Statement for Guests, which is available in our{" "}
        <Link
          href="/privacy-policy"
          style={{ fontWeight: "500", textDecoration: "underline" }}
        >
          Privacy Policy
        </Link>{" "}
        section. By using the site and submitting your information, you
        acknowledge that you have read and agree to the terms outlined in the{" "}
        <Link
          href="/privacy-policy"
          style={{ fontWeight: "500", textDecoration: "underline" }}
        >
          Privacy Policy
        </Link>
        .
      </>
    ),
  },

  {
    title: "Warranty",
    content: `To the maximum extent permitted by law, our sites and aoapark information are provided "as is" without warranty of any kind, either
express or implied, including, but not limited to, the implied warranties of merchantability, fitness for a particular purpose, or non-
infringement. we make no warranties or any guaranty or assurance that our sites and/or aoap operations llc information will be
available, adequate, accurate, uninterrupted, complete or error free. we are neither responsible nor liable for any malicious or
unauthorized code and you are solely responsible for ensuring you have appropriate scanning and protective mechanisms for the
security of your devices, programs and information. by using any of our sites and/or aoap operations llc information, you are
assuming all risk of loss that may arise or be associated with that use.
 `,
  },

  {
    title: "Confidentiality",
    content: `With respect to all communications you make to us regarding AOAP OPERATIONS LLC Information including but not limited to feedback, questions,
comments, suggestions and the like: (a) you shall have no right of confidentiality in your communications and we shall have no obligation to
protect your communications from disclosure; (b) we shall be free to reproduce, use, disclose and distribute your communications to others without
limitation; and (c) we shall be free to use any ideas, concepts, know-how, content or techniques contained in your communications for any purpose
whatsoever, including but not limited to the development, production and marketing of products and services that incorporate such information.`,
  },

  {
    title: "Inaccuracies and Errors",
    content: `AOAP OPERATIONS LLC Information may contain technical inaccuracies and typographical errors, including but not limited to inaccuracies relating
to pricing or availability applicable to your transaction. AOAP OPERATIONS LLC does not assume responsibility or liability for any such inaccuracies,
errors or omissions, and shall have no obligation to honor reservations or information affected by such inaccuracies. AOAP OPERATIONS LLC reserves
the right to make changes, corrections, cancellations and/or improvements to AOAP OPERATIONS LLC Information, and to the products and
programs described in such information, at any time without notice, including after confirmation of a transaction.    `,
  },

  {
    title: "Mis-Communications / Lost Transactions",
    content: `AOAP OPERATIONS LLC and any other providers of products or services related to the Sites are not responsible for communication malfunctions,
failures, or difficulties, or lost, stolen, or misdirected, transmissions, messages or entries, or the security of any such communications. Further, AOAP
OPERATIONS LLC and any other providers of products or services related to the Sites are not responsible for incorrect or inaccurate entry information,
whether caused by user(s) or by any of the equipment or programming associated with the Sites, or by any technical or human error that may
occur in the processing of any information related to the Sites. AOAP OPERATIONS LLC and any other providers of products or services related to the
Sites may cancel or modify reservations where it appears that a user has engaged in fraudulent or inappropriate activity or under other
circumstances where it appears that the reservations contain or resulted from a mistake or error.

You agree that neither AOAP OPERATIONS LLC nor any other providers of products or services related to the Sites are responsible for any damages
that may arise as a result of any travel or hotel arrangements or other orders you request or make on the Sites which are not processed or
accepted for any reason.`,
  },

  {
    title: "Availability of Products and Services",
    content: `Our Sites contain information on AOAP OPERATIONS LLC products and services, not all of which are available in every location. A reference to a AOAP
OPERATIONS LLC product or service on one of our Sites does not imply that such product or service is or will be available in your location. Images
may not match the actual facilities and features of the guest room booked by you on our Sites.`,
  },

  {
    title: "Third-Party Sites",
    content: `Any use of the maps functionality on this site shall be governed by the End User Terms of Use for the applicable maps application. AOAP OPERATIONS
LLC shall have no liability for your use of such third-party maps application for any results, including driving directions, generated by such third-
party maps application. If you choose to leave our Sites via links to other third-party websites, including those of advertisers, our Terms and
Conditions and our Privacy Statement will no longer apply. We are not responsible for the terms and conditions or terms of use or privacy policies of
those third-party websites, cookies, pixel tags and other similar technologies that they use. In addition, because we have no control over such third-
party sites and resources, you acknowledge and agree that AOAP OPERATIONS LLC is not responsible for the availability of such third-party sites or
resources, and that AOAP OPERATIONS LLC does not endorse or is responsible or liable for any content, advertising, products, or other materials on or
available from such third-party sites or resources.`,
  },

  {
    title: "Governing Law",
    content: `These Terms and Conditions shall be governed by, construed and enforced in accordance with the laws of the State of Oklahoma, United States,
without regard to its conflicts of law rules. The exclusive jurisdiction for any dispute not covered by the terms of the Arbitration provision set forth in
these Terms and Conditions may be filed only in the state or federal courts located in the State of Oklahoma, United States. YOU HEREBY WAIVE ANY
RIGHT YOU MAY NOW HAVE OR HEREAFTER POSSESS TO A TRIAL BY JURY. The foregoing shall not apply to the extent that applicable law in your country
of residence requires application of another law and/or jurisdiction and this cannot be excluded by contract.    `,
  },
  {
    title: "Arbitration and Class Action Waiver",
    content: `Except for claims or disputes relating to the ownership, validity, or use of AOAP OPERATIONS LLC trademarks or service marks, any dispute arising out of or relating to the Sites, including the interpretation, validity, enforceability, or breach of these Terms and Conditions, shall be resolved by binding arbitration administered by the American Arbitration Association (AAA).

AOAP OPERATIONS LLC retains the right, in an appropriate case, to seek temporary restraining orders, preliminary or permanent injunctive relief, or declaratory relief (other than declarations regarding monetary damages) from a court of competent jurisdiction.

The arbitration shall be conducted before one independent arbitrator who is an attorney or retired judge, and shall take place in Jay, Oklahoma, in accordance with the then-current Commercial Arbitration Rules of the AAA. All matters subject to the Federal Arbitration Act (9 U.S.C. § 1 et seq.) shall be governed by that Act and not by any state arbitration law.

You and AOAP OPERATIONS LLC knowingly and voluntarily waive any right to litigate disputes in court, to participate in administrative proceedings, or to have a jury trial. Arbitration procedures differ from court procedures, and although review is limited, the arbitrator may award the same damages and relief that a court could, subject to the limitations set forth in these Terms and Conditions.

The arbitrator shall apply these Terms and Conditions and the applicable law, and shall not issue any ruling inconsistent with such law. Arbitration shall be conducted on an individual basis only and not on a consolidated, representative, group, or class basis.

The arbitrator may award monetary damages, interest at the maximum rate permitted by law, and reasonable attorneys’ fees and costs. The arbitrator’s award shall be final and binding, and judgment upon the award may be entered in any court of competent jurisdiction.

Except as required by law, the arbitration proceedings, including all rulings, decisions, and awards, shall remain confidential and shall not be disclosed to any third party.

Any claim or action arising out of or relating to the Sites must be commenced within one (1) year from the date the claim arose, or it shall be permanently barred.

You agree that you will not bring or participate in any class action, class arbitration, or other representative proceeding against AOAP OPERATIONS LLC.`,
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="relative w-full min-h-screen bg-white overflow-hidden font-poppins text-[var(--gray-333)]">
      <HeroHeaderV2
        bgImage="/images/terms-and-condition-images/term-and-condition-bg.png"
        vectorText="Terms Of Use"
      />

      <section className="mt-0 text-xs sm:text-sm leading-[28px] text-justify sm:text-left">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 sm:text-center">
          <h2 className="w-full text-center text-2xl sm:text-[34px] font-bold mb-5 text-[var(--gray-333)]">
            Terms & Conditions
          </h2>
          <div className="h-4 sm:h-8"></div>

          <p className="text-xs sm:text-base text-[var(--gray-333)] leading-[20px] sm:leading-[28px] sm:text-left mb-5">
            PLEASE READ THESE TERMS AND CONDITIONS CAREFULLY BEFORE USING THIS
            SITE. THIS IS A BINDING LEGAL AGREEMENT. BY ACCESSING AND CONTINUING
            TO USE THE SITE, YOU AGREE TO EACH AND EVERY ONE OF THESE TERMS AND
            CONDITIONS. PLEASE DO NOT USE THE SITE IF YOU DO NOT AGREE TO EACH
            AND EVERY ONE OF THESE TERMS AND CONDITIONS.
          </p>

          <p className="text-xs sm:text-base text-[var(--gray-333)] leading-[20px] sm:leading-[28px] sm:text-left mb-5">
            AOAP OPERATIONS LLC with its corporate headquarters at 42162 OK-127,
            Jay, OK 74346, United States of America, provide various websites
            and apps available to visitors located throughout the world. Our
            sites are controlled and operated from the United States and are
            subject to United States law.
          </p>

          <p className="text-xs sm:text-base text-[var(--gray-333)] leading-[20px] sm:leading-[28px] sm:text-left mb-5">
            The content and information displayed on the sites are AOAP
            OPERATIONS LLC property and are collectively referred to as
            &quot;AOAP Info&quot;. The downloading, reproduction, or
            re-transmission of AOAP OPERATIONS LLC Information, other than for
            non-commercial individual use, is strictly prohibited, except to the
            extent permitted with prior written consent by AOAP OPERATIONS LLC.
          </p>

          <div className="w-full h-[1px] bg-[#F5A623] my-10"></div>

          <h2 className="mx-auto w-fit text-center sm:mx-0 sm:w-auto sm:text-left text-lg font-sans md:text-xl mb-4 heading-legal text-[var(--gray-333)] leading-[1.3] md:leading-[1.15]">
            Use of Site
          </h2>

          <p className="text-xs sm:text-base text-[var(--gray-333)] leading-[20px] sm:leading-[28px] sm:text-left mb-5">
            The services of the sites are available only to individuals who can
            form legally binding contracts under applicable law, and thus, are
            not available to minors. By using the sites, you represent that you
            are of sufficient legal age to use the sites and to create binding
            legal obligations for any liability you may incur as a result of the
            use of the sites. You also warrant that you are legally authorized
            to make the travel reservations and purchases for either yourself or
            for another person for whom you are authorized to act.
          </p>
          <p className="text-xs sm:text-base text-[var(--gray-333)] leading-[20px] sm:leading-[28px] sm:text-left mb-5">
            The sites are to be used by you for your personal use only. You
            agree that you will not use the sites for chain letters, junk mail,
            &ldquo;spamming&rdquo;, solicitations (commercial or non-commercial)
            or bulk communications of any kind including but not limited to
            distribution lists to any person who has not given specific
            permission to be included in such a list. In addition, you agree not
            to create a hypertext link from any web site controlled by you or
            otherwise, to the sites without the express written permission of
            AOAP OPERATIONS LLC. You agree not to pretend to be any other person
            or a representative of any entity, whether actual or fictitious,
            including an employee or agent of AOAP OPERATIONS LLC or any third
            party that provides services related to the sites.
          </p>
          <p className="text-xs sm:text-base text-[var(--gray-333)] leading-[20px] sm:leading-[28px] sm:text-left mb-5">
            &quot;Chat Area&quot; means any chat area, forum, message board, or
            similar service offered in conjunction with the sites. If You
            participate in a Chat Area, you agree that, in addition to complying
            with the Terms and Conditions, you will not: defame, abuse, harass,
            threaten, or make any discriminatory statements about others;
            advocate illegal activity; use indecent, obscene or discourteous
            language or images; or provide content that is not related to the
            designated topic or theme of the Chat Area. You shall remain solely
            responsible and liable for your use of the Chat Area. AOAP
            OPERATIONS LLC reserves the right to remove or edit content from any
            Chat Area at any time and for any reason, however, AOAP OPERATIONS
            LLC has no duty to do so, and is not responsible for the content or
            accuracy of any information in a Chat Area.
          </p>
          <p className="text-xs sm:text-base text-[var(--gray-333)] leading-[20px] sm:leading-[28px] sm:text-left mb-5">
            We reserve the right, at our discretion, to change and or modify
            portions of these Terms and Conditions at any time without notice
            and, unless otherwise indicated, such changes will become effective
            immediately upon posting; therefore, please check these Terms and
            Conditions periodically for changes.
          </p>
        </div>
      </section>

      <section
        className={`relative bg-white py-10 sm:py-16 font-poppins ${styles.termsFaq}`}
      >
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <AccordionFAQ
            items={TERMS_SECTIONS.map((section) => ({
              question: section.title,
              answer: section.content,
            }))}
          />
        </div>
        <p className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 mt-14 font-semibold text-base">
          If you have questions about these Terms and Conditions, please send an
          email:{" "}
          <span
            className={`${styles.orangeText} cursor-pointer hover:opacity-80`}
            onClick={() =>
              window.open(
                "https://mail.google.com/mail/u/0/?fs=1&to=info@aoapark.com&tf=cm",
                "_blank"
              )
            }
          >
            info@aoapark.com
          </span>
        </p>
      </section>

      <ScenicFooterBlock />
    </main>
  );
}
