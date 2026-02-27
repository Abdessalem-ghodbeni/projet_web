import React, { useState } from "react";
import eventsData from "./data/events.json";
import { Event } from "./Event";
function Events() {
  const [events, setEvents] = useState(eventsData);
  return (
    <>
      <div className="container">
        <div className="row">
          {events.map((event) => (
            <div className="col-12 col-md-4">
              <Event event={event} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Events;
