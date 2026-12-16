import AddAccolade from "./AddAccolade";
import { useEffect, useState } from "react";
import "@bruceblay/materia-ui/styles.css";
import { CheckInput } from "./InputChecker";
import CONSTANTS from "../constants.js";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  Button,
  ButtonGroup,
  Field,
  FieldLabel,
  Input,
  Separator,
  Toaster,
  createToaster,
} from "@bruceblay/materia-ui";
import {
  Toast,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  toast,
} from "@ui-sdk/react/toast";
const emptyAthlete = {
  firstname: "",
  surname: "",
  callname: "",
  birthday: "",
  linktophoto: "",
  sport: "",
  accolades: [],
};
async function getAllAthletes(setAthletes) {
  console.log("getAllAthletes start");
  const fullUrl = "http://localhost:3000/athletes";
  fetch(fullUrl, {
    method: "GET",
  })
    .then((res) => {
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      return res.json();
    })
    .then((data) => {
      console.log("data", data);
      setAthletes(data);
      // setStatus("ready");
    });
}
function createAthlete() {
  var firstname = document.getElementById("firstname_ath_").value;
  var surname = document.getElementById("surname_ath_").value;
  var callname = document.getElementById("callname_ath_").value;
  var weight = document.getElementById("weight_ath_").value;
  var birthday = document.getElementById("birthday_ath_").value;
  var linktophoto = document.getElementById("linktophoto_ath_").value;
  var sport = document.getElementById("sport_ath_").value;
  var accolades = [];
  var inputElements = document.getElementsByClassName("mako-input");
  var accoladeElements = [];
  for (var element of inputElements) {
    if (element.id.startsWith("acco")) {
      accoladeElements.push(element);
    }
  }
  //console.log("accoladeElements", accoladeElements);
  for (var i = 0; i < accoladeElements.length; ) {
    const description = accoladeElements[i].value;
    const rank = accoladeElements[i + 1].value;
    const date = accoladeElements[i + 2].value;

    var accolade = {
      description: description,
      rank: rank,
      date: date,
    };
    accolades.push(accolade);

    i += 3;
  }
  var athlete = {
    firstname: firstname,
    surname: surname,
    callname: callname,
    weight: weight,
    birthday: birthday,
    linktophoto: linktophoto,
    sport: sport,
    accolades: accolades,
  };
  console.log("createAThlete returns:", athlete);
  return athlete;
}
function ClickResetFields(setters) {
  ResetFields(setters);
  toast("Kaikki rivit tyhjennetty", { description: "" });
}
function ResetFields(setters) {
  const setNewAthlete = setters[0];
  const setAccolades = setters[1];
  const setDesc = setters[2];
  const setRank = setters[3];
  const setDate = setters[4];
  const setFirstname = setters[5];
  const setSurname = setters[6];
  const setCallname = setters[7];
  const setWeight = setters[8];
  const setBirthday = setters[9];
  const setLink = setters[10];
  const setSport = setters[11];
  setAccolades([]);
  setNewAthlete(emptyAthlete);
  setDesc("");
  setRank("");
  setDate("");
  setFirstname("");
  setSurname("");
  setCallname("");
  setWeight("");
  setBirthday("");
  setLink("");
  setSport("");
}
async function ClickAddAthlete(setters, athletes, setAthletes) {
  console.log("ClickAddAthlete start");
  const athlete = createAthlete();

  const error = CheckInput(athlete);
  if (error.length === 0) {
    const url = CONSTANTS.URL + CONSTANTS.SERVER_PORT + "/athletes/";
    const res = await fetch(url, {
      method: "POST",
      body: JSON.stringify(athlete),
      headers: { "Content-Type": "application/json" },
    });
    console.log(res);
    if (res.ok) {
      //   ResetFields(setters);
      getAllAthletes(setAthletes);
      const timeNow = new Date().toLocaleString();
      toast("Urheilja lisätty", {
        description: timeNow,
      });
    }
  } else {
    toast(error[0], error[1]);
  }
}
function ClickAddAccolade(setters) {
  const setNewAthlete = setters[0];
  const setAccolades = setters[1];
  const setDesc = setters[2];
  const setRank = setters[3];
  const setDate = setters[4];

  const athlete = createAthlete();
  setAccolades(athlete.accolades);
  setNewAthlete(athlete);
  setDesc("");
  setRank("");
  setDate("");
}

