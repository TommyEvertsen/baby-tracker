"use client";

import { useState, useEffect } from "react";
import { Pencil, Trash } from "lucide-react";

interface TrackerProps {
  babyId?: number;
}

const Tracker = ({ babyId }: TrackerProps) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const tableHeaders = [
    "ID",
    "Baby ID",
    "Food",
    "Food Amount",
    "Milk Amount",
    "Poop",
    "Time",
    "Date",
    "Edit",
    "Delete",
  ];

  useEffect(() => {
    fetchEvents();
  }, [babyId]);

  const fetchEvents = async () => {
    try {
      const url = babyId ? `/api/events?babyId=${babyId}` : "/api/events";
      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setEvents(data.events || []);
      }
    } catch (error) {
      console.error("Failed to fetch events:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  if (loading) {
    return <div className="p-4">Loading events...</div>;
  }

  return (
    <div className="TrackerDiv w-full hidden md:block ">
      <div className="trackerTable ">
        <table className="border-collapse w-full">
          <thead>
            <tr className="bg-secondary text-foreground">
              {tableHeaders.map((header, index) => (
                <th key={index} className="py-2 px-4 border text-left">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {events.length > 0 ? (
              events.map((event: any, index) => (
                <tr
                  key={event.id || index}
                  className="bg-background text-foreground hover:bg-muted"
                >
                  <td className="p-2 px-4 border">{event.id}</td>
                  <td className="p-2 px-4 border">{event.baby_id}</td>
                  <td className="p-2 px-4 border">{event.food || "-"}</td>
                  <td className="p-2 px-4 border">{event.foodamount || "-"}</td>
                  <td className="p-2 px-4 border">{event.milkamount || "-"}</td>
                  <td className="p-2 px-4 border">
                    {event.poop ? "Yes" : "No"}
                  </td>
                  <td className="p-2 px-4 border">{event.time}</td>
                  <td className="p-2 px-4 border">{formatDate(event.date)}</td>
                  <td className="p-2 px-4 border">
                    <button className="cursor-pointer">
                      <Pencil size={16} />
                    </button>
                  </td>
                  <td className="p-2 px-4 border ">
                    <button className="cursor-pointer ">
                      <Trash size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={tableHeaders.length}
                  className="p-4 text-center text-muted-foreground"
                >
                  No events found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="controlPanelWrapper hidden md:block">
        <div className="controlPanel py-4 px-2 border flex justify-between">
          <button className="bg-green-500 text-white rounded-md hover:bg-green-600 p-2  border border-black cursor-pointer">
            Add Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tracker;
