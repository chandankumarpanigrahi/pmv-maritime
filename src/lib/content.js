import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { escapeRegex, extractIdFromSlug } from "@/lib/utils";

function trimDescription(text, maxLength = 160) {
  if (!text) return "";

  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;

  return `${normalized.slice(0, maxLength - 3).trim()}...`;
}

export function getItemDescription(shortDesc, longDesc, fallback) {
  return trimDescription(shortDesc || longDesc || fallback);
}

/**
 * Resolves a service or project document from a slug-id URL ("crew-management-<id>"),
 * falling back to exact legacy slugs and base-slug prefixes for hardcoded links.
 */
export async function findDocumentBySlugOrId(
  db,
  collectionName,
  slugParam,
  { requireActive = true } = {}
) {
  if (!slugParam || typeof slugParam !== "string") return null;

  const baseFilter = requireActive ? { archived: false } : {};
  const collection = db.collection(collectionName);

  const extractedId = extractIdFromSlug(slugParam);
  if (extractedId && ObjectId.isValid(extractedId)) {
    const byId = await collection.findOne({
      ...baseFilter,
      _id: new ObjectId(extractedId),
    });
    if (byId) return byId;
  }

  const byExactSlug = await collection.findOne({
    ...baseFilter,
    slug: slugParam,
  });
  if (byExactSlug) return byExactSlug;

  const prefixRegex = new RegExp(`^${escapeRegex(slugParam)}-[a-f0-9]{24}$`, "i");
  return collection.findOne({
    ...baseFilter,
    slug: { $regex: prefixRegex },
  });
}

/**
 * Checks whether another document in the collection already has the same
 * trimmed name/title (case-insensitive).
 */
export async function findDuplicateByName(
  db,
  collectionName,
  fields,
  value,
  excludeId = null
) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return null;

  const exactInsensitive = { $regex: new RegExp(`^${escapeRegex(trimmed)}$`, "i") };
  const fieldMatch =
    fields.length === 1
      ? { [fields[0]]: exactInsensitive }
      : { $or: fields.map((field) => ({ [field]: exactInsensitive })) };

  const query =
    excludeId && ObjectId.isValid(excludeId)
      ? { ...fieldMatch, _id: { $ne: new ObjectId(excludeId) } }
      : fieldMatch;

  const matches = await db
    .collection(collectionName)
    .find(query, { projection: { _id: 1, name: 1, title: 1, slug: 1, archived: 1 } })
    .toArray();

  if (matches.length === 0) return null;

  const first = matches[0];
  return {
    count: matches.length,
    existing: {
      id: first._id.toString(),
      name: first.title || first.name || trimmed,
      slug: first.slug || "",
      archived: !!first.archived,
    },
  };
}

export async function getServiceBySlug(slug) {
  if (!slug) return null;

  try {
    const client = await clientPromise;
    const db = client.db("pmv_maritime");
    const service = await findDocumentBySlugOrId(db, "services", slug, { requireActive: true });

    if (!service) return null;

    return {
      name: service.name + " - PMV Maritime Solutions",
      shortDesc: service.shortDesc || "",
      longDesc: service.longDesc || "",
    };
  } catch {
    return null;
  }
}

export async function getProjectBySlug(slug) {
  if (!slug) return null;

  try {
    const client = await clientPromise;
    const db = client.db("pmv_maritime");
    const project = await findDocumentBySlugOrId(db, "projects", slug, { requireActive: true });

    if (!project) return null;

    return {
      title: project.title + " - PMV Maritime Solutions" || project.name + " - PMV Maritime Solutions" || "",
      shortDesc: project.shortDesc || project.description || "",
      longDesc: project.longDesc || "",
    };
  } catch {
    return null;
  }
}
