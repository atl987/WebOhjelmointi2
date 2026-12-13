import "../App.css";
import AthleteBrowse from "./AthleteBrowse";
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
  console.log(athletes);
  return (
    <>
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
          <AthleteBrowse
            athlete={athlete}
            setAthletes={setAthletes}
          ></AthleteBrowse>
        ))}
      </ul>
    </>
  );
}
