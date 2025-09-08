import React from "react";

function dynamicId({ params }) {
  return (
    <div>
      <p>admin id: {params.id}</p>
    </div>
  );
}

export default dynamicId;
