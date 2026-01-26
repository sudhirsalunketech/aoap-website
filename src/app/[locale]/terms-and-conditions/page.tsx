"use client";

import HeroHeader from "@/components/common/HeroHeader";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { useState } from "react";

const TERMS_SECTIONS = [
  {
    title: "User Feedback",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },

  {
    title: "Trademarks",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },

  {
    title: "Privacy",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },

  {
    title: "Warranty",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },

  {
    title: "Confidentiality",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },

  {
    title: "Inaccuracies and Errors",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },

  {
    title: "Mis-Communications / Lost Transactions",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },

  {
    title: "Availability of Products and Services",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },

  {
    title: "Third-Party Sites",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },

  {
    title: "Governing Law",
    content: `By submitting any ideas, comments, suggestions or other information: to a Chat Room; or to AOAP OPERATIONS LLC related to improvements to the sites or services related to the sites; (collectively, the "Feedback"), You agree that such Feedback shall be deemed, and shall remain, AOAP OPERATIONS LLC property. None of the Feedback shall be subject to any obligation of confidentiality on AOAP OPERATIONS LLC part and AOAP OPERATIONS LLC shall not be liable for any use or disclosure of any Feedback. AOAP OPERATIONS LLC shall own all rights related to the Feedback (including without limitation intellectual property rights and moral rights) and shall be entitled to use of the Feedback without restriction for any purpose whatsoever, commercial or otherwise, without compensation to you.`,
  },
];

export default function TermsAndConditionsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="relative w-full min-h-screen bg-white overflow-hidden">
      <HeroHeaderV2
        bgImage="/images/terms-and-condition-images/term-and-condition-bg.png"
        vectorText="Terms Of Use"
        heading="Rules Governing Use of Our Website & Services"
        description="Please review these Terms & Conditions carefully before using our website or services. By accessing or continuing to use the site, you agree to be bound by these terms."
      />

      <section className="mt-4 text-[13px] sm:text-[15px] text-gray-700 leading-[28px] text-justify sm:text-left">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 sm:text-center ">
          <h2 className="text-[26px] sm:text-[34px] font-bold mb-5">
            Terms & Conditions
          </h2>

          {/* <p className="text-[13.5px] sm:text-[15px] text-gray-700 leading-[28px] sm:text-left mb-5"> */}
          <p className="text-[13.5px] sm:text-[15px] text-gray-700 leading-[28px] sm:text-left mb-5">
            PLEASE READ THESE TERMS AND CONDITIONS CAREFULLY BEFORE USING THIS
            SITE. THIS IS A BINDING LEGAL AGREEMENT. BY ACCESSING AND CONTINUING
            TO USE THE SITE, YOU AGREE TO EACH AND EVERY ONE OF THESE TERMS AND
            CONDITIONS. PLEASE DO NOT USE THE SITE IF YOU DO NOT AGREE TO EACH
            AND EVERY ONE OF THESE TERMS AND CONDITIONS.
          </p>

          <p className="text-[13.5px] sm:text-[15px] text-gray-700 leading-[28px] sm:text-left mb-5">
            AOAP OPERATIONS LLC with its corporate headquarters at 42162 OK-127,
            Jay, OK 74346, United States of America, provide various websites
            and apps available to visitors located throughout the world. Our
            sites are controlled and operated from the United States and are
            subject to United States law.
          </p>

          <p className="text-[13.5px] sm:text-[15px] text-gray-700 leading-[28px] sm:text-left mb-5">
            The content and information displayed on the sites are AOAP
            OPERATIONS LLC property and are collectively referred to as “AOAP
            Info”. The downloading, reproduction, or re-transmission of AOAP
            OPERATIONS LLC Information, other than for non-commercial individual
            use, is strictly prohibited, except to the extent permitted with
            prior written consent by AOAP OPERATIONS LLC or by travel agents for
            business-only purposes in accordance with the Travel Agent section
            below.
          </p>

          <div className="w-full h-[1px] bg-[#F5A623] my-10"></div>

          <h3 className="text-left text-[14px] font-extrabold mb-4 text-black-700 ">
            Use of Site
          </h3>

          <p className="text-[13.5px] sm:text-[15px] text-gray-700 leading-[28px] sm:text-left mb-5">
            The services of the sites are available only to individuals who can
            form legally binding contracts under applicable law, and thus, are
            not available to minors. By using the sites, you represent that you
            are of sufficient legal age to use the sites and to create binding
            legal obligations for any liability you may incur as a result of the
            use of the sites. You also warrant that you are legally authorized
            to make the travel reservations and purchases for either yourself or
            for another person for whom you are authorized to act. The sites are
            to be used by you for your personal use only. You agree that you
            will not use the sites for chain letters, junk mail, spamming,
            solicitations (commercial or non-commercial) or bulk communications
            of any kind including but not limited to distribution lists to any
            person who has not given specific permission to be included in such
            a list. In addition, you agree not to create a hypertext link from
            any web site controlled by you or otherwise, to the sites without
            the express written permission of AOAP OPERATIONS LLC. You agree not
            to pretend to be any other person or a representative of any entity,
            whether actual or fictitious, including an employee or agent of AOAP
            OPERATIONS LLC or any third party that provides services related to
            the sites. &quot;Chat Area&quot; means any chat area, forum, message
            board, or similar service offered in conjunction with the sites. If
            You participate in a Chat Area, you agree that, in addition to
            complying with the Terms and Conditions, you will not: defame,
            abuse, harass, threaten, or make any discriminatory statements about
            others; advocate illegal activity; use indecent, obscene or
            discourteous language or images; or provide content that is not
            related to the designated topic or theme of the Chat Area. You shall
            remain solely responsible and liable for your use of the Chat Area.
            AOAP OPERATIONS LLC reserves the right to remove or edit content
            from any Chat Area at any time and for any reason, however, AOAP
            OPERATIONS LLC has no duty to do so, and is not responsible for the
            content or accuracy of any information in a Chat Area. We reserve
            the right, at our discretion, to change and or modify portions of
            these Terms and Conditions at any time without notice and, unless
            otherwise indicated, such changes will become effective immediately
            upon posting; therefore, please check these Terms and Conditions
            periodically for changes. We will display the effective date of
            these Terms and Conditions at the top of this page
          </p>
        </div>
      </section>

      <section className="relative w-full bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-[1030px] px-4 space-y-6">
          {TERMS_SECTIONS.map((item, index) => (
            <div
              key={index}
              className="bg-[#FFF3E6] rounded-2xl px-4 sm:px-6 py-4 sm:py-5"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between text-left"
              >
                <h3 className="font-semibold text-[15px] sm:text-[16px] text-[#2d2d2d]">
                  {item.title}
                </h3>

                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F5A623] text-[#F5A623] text-lg leading-none">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <section className="mt-4 text-[13px] sm:text-[14.5px] text-gray-700 leading-[28px]">
                  {item.content}
                </section>
              )}
            </div>
          ))}
        </div>
      </section>

      <ScenicFooterBlock />
    </main>
  );
}
