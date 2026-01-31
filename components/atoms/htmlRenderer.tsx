import React from "react";

const HtmlRenderer: React.FC<{ htmlContent: string }> = ({ htmlContent }) => {
  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
};

export default HtmlRenderer;
