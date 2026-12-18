import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { noteTitle, stripMarkdown } from "../lib/site";

/**
 * Build-time data for the hover popups: title + summary per note URL.
 * Emitted as a static /popups.json file.
 */
export const GET: APIRoute = async () => {
  const notes = await getCollection("notes");

  const map: Record<string, { title: string; description: string; date: string }> = {};

  for (const note of notes) {
    const title = noteTitle(note);
    let description =
      note.data.description ??
      stripMarkdown(note.body).replace(/\s+/g, " ").trim().slice(0, 200);

    // Don't repeat the title in the popup body; a bare title bar reads better.
    if (description === title) description = "";

    map[`/note/${note.id}/`] = {
      title,
      description,
      date: note.data.date ? note.data.date.toISOString().slice(0, 10) : "",
    };
  }

  return new Response(JSON.stringify(map), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};
