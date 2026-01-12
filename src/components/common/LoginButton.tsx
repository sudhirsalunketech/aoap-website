import SignUpPopup from "@/components/common/SignUpPopup";
import styles from "@/components/ui/styles/MainNavBar.module.scss";
import Image from "next/image";

type LoginButtonProps = {
  isLightNav: boolean;
};

export default function LoginButton({ isLightNav }: LoginButtonProps) {
  return (
    <SignUpPopup>
      <button
        className={`flex items-center gap-2 ${
          isLightNav ? "text-[#1F1F1F]" : "text-white"
        } ${styles.loginButton}`}
      >
        <Image
          src={
            isLightNav
              ? "/images/svg/person-dark.png"
              : "/images/svg/person-light.png"
          }
          alt="Login"
          width={20}
          height={20}
          className="h-5 w-5"
          priority
        />
        <span className={styles.loginText}>LOGIN</span>
      </button>
    </SignUpPopup>
  );
}
