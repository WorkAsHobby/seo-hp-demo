// 確認用の印。NEXT_PUBLIC_SHOW_DRAFT_MARKS=1 でビルドしたときだけ表示する（公開ビルドでは表示しない）。
export const SHOW_DRAFT_MARKS = process.env.NEXT_PUBLIC_SHOW_DRAFT_MARKS === "1";
