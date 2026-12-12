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
export default function MenuView({ athletes, setAthletes }) {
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
    </Tabs>
  );
}
