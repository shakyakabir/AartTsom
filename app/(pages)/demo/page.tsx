"use client";
import React, { useEffect, useState } from "react";

const NoteDataGet = () => {
  const noteData = [
    {
      id: "note-001",
      title: "Project Brainstorming",
      content:
        "Gather ideas for the new app layout. Focus on user onboarding flow and minimalist dashboard widgets.",
      tags: ["work", "design", "ideas"],
      isArchived: false,
      createdAt: "2026-10-12T09:30:00Z",
      updatedAt: "2026-10-12T10:15:00Z",
    },
    {
      id: "note-002",
      title: "Grocery List",
      content:
        "Pick up oat milk, avocados, whole wheat bread, eggs, and coffee beans from the local market.",
      tags: ["personal", "shopping"],
      isArchived: false,
      createdAt: "2026-10-11T14:22:00Z",
      updatedAt: "2026-10-11T14:22:00Z",
    },
    {
      id: "note-003",
      title: "Book Recommendations",
      content:
        "1. Atomic Habits by James Clear\n2. Deep Work by Cal Newport\n3. Dune by Frank Herbert.",
      tags: ["reading", "personal-development"],
      isArchived: true,
      createdAt: "2026-09-05T18:00:00Z",
      updatedAt: "2026-09-20T11:40:00Z",
    },
    {
      id: "note-004",
      title: "API Integration Steps",
      content:
        "Remember to use the bearer token authentication for all POST requests. Check the error response keys if the body schema changes.",
      tags: ["coding", "work"],
      isArchived: false,
      createdAt: "2026-10-12T11:05:00Z",
      updatedAt: "2026-10-12T11:12:00Z",
    },
  ];
  const [apiData, setApiData] = useState([]);
  const [title, setTitle] = useState("");
  const [resData, setResData] = useState("");
  const [showEdit, setShowEdit] = useState(false);
  const [editTitle, setEditTitle] = useState<{
    id: number | null;
    title: string;
  }>({ id: null, title: "" });
  const [selected, setSelected] = useState<{
    id: number | null;
    title: string;
  } | null>(null);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTitle(value);
  };
  useEffect(() => {
    const fetehcapi = async () => {
      const getdaata = await fetch("http://localhost:3005/");
      const data = await getdaata.json();
      setApiData(data);
    };
    fetehcapi();
  }, []);

  const handleCLick = () => {
    const postData = async () => {
      const response = await fetch("http://localhost:3005/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
      });
      //   console.log("title", await response.json());
      const testResponse = await response.json();
      setResData(testResponse.data.title);
    };

    postData();
  };

  const handleEditClick = ({ id, title }: { id: number; title: string }) => {
    setShowEdit(true);
    setSelected({ id, title });
    setEditTitle({ id, title });

    console.log({ id, title });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditTitle({ ...editTitle, title: value });
  };

  const handleSaveClick = async (id: number) => {
    const updateData = await fetch(`http://localhost:3005/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: editTitle }),
    });

    setShowEdit(false);
  };
  // console.log(apiData, "apiData");
  return (
    <>
      <div className="grid grid-cols-4 gap-5 justify-start m-5 relative">
        {apiData.map((note: any) => (
          <div
            key={note.id ?? 0}
            className="w-full max-w-3xl p-6 bg-black rounded-lg shadow-md"
          >
            <h1 className="text-2xl font-bold mb-4">{note.title}</h1>
            <p>{note.content}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-9  p-5 bg-amber-200  mt-8">
        <input
          className="border border-gray text-black w-180 rounded-md py-2 px-4 ::placeholder-black"
          type="text"
          value={title}
          onChange={handleOnChange}
          name="title"
          placeholder="Note Title"
        />
        <button
          className="bg-black  text-white font-bold py-2 px-4 rounded-md"
          onClick={handleCLick}
        >
          add Note
        </button>
      </div>
      <div className="p-5">
        {apiData && (
          <div className="bg-green-200 text-green-800  p-2 rounded-md">
            {apiData.map((note: any) => (
              <div className="" key={note.id}>
                <div
                  key={note.id}
                  className="flex justify-between items-center w-full max-w-3xl p-6  shadow-md"
                >
                  <h1 className="text-2xl font-bold mb-4">{note.title}</h1>
                  <p>{note.content}</p>
                  <p
                    className="bg-black rounded-md p-2 text-white"
                    onClick={() =>
                      handleEditClick({ id: note.id, title: note.title })
                    }
                  >
                    Edit
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {showEdit && (
        <div className="p-5 bg-black/50  flex flex-col gap-3 rounded-md absolute top-0  justify-center items-center left-0 right-0 bottom-0 m-auto z-0 w-[1530px] h-[100vh] shadow-lg">
          <div className=" p-5 bg-white flex flex-col gap-3 z-50 rounded-md shadow-lg w-100">
            <p className="text-black text-center font-bold">Edit the note </p>
            <input
              type="text"
              name="title"
              value={editTitle.title}
              onChange={handleEditChange}
              className="border border-gray text-black rounded-md py-2 px-4 w-full ::placeholder-black"
              placeholder="Edit note..."
            />
            <button
              className="bg-black text-white font-bold py-2 px-4 rounded-md"
              onClick={() => handleSaveClick(editTitle.id ?? 0)}
            >
              Edit
            </button>
          </div>
        </div>
      )}
    </>
  );
};
export default NoteDataGet;
