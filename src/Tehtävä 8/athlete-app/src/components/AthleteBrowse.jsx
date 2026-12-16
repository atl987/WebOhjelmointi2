import CONSTANTS from "../constants.js";
import { CheckInput } from "./InputChecker";
import { useState } from "react";
import "@bruceblay/materia-ui/styles.css";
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
import {
  Toast,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  toast,
} from "@ui-sdk/react/toast";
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
async function DeleteClick(athlete_id, athletes, setAthletes) {
  console.log("Poista was clicked, athlete_id:", athlete_id);
  //TODO: http DELETE athlete
  const url = CONSTANTS.URL + CONSTANTS.SERVER_PORT + "/athletes/" + athlete_id;
  const res = await fetch(url, {
    method: "DELETE",

    headers: { "Content-Type": "application/json" },
  });
  var succesfulDelete = true;
  console.log(res.status);
  if (res.status === 200) {
    for (var athlete of athletes) {
      console.log(athlete);
      if (athlete.athlete_id === athlete_id) {
        var index = athletes.indexOf(athlete);
        athletes.splice(index, 1);
      }
    }
    console.log("athletes after", athletes);
    setAthletes([...athletes]);
  } else {
    toast("Tapahtui virhe", { description: res.message });
  }
}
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
function createAthlete(athlete_id) {
  //   const inputElements = document.getElementsByClassName("mako-input");
  //   const athleteElements = [];
  //   for (var input of inputElements) {
  //     if (input.id.endsWith(athlete_id)) {
  //       //skip hidden accolade elements
  //       if (
  //         input.id.endsWith("0" + athlete_id) &&
  //         input.style.display === "hidden"
  //       ) {
  //         continue;
  //       } else {
  //         athleteElements.push(input);
  //       }    }
  //   }
  //   console.log(athleteElements);
  // var athlete ={}
  var firstname = document.getElementById("firstname_ath_" + athlete_id).value;
  var surname = document.getElementById("surname_ath_" + athlete_id).value;
  var callname = document.getElementById("callname_ath_" + athlete_id).value;
  var weight = document.getElementById("weight_ath_" + athlete_id).value;
  var birthday = document.getElementById("birthday_ath_" + athlete_id).value;
  var linktophoto = document.getElementById(
    "linktophoto_ath_" + athlete_id,
  ).value;
  var sport = document.getElementById("sport_ath_" + athlete_id).value;
  var accolades = [];
  var inputElements = document.getElementsByClassName("accolade" + athlete_id);

  var accoladeElements = [];
  console.log(inputElements);
  for (var element of inputElements) {
    //ignore hidden
    if (element.style.display !== "none") {
      accoladeElements.push(element);
    }
  }
  var inputElements = [];

  for (var element of accoladeElements) {
    for (var collapsible of element.children) {
      for (var field of collapsible.children) {
        for (var input of field.children) {
          if (input.attributes[0].nodeValue === "mako-input") {
            inputElements.push(input);
          }
        }
      }
    }
  }

  for (var i = 0; i < inputElements.length; ) {
    const description = inputElements[i].value;
    const rank = inputElements[i + 1].value;
    const date = inputElements[i + 2].value;

    var accolade = {
      description: description,
      rank: rank,
      date: date,
      athlete_id: athlete_id,
    };
    accolades.push(accolade);

    i += 3;
  }
  var athlete = {
    athlete_id: athlete_id,
    firstname: firstname,
    surname: surname,
    callname: callname,
    weight: weight,
    birthday: birthday,
    linktophoto: linktophoto,
    sport: sport,
    accolades: accolades,
  };
  return athlete;
}
async function SaveClick(athlete, athletes, setAthletes, setAccolades) {
  console.log("Tallenna was clicked");
  document.getElementById("buttonSave" + athlete.athlete_id).disabled = true;

  const newAthlete = createAthlete(athlete.athlete_id);
  console.log(athlete);
  const error = CheckInput(newAthlete);
  if (error.length === 0) {
    const url = CONSTANTS.URL + CONSTANTS.SERVER_PORT + "/athletes/update";
    let response = await fetch(url, {
      method: "PUT",
      body: JSON.stringify(newAthlete),
      headers: { "Content-Type": "application/json" },
    });

    if (response.ok) {
      //await getAllAthletes(setAthletes);
      setAccolades(newAthlete.accolades);
      toast("Urheilijan tietojen tallennus onnistui", { description: "" });
      var valueInputElemtns = document.getElementsByClassName("mako-input");
      for (var i = 0; i < valueInputElemtns.length; i++) {
        var isThisAthletesInputElement = valueInputElemtns[i].id.endsWith(
          athlete.athlete_id,
        );
        if (isThisAthletesInputElement) {
          valueInputElemtns[i].disabled = true;
        }
      }
    }
  } else {
    toast(error[0], error[1]);
  }
}

function AddAccoladeClick(athlete_id) {
  var className = "accolade" + athlete_id;

  var elemtns = document.getElementsByClassName(className);
  var hiddenElement = elemtns[elemtns.length - 1];
  hiddenElement.style.display = "inline";
  var valueInputElemtns = document.getElementsByClassName("mako-input");
  for (var child of valueInputElemtns) {
    if (child.id.endsWith("0" + athlete_id)) {
      console.log(child.id);
      child.disabled = false;
    }
  }
}

export default function AthleteBrowse({ athletes, athlete, setAthletes }) {
  console.log(athlete.accolades);
  const [accolades, setAccolades] = useState(athlete.accolades);
  console.log(accolades);
  var name = "athlete" + athlete.athlete_id;
  return (
    <div id={"collapsible" + athlete.athlete_id}>
      <Collapsible>
        <ToastRegion side="top" align="center">
          {() => (
            <Toast>
              <ToastTitle />
              <ToastDescription />
            </Toast>
          )}
        </ToastRegion>
        <div id={name}>
          <CollapsibleTrigger>
            {athlete.firstname} {athlete.surname}
          </CollapsibleTrigger>
          <Athlete
            athlete={athlete}
            setAthletes={setAthletes}
            accolades={accolades}
            setAccolades={setAccolades}
          ></Athlete>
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
                onClick={() =>
                  SaveClick(athlete, athletes, setAthletes, setAccolades)
                }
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

              <AlertDialog>
                <AlertDialogTrigger id={"buttonDelete" + athlete.athlete_id}>
                  Poista
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogTitle>Poista Urheilija</AlertDialogTitle>
                  <AlertDialogDescription>
                    Haluatko poistaa urheilijan {athlete.firstname}{" "}
                    {athlete.surname}?
                  </AlertDialogDescription>
                  <AlertDialogAction
                    onClick={() =>
                      DeleteClick(athlete.athlete_id, athletes, setAthletes)
                    }
                  >
                    Kyllä
                  </AlertDialogAction>
                  <AlertDialogCancel>Ei</AlertDialogCancel>
                </AlertDialogContent>
              </AlertDialog>
            </ButtonGroup>
          </CollapsibleContent>
        </div>
      </Collapsible>
    </div>
  );
}
