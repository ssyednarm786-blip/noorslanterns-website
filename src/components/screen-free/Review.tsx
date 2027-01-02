/** On every page with religious words, until a scholar has read them. Take it out then, not before. */
export const Review = ({ children = "These words are waiting for a scholar’s review." }: { children?: React.ReactNode }) => <p className="quiet-review">{children}</p>;
