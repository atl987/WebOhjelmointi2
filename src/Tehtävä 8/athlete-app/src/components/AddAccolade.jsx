import DataBlock from "./DataBlock";
import Accolade from "./Accolade";
import Athlete from "./Athlete";
import { useState, useEffect } from "react";
import "@bruceblay/materia-ui/styles.css";

import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Button,
  ButtonGroup,
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  Input,
  Separator,
} from "@bruceblay/materia-ui";
export default function AddAccolade({ accolade, i }) {
  console.log("start of AddAccolade.jsx");
  const { desc, setDesc } = useState(accolade.description);
  const { rank, setRank } = useState(accolade.rank);
  const { date, setDate } = useState(accolade.date);

  return (
    <div className={"accolade"} id={"accolade" + i}>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Kuvaus</FieldLabel>
          <Input
            id={"acco_description" + (i + 1)}
            value={accolade.description}
            onChange={(e) => setDesc(e.target.value)}
          />
        </Field>
      </CollapsibleContent>

      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Sija</FieldLabel>
          <Input
            id={"acco_rank_" + (i + 1)}
            value={accolade.rank}
            onChange={(e) => setRank(e.target.value)}
          />
        </Field>
      </CollapsibleContent>

      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Päivämäärä</FieldLabel>
          <Input
            id={"acco_date" + (i + 1)}
            value={accolade.date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>
      </CollapsibleContent>
    </div>
  );
}
