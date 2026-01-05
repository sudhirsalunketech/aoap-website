"use client";
import styles from "@/styles/scss/carousel.module.scss"; // MODULE IMPORT
import instagramStyles from "./InstagramGallery.module.scss"; // Component-specific styles

import Image from "next/image";
import Link from "next/link"; // IMPORT LINK
import React from "react";
import StyledDiv from "./Styled-div";

export default function InstagramGallery() {
  return (
    <section
      className={`w-full py-12 bg-white z-50 ${instagramStyles["instagram-gallery"]}`}
    >
      <div className="mx-auto max-w-[95%] px-4 z-50">
        {/* Header */}
        <div className="relative flex gap-10 justify-center items-center text-center mb-2">
          <Image
            src="/images/join-community-right.gif"
            alt="Instagram Icon"
            width={60}
            height={60}
            className=""
            unoptimized
          />
          <h3 className="text-3xl font-semibold text-gray-700 relative inline-block">
            Join our Community!
          </h3>
          <Image
            src="/images/join-community-right.gif"
            alt="Instagram Icon"
            width={60}
            height={60}
            className=""
            unoptimized
          />
        </div>

        {/* Social icons */}
        <div className="flex flex-col gap-2 sm:flex-row sm:flex items-center justify-center sm:gap-10 mb-4">
          {/* Instagram Link - Switched to Link component */}
          <Link
            href="https://www.instagram.com/aoapoffroad2/"
            target="_blank" // Opens in new tab
            rel="noopener noreferrer" // Security best practice
            className={`${styles["social-link-hover"]} flex items-center gap-2 group`}
          >
            {/* Icon Container */}
            <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg flex items-center justify-center shrink-0">
              <Image
                src="/images/svg/instagram.svg"
                alt="Instagram Icon"
                width={15}
                height={15}
              />
            </div>

            <span className="text-black text-md sm:text-xl font-normal underline decoration-1 underline-offset-4 [text-decoration-skip-ink:auto]">
              @aoapoffroad
            </span>
          </Link>

          {/* Facebook Link - Switched to Link component */}
          <Link
            href="https://www.facebook.com/americasoutdooradventurepark/"
            target="_blank" // Opens in new tab
            rel="noopener noreferrer" // Security best practice
            className={`${styles["social-link-hover"]} flex items-center gap-2 group`}
          >
            <div className="w-8 h-8 shrink-0 flex items-center justify-center">
              <Image
                src="/icons/facebook-white.svg"
                alt="Facebook"
                width={20}
                height={20}
                className="object-contain"
              />
            </div>

            <span className="text-black text-md sm:text-xl font-normal underline decoration-1 underline-offset-4 [text-decoration-skip-ink:auto]">
              America&apos;s Outdoor Adventure Park
            </span>
          </Link>
        </div>
        {/* Slider */}
        <StyledDiv />
      </div>
    </section>
  );
}
