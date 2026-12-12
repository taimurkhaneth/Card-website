import { currentUser } from "@/lib/auth";
import { saveUpload } from "@/lib/uploads";

export async function POST(req: Request) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Log in to upload files." }, { status: 401 });
  const fd = await req.formData();
  const f = fd.get("file");
  const kind = String(fd.get("kind") || "image");
  if (!(f instanceof File)) return Response.json({ error: "No file received." }, { status: 400 });
  const res = kind === "audio"
    ? await saveUpload(f, ["audio/mpeg", "audio/mp3", "audio/mp4", "audio/x-m4a", "audio/aac", "audio/ogg"], 12)
    : await saveUpload(f, ["image/png", "image/jpeg", "image/webp"], 8);
  if ("error" in res) return Response.json(res, { status: 400 });
  return Response.json(res);
}
