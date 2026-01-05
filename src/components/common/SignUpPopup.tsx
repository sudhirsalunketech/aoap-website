"use client";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import Image from "next/image";
import { useState } from "react";
import checkoutStyles from "@/styles/scss/Checkout.module.scss";
import styles from "./SignUpPopup.module.scss";
import Checkbox from "@/components/common/form-fields/Checkbox";

type SignUpPopupProps = {
  children: React.ReactNode;
  countryCodeOptions?: string[];
};

export default function SignUpPopup({
  children,
  countryCodeOptions = [],
}: SignUpPopupProps) {
  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+1");
  const [promotions, setPromotions] = useState(true);
  const [whtsappNotifications, setWhtsappNotifications] = useState(true);
  const handleContinue = () => {
    // TODO: Implement continue logic
    console.log("Continue clicked", { countryCode, phoneNumber });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className={styles.dialogContent} popupWithImage>
        <div className={styles.contentWrapper}>
          <div className={styles.modalImageWapper}></div>
          <div className={styles.modalContentContainer}>
            <button
              onClick={() => setOpen(false)}
              className={styles.closeButton}
              aria-label="Close sign up"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="#5D5D5D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className={styles.modalHeading}>
              {/* <span className={styles.headingText}>Login or <br /> Create your account</span>  */}
              {/* <span className={styles.headingText}>Verify your Phone <br/> Number</span>  */}
              <span className={styles.headingText}>Create an Account</span>
            </div>

            <div className={styles.accountWrapper}>
              <div className={styles.formGroup}>
                <label className={checkoutStyles.formLabel}>
                  Phone Number<span className="text-red-600">*</span>
                </label>
                <div className={checkoutStyles.phoneWrapper}>
                  <select
                    className={checkoutStyles.countrySelect}
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                  >
                    <option value="+1">+1</option>
                    {countryCodeOptions.map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                  <div className={checkoutStyles.divider}></div>
                  <input
                    type="text"
                    placeholder="Enter Phone Number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className={checkoutStyles.phoneInput}
                  />
                </div>
              </div>

              <p className={styles.phoneInfoText}>
                We&apos;ll call or text you to confirm your number. Standard
                message and data rates apply.{" "}
                <a href="#" className={styles.privacyLink}>
                  Privacy Policy
                </a>
              </p>

              <div className={styles.btnWrapper}>
                {/* <div className="btnContainer"> */}
                <button className="ctaBtn ctaBtnFull">
                  <span className="ctaText">Continue</span>
                  <span className="ctaIconWrapper">
                    <span className="material-symbols-outlined ctIcon">
                      arrow_forward
                    </span>
                  </span>
                </button>
                {/* </div> */}
              </div>

              <p className={styles.termsText}>
                By verifying, you accept the{" "}
                <a href="#" className={styles.termsLink}>
                  Terms & Conditions
                </a>{" "}
                and{" "}
                <a href="#" className={styles.termsLink}>
                  Privacy Policy
                </a>
                .
              </p>

              <div className={styles.separatorContainer}>
                <div className={styles.separatorLine} />
                <span className={styles.separatorText}>Or Continue</span>
                <div className={styles.separatorLine} />
              </div>

              <div className={styles.socialBtnWrapper}>
                <button type="button" className={checkoutStyles.socialButton}>
                  <Image
                    src="/images/svg/google.svg"
                    alt="Google"
                    width={24}
                    height={24}
                    unoptimized
                  />
                </button>
                <button type="button" className={checkoutStyles.socialButton}>
                  <Image
                    src="/images/svg/facebook.svg"
                    alt="Facebook"
                    width={24}
                    height={24}
                    unoptimized
                  />
                </button>
                <button type="button" className={checkoutStyles.socialButton}>
                  <Image
                    src="/images/svg/apple.svg"
                    alt="Apple"
                    width={24}
                    height={24}
                    unoptimized
                  />
                </button>
              </div>

              <div className={styles.emailFullWidth}>
                <button
                  type="button"
                  className={`${checkoutStyles.emailButton} w-full`}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.5 5L9.0755 10.0504C9.63533 10.4783 10.3647 10.4783 10.9245 10.0504L17.5 5M3.33333 15.8333H16.6667C17.5871 15.8333 18.3333 15.0871 18.3333 14.1667V5.83333C18.3333 4.91286 17.5871 4.16667 16.6667 4.16667H3.33333C2.41286 4.16667 1.66667 4.91286 1.66667 5.83333V14.1667C1.66667 15.0871 2.41286 15.8333 3.33333 15.8333Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Continue with Email</span>
                </button>
              </div>

              <div className={styles.signUpTextWrapper}>
                <p className={styles.signUpText}>
                  Don&apos;t have an account?{" "}
                  <a href="#" className={styles.signUpLink}>
                    Sign Up
                  </a>
                </p>
              </div>
            </div>

            <div className={styles.otpVerficationWrapper}>
              <div className={styles.otpTextWrapper}>
                <div className={styles.otpText}>
                  Enter the OTP sent to your Mobile Number <br />
                  <span className={styles.otpNumber}>+1 512-670-3358</span>
                </div>
              </div>

              <div className={styles.otpInputBoxWrapper}>
                <div className={styles.otpTxt}>Enter OTP*</div>

                <div className={styles.otpInputWrapper}>
                  <div className={`${styles.otpInput} ${styles.otpActive}`}>
                    <input type="text" name="otpNumber" />
                  </div>
                  <div className={styles.otpInput}>
                    <input type="text" name="otpNumber" />
                  </div>
                  <div className={styles.otpInput}>
                    <input type="text" name="otpNumber" />
                  </div>
                  <div className={styles.otpInput}>
                    <input type="text" name="otpNumber" />
                  </div>
                  <div className={styles.otpInput}>
                    <input type="text" name="otpNumber" />
                  </div>
                </div>

                <div className={styles.resendWrapper}>
                  <div className={styles.counterTxtWrapper}>
                    <span
                      className={`${styles.clockIcon} material-symbols-outlined`}
                    >
                      schedule
                    </span>
                    <span className={styles.counterTxt}>21s</span>
                  </div>
                  <div className={styles.resendTxt}>Re-Send OTP</div>
                </div>
              </div>

              <div className={styles.btnWrapper}>
                {/* <div className="btnContainer"> */}
                <button className="ctaBtn ctaBtnFull">
                  <span className="ctaText">Verify OTP</span>
                  <span className="ctaIconWrapper">
                    <span className="material-symbols-outlined ctIcon">
                      arrow_forward
                    </span>
                  </span>
                </button>
                {/* </div> */}
              </div>

              <p className={styles.termsText}>
                By verifying, you accept the{" "}
                <a href="#" className={styles.termsLink}>
                  Terms & Conditions
                </a>{" "}
                and{" "}
                <a href="#" className={styles.termsLink}>
                  Privacy Policy
                </a>
                .
              </p>
            </div>

            <div className={styles.createAccountWrapper}>
              <div className={styles.formGroup}>
                <label className={checkoutStyles.formLabel}>
                  Phone Number<span className="text-red-600">*</span>
                </label>
                <div className={checkoutStyles.phoneWrapper}>
                  <select
                    className={checkoutStyles.countrySelect}
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                  >
                    <option value="+1">+1</option>
                    {countryCodeOptions.map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                  <div className={checkoutStyles.divider}></div>
                  <input
                    type="text"
                    placeholder="Enter Phone Number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className={checkoutStyles.phoneInput}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={checkoutStyles.formLabel}>
                  Email Address<span className="text-red-600">*</span>
                </label>
                <div className={checkoutStyles.phoneWrapper}>
                  <input
                    type="text"
                    placeholder="Enter Email Address"
                    className={checkoutStyles.phoneInput}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={checkoutStyles.formLabel}>
                  Password<span className="text-red-600">*</span>
                </label>
                <div className={checkoutStyles.phoneWrapper}>
                  <input
                    type="password"
                    placeholder="Password"
                    className={checkoutStyles.phoneInput}
                  />
                </div>
              </div>

              <div className={styles.conditionWrapper}>
                <Checkbox
                  checked={promotions}
                  onChange={setPromotions}
                  label="Keep me updated on special promotions and offers."
                  labelClassName={styles.cbLabel}
                />

                <Checkbox
                  checked={whtsappNotifications}
                  onChange={setWhtsappNotifications}
                  label="I would like to get WhatsaApp notifications"
                  labelClassName={styles.cbLabel}
                />
              </div>

              <p className={styles.termsText}>
                By creating an account, you agree to AOAP’s{" "}
                <a href="#" className={styles.termsLink}>
                  Terms & Conditions
                </a>{" "}
                and{" "}
                <a href="#" className={styles.termsLink}>
                  Privacy Policy
                </a>
                .
              </p>

              <div className={styles.btnWrapper}>
                {/* <div className="btnContainer"> */}
                <button className="ctaBtn ctaBtnFull">
                  <span className="ctaText">Create Account</span>
                  <span className="ctaIconWrapper">
                    <span className="material-symbols-outlined ctIcon">
                      arrow_forward
                    </span>
                  </span>
                </button>
                {/* </div> */}
              </div>

              <div className={styles.signUpTextWrapper}>
                <p className={styles.signUpText}>
                  Already have an account?{" "}
                  <a href="#" className={styles.signUpLink}>
                    Sign In
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* <div className={styles.container}>
          <div className={styles.imageContainer}></div>

          <div className={styles.formContent}>
            <button
              onClick={() => setOpen(false)}
              className={styles.closeButton}
              aria-label="Close sign up"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="#000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <h2 className={styles.title}>Login or Create your account</h2>

            <div className={checkoutStyles.formGroup}>
              <label className={checkoutStyles.formLabel}>
                Phone Number<span className="text-red-600">*</span>
              </label>
              <div className={checkoutStyles.phoneWrapper}>
                <select
                  className={checkoutStyles.countrySelect}
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  <option value="+1">+1</option>
                  {countryCodeOptions.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
                <div className={checkoutStyles.divider}></div>
                <input
                  type="text"
                  placeholder="Enter Phone Number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className={checkoutStyles.phoneInput}
                />
              </div>
            </div>

            <p className={checkoutStyles.phoneInfoText}>
              We&apos;ll call or text you to confirm your number. Standard
              message and data rates apply.{" "}
              <a href="#" className={checkoutStyles.privacyLink}>
                Privacy Policy
              </a>
            </p>

            <div className={checkoutStyles.loginContinueButton}>
              <button
                type="button"
                className={`filter-apply-button w-full ${styles.continueButton}`}
                onClick={handleContinue}
              >
                <span className={styles.continueButtonSpan}>Continue</span>
                <div
                  className={`filter-apply-button-icon ${styles.continueButtonIcon}`}
                >
                  <Image
                    src="/icons/orange-circle-arrow.svg"
                    alt="Arrow in circle"
                    width={28}
                    height={28}
                    className="w-7 h-7"
                    unoptimized
                  />
                </div>
              </button>
            </div>

            <p className={checkoutStyles.termsText}>
              By verifying, you accept the{" "}
              <a href="#" className={checkoutStyles.termsLink}>
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a href="#" className={checkoutStyles.termsLink}>
                Privacy Policy
              </a>
              .
            </p>

            <div className={styles.separatorContainer}>
              <div className={styles.separatorLine} />
              <span className={styles.separatorText}>Or Continue</span>
              <div className={styles.separatorLine} />
            </div>

            <div className={checkoutStyles.socialButtons}>
              <button type="button" className={checkoutStyles.socialButton}>
                <Image
                  src="/images/svg/google.svg"
                  alt="Google"
                  width={24}
                  height={24}
                  unoptimized
                />
              </button>
              <button type="button" className={checkoutStyles.socialButton}>
                <Image
                  src="/images/svg/facebook.svg"
                  alt="Facebook"
                  width={24}
                  height={24}
                  unoptimized
                />
              </button>
              <button type="button" className={checkoutStyles.socialButton}>
                <Image
                  src="/images/svg/apple.svg"
                  alt="Apple"
                  width={24}
                  height={24}
                  unoptimized
                />
              </button>
            </div>

            <button
              type="button"
              className={`${checkoutStyles.emailButton} w-full`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.5 5L9.0755 10.0504C9.63533 10.4783 10.3647 10.4783 10.9245 10.0504L17.5 5M3.33333 15.8333H16.6667C17.5871 15.8333 18.3333 15.0871 18.3333 14.1667V5.83333C18.3333 4.91286 17.5871 4.16667 16.6667 4.16667H3.33333C2.41286 4.16667 1.66667 4.91286 1.66667 5.83333V14.1667C1.66667 15.0871 2.41286 15.8333 3.33333 15.8333Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Continue with Email</span>
            </button>

            <p className={checkoutStyles.signUpText}>
              Don&apos;t have an account?{" "}
              <a href="#" className={checkoutStyles.signUpLink}>
                Sign Up
              </a>
            </p>
          </div>
        </div> */}
      </DialogContent>
    </Dialog>
  );
}
