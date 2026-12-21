
"use client";

import { useState } from "react";
import {
  Card,
  CardIcon,
  CardTitle,
  CardDescription,
  ExpandedDescription,
  ExpandButton,
} from "./styles";

interface SpecialtyCardProps {
  name: string;
  shortDescription: string;
  description: string;
  icon: React.ReactNode;
}

export default function SpecialtyCard({
  name,
  shortDescription,
  description,
  icon,
}: SpecialtyCardProps) {
  const [expanded, setExpanded] = useState(false);

  const descriptionId = `specialty-${name
    .toLowerCase()
    .replace(/\s+/g, "-")}`;

  return (
    <Card>
      <CardIcon aria-hidden="true">{icon}</CardIcon>

      <CardTitle>{name}</CardTitle>

      <CardDescription>{shortDescription}</CardDescription>

      {expanded && (
        <ExpandedDescription id={descriptionId} hidden={!expanded}>
          {description}
        </ExpandedDescription>
      )}

      <ExpandButton
        type="button"
        aria-expanded={expanded}
        aria-controls={descriptionId}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Ver menos" : "Saiba mais"}
      </ExpandButton>
    </Card>
  );
}
