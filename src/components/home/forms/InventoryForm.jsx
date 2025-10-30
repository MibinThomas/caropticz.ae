//src/components/home/forms/InventoryForm.jsx
"use client";
import React from "react";
import { Range } from "react-range";
function InventoryForm() {
  const [values, setValues] = React.useState([50]);
  return (
    <section className="py-4">
      <div className="container  lg:h-60 h-auto border  border-gray-200 shadow-xl flex items-center justify-center ">
        <div className="w-full grid lg:grid-cols-12 grid-cols-1">
          <div className="col-span-1 lg:col-span-7 flex items-center justify-center flex-col gap-6 w-full">
            <div className="row w-full flex gap-2">
              <div className="w-1/3  ">
                <label htmlFor="">Select Year</label>
                <select
                  className="select-input flex flex-col border border-gray-300 rounded-md h-10 p-2 w-full "
                  name=""
                  id=""
                >
                  <option selected>--Select--</option>
                  <option value="">1</option>
                  <option value="">2</option>
                </select>
              </div>
              <div className="w-1/3  ">
                <label htmlFor="">Select Year</label>
                <select
                  className="select-input flex flex-col border border-gray-300 rounded-md h-10 p-2 w-full "
                  name=""
                  id=""
                >
                  <option selected>--Select--</option>
                  <option value="">1</option>
                  <option value="">2</option>
                </select>
              </div>
              <div className="w-1/3  ">
                <label htmlFor="">Select Year</label>
                <select
                  className="select-input flex flex-col border border-gray-300 rounded-md h-10 p-2 w-full "
                  name=""
                  id=""
                >
                  <option selected>--Select--</option>
                  <option value="">1</option>
                  <option value="">2</option>
                </select>
              </div>
            </div>
            <div className="row w-full flex gap-2">
              <div className="w-1/3  ">
                <label htmlFor="">Select Year</label>
                <select
                  className="select-input flex flex-col border border-gray-300 rounded-md h-10 p-2 w-full "
                  name=""
                  id=""
                >
                  <option selected>--Select--</option>
                  <option value="">1</option>
                  <option value="">2</option>
                </select>
              </div>
              <div className="w-1/3  ">
                <label htmlFor="">Select Year</label>
                <select
                  className="select-input flex flex-col border border-gray-300 rounded-md h-10 p-2 w-full "
                  name=""
                  id=""
                >
                  <option selected>--Select--</option>
                  <option value="">1</option>
                  <option value="">2</option>
                </select>
              </div>
              <div className="w-1/3  ">
                <label htmlFor="">Select Year</label>
                <select
                  className="select-input flex flex-col border border-gray-300 rounded-md h-10 p-2 w-full "
                  name=""
                  id=""
                >
                  <option selected>--Select--</option>
                  <option value="">1</option>
                  <option value="">2</option>
                </select>
              </div>
            </div>
          </div>
          <div className="col-span-1 lg:col-span-5 px-6 flex items-center justify-center w-full">
            <div className="w-full flex flex-col gap-5 ">
              <div
                style={{ fontFamily: "orbitron" }}
                className="select-range w-full"
              >
                <p className="text-center text-[#ff330f] pb-4 font-bold">
                  Price :{" "}
                  <span className="text-[14px] text-black ms-5   ">
                    $2162871 - $2162871
                  </span>
                </p>
                <Range
                  className="w-full"
                  label="Select your value"
                  step={0.1}
                  min={0}
                  max={100}
                  values={values}
                  onChange={(values) => setValues(values)}
                  renderTrack={({ props, children }) => (
                    <div
                      {...props}
                      style={{
                        ...props.style,
                        height: "4px",
                        width: "100%", // Makes it full width
                        backgroundColor: "#ccc",
                        borderRadius: "5px",
                      }}
                      className="w-full"
                    >
                      {children}
                    </div>
                  )}
                  renderThumb={({ props }) => (
                    <div
                      {...props}
                      style={{
                        ...props.style,
                        height: "15px", // Adjust size as needed
                        width: "15px",
                        backgroundColor: "#ff330f", // Matches button color
                        borderRadius: "50%", // Makes it circular
                        boxShadow: "0px 0px 8px rgba(0, 0, 0, 0.2)",
                      }}
                    />
                  )}
                />
              </div>
              <div className="search-btn text-center">
                <button
                  style={{ fontFamily: "orbitron" }}
                  className="call-btn  bg-[#ff330f] text-white px-6 py-3"
                >
                  Search Inventory
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InventoryForm;
