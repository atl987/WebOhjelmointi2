export default function DataBlock({ id, title, value }) {
  var name = "input" + title + id;
  return (
    <>
      <div className="athlete">
        <h3 style={{ display: "inline-block", marginRight: "10px" }}>
          {title}:
        </h3>
        <input
          id={name}
          className="value-input"
          disabled={true}
          defaultValue={value}
        ></input>
        <hr></hr>
      </div>
    </>
  );
}
