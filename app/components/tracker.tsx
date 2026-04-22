"use client";

import { useState, useEffect } from "react";
import { Pencil, Trash } from "lucide-react";

interface TrackerProps {
  babyId?: number;
  babyName: string;
}

const Tracker = ({ babyId, babyName }: TrackerProps) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, showForm] = useState(false);
  const [food, setFood] = useState("");
  const [foodAmount, setFoodAmount] = useState<number>(0);
  const [milkAmount, setMilkAmount] = useState<number>(0);
  const [poop, setPoop] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!babyId) return;

    setIsSubmitting(true);
    try {
      const now = new Date();
      const time = now.toTimeString().slice(0, 5);
      const date = now.toISOString().slice(0, 10);

      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          baby_id: babyId,
          food,
          foodamount: foodAmount,
          milkamount: milkAmount,
          poop,
          time,
          date,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setFood("");
        setFoodAmount(0);
        setMilkAmount(0);
        setPoop(false);
        showForm(false);
        fetchEvents();
      }
    } catch (error) {
      console.error("Failed to save event:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const tableHeaders = [
    "Date",
    "Time",
    "Food",
    "Food Amount",
    "Milk Amount",
    "Poop",
    "Edit",
    "Delete",
  ];

  const toggleForm = () => {
    showForm(!form);
  };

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
      <h2 className="text-center py-3 text-2xl">{babyName}</h2>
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
                  <td className="p-2 px-4 border">{formatDate(event.date)}</td>
                  <td className="p-2 px-4 border">{event.time}</td>
                  <td className="p-2 px-4 border">{event.food || "-"}</td>
                  <td className="p-2 px-4 border">{event.foodamount || "-"}</td>
                  <td className="p-2 px-4 border">{event.milkamount || "-"}</td>
                  <td className="p-2 px-4 border">
                    {event.poop ? "Yes" : "No"}
                  </td>

                  <td className="p-2 px-4 border">
                    <button className="cursor-pointer">
                      <Pencil size={16} />
                    </button>
                  </td>
                  <td className="p-2 px-4 border ">
                    <button className="cursor-pointer ">
                      <Trash size={16} className="hover:text-red-400" />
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
          <button
            onClick={toggleForm}
            className="bg-green-500 text-white rounded-md hover:bg-green-600 p-2  border border-black cursor-pointer"
          >
            Add Event
          </button>
        </div>
      </div>

      <div className="formWrapper">
        <div className="formDiv py-4 px-2">
          {form && (
            <form onSubmit={handleSubmit}>
              <h3 className="font-semibold mb-3">
                Add New Event for {babyName}
              </h3>
              <input
                type="text"
                placeholder="Food type"
                value={food}
                onChange={(e) => setFood(e.target.value)}
                className="rounded border mx-2 px-2 py-1"
              />
              <input
                type="number"
                placeholder="Food amount"
                value={foodAmount}
                onChange={(e) =>
                  setFoodAmount(
                    isNaN(e.target.valueAsNumber) ? 0 : e.target.valueAsNumber,
                  )
                }
                className="rounded border mx-2 px-2 py-1"
              />
              <input
                type="number"
                placeholder="Milk amount"
                value={milkAmount}
                onChange={(e) => setMilkAmount(e.target.valueAsNumber)}
                className="rounded border mx-2 px-2 py-1"
              />
              <label className="mx-2">
                <input
                  type="checkbox"
                  checked={poop}
                  onChange={(e) => setPoop(e.target.checked)}
                  className="mr-1"
                />
                Poop
              </label>
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-3 ml-2 px-4 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400 cursor-pointer"
              >
                {isSubmitting ? "Saving..." : "Save"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tracker;