export default function AthleteAdd({
  newAthlete,
  setNewAthlete,
  athletes,
  setAthletes,
}) {
  const [accolades, setAccolades] = useState(newAthlete.accolades);

  const [desc, setDesc] = useState("");
  const [rank, setRank] = useState("");
  const [date, setDate] = useState("");

  const [firstname, setFirstname] = useState("");
  const [surname, setSurname] = useState("");
  const [callname, setCallname] = useState("");
  const [weight, setWeight] = useState("");
  const [birthday, setBirthday] = useState("");
  const [linktophoto, setLink] = useState("");
  const [sport, setSport] = useState("");
  const setters = [
    setNewAthlete,
    setAccolades,
    setDesc,
    setRank,
    setDate,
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
      <Collapsible defaultOpen={true}>
        <CollapsibleContent>
          <ButtonGroup>
            <Button
              onClick={() => ClickAddAthlete(setters, athletes, setAthletes)}
            >
              Lisää urheilija
            </Button>
            <AlertDialog>
              <AlertDialogTrigger> Tyhjennä </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>Tyhjennä tiedot</AlertDialogTitle>
                <AlertDialogDescription>
                  Haluatko tyhjentää kaikki tiedot?
                </AlertDialogDescription>
                <AlertDialogAction onClick={() => ClickResetFields(setters)}>
                  Kyllä
                </AlertDialogAction>
                <AlertDialogCancel>Ei</AlertDialogCancel>
              </AlertDialogContent>
            </AlertDialog>
          </ButtonGroup>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Etunimi</FieldLabel>
            <Input
              id={"firstname_ath_"}
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Sukunimi</FieldLabel>
            <Input
              id={"surname_ath_"}
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Kutsumanimi</FieldLabel>
            <Input
              id={"callname_ath_"}
              value={callname}
              onChange={(e) => setCallname(e.target.value)}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Paino</FieldLabel>
            <Input
              id={"weight_ath_"}
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Syntymäpäivä</FieldLabel>
            <Input
              id={"birthday_ath_"}
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Linkki Kuvaan</FieldLabel>
            <Input
              id={"linktophoto_ath_"}
              value={linktophoto}
              onChange={(e) => setLink(e.target.value)}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>
          <Field>
            <FieldLabel htmlFor="name">Laji</FieldLabel>
            <Input
              id={"sport_ath_"}
              value={sport}
              onChange={(e) => setSport(e.target.value)}
            />
          </Field>
        </CollapsibleContent>
        <CollapsibleContent>Saavutukset:</CollapsibleContent>
        {accolades.map((accolade, i) => (
          <AddAccolade accolade={accolade} i={i}></AddAccolade>
        ))}
        <div className={"accolade"} id={"accolade" + 0}>
          <CollapsibleContent>
            <Field>
              <FieldLabel htmlFor="name">Kuvaus</FieldLabel>
              <Input
                id={"acco_description_" + 0}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </Field>
          </CollapsibleContent>

          <CollapsibleContent>
            <Field>
              <FieldLabel htmlFor="name">Sija</FieldLabel>
              <Input
                id={"acco_rank_" + 0}
                value={rank}
                onChange={(e) => setRank(e.target.value)}
              />
            </Field>
          </CollapsibleContent>

          <CollapsibleContent>
            <Field>
              <FieldLabel htmlFor="name">Päivämäärä</FieldLabel>
              <Input
                id={"acco_date_" + 0}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </Field>
          </CollapsibleContent>
        </div>
        <CollapsibleContent>
          <ButtonGroup>
            <Button onClick={() => ClickAddAccolade(setters, newAthlete)}>
              Uusi saavutus
            </Button>
          </ButtonGroup>
        </CollapsibleContent>
        <CollapsibleContent>
          <Separator />
        </CollapsibleContent>

        <CollapsibleContent>
          <ButtonGroup>
            <Button
              onClick={() => ClickAddAthlete(setters, athletes, setAthletes)}
            >
              Lisää urheilija
            </Button>
            <AlertDialog>
              <AlertDialogTrigger> Tyhjennä </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>Tyhjennä tiedot</AlertDialogTitle>
                <AlertDialogDescription>
                  Haluatko tyhjentää kaikki tiedot?
                </AlertDialogDescription>
                <AlertDialogAction onClick={() => ClickResetFields(setters)}>
                  Kyllä
                </AlertDialogAction>
                <AlertDialogCancel>Ei</AlertDialogCancel>
              </AlertDialogContent>
            </AlertDialog>

            <ToastRegion side="top" align="center">
              {() => (
                <Toast>
                  <ToastTitle />
                  <ToastDescription />
                </Toast>
              )}
            </ToastRegion>
          </ButtonGroup>
        </CollapsibleContent>
      </Collapsible>
    </>
  );
}
