import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  Tabs,
  TabsList,
  Tab,
  TabsPanel,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
} from "@bruceblay/materia-ui";
import AthleteView from "./AtheletesView";
import AthleteAdd from "./AthleteAdd";
import AthleteBrowse from "./AthleteBrowse";
import { useState } from "react";

export default function MenuView({ athletes, setAthletes }) {
  console.log(athletes);
  var _new = {
    athlete_id: "",
    firstname: "",
    surname: "",
    callname: "",
    birthday: "",
    linktophoto: "",
    sport: "",
    accolades: [],
  };
  const [newAthlete, setNewAthlete] = useState(_new);
  return (
    <Tabs defaultValue="all">
      <TabsList aria-label="Item tabs">
        <Tab value="all">Kakki Urheilijat</Tab>
        <Tab value="add">Lisää Urheilija</Tab>
      </TabsList>
      <TabsPanel value="all">
        <AthleteView
          athletes={athletes}
          setAthletes={setAthletes}
        ></AthleteView>
      </TabsPanel>
      <TabsPanel value="add">
        <AthleteAdd
          newAthlete={newAthlete}
          setNewAthlete={setNewAthlete}
          athletes={athletes}
          setAthletes={setAthletes}
        ></AthleteAdd>
      </TabsPanel>
    </Tabs>
  );
}
