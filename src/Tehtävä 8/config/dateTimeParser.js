function dateTimeParser(datetime) {
  console.log("datetime:", datetime);
  let d = new Date(datetime);
  console.log("d:", d.toLocaleDateString());

  let yyyy = d.getFullYear();
  console.log("yyyy", yyyy);
  let mm = d.getMonth() + 1;
  console.log("mm", mm);

  let dd = d.getDate();
  console.log("dd", dd);

  const parsedDatetime = `${yyyy}-${mm}-${dd}`;
  console.log("parsedDateTime", parsedDatetime);

  return parsedDatetime;
}
module.exports = dateTimeParser;
