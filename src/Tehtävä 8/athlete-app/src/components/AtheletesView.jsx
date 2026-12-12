import "../App.css";
import Athlete from "./Athlete";
import { createElement } from "react";
import {
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Separator,
  ButtonGroup,
  Button,
  Toaster,
  createToaster,
} from "@bruceblay/materia-ui";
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
      setAthletes(data);
      // setStatus("ready");
    });
}
export default function AthleteView({ athletes, setAthletes }) {
  return (
    <>
      <Toaster></Toaster>
      <Card>
        <CardHeader>
          <CardTitle>Urheilijat</CardTitle>
        </CardHeader>
        <ButtonGroup>
          <Button onClick={() => getAllAthletes(setAthletes)}>Hae</Button>
        </ButtonGroup>
      </Card>
      <ul>
        {athletes.map((athlete) => (
          <Athlete
            key={athlete.athlete_id}
            athlete_id={athlete.athlete_id}
            firstname={athlete.firstname}
            surname={athlete.surname}
            callname={athlete.callname}
            birthday={athlete.birthday}
            linktophoto={athlete.linktophoto}
            sport={athlete.sport}
            accolades={athlete.accolades}
            setAthletes={setAthletes}
          ></Athlete>
        ))}
      </ul>
    </>
  );
}
