"use client";
export const PrintButton = ({ children = "Print this page" }: { children?: React.ReactNode }) => <button type="button" className="btn btn-green" onClick={() => print()}>{children}</button>;
