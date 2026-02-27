import React from "react";

function IsNotAuthentificated() {
  return (
    <>
      <div className="container">
        <h1 className="mt-5 text-center text-danger">
          You are not authentificated
        </h1>
        <h2 className="text-danger text-center">
          Sorry protected zone........
        </h2>
      </div>
    </>
  );
}

export default IsNotAuthentificated;
