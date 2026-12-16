//if inputs are ok returns an empty array
//if inputs are not ok returns array with message and description for Toast to show

export function CheckInput(athlete) {
  //check empty
  if (
    athlete.firstname.length === 0 ||
    athlete.surname.length === 0 ||
    athlete.callname.length === 0 ||
    athlete.weight.length === 0 ||
    athlete.birthday.length === 0 ||
    athlete.linktophoto.length === 0 ||
    athlete.sport.length === 0
  ) {
    return [
      "Tarkista urheilijan syötteet",
      {
        description: "jokin syötteistä oli tyhjä",
      },
    ];
  }
  for (const accolade of athlete.accolades) {
    if (
      accolade.description.length === 0 ||
      accolade.rank.length === 0 ||
      accolade.date.length === 0
    ) {
      return [
        "Tarkista saavutusten syötteet",
        {
          description: "jokin syötteistä oli tyhjä",
        },
      ];
    }
    //check invalid date
    var checkDate = CheckDate("päivämäärä", accolade.date);
    if (checkDate.length !== 0) {
      return checkDate;
    }
  }
  //check invalid birthday
  var checkBirthday = CheckDate("syntymäpäivä", athlete.birthday);
  if (checkBirthday.length !== 0) {
    return checkBirthday;
  }
  //check too long input
  var mes = "Tarkista urheilijan syötteet";
  var desc = "";
  if (athlete.firstname.length === 100) {
    desc = `etunimi oli yli 100 merkkiä pitkä`;
  }
  if (athlete.surname.length === 100) {
    desc = `sukunimi oli yli 100 merkkiä pitkä`;
  }
  if (athlete.callname.length === 100) {
    desc = `kutsumanimi oli yli 100 merkkiä pitkä`;
  }
  if (athlete.linktophoto.length === 500) {
    desc = `kuvan linkki oli yli 500 merkkiä pitkä`;
  }
  if (athlete.sport.length === 100) {
    desc = `laji oli yli 100 merkkiä pitkä`;
  }
  var weightAsFloat = parseFloat(athlete.weight);
  if (isNaN(weightAsFloat)) {
    desc = "Paino ei ollut validi luku";
  }
  if (weightAsFloat <= 0) {
    desc = "Paino ei voi olla pienempi tai yhtäsuuri kuin 0";
  }
  if (weightAsFloat > 100000) {
    desc = "Paino ei voi olla suurempi kuin 100 000";
  }
  if (desc.length !== 0)
    return [
      mes,
      {
        description: desc,
      },
    ];

  return [];
}
function CheckDate(name, date) {
  var dateOb;
  if (date.includes("/")) {
    var split = date.split("/");
    dateOb = new Date(split[2], split[1], split[0]);
  }
  if (date.includes(".")) {
    var split = date.split(".");
    dateOb = new Date(split[2], split[1], split[0]);
  }

  console.log("date, dateOb, isNaN(dateOb)", date, dateOb, isNaN(dateOb));
  if (isNaN(dateOb)) {
    return [
      `Tarkista ${name}`,
      {
        description: `${date} ei ole validi päivämäärä`,
      },
    ];
  }

  return [];
}
export const module = { CheckInput };
