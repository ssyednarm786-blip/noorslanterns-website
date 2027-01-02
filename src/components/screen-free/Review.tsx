/** On every page with religious words: whose words they are, and where they come from. */
export const Review = ({ children = "The meanings are in our own plain words, with the source beside each one. Found a mistake? Please tell us." }: { children?: React.ReactNode }) => <p className="quiet-review">{children}</p>;
