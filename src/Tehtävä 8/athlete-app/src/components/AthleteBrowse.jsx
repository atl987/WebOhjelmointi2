import DataBlock from "./DataBlock";
import Accolade from "./Accolade";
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
} from "@bruceblay/materia-ui";
import Athlete from "./Athlete";
function EditClick(athlete_id) {
  console.log("Muokkaa was clicked");
  var save = document.getElementById("buttonSave" + athlete_id);

  save.disabled = false;
  // save.addEventListener("click", SaveClick);
  var valueInputElemtns = document.getElementsByClassName("mako-input");
  for (var i = 0; i < valueInputElemtns.length; i++) {
    var isThisAthletesInputElement =
      valueInputElemtns[i].id.endsWith(athlete_id);
    if (isThisAthletesInputElement) {
      valueInputElemtns[i].disabled = false;
    }
  }
}
function SaveClick(athlete_id) {
  console.log("Tallenna was clicked");
  document.getElementById("buttonSave" + athlete_id).disabled = true;

  var valueInputElemtns = document.getElementsByClassName("mako-input");
  for (var i = 0; i < valueInputElemtns.length; i++) {
    var isThisAthletesInputElement =
      valueInputElemtns[i].id.endsWith(athlete_id);
    if (isThisAthletesInputElement) {
      valueInputElemtns[i].disabled = true;
    }
  }
}
function DeleteClick(athlete_id) {
  console.log("Poista was clicked");
  //TODO: http DELETE athlete
  var succesfulDelete = true;
  if (succesfulDelete) {
    document.getElementById("athlete" + athlete_id).style.display = "none";
  }
}
function AddAccoladeClick(athlete_id) {
  var className = "accolade" + athlete_id;

  var elemtns = document.getElementsByClassName(className);
  var hiddenElement = elemtns[elemtns.length - 1];
  hiddenElement.style.display = "inline";
  var valueInputElemtns = document.getElementsByClassName("mako-input");
  for (var child of valueInputElemtns) {
    if (child.id.endsWith(athlete_id + "0")) {
      console.log(child.id);
      child.disabled = false;
    }
  }
}

export default function AthleteBrowse({ athlete, setAthletes }) {
  var name = "athlete" + athlete.athlete_id;
  console.log(name);
  return (
    <Collapsible>
      <div id={name}>
        <CollapsibleTrigger>
          {athlete.firstname} {athlete.surname}
        </CollapsibleTrigger>
        <Athlete athlete={athlete} setAthletes={setAthletes}></Athlete>
        <CollapsibleContent>
          <ButtonGroup>
            <Button
              id={"buttonEdit" + athlete.athlete_id}
              className="athlete-button"
              onClick={() => EditClick(athlete.athlete_id)}
            >
              Muokkaa
            </Button>
            <Button
              id={"buttonSave" + athlete.athlete_id}
              className="athlete-button"
              onClick={() => SaveClick(athlete.athlete_id)}
            >
              Tallenna
            </Button>

            <Button
              id={"buttonAdd" + athlete.athlete_id}
              className="athlete-button"
              onClick={() => AddAccoladeClick(athlete.athlete_id)}
            >
              Lisää Saavutus
            </Button>
            <Button
              id={"buttonDelete" + athlete.athlete_id}
              className="athlete-button"
              onClick={() => DeleteClick(athlete.athlete_id)}
            >
              Poista
            </Button>
          </ButtonGroup>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
