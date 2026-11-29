import type { ChatInputCommandInteraction } from "discord.js";

import { type Health, NetworkError, isApiError } from "@sanity/api";
import { capitalise, formatMs } from "@sanity/utils";

import { api } from "@/lib/api";
import { LIST_SEPARATOR, buildEmbed } from "@/utils/embeds";
import { reply } from "@/utils/replies";

type Check = Omit<Health["checks"][number], "latencyMs"> & { latencyMs?: number };

export async function handleHealth(interaction: ChatInputCommandInteraction) {
  const started = Date.now();
  const health = await fetchHealth();
  const serverPing = Date.now() - started;
  const discordPing = started - interaction.createdTimestamp;

  const server: Check = { name: "server", status: health ? "ok" : "error" };
  const checks = [server, ...(health?.checks ?? [])];
  const failing = checks.filter((check) => check.status === "error").length;

  await reply(
    interaction,
    buildEmbed({
      style: failing === 0 ? "success" : "error",
      title: "Mainframe Status",
      description: failing === 0 ? "I'm alive mate" : `${failing} of ${checks.length} checks failing`,
      thumbnail: interaction.client.user.displayAvatarURL(),
      fields: [
        {
          name: "Latency",
          value: `Discord ping${LIST_SEPARATOR}${formatMs(discordPing)}\nServer ping${LIST_SEPARATOR}${formatMs(serverPing)}`
        },
        { name: "Health", value: checks.map((check) => describe(check)).join("\n") }
      ]
    })
  );
}

// A failing check answers 503 with the same body, which is still a report worth
// showing. No answer at all is the server's own check failing, with nothing to
// say about the rest.
async function fetchHealth() {
  try {
    return await api.get("/v1/health");
  } catch (error) {
    // The 503 body is the same health report as a 200.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    if (isApiError(error, 503)) return error.body as Health;
    if (error instanceof NetworkError) return null;
    throw error;
  }
}

// The server's own time is the ping above, so its line carries status alone.
function describe({ latencyMs, name, status }: Check) {
  return [capitalise(name), status.toUpperCase(), latencyMs === undefined ? null : formatMs(latencyMs)]
    .filter(Boolean)
    .join(LIST_SEPARATOR);
}
