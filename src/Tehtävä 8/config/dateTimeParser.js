function dateTimeParser(datetime) {
  console.log("datetime:", datetime);
  var d;
  if (datetime.includes("/")) {
    var split = datetime.split("/");
    d = new Date(split[2], split[1], split[0]);
  }
  if (datetime.includes(".")) {
    var split = datetime.split(".");
    d = new Date(split[2], split[1], split[0]);
    console.log("d:", d.toLocaleDateString());
  }
  if (datetime.includes("-")) {
    var split = datetime.split("-");
    d = new Date(split[0], split[1], split[2]);
  }
  let yyyy = d.getFullYear();
  console.log("yyyy", yyyy);
  let mm = d.getMonth();
  console.log("mm", mm);

  let dd = d.getDate();
  console.log("dd", dd);

  const parsedDatetime = `${yyyy}-${mm}-${dd}`;
  console.log("parsedDateTime", parsedDatetime);

  return parsedDatetime;
}
module.exports = dateTimeParser;
