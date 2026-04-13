import styles from "@/styles/scss/ExperienceDetails.module.scss";
import { useMemo, useState } from "react";

const CHAR_LIMIT = 700;

const DescriptionCard = ({
  descriptionArray,
  descriptionLeadBold,
}: {
  descriptionArray: string[];
  descriptionLeadBold?: string;
}) => {
  const [expanded, setExpanded] = useState(false);

  // Calculate total length to determine if the "Read More" button is required
  const totalLength = useMemo(
    () => (descriptionLeadBold?.length ?? 0) + descriptionArray.join("").length,
    [descriptionArray, descriptionLeadBold]
  );

  const isTooLong = totalLength > CHAR_LIMIT;

  // Filter paragraphs based on character limit
  const displayedItems = useMemo(() => {
    if (expanded || !isTooLong) return descriptionArray;

    let currentCount = 0;
    const items = [];

    for (const paragraph of descriptionArray) {
      // If the full paragraph fits in the remaining limit, add it
      if (currentCount + paragraph.length <= CHAR_LIMIT) {
        items.push(paragraph);
        currentCount += paragraph.length;
      } else {
        // Stop rendering full paragraphs once the limit is hit
        break;
      }
    }

    // If no full paragraphs fit at all, slice the first one so the UI isn't empty
    if (items.length === 0 && descriptionArray.length > 0) {
      return [descriptionArray[0].slice(0, CHAR_LIMIT) + "..."];
    }

    return items;
  }, [descriptionArray, expanded, isTooLong]);

  return (
    <div className="mt-4">
      <div className="flex flex-col gap-3 transition-all duration-500 ease-in-out">
        {displayedItems.map((p, i) => (
          <p key={i} className={styles.description}>
            {i === 0 && descriptionLeadBold ? (
              <>
                <span className="font-bold">{descriptionLeadBold}</span>{" "}
              </>
            ) : null}
            {p}
          </p>
        ))}
      </div>

      {isTooLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className={styles.readMoreBtn}
        >
          {expanded ? "READ LESS" : "READ MORE"}
        </button>
      )}
    </div>
  );
};

export default DescriptionCard;
