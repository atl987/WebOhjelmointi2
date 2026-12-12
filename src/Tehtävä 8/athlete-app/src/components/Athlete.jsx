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
function AddAccoladeClick(athlete_id) {}
function AccoladeLoop(accolade, i, accolades) {

{
if(i+1 !== accolades.length){
return(
          <Accolade
            accolade_id={accolade.accolade_id}
            athlete_id={accolade.athlete_id}
            rank={accolade.rank}
            description={accolade.description}
            date={accolade.date}
          ></Accolade>)}
else{
return (<Accolade></Accolade>)}
}
export default function Athlete({
  athlete_id,
  firstname,
  surname,
  callname,
  birthday,
  linktophoto,
  sport,
  accolades,
  setAthletes,
}) {
  var name = "athlete" + athlete_id;
  console.log(name);
  return (
    <div id={name}>
      <Collapsible defaultOpen={false}>
        <CollapsibleTrigger>
          {firstname} {surname}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Etunimi</FieldLabel>
            <Input
              id={"name_ath_" + athlete_id}
              disabled={true}
              defaultValue={firstname}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Sukunimi</FieldLabel>
            <Input
              id={"name_ath_" + athlete_id}
              disabled={true}
              defaultValue={surname}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Kutsumanimi</FieldLabel>
            <Input
              id={"name_ath_" + athlete_id}
              disabled={true}
              defaultValue={callname}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Syntymäpäivä</FieldLabel>
            <Input
              id={"name_ath_" + athlete_id}
              disabled={true}
              defaultValue={birthday}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Linkki Kuvaan</FieldLabel>
            <Input
              id={"name_ath_" + athlete_id}
              disabled={true}
              defaultValue={linktophoto}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Laji</FieldLabel>
            <Input
              id={"name_ath_" + athlete_id}
              disabled={true}
              defaultValue={sport}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>Saavutukset:</CollapsibleContent>
        {accolades.map((accolade, i, accolades) =>
          AccoladeLoop(accolade, i, accolades),
        )}

        <CollapsibleContent>
          <ButtonGroup>
            <Button
              id={"buttonEdit" + athlete_id}
              className="athlete-button"
              onClick={() => EditClick(athlete_id)}
            >
              Muokkaa
            </Button>
            <Button
              id={"buttonSave" + athlete_id}
              className="athlete-button"
              onClick={() => SaveClick(athlete_id)}
            >
              Tallenna
            </Button>

            <Button
              id={"buttonAdd" + athlete_id}
              className="athlete-button"
              onClick={() => AddAccoladeClick(athlete_id)}
            >
              Lisää Saavutus
            </Button>
            <Button
              id={"buttonDelete" + athlete_id}
              className="athlete-button"
              onClick={() => DeleteClick(athlete_id)}
            >
              Poista
            </Button>
          </ButtonGroup>
        </CollapsibleContent>
      </Collapsible>

      {/* <Accordion defaultValue={["wep"]}>
        <AccordionItem value="wep"></AccordionItem>
        <AccordionTrigger>
          {firstname} {surname}
        </AccordionTrigger>
        <AccordionContent>Etunimi:{firstname}</AccordionContent>
        <AccordionContent></AccordionContent>
      </Accordion>
      <DataBlock
        key={name + "Etunimi"}
        title="Etunimi"
        value={firstname}
      ></DataBlock>
      <DataBlock
        key={name + "Sukunimi"}
        title="Sukunimi"
        value={surname}
      ></DataBlock>
      <DataBlock
        key={name + "Kutsumanimi"}
        title="Kutsumanimi"
        value={callname}
      ></DataBlock>
      <DataBlock
        key={name + "Syntymapaiva"}
        title="Syntymäpäivä"
        value={birthday}
      ></DataBlock>
      <DataBlock
        key={name}
        title="Kuvan linkki"
        value={linktophoto}
      ></DataBlock>
      <DataBlock key={name + "Laji"} title="Laji" value={sport}></DataBlock>
      <hr></hr>
      <div className="athlete">
        <h3 style={{ display: "inline-block" }}>Saavutukset: </h3>
        {accolades.map((accolade) => (
          <Accolade
            key={accolade.accolade_id}
            rank={accolade.rank}
            description={accolade.description}
            date={accolade.date}
          ></Accolade>
        ))}
      </div>

      <button className="athlete-button" onClick={() => EditClick()}>
        Muokkaa
      </button>
      <button>Tallenna</button>
      <button>Poista</button> */}
    </div>
  );
}
