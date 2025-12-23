type ButtonProps = {
  label: string;
  onClick?: () => void;
  className?: string;
};

export default function CommonButton({
  label,
  onClick,
  className = "",
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        border rounded-full
        px-4 py-2
        text-sm font-normal
        text-black
        bg-white
        flex items-center justify-center
        text-center leading-snug
        hover:bg-gray-50
        ${className}
      `}
    >
      {label}
    </button>
  );
}
