import { Dot } from "lucide-react";

import styles from "./BookedItemCard.module.scss";

type FeaturesProps = {
  features: string[];
};

export function Features({ features }: FeaturesProps) {
  return (
    <div className={`text-black-500 ${styles.features}`}>
      {features.map((feature, index) => (
        <span key={`${feature}-${index.toString()}`}>
          {index > 0 && <Dot className="!inline" />}
          {feature}
        </span>
      ))}
    </div>
  );
}
