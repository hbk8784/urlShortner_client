import React from "react";

export function Slot({ children, ...slotProps }) {
  // If no valid React element is passed, render as-is
  if (!React.isValidElement(children)) {
    return children;
  }

  // Merge Slot props into the child element’s props
  return React.cloneElement(children, {
    ...slotProps,
    ...children.props, // child props take priority (like Radix Slot)
    className: [slotProps.className, children.props.className].filter(Boolean).join(" "),
  });
}
