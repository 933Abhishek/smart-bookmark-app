"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type Bookmark = {
  id: string;
  title: string;
  url: string;
};

export default function Dashboard() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    fetchBookmarks();

    const subscription = supabase
      .channel("realtime-bookmarks")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookmarks" },
        (payload) => {
          fetchBookmarks();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  const fetchBookmarks = async () => {
    const user = supabase.auth.getUser();
    const session = await supabase.auth.getSession();
    if (!session.data.session) return;

    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", session.data.session.user.id)
      .order("created_at", { ascending: false });

    if (data) setBookmarks(data as Bookmark[]);
  };

  const addBookmark = async () => {
    const session = await supabase.auth.getSession();
    if (!session.data.session) return;

    await supabase.from("bookmarks").insert({
      title,
      url,
      user_id: session.data.session.user.id,
    });

    setTitle("");
    setUrl("");
  };

  const deleteBookmark = async (id: string) => {
    await supabase.from("bookmarks").delete().eq("id", id);
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">My Bookmarks</h1>

      <div className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded w-1/3"
        />
        <input
          type="text"
          placeholder="URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="border p-2 rounded w-1/2"
        />
        <button
          onClick={addBookmark}
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      <ul className="space-y-3">
        {bookmarks.map((b) => (
          <li
            key={b.id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <div>
              <a
                href={b.url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline"
              >
                {b.title}
              </a>
            </div>
            <button
              onClick={() => deleteBookmark(b.id)}
              className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
