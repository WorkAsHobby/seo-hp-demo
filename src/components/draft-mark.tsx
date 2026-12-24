import { SHOW_DRAFT_MARKS } from "@/lib/draft-marks";

export function DraftMark() {
  if (!SHOW_DRAFT_MARKS) return null;
  return (
    <span className="ml-2 inline-block rounded border border-amber-500 bg-amber-100 px-2 py-0.5 align-middle text-xs font-bold text-amber-800">
      仮置き
    </span>
  );
}
