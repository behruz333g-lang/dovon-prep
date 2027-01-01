import { redirect } from "next/navigation";

/** The vocabulary bank, flashcards and quiz live next to the student's own saved words. */
export default function VocabPage() {
  redirect("/saved-words");
}
