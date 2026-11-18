function dateTimeParser(datetime) {
  let d = new Date(datetime);
  let yyyy = d.getFullYear();
  let mm = d.getMonth() + 1;
  let dd = d.getDate();
  let hours = d.getHours();
  let minutes = d.getMinutes();
  let seconds = d.getSeconds();
  const parsedDatetime = `${yyyy}-${mm}-${dd} ${hours}:${minutes}:${seconds}`;
  return parsedDatetime;
}
module.exports = dateTimeParser;
