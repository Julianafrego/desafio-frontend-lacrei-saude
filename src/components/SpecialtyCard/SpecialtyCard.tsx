"use client";

import { useState, useId } from "react";
import {
  Card,
  CardIcon,
  CardTitle,
  CardDescription,
  ExpandedDescription,
  ExpandButton,
} from "./styles";

type SpecialtyCategory = "Psicologia" | "Psiquiatria";

interface SpecialtyCardProps {
  name: string;
  category: SpecialtyCategory;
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

  const descriptionId = useId();

  return (
    <Card>
      <CardIcon aria-hidden="true">{icon}</CardIcon>

      <CardTitle>{name}</CardTitle>

      <CardDescription>{shortDescription}</CardDescription>

      <ExpandedDescription id={descriptionId} hidden={!expanded}>
          {description}
      </ExpandedDescription>
        
      <ExpandButton
        type="button"
        aria-expanded={expanded}
        aria-controls={descriptionId}
        aria-label={expanded ? `Ver menos sobre ${name}` : `Saiba mais sobre ${name}`}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Ver menos" : "Saiba mais"}
      </ExpandButton>
    </Card>
  );
}
