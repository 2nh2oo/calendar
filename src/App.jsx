import { useState } from "react";
import Welcome from "./components/Welcome";
import Calendar from "./components/Calendar";
import Prescription from "./components/Prescription";

export default function App() {
  const [user, setUser] = useState({ temple: "", generation: "", name: "" });
  const [page, setPage] = useState("welcome");
  const [selectedDay, setSelectedDay] = useState(null);

  return (
    <>
      {page === "welcome" && (
        <Welcome
          user={user}
          setUser={setUser}
          onStart={() => setPage("calendar")}
        />
      )}

      {page === "calendar" && (
        <Calendar
          user={user}
          onPickDay={(day) => {
            setSelectedDay(day);
            setPage("prescription");
          }}
        />
      )}

      {page === "prescription" && (
        <Prescription
          user={user}
          day={selectedDay}
          onBack={() => setPage("calendar")}
        />
      )}
    </>
  );
}
