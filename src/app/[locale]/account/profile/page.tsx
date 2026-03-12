"use client";

import YourDetailsView from "@/components/account/YourDetailsView";
import { useState } from "react";

export default function AccountProfilePage() {
  const [isEditingDetails, setIsEditingDetails] = useState(false);

  return (
    <YourDetailsView
      isEditing={isEditingDetails}
      setIsEditing={setIsEditingDetails}
    />
  );
}
