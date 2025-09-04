import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // service role key for secure inserts/deletes
);

// GET all links
app.get("/links", async (req, res) => {
  const { data, error } = await supabase.from("links").select("*").order("created_at", { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// ADD a link
app.post("/links", async (req, res) => {
  const { title, url, description } = req.body;
  const { data, error } = await supabase.from("links").insert([{ title, url, description }]).select();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data[0]);
});

// DELETE a link
app.delete("/links/:id", async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from("links").delete().eq("id", id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ success: true });
});

app.listen(4000, () => console.log("🚀 Backend running at http://localhost:4000"));
