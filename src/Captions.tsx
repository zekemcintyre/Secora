import { fontFamily } from "./fonts";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AbsoluteFill, Sequence, cancelRender, continueRender, delayRender,
  staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";


/** How often captions switch to a new "page" (ms). Lower = fewer words on screen. */
const SWITCH_EVERY_MS = 1200;

export const Captions: React.FC<{ file?: string }> = ({ file = "captions.json" }) => {
  const [captions, setCaptions] = useState<Caption[] | null>(null);
  const [handle] = useState(() => delayRender("Loading captions"));
  const { fps } = useVideoConfig();

  const load = useCallback(async () => {
    try {
      const res = await fetch(staticFile(file));
      setCaptions(res.ok ? await res.json() : []);
      continueRender(handle);
    } catch (e) {
      cancelRender(e);
    }
  }, [file, handle]);

  useEffect(() => { load(); }, [load]);

  const pages = useMemo(
    () => createTikTokStyleCaptions({ captions: captions ?? [], combineTokensWithinMilliseconds: SWITCH_EVERY_MS }).pages,
    [captions],
  );

  if (!captions) return null;

  return (
    <AbsoluteFill>
      {pages.map((page, i) => {
        const next = pages[i + 1] ?? null;
        const from = Math.floor((page.startMs / 1000) * fps);
        const endMs = Math.min(next ? next.startMs : Infinity, page.startMs + SWITCH_EVERY_MS);
        const dur = Math.max(1, Math.ceil(((endMs - page.startMs) / 1000) * fps));
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <CaptionPage page={page} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

const CaptionPage: React.FC<{ page: ReturnType<typeof createTikTokStyleCaptions>["pages"][number] }> = ({ page }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowMs = page.startMs + (frame / fps) * 1000;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: "10%" }}>
      <div style={{ fontFamily, fontSize: 72, textAlign: "center", whiteSpace: "pre", textShadow: "0 0 12px #000, 0 4px 0 #000" }}>
        {page.tokens.map((t) => {
          const active = t.fromMs <= nowMs && t.toMs > nowMs;
          return (
            <span key={t.fromMs} style={{ color: active ? "#ffd84d" : "white" }}>
              {t.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
