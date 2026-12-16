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
  document.getElementById("accolade" + accolade_id + athlete_id).style.display =
    "none";
}
function DateHelper(date) {
  console.log("accolade.date", date);

  if (date !== undefined) {
    var local = "";
    console.log("(accolade.date.includes(/ )", date.includes("/"));
    console.log("accolade.date.endsWith(Z)", date.endsWith("Z"));
    if (date.includes("/") || (!date.endsWith("Z") && date.includes("."))) {
      var yyyy = date[6] + date[7] + date[8] + date[9];
      console.log("yyyy", yyyy);
      var mm = date[3] + date[4];
      mm = Number(mm) - 1;
      console.log("mm", mm);
      var dd = date[0] + date[1];
      console.log("dd", dd);
      local = new Date(yyyy, mm, dd).toLocaleDateString();
    }
    if (date.endsWith("Z")) {
      var yyyy = date[0] + date[1] + date[2] + date[3];
      console.log("yyyy", yyyy);
      var mm = date[5] + date[6];
      console.log("mm", mm);
      var dd = date[8] + date[9];
      console.log("dd", dd);
      var newDate = new Date(yyyy, mm, dd);
      console.log("newDate", newDate);
      local = newDate.toLocaleDateString();
      console.log("local:", local);
    }
  }
  if (local === undefined || local.toString() === "Invalid Date") {
    local = "";
  }
  return local;
}
export default function Accolade({ accolade, display }) {
  const { athlete_id, accolade_id } = accolade;
  const [desc, setDesc] = useState(accolade.description);
  const [rank, setRank] = useState(accolade.rank);
  var local = DateHelper(accolade.date);

  const [date, setDate] = useState(local);

  return (
    <div
      className={"accolade" + athlete_id}
      id={"accolade" + accolade_id + athlete_id}
      style={{ display: display }}
    >
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Kuvaus</FieldLabel>
          <Input
            id={"acco_description_" + accolade_id + athlete_id}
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
            id={"acco_rank_" + accolade_id + athlete_id}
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
            id={"acco_date_" + accolade_id + athlete_id}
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
