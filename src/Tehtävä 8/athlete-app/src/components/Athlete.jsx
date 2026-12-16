import DataBlock from "./DataBlock";
import Accolade from "./Accolade";
import "@bruceblay/materia-ui/styles.css";
import { useState } from "react";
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

function AccoladeLoop(accolade, i, lenght) {
  console.log("acccoladeLoop");
  console.log("accolade", accolade);
  console.log("i", i);

  if (i + 1 !== lenght) {
    return (
      <Accolade
        key={crypto.randomUUID()}
        accolade={accolade}
        display="inline"
      ></Accolade>
    );
  } else {
    var empty = {
      accolade_id: accolade.accolade_id + 1,
      athlete_id: accolade.athlete_id,
    };
    return (
      <>
        <Accolade
          key={crypto.randomUUID()}
          accolade={accolade}
          display="inline"
        ></Accolade>
        <Accolade
          key={crypto.randomUUID()}
          accolade={empty}
          display="none"
        ></Accolade>
      </>
    );
  }
}
export default function Athlete({ athlete, setAthletes }) {
  const [accolades, setAccolades] = useState(athlete.accolades);
  // const [desc, setDesc] = useState("");
  // const [rank, setRank] = useState("");
  // const [date, setDate] = useState("");

  const { athlete_id } = athlete;
  const [firstname, setFirstname] = useState(athlete.firstname);
  const [surname, setSurname] = useState(athlete.surname);
  const [callname, setCallname] = useState(athlete.callname);
  const [weight, setWeight] = useState(athlete.weight);
  const local = new Date(athlete.birthday).toLocaleDateString();
  const [birthday, setBirthday] = useState(local);
  const [linktophoto, setLink] = useState(athlete.linktophoto);
  const [sport, setSport] = useState(athlete.sport);
  const setters = [
    setAccolades,
    // setDesc,
    // setRank,
    // setDate,
    setFirstname,
    setSurname,
    setCallname,
    setWeight,
    setBirthday,
    setLink,
    setSport,
  ];
  return (
    <>
      <CollapsibleContent>
        <Field>
          <img
            src={linktophoto}
            // onChange={(e) => {
            //   setLink(e.target.src);
            // }}
            style={{ width: "100px" }}
          ></img>
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Etunimi</FieldLabel>
          <Input
            id={"firstname_ath_" + athlete_id}
            disabled={true}
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
          />
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Sukunimi</FieldLabel>
          <Input
            id={"surname_ath_" + athlete_id}
            disabled={true}
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
          />
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Kutsumanimi</FieldLabel>
          <Input
            id={"callname_ath_" + athlete_id}
            disabled={true}
            value={callname}
            onChange={(e) => setCallname(e.target.value)}
          />
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Paino</FieldLabel>
          <Input
            id={"weight_ath_" + athlete_id}
            disabled={true}
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Syntymäpäivä</FieldLabel>
          <Input
            id={"birthday_ath_" + athlete_id}
            disabled={true}
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
          />
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Linkki Kuvaan</FieldLabel>
          <Input
            id={"linktophoto_ath_" + athlete_id}
            disabled={true}
            value={linktophoto}
            onChange={(e) => setLink(e.target.value)}
          />
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="name">Laji</FieldLabel>
          <Input
            id={"sport_ath_" + athlete_id}
            disabled={true}
            value={sport}
            onChange={(e) => setSport(e.target.value)}
          />
        </Field>
      </CollapsibleContent>
      <CollapsibleContent>Saavutukset:</CollapsibleContent>
      {accolades.map((accolade, i, accolades) =>
        AccoladeLoop(accolade, i, accolades.length),
      )}
      <Accolade
        key={crypto.randomUUID()}
        accolade={{ accolade_id: 0, athlete_id: athlete_id }}
        display="none"
      ></Accolade>
    </>
  );
}
