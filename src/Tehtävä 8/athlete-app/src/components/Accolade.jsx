import DataBlock from "./DataBlock";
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
import { useState } from "react";
function DeleteClick(accolade_id, athlete_id) {
  console.log("DeleteClick, accolade_id:", accolade_id, athlete_id);
  //TODO: http DELETE accolade
  var succesfulDelete = true;
  if (succesfulDelete) {
    document.getElementById(
      "accolade" + athlete_id + accolade_id,
    ).style.display = "none";
  }
}
export default function Accolade({ accolade, display }) {
  console.log("display:", display);
  const { athlete_id, accolade_id } = accolade;
  const [desc, setDesc] = useState(accolade.description);
  const [rank, setRank] = useState(accolade.rank);
  const local = new Date(accolade.date).toLocaleDateString();
  const [date, setDate] = useState(local);
  return (
    <div
      className={"accolade" + athlete_id}
      id={"accolade" + athlete_id + accolade_id}
      style={{ display: display }}
    >
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Kuvaus</FieldLabel>
          <Input
            id={"description_acco_" + accolade_id + athlete_id}
            disabled={true}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </Field>
      </CollapsibleContent>

      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Sija</FieldLabel>
          <Input
            id={"rank_acco_" + accolade_id + athlete_id}
            disabled={true}
            value={rank}
            onChange={(e) => setRank(e.target.value)}
          />
        </Field>
      </CollapsibleContent>

      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Päivämäärä</FieldLabel>
          <Input
            id={"date_acco_" + accolade_id + athlete_id}
            disabled={true}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>
        <ButtonGroup>
          <Button
            id={"buttonDelete" + athlete_id + accolade_id}
            className="athlete-button"
            onClick={() => DeleteClick(accolade_id, athlete_id)}
          >
            Poista
          </Button>
        </ButtonGroup>
      </CollapsibleContent>
      <CollapsibleContent>
        <Separator />
      </CollapsibleContent>
    </div>
  );
}
