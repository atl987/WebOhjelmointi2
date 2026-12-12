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
function DeleteClick(accolade_id, athlete_id) {
  console.log("DeleteClick, accolade_id:", accolade_id, athlete_id);
  //TODO: http DELETE accolade
  var succesfulDelete = true;
  if (succesfulDelete) {
    document.getElementById(
      "accolade" + accolade_id + athlete_id,
    ).style.display = "none";
  }
}
export default function Accolade({
  accolade_id,
  athlete_id,
  rank,
  description,
  date,
}) {
  return (
    <div id={"accolade" + accolade_id + athlete_id}>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Kuvaus</FieldLabel>
          <Input
            id={"description_acco_" + athlete_id}
            disabled={true}
            defaultValue={description}
          />
        </Field>
      </CollapsibleContent>

      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Sija</FieldLabel>
          <Input
            id={"rank_acco_" + athlete_id}
            disabled={true}
            defaultValue={rank}
          />
        </Field>
      </CollapsibleContent>

      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Päivämäärä</FieldLabel>
          <Input
            id={"date_acco_" + athlete_id}
            disabled={true}
            defaultValue={date}
          />
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>
        <ButtonGroup>
          <Button
            id={"buttonDelete" + athlete_id}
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
