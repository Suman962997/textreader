import React from "react";
export function WordSetteld({ words, name }) {
    const seted = words?.map((word, index) => (
      <React.Fragment key={index}>
        {word}<b>{name}</b>
      </React.Fragment>
    ));
  
    return <p>{seted}</p>;
  }
  