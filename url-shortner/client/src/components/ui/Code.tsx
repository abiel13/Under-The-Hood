interface CodeProps {
  code?: string;
  language?: string;
}

export const Code = ({ code, language = "text" }: CodeProps) => {
  return (
    <pre className={`code code-${language}`}>
      <code>{code}</code>
    </pre>
  );
};
