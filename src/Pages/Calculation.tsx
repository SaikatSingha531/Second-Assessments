import React, { useState, type ChangeEvent, } from "react";

const Calculation = () => {
  const [makeTable, setMakeTable] = useState({
    row: "",
    column: "",
  });

  const [showTable, setShowTable] = useState(false);
  const [showMbtn, setShowMbtn] = useState(false)

  const handleChange = (e:ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setMakeTable((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("form submited", makeTable);

    if (makeTable.row.trim() === "") {
      alert("Give A Row Value");
      return;
    } else if (makeTable.column.trim() === "") {
      alert("Give A Column Value");
      return;
    }

    setShowTable(true);
    setShowMbtn(false)
  };

  const showMatrix = ()=>{
    setShowMbtn(true)
  }

  const row = Number(makeTable.row);
  const column = Number(makeTable.column);

  return (
    <>
      <form  onSubmit={handleSubmit}>
        <div className="flex justify-center flex-col items-center gap-4">
          <p className="font-bold text-4xl font-mono my-1">Matrix Calculator</p>
          <input
            placeholder="Enter Row"
            name="row"
            value={makeTable.row}
            onChange={handleChange}
            type="number"
            className="border text-center p-1 shadow-lg rounded-md"
          />

          <input
            placeholder="Enetr Column"
            name="column"
            value={makeTable.column}
            onChange={handleChange}
            type="number"
            className="border text-center p-1 shadow-lg rounded-md"
          />
          <button
            className="border hover:bg-green-500 hover:scale-90 duration-500 bg-green-400 p-3 font-bold rounded-full  shadow-md"
            type="submit"
          >
            Genarate
          </button>
        </div>
      </form>

      {showTable && (

        <div className="mt-10 flex gap-10 justify-center ">
          <div className="border shadow-md">
            <table>
              <tbody>
                {Array.from({length:row}).map((_,i)=>(
                  <tr key={i}>
                    {Array.from({length:column}).map((_,j)=>(
                      <td
                      className="border p-3 text-center font-medium"
                       key={j}>
                        {i+j}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>


          <div className="border shadow-md">
            <table>
              <tbody>
                {Array.from({length:row}).map((_,i)=>(
                  <tr key={i}>
                    {Array.from({length:column}).map((_,j)=>(
                      <td
                      className="border p-3 text-center font-medium"
                       key={j}>
                        {i*j}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

        {showTable && (
        <div className="flex justify-center mt-6">
          <button
            onClick={showMatrix}
            className="border hover:bg-orange-600 hover:scale-90 duration-500 font-bold text-black bg-orange-500 text-white p-3 rounded-full shadow-md"
          >
            Add Matrix
          </button>
        </div>
      )}


      {showMbtn && (
        <div className="flex justify-center my-8">
          <table className="border shadow-md">
            <tbody>
              {Array.from({length:row}).map((_,i)=>(
                <tr key={i}>
                  {Array.from({length:column}).map((_,j)=>(
                    <td
                    className="border p-3 text-center font-bold text-red-500"
                     key={j}>
                      {(i+j)+(i*j)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </>
  );
};

export default Calculation;



