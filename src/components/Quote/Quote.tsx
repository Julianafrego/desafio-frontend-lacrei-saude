
"use client";

import {
  QuoteSection,
  QuoteContent,
  QuoteLabel,
  QuoteMark,
  QuoteText,
  QuoteAttribution,
  QuoteAuthor,
} from "./styles";


export default function Quote() {

  return (
    <QuoteSection aria-label="Reflexão sobre saúde e bem-estar">
      <QuoteContent>
        <QuoteLabel>Saúde é cuidado integral</QuoteLabel>

        <QuoteMark aria-hidden="true">❝</QuoteMark>

        <QuoteText>
          A saúde é um estado de completo bem-estar físico,
          mental e social, e não apenas a ausência de doença
          ou enfermidade.
        </QuoteText>

        <QuoteAttribution>
          <QuoteAuthor>
            Organização Mundial da Saúde (OMS)
          </QuoteAuthor>
        </QuoteAttribution>
      </QuoteContent>
    </QuoteSection>
  );
}
